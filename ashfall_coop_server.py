"""Relay packets between two Ashfall browsers (and optionally serve the build).

    python ashfall_coop_server.py              -> relay + phục vụ dist/index.html (test local)
    python ashfall_coop_server.py --relay-only -> CHỈ relay /lan/*, không phục vụ game (deploy Render)

Game có thể nằm ở domain khác (vd. itch.io). Server bật CORS cho:
  - *.itch.io, *.itch.zone (https), localhost/127.0.0.1 (http)
  - các origin khác trong biến môi trường ALLOWED_ORIGINS (phân tách bằng dấu phẩy),
    hoặc ALLOWED_ORIGINS=* để mở cho mọi origin.
"""
import argparse
import json
import os
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import secrets
from shutil import copyfileobj
from urllib.parse import urlsplit
from threading import Condition, Lock
import time

PAGE = Path(__file__).resolve().parent / "dist" / "index.html"
ROOMS = {}
LOCK = Lock()
WAKE = Condition(LOCK)  # đánh thức poll đang chờ khi peer vừa gửi gói
POLL_HOLD = 0.04       # giữ poll rỗng tối đa 40ms thay vì trả rỗng ngay
TIMEOUT = 120
PEER_STALE_AFTER = 3
RELAY_ONLY = False
ALLOWED_ORIGINS = [o.strip().rstrip("/") for o in os.environ.get("ALLOWED_ORIGINS", "").split(",") if o.strip()]


def allowed_origin(origin):
    """Giá trị cho Access-Control-Allow-Origin, hoặc None nếu origin không được phép."""
    if not origin:
        return None
    if "*" in ALLOWED_ORIGINS:
        return "*"
    if origin in ALLOWED_ORIGINS:
        return origin
    try:
        parts = urlsplit(origin)
    except ValueError:
        return None
    host = parts.hostname or ""
    if parts.scheme == "https" and (host in ("itch.io", "itch.zone") or host.endswith((".itch.io", ".itch.zone"))):
        return origin
    if parts.scheme == "http" and host in ("localhost", "127.0.0.1", "::1"):
        return origin
    return None



def newest_snapshots(packets):
    """Chỉ giữ pose mới nhất; giữ tối đa 12 world gần nhất (guest cần nhiều bản để nội suy)."""
    kinds = []
    for raw in packets:
        head = raw[:24]
        kinds.append("world" if '"type":"world"' in head else "pose" if '"type":"pose"' in head else None)
    last_pose = max((i for i, kind in enumerate(kinds) if kind == "pose"), default=-1)
    keep_worlds = {i for i, kind in enumerate(kinds) if kind == "world"}
    keep_worlds = set(sorted(keep_worlds)[-12:])
    return [
        raw for i, raw in enumerate(packets)
        if kinds[i] is None or (kinds[i] == "pose" and i == last_pose) or (kinds[i] == "world" and i in keep_worlds)
    ]


def exchange(route, body, client_ip="-"):
    now = time.monotonic()
    with LOCK:
        for code, room in list(ROOMS.items()):
            if any(now - player["last"] > TIMEOUT for player in room.values()):
                del ROOMS[code]
                print("[LAN] Room expired: peer inactive for 120 seconds.", flush=True)

        if route in ("/lan/host", "/lan/join") and body.get("protocol") != 2:
            return 409, {"error": "Bản game LAN đã cũ. Tải lại trang bằng Ctrl+F5."}

        if route == "/lan/host":
            if len(ROOMS) >= 32:
                return 503, {"error": "Đang có quá nhiều phòng."}
            while True:
                code = str(secrets.randbelow(900000) + 100000)
                if code not in ROOMS:
                    break
            token = secrets.token_urlsafe(24)
            ROOMS[code] = {token: {"last": now, "inbox": [], "host": True, "joined": now}}
            return 200, {"code": code, "token": token}

        code = body.get("code")
        room = ROOMS.get(code) if isinstance(code, str) else None
        if not room:
            if route == "/lan/poll":
                return 410, {"error": "Phiên LAN đã kết thúc. Hãy kiểm tra relay rồi tạo phòng mới."}
            return 404, {"error": "Phòng đã đóng hoặc mã không đúng."}
        if route == "/lan/join":
            if len(room) != 1:
                return 409, {"error": "Phòng đã đủ hai người."}
            token = secrets.token_urlsafe(24)
            room[token] = {"last": now, "inbox": [], "host": False, "joined": now}
            return 200, {"code": code, "token": token}

        token = body.get("token")
        player = room.get(token) if isinstance(token, str) else None
        if not player:
            return 403, {"error": "Phiên chơi không hợp lệ."}
        if route == "/lan/leave":
            intent = body.get("intent")
            if intent not in ("leave-button", "cancel-setup"):
                print(f"[LAN] Ignored legacy leave request from {client_ip}.", flush=True)
                return 409, {"error": "Bản game LAN đã cũ. Tải lại trang bằng Ctrl+F5."}
            if player["host"]:
                del ROOMS[code]
            else:
                del room[token]
                for remaining in room.values():
                    remaining["inbox"].clear()
            WAKE.notify_all()
            return 200, {}
        packets = body.get("packets", [])
        if not isinstance(packets, list) or len(packets) > 32 or any(
            not isinstance(packet, str) or len(packet) > 16000 for packet in packets
        ):
            return 400, {"error": "Gói tin không hợp lệ."}
        player["last"] = now
        connected = len(room) == 2
        peer_active = False
        if connected:
            other = next(value for key, value in room.items() if key != token)
            peer_active = now - other["last"] <= PEER_STALE_AFTER
            if peer_active:
                other["inbox"] = newest_snapshots(other["inbox"] + packets)
            del other["inbox"][:-96]
            if packets:
                WAKE.notify_all()
        if route == "/lan/poll" and connected:
            deadline = time.monotonic() + POLL_HOLD
            while not player["inbox"] and ROOMS.get(code) is room and len(room) == 2 and token in room:
                remaining = deadline - time.monotonic()
                if remaining <= 0:
                    break
                WAKE.wait(remaining)
            if ROOMS.get(code) is not room:
                return 410, {"error": "Phiên LAN đã kết thúc. Hãy kiểm tra relay rồi tạo phòng mới."}
            player["last"] = time.monotonic()
        if token not in room:
            return 403, {"error": "You left the room."}
        peer = next((value for key, value in room.items() if key != token), None)
        inbox, player["inbox"] = newest_snapshots(player["inbox"]), []
        return 200, {"connected": peer is not None, "peerActive": peer_active,
                     "peerJoined": peer["joined"] if peer else None, "packets": inbox}


class Handler(BaseHTTPRequestHandler):
    def setup(self):
        super().setup()
        self.connection.settimeout(5)

    def same_origin(self, origin):
        if RELAY_ONLY or not origin:
            return False
        try:
            parts = urlsplit(origin)
        except ValueError:
            return False
        return parts.scheme in ("http", "https") and parts.netloc == self.headers.get("Host")

    def end_headers(self):
        # CORS cho MỌI response (kể cả send_error), để trình duyệt đọc được cả lỗi 4xx/5xx.
        headers = getattr(self, "headers", None)
        origin = headers.get("Origin") if headers else None
        allow = allowed_origin(origin)
        if allow:
            self.send_header("Access-Control-Allow-Origin", allow)
            if allow != "*":
                self.send_header("Vary", "Origin")
        elif origin and not self.same_origin(origin):
            print(f"[CORS] Blocked origin {origin} (thêm vào ALLOWED_ORIGINS nếu đúng là game của bạn).", flush=True)
        super().end_headers()

    def do_OPTIONS(self):
        if not allowed_origin(self.headers.get("Origin")):
            self.send_error(403)
            return
        self.send_response(204)
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Max-Age", "7200")
        self.send_header("Content-Length", "0")
        self.end_headers()

    def respond(self, status, content, media_type):
        self.send_response(status)
        self.send_header("Content-Type", media_type)
        self.send_header("Content-Length", str(len(content)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        try:
            self.wfile.write(content)
        except (BrokenPipeError, ConnectionResetError):
            pass

    def do_GET(self):
        path = urlsplit(self.path).path
        if path == "/healthz":
            ready = RELAY_ONLY or PAGE.is_file()
            self.respond(200 if ready else 503, b"OK" if ready else b"Game build missing", "text/plain")
            return
        if RELAY_ONLY:
            if path in ("/", "/index.html"):
                self.respond(200, b"Ashfall co-op relay is running.", "text/plain; charset=utf-8")
            else:
                self.send_error(404)
            return
        # RAVEN_COOP_AVATAR
        asset_path = path
        if asset_path in ("/assets/raven-coop.glb", "/assets/m416-red-dot.glb", "/assets/triple-t-coop.glb", "/assets/heroine-coop.glb"):
            asset = Path(__file__).resolve().parent / "assets" / Path(asset_path).name
            try:
                with asset.open("rb") as content:
                    self.send_response(200)
                    self.send_header("Content-Type", "model/gltf-binary")
                    self.send_header("Content-Length", str(asset.stat().st_size))
                    self.send_header("Cache-Control", "no-cache")
                    self.end_headers()
                    copyfileobj(content, self.wfile)
            except FileNotFoundError:
                self.send_error(404)
            except (BrokenPipeError, ConnectionResetError):
                pass
            return
        if path not in ("/", "/index.html"):
            self.send_error(404)
            return
        try:
            with PAGE.open("rb") as page:
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(PAGE.stat().st_size))
                self.send_header("Cache-Control", "no-cache")
                self.end_headers()
                copyfileobj(page, self.wfile)
        except (BrokenPipeError, ConnectionResetError):
            pass

    def do_POST(self):
        origin = self.headers.get("Origin")
        if origin and not allowed_origin(origin) and not self.same_origin(origin):
            self.send_error(403)  # CORS chỉ chặn việc ĐỌC response; chặn luôn việc xử lý request từ origin lạ
            return
        if self.path not in ("/lan/host", "/lan/join", "/lan/poll", "/lan/leave"):
            self.send_error(404)
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length <= 524288:
                raise ValueError()
            body = json.loads(self.rfile.read(length))
            if not isinstance(body, dict):
                raise ValueError()
        except (ValueError, OSError):
            self.send_error(400)
            return
        status, data = exchange(self.path, body, self.client_address[0])
        self.respond(status, json.dumps(data).encode(), "application/json")

    def log_message(self, fmt, *args):
        if getattr(self, "path", None) not in ("/lan/poll", "/healthz"):
            super().log_message(fmt, *args)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--bind", default="0.0.0.0")
    parser.add_argument("--port", type=int, default=os.environ.get("PORT", "8000"))
    parser.add_argument("--relay-only", action="store_true",
                        default=os.environ.get("RELAY_ONLY", "").lower() in ("1", "true", "yes"),
                        help="chỉ relay /lan/*, không phục vụ game (dùng khi deploy Render)")
    args = parser.parse_args()
    RELAY_ONLY = args.relay_only
    if not RELAY_ONLY and not PAGE.is_file():
        parser.exit(1, f"Missing {PAGE}. Copy the current Ashfall build into dist/index.html.\n")
    with ThreadingHTTPServer((args.bind, args.port), Handler) as server:
        mode = "relay-only" if RELAY_ONLY else "relay + game"
        print(f"Ashfall {mode} ready on {args.bind}:{args.port}.", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
