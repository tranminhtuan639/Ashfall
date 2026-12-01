# Ashfall online co-op test

## Test locally

With `ASHFALL_RELAY` unset, run `python build.py` and
`python ashfall_coop_server.py --bind 127.0.0.1 --port 8082`.
Open `http://127.0.0.1:8082/` in two tabs and choose **Start → LAN Co-op**.

## Publish co-op on itch.io

1. Deploy the Python Web Service from `render.yaml` on Render. Check that
   `/healthz` returns `OK` on its public HTTPS origin.
2. Build the itch.io HTML with the relay's HTTPS origin. For example, in PowerShell:

   ```powershell
   $env:ASHFALL_RELAY = "https://YOUR-SERVICE.onrender.com"
   python build.py dist/index-itch.html
   Remove-Item Env:ASHFALL_RELAY
   ```

3. Upload `dist/index-itch.html` to the itch.io HTML5 project and test
   **Start → LAN Co-op** with two browsers. Copy the six-digit room code from
   **Host** to **Join**.
4. If Render logs a blocked iframe origin, verify it belongs to the game
   and add its exact origin to the relay's `ALLOWED_ORIGINS` setting.

The service runs one instance and stores rooms in memory. Restarting or
redeploying the service ends active rooms. The free tier may take time to wake up.
