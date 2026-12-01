# Ashfall

[Đọc bản tiếng Việt](#tiếng-việt)

[![Ashfall — Arena of Ash](banner/ashfall-banner.png)](https://tranminhtuan639.itch.io/ashfall)

**[Play Ashfall on itch.io](https://tranminhtuan639.itch.io/ashfall)**

Ashfall is a 3D first-person shooter for desktop browsers with a solo campaign and online co-op for two players. Defend a stranded transport in a Colosseum arena, survive ten waves across four stages, and return to the vehicle to extract after facing the Apex Spinosaurus.

## How to play

- **Solo:** Choose Raven or Triple-T, select Easy, Medium, or Hard, and press **Deploy**.
- **Online co-op:** Both players open Ashfall and select **Play Co-op**. One player selects **Host Room** and shares the six-digit room code. The other selects **Join Room** and enters the code.

Use a desktop browser with WebGL 2, a keyboard, and a mouse. The in-game **Controls** menu lists the full bindings.

| Key | Action |
| --- | --- |
| `R` | Reload |
| `E` | Resupply near an ammo crate |
| `1` | Deploy a sentry |
| `2` | Extract near the transport when the objective is ready |

## Run locally

From the repository root, use Python 3.10 or newer to build and serve the game. Leave `ASHFALL_RELAY` unset for local play.

```sh
python build.py
python ashfall_coop_server.py --bind 127.0.0.1 --port 8082
```

Open [localhost:8082](http://127.0.0.1:8082/) in a desktop browser. To test co-op on one machine, open a second tab and use **Host Room** in one tab and **Join Room** in the other.

## How it works

The game uses JavaScript and Three.js for rendering and simulation, HTML and CSS for the interface, and Web Audio for music and effects. The build packs the game and its embedded assets into a single HTML file.

Solo runs entirely in the browser. In co-op, the host browser runs the campaign simulation. A Python relay forwards guest input and host snapshots via HTTP long polling. The guest interpolates between snapshots for smoother playback. Room state lives in relay memory, so restarting the service ends active sessions.

| Path | Purpose |
| --- | --- |
| [`js/`](js/) | Rendering, combat, campaign, UI, and co-op logic |
| [`css/`](css/) and [`index.template.html`](index.template.html) | Interface styles and the HTML template |
| [`assets/`](assets/) and [`data/`](data/) | Source assets and data used in the build |
| [`build.py`](build.py) | Builds `dist/index.html` by default |
| [`ashfall_coop_server.py`](ashfall_coop_server.py) | Local game server and co-op relay |
| [`render.yaml`](render.yaml) | Render relay configuration |

## Publish a build

itch.io serves the game. Render runs the Python service with `--relay-only`. Deploy the relay and confirm that `/healthz` returns `OK`, then build the game with the relay's public HTTPS origin. For example, in PowerShell:

```powershell
$env:ASHFALL_RELAY = "https://YOUR-RELAY.onrender.com"
python build.py dist/itch/index.html
Compress-Archive -LiteralPath dist/itch/index.html -DestinationPath dist/ashfall-itch.zip -Force
Remove-Item Env:ASHFALL_RELAY
```

Upload the ZIP to the itch.io HTML project with `index.html` at the archive root. Test **Host Room** and **Join Room** from the published build. If the relay blocks a verified iframe origin, add that exact origin to `ALLOWED_ORIGINS`.

## Credits

Ashfall is inspired by **Saltline** by Felix Rieseberg.

---

## Tiếng Việt

**[Chơi Ashfall trên itch.io](https://tranminhtuan639.itch.io/ashfall)**

Ashfall là đồ án trò chơi bắn súng góc nhìn thứ nhất 3D chạy trực tiếp trên trình duyệt máy tính. Người chơi bảo vệ xe vận tải trong đấu trường Colosseum, vượt qua 10 đợt địch theo cấu hình của 4 giai đoạn, đối đầu Apex Spinosaurus và quay về xe để rút lui.

### Cách chơi

- **Chơi đơn** — Chọn Raven hoặc Triple-T, chọn độ khó Easy, Medium hoặc Hard rồi bấm **Deploy**.
- **Co-op hai người** — Cả hai mở game và chọn **Play Co-op**. Một người bấm **Host Room** và gửi mã phòng 6 chữ số. Người còn lại bấm **Join Room** và nhập mã.

Game dùng bàn phím và chuột trên trình duyệt hỗ trợ WebGL 2. Nhấn `R` để nạp đạn, `E` để tiếp đạn khi đứng gần thùng đạn, `1` để đặt súng tự động và `2` để rút lui khi ở gần xe và nhiệm vụ cho phép. Xem toàn bộ phím trong menu **Controls**.

### Công nghệ và kiến trúc

Game sử dụng JavaScript, Three.js và WebGL cho phần mô phỏng và đồ họa, HTML và CSS cho giao diện, Web Audio cho nhạc và hiệu ứng. Script [build.py](build.py) đóng gói mã và tài nguyên vào một tệp HTML.

Chế độ chơi đơn chạy trong trình duyệt. Trong Co-op, trình duyệt chủ phòng mô phỏng trận đấu. Máy chủ chuyển tiếp Python trên Render truyền thao tác của người tham gia và các bản chụp trạng thái của chủ phòng bằng HTTP long polling. itch.io phân phối bản game, còn Render xử lý dữ liệu Co-op.

### Chạy từ mã nguồn

Cần Python 3.10 trở lên. Tại thư mục gốc của repo, để trống biến môi trường `ASHFALL_RELAY` rồi chạy:

```sh
python build.py
python ashfall_coop_server.py --bind 127.0.0.1 --port 8082
```

Mở [bản local](http://127.0.0.1:8082/) để chơi. Có thể mở hai tab để thử tạo và tham gia phòng Co-op.

Ashfall lấy cảm hứng từ **Saltline** của Felix Rieseberg.
