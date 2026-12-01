#!/usr/bin/env python3
"""Ghép css/ + js/ + data/ lại thành 1 file HTML duy nhất.

    python3 build.py            -> dist/index.html
    python3 build.py out.html   -> file tuỳ chọn

Các file trong js/ là các MẢNH của cùng một IIFE (chung scope, tên biến đã bị
minify), nên phải ghép đúng thứ tự tên file (00, 10, 20 ...). Không import/export.
"""
import base64
import json
import os
import pathlib
import re
import sys
from urllib.parse import urlsplit

root = pathlib.Path(__file__).parent
out = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else root / "dist" / "index.html"

read = lambda p: (root / p).read_text(encoding="utf-8")

js = "".join(p.read_text(encoding="utf-8") for p in sorted((root / "js").glob("*.js")))

relay = os.environ.get("ASHFALL_RELAY", "").strip().rstrip("/")
if relay:
    url = urlsplit(relay)
    local_http = url.scheme == "http" and url.hostname in ("localhost", "127.0.0.1", "::1")
    if (not url.hostname or not (url.scheme == "https" or local_http)
            or url.username is not None or url.path or url.query or url.fragment
            or any(character.isspace() for character in relay)):
        raise ValueError("ASHFALL_RELAY must be an HTTPS origin or an HTTP loopback origin")
    relay = f"{url.scheme}://{url.hostname if ':' not in url.hostname else '[' + url.hostname + ']'}"
    if url.port is not None:
        relay += f":{url.port}"
js = js.replace('"__ASHFALL_RELAY__"', json.dumps(relay))

rig_assets = {
    "data/giganotosaurus.json", "data/giga-bite-rig.json",
    "data/spinosaurus.json", "data/spino-rig-v2.json", "data/spino-death-rig.json",
}
shared_rig_fields = {}


def inline_asset(match):
    declaration, variable, path = match.groups()
    if path.endswith((".glb", ".m4a")):
        encoded = base64.b64encode((root / path).read_bytes()).decode("ascii")
        value = json.dumps(encoded)
    elif path in rig_assets:
        if not variable:
            raise ValueError(f"Expected a const declaration for {path}")
        fields = []
        new_references = {}
        for key, field in json.loads(read(path)).items():
            encoded_key = json.dumps(key)
            if isinstance(field, str) and len(field) >= 10_000:
                reference = shared_rig_fields.get(field)
                if reference is None:
                    new_references.setdefault(field, f"{variable}[{encoded_key}]")
                else:
                    fields.append(f"{encoded_key}:{reference}")
                    continue
            fields.append(f"{encoded_key}:{json.dumps(field, separators=(',', ':'))}")
        shared_rig_fields.update(new_references)
        value = "{" + ",".join(fields) + "}"
    else:
        value = read(path)
    return (declaration or "") + value


js = re.sub(r"(?:(const (\w+) = ))?/\*@inline:([^*]+)\*/ null", inline_asset, js)
if "/*@inline:" in js:
    raise ValueError("Invalid inline asset marker")

html = read("index.template.html").replace("{{CSS}}", read("css/ui.css")).replace("{{JS}}", js)
banner = base64.b64encode((root / "banner/ashfall-banner.png").read_bytes()).decode("ascii")
html = html.replace("{{BOOT_BANNER}}", banner)
html = re.sub(
    r"\{\{FONT:(barlow-condensed-\d+\.woff2)\}\}",
    lambda match: base64.b64encode((root / "assets/fonts" / match[1]).read_bytes()).decode("ascii"),
    html,
)
html = html.replace("{{FONT_LICENSE}}", read("assets/fonts/barlow-condensed-OFL.txt"))

out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(html, encoding="utf-8", newline="")
print(f"OK -> {out}  ({out.stat().st_size:,} bytes)")
