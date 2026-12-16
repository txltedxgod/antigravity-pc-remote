# Antigravity PC Remote & IDE Bridge 📱⚡

[English](README.md) · [Українська](README.uk.md)

[![Python 3.10+](https://img.shields.io/badge/Python-3.10+-3776AB?style=flat&logo=python&logoColor=white)](https://www.python.org/)
[![Android SDK 34](https://img.shields.io/badge/Android-SDK%2034-3DDC84?style=flat&logo=android&logoColor=white)](https://developer.android.com/)
[![Windows 11](https://img.shields.io/badge/Windows-11%20Win32-0078D4?style=flat&logo=windows&logoColor=white)](https://microsoft.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Надлегкий і продуктивний сервер віддаленого керування ПК на Windows та мобільний застосунок Android із **прямою ін'єкцією промптів у Google Antigravity 2.0 / Antigravity IDE** через Chrome DevTools Protocol (CDP).

Керуйте ПК, медіа та живленням системи, відстежуйте телеметрію обладнання в реальному часі та спілкуйтеся з агентом Antigravity просто зі смартфона (інтерфейс доступний англійською та українською мовами зі світлою і темною темами).

---

## 🎬 Демонстрація можливостей

<p align="center">
  <img src="assets/demo.gif" alt="Antigravity PC Remote & CDP Bridge Demo" width="840" />
</p>
<p align="center">
  <sub><a href="assets/demo.mp4">Переглянути / Завантажити 1080p60 MP4</a></sub>
</p>

---

## 🌟 Основні можливості

### 1. 🤖 Пряма інтеграція з Antigravity 2.0 IDE
- **Миттєва доставка промптів**: Вставляє текст безпосередньо в поле чату (`[aria-label="Message input"]`) і надсилає через CDP `Input.insertText` та `Input.dispatchKeyEvent`.
- **Динамічне перемикання діалогів**: Переглядайте активні й останні сесії Antigravity та перемикайтеся між ними на льоту.
- **Новий чат в 1 дотик**: Створюйте нові діалоги в Antigravity (`button[aria-label="New Conversation"]`) просто з телефона.
- **Автозапуск Antigravity**: Якщо десктопна IDE не запущена, сервер автоматично запустить її, дочекається підключення DevTools і доставить повідомлення.
- **Керування чергою повідомлень**: Перегляд, редагування, негайне надсилання та видалення повідомлень у черзі.

### 2. 🎛️ Win32 апаратні та мультимедійні елементи керування
- **Системна гучність**: `-10%`, `+10%`, `Mute` через нативні віртуальні клавіші Win32.
- **Керування медіа**: `Play/Pause`, `Next`, `Previous`.
- **Живлення й екран**: блокування ПК (`LockWorkStation()`), вимкнення дисплея (`SC_MONITORPOWER`), сон (`SetSuspendState()`), перезавантаження та скасування вимкнення.

### 3. 🚀 Запуск програм та файловий менеджер
- Швидкий запуск **SteamGhost**, **Steam**, **Telegram**, **Chrome**, **Task Manager**, **File Explorer** та ігор Steam.
- **Файловий менеджер ПК**: Перегляд дозволених тек, завантаження файлів з ПК і на ПК.

### 4. 📊 Телеметрія в реальному часі та буфер обміну
- **Апаратна телеметрія**: CPU %, RAM (ГБ), GPU/VRAM, диски C:/D:, мережевий пінг і стан акумулятора ноутбука.
- **Активне вікно та знімки екрана**: Поточне активне вікно й попередній перегляд екрана ПК у реальному часі.
- **Двостороння синхронізація буфера обміну**: Отримання тексту з ПК на телефон і надсилання тексту з телефона в буфер ПК.

### 5. ⚡ Доступність 24/7 та керування сном
- **Режим антисну (Caffeine / Away Mode)**: Утримує сервер і мережу активними (`ES_AWAYMODE_REQUIRED`).
- **Нативний Wake-on-LAN (WoL)**: Надсилання магічного пакета з Android-застосунку для пробудження ПК у локальній мережі.
- **Автозапуск і Network Guard**: Моніторинг підключення, перемикання Wi-Fi профілів та автореконект Cloudflare Tunnel.

---

## 🚀 Швидкий старт

### 1. Вимоги та встановлення
- **Хост**: Windows 10/11 з Python 3.10+.
- **Клієнт**: Android-смартфон (Android 7.0+) або будь-який мобільний чи десктопний браузер.

Встановіть залежності сервера:
```bash
pip install -r requirements.txt
```

### 2. Запуск сервера на ПК
Запуск сервера напряму:
```bash
python server/server.py
```

Або запуск 24/7 супервізора `watchdog.py` (автоматично перезапускає `server.py` у разі збою або зависання порту):
```bash
python server/watchdog.py
```

### 3. Підключення зі смартфона
- **Вебінтерфейс**: Відкрийте `http://<ВАШ_LAN_IP_ПК>:8765/` у браузері телефона.
- **Android APK**: Завантажте підписаний APK безпосередньо з `http://<ВАШ_LAN_IP_ПК>:8765/download/apk`.

---

## 📦 Збірка Android APK

Репозиторій містить автономний скрипт збірки `build_apk.py` без Gradle, який компілює, пакує в DEX, вирівнює та підписує Android APK за допомогою OpenJDK 17 та інструментів командного рядка Android SDK 34 (`aapt2`, `d8`, `zipalign`, `apksigner`):

```bash
python build_apk.py
```

**Примітки**:
- Переконайтеся, що шляхи `JAVA_HOME` та `ANDROID_HOME` на початку `build_apk.py` відповідають вашому локальному оточенню.
- `build_apk.py` копіює ресурси з `mobile_app/` у `android/assets/` та за наявності підставляє налаштування тунелю з `server/tunnel_url.txt` і `server/.tunnel_beacon.json`.
- **Готовий артефакт**: `android/dist/PCRemote.apk` (підписаний v2/v3 підписами).

---

## 🧪 Запуск тестів

Встановіть залежності для розробки та запустіть тести:
```bash
pip install -r requirements-dev.txt
python -m pytest tests/test_security_and_queue.py
```

---

## 🔒 Безпека
- Прив'язка до локальних мережевих інтерфейсів за замовчуванням та контроль дозволених CORS-джерел.
- Пісочниця файлового менеджера (блокування доступу до чутливих файлів на кшталт `.env`, `.auth_token`, `.tunnel_beacon.json`, ключів і сесій).
- Захист від ін'єкцій команд у Win32-обробниках та валідація OAuth `state`.

---

## 📄 Ліцензія
MIT License. Вільне використання для особистих та комерційних open-source проєктів.
