# Antigravity PC Remote

[English](README.md) · [Українська](README.uk.md)

[![CI](https://github.com/txltedxgod/antigravity-pc-remote/actions/workflows/ci.yml/badge.svg)](https://github.com/txltedxgod/antigravity-pc-remote/actions/workflows/ci.yml)

Сервер віддаленого керування Windows-ПК (`aiohttp`, порт `8765`) із системними функціями Win32, вебпанеллю, Android WebView клієнтом (`PCRemote.apk`) та локальним мостом IDE.

## Ключові особливості

- **Асинхронний сервер aiohttp** — керування системою, медіа, живленням, вікнами, буфером обміну (`server/server.py`).
- **Наглядач watchdog** — контроль єдиного екземпляра на `127.0.0.1:28765` (`server/watchdog.py`).
- **Двомовний веб- і Android-інтерфейс** — EN/UK локалізація та світла/темна теми в `mobile_app/` і `android/assets/`.
- **Покриття тестами** — перевірка черги та захисту шляхів у `tests/test_security_and_queue.py`.

---

## Архітектура

```mermaid
flowchart LR
    MOB[Мобільний веб / Android APK] -->|HTTP :8765| SRV[server/server.py]
    SRV --> WIN[server/win32_controls.py]
    SRV --> IDE[server/antigravity_bridge.py]
```

## Структура проєкту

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

## Швидкий старт

```bash
pip install -r requirements.txt && python server/server.py
```

## Тестування

```bash
python -m pytest tests/test_security_and_queue.py
```

## Ліцензія

[MIT](LICENSE)
