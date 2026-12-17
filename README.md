# Antigravity PC Remote

[English](README.md) · [Українська](README.uk.md)

[![CI](https://github.com/txltedxgod/antigravity-pc-remote/actions/workflows/ci.yml/badge.svg)](https://github.com/txltedxgod/antigravity-pc-remote/actions/workflows/ci.yml)

Windows remote control host server (`aiohttp` on port `8765`) with Win32 system controls, a mobile web dashboard, an Android WebView client (`PCRemote.apk`), and a local IDE bridge.

## Highlights

- **Async aiohttp host** — exposes system, media, power, window, clipboard, and bridge endpoints (`server/server.py`).
- **Supervisor watchdog** — single-instance process guard on `127.0.0.1:28765` (`server/watchdog.py`).
- **Bilingual web & Android UI** — EN/UK interface with light/dark theme toggle in `mobile_app/` and `android/assets/`.
- **Unit tested** — queue, bridge, and path-guard tests in `tests/test_security_and_queue.py`.

---

## Architecture

```mermaid
flowchart LR
    MOB[Mobile Web / Android APK] -->|HTTP :8765| SRV[server/server.py]
    SRV --> WIN[server/win32_controls.py]
    SRV --> IDE[server/antigravity_bridge.py]
```

## Project layout

```text
.pytest_cache/ (CACHEDIR.TAG, README.md, v)
android/ (AndroidManifest.xml, assets, debug.keystore, dist...)
assets/ (demo.gif, demo.mp4)
build_apk.py
fix_hidden_antigravity.bat
make_icon.py
mobile_app/ (app.js, icon-192.png, icon-512.png, index.html...)
pinned_conversations.json
requirements-dev.txt
requirements.txt
server/ (account_manager.py, antigravity_bridge.py, battery_guard.py, network_guard.py...)
tests/ (test_security_and_queue.py, test_server.py)
uploads/ (screenshot_1794187588253.jpg, screenshot_1794205874107.jpg)
```

## Quick start

```bash
pip install -r requirements.txt && python server/server.py
```

## Testing

```bash
python -m pytest tests/test_security_and_queue.py
```

## License

[MIT](LICENSE)
