/**
 * Antigravity PC Remote 3.1 - Client Application Logic
 * ChatGPT Minimalist Monochrome Edition
 * Bilingual (EN / UK), Light/Dark theme, screenshot attaching, live status, PC controls.
 */

// --- INTERNATIONALIZATION (EN primary, UK secondary) & THEME ---
const LANG_STORAGE_KEY = "pc_remote_lang";
const THEME_STORAGE_KEY = "pc_remote_theme";
const SUPPORTED_LANGS = ["en", "uk"];

const I18N = {
  en: {
    all_conversations: "All conversations",
    open_conversations_menu: "Open conversations menu",
    game_mode_pill_title: "Game Mode active: Alt-Tab and stutter protection",
    game_label: "Game",
    laptop_battery: "Laptop battery",
    language_label: "Language",
    toggle_theme: "Toggle light/dark theme",
    connection_settings: "Connection settings",
    settings: "Settings",
    pc_offline_title: "PC is not responding",
    pc_offline_desc: "Not on the same Wi-Fi network or PC is powered off",
    find_via_internet: "Find via Internet",
    ide_closed_title: "Antigravity is not running on PC",
    ide_closed_desc: "Tap Launch or send a message — IDE will start automatically",
    launch_btn: "Launch",
    open_conv_history: "Open conversation history",
    conv_loading: "Conversation...",
    agent_status: "Agent status",
    agent_action: "Working...",
    agent_thinking: "Thinking...",
    agent_thinking_detail: "Thinking about response...",
    agent_executing_detail: "Agent is executing task...",
    search_in_chat: "Search in conversation",
    create_new_chat: "Create new conversation",
    chat_search_placeholder: "Search in current conversation...",
    empty_title: "How can I help?",
    empty_desc: "Send prompts, control your PC, or attach screenshots for analysis.",
    agent_processing: "Agent is processing request...",
    stop_agent_title: "Stop agent execution",
    stop_btn: "Stop",
    queued_title: "Queued",
    queued_subtitle: "Will send after reply",
    queued_collapsed: "Collapsed ({short}) • Tap ▾",
    screenshot_word: "Screenshot",
    message_word: "Message",
    toggle_queue: "Toggle queue",
    toggle_queue_aria: "Collapse or expand queue",
    add_macro_title: "Add custom macro",
    add_macro_btn: "Macro",
    tap_fullscreen: "Tap to view fullscreen",
    remove_screenshot: "Remove screenshot",
    attachment_hint: "Tap to open fullscreen",
    attach_title: "Choose screenshot or photo",
    attach_aria: "Attach",
    capture_pc_title: "Capture PC screen",
    capture_pc_aria: "PC Screenshot",
    ask_antigravity: "Ask Antigravity...",
    msg_to_queue: "Message to queue...",
    voice_title: "Voice input (dictation)",
    voice_aria: "Dictation",
    send_message: "Send message",
    add_to_queue: "Add to queue",
    send_aria: "Send",
    game_mode_heading: "Game Mode (Do Not Disturb)",
    gm_auto: "Auto",
    gm_always_on: "Always ON",
    gm_off: "OFF",
    gm_shield_on: "SHIELD ON",
    gm_desc_default: "Auto-protection: volume, media, brightness, terminal, and AI chat run silently in the background without Alt+Tab, focus stealing, FPS drops, or accidental touchpad taps.",
    gm_desc_game: "Protection active for {game}: AI chat, volume, media, and terminal run silently without Alt+Tab or FPS drops.",
    gm_desc_forced: "Forced protection active: AI chat, volume, and media run without Alt+Tab; window focus and touchpad are suppressed.",
    quota_heading: "Antigravity Plan & Quotas",
    refresh_quotas: "Refresh quotas",
    refresh_btn: "Refresh",
    loading_profile: "Loading profile...",
    gemini_5h_label: "Gemini · 5-hour limit",
    gemini_weekly_label: "Gemini · Weekly limit",
    claude_gpt_label: "Claude & GPT · Quotas",
    quota_reset_5h_default: "Full reset in ~4h 20m",
    quota_reset_weekly_default: "Full reset in ~4 days",
    claude_available: "Available (full access)",
    pct_remaining: "{pct}% remaining",
    accounts_heading: "Antigravity Accounts (Quotas & Limits)",
    refresh_accounts: "Refresh accounts list",
    accounts_desc: "Out of limits? Switch account in 1 tap or sign in from your phone — Antigravity on PC picks up the new profile immediately without data loss.",
    loading_accounts: "Loading accounts...",
    auto_continue_switch: "Automatically continue conversation after account switch",
    sign_in_google: "Sign in with Google",
    sign_in_on_pc: "Sign in on PC",
    launch_ide: "Launch IDE",
    restart_ide: "Restart IDE",
    manual_auth_toggle: "Enter auth code manually (if direct redirect fails)",
    paste_auth_code: "Paste code (4/0A...)",
    ok_btn: "OK",
    volume_heading: "System Volume",
    media_heading: "Media Controls",
    prev_track: "Previous track",
    next_track: "Next track",
    power_heading: "Power, Display & Launch",
    lock_pc: "Lock PC",
    screen_off: "Screen Off",
    sleep_pc: "Sleep",
    wake_pc: "Wake PC (WoL)",
    shutdown_pc: "Shut Down PC",
    restart_pc: "Restart PC",
    cancel_shutdown: "Cancel Shutdown/Reboot",
    launch_antigravity_ide: "Launch Antigravity IDE",
    ide_active_label: "Antigravity active (Focus / Bring up)",
    ide_closed_label: "Launch Antigravity IDE (Currently closed)",
    keep_awake_on: "Caffeine (Keep Awake): ON",
    keep_awake_off: "Caffeine (Keep Awake): OFF",
    network_heading: "Network, Wi-Fi & Auto-Reconnect",
    refresh_network_title: "Refresh network status and Wi-Fi profiles",
    status_btn: "Status",
    checking_network: "Checking network...",
    tunnel_unknown: "Tunnel: —",
    network_guard_default: "Network Guard: 24/7 monitoring active",
    reconnect_network: "Reconnect Internet (Wi-Fi + Tunnel)",
    wifi_profile_aria: "PC Wi-Fi profile",
    loading_wifi: "Loading Wi-Fi profiles...",
    switch_wifi: "Switch Wi-Fi",
    restart_cloudflare: "Restart Cloudflare",
    autoguard_on: "Auto-Reconnect: ON",
    autoguard_off: "Auto-Reconnect: OFF",
    trackpad_heading: "Virtual Trackpad & PC Mouse",
    trackpad_status: "Swipe to move",
    force_input_game: "Allow mouse & typing over Game Mode",
    trackpad_hint: "Swipe to move mouse cursor",
    mouse_left: "Left Click",
    mouse_double: "2x Click",
    mouse_right: "Right Click",
    direct_type_placeholder: "Type text into active window...",
    type_btn: "Type",
    terminal_heading: "PC Terminal (PowerShell)",
    running_status: "Running...",
    cmd_placeholder: "Command: ipconfig, get-process, tasklist...",
    run_btn: "Run",
    cmd_output_label: "COMMAND OUTPUT",
    copy_btn: "Copy",
    clear_btn: "Clear",
    process_heading: "Process Manager (Top by RAM)",
    refresh_processes: "Refresh processes",
    loading_processes: "Loading processes...",
    browser_heading: "Open Website or Search on PC",
    web_search_placeholder: "URL or search query...",
    open_btn: "Open",
    server_logs_heading: "Server Logs (server.log)",
    refresh_logs: "Refresh server logs",
    server_logs_placeholder: "Tap Refresh to load latest server logs",
    hotkeys_heading: "Hotkeys",
    hotkey_close_title: "Close active window",
    hotkey_close: "Close",
    hotkey_minimize_title: "Minimize all windows",
    hotkey_minimize: "Minimize",
    hotkey_switch_title: "Switch window",
    hotkey_window: "Window",
    hotkey_tab_title: "Close browser tab",
    hotkey_tab: "Tab",
    hotkey_fullscreen_title: "Fullscreen",
    hotkey_screen: "Screen",
    hotkey_refresh_title: "Refresh page",
    cancel_btn: "Cancel",
    enter_key: "Enter",
    space_key: "Space",
    active_windows_heading: "Active Windows & Processes",
    refresh_windows_title: "Refresh window list",
    loading_windows: "Loading window list...",
    steam_games_heading: "Steam Games",
    apps_system_heading: "Apps & System",
    ghost_idle_desc: "Background game idler",
    ghost_running_desc: "● RUNNING (Idle)",
    steam_desc: "Game client",
    telegram_desc: "Messenger",
    chrome_desc: "Browser",
    taskmgr_name: "Task Manager",
    taskmgr_desc: "Windows processes",
    explorer_name: "File Explorer",
    explorer_desc: "Windows files",
    fs_heading: "PC File Manager",
    fs_pc_folders: "PC Folders",
    fs_root_folders: "Root Folders",
    fs_up: "Up",
    fs_upload_title: "Upload file from phone to PC",
    upload_btn: "Upload",
    loading_folders: "Loading folders...",
    telemetry_heading: "Hardware Telemetry",
    refresh_telemetry: "Refresh telemetry",
    cpu_label: "PROCESSOR (CPU)",
    cpu_cores_default: "— cores",
    cpu_cores_fmt: "{cores} cores",
    ram_label: "MEMORY (RAM)",
    ram_default: "0 / 0 GB",
    gpu_label: "GRAPHICS (GPU)",
    vram_default: "VRAM: 0 / 0 MB",
    gpu_not_found: "Not detected",
    gpu_unavailable: "GPU unavailable",
    disk_c_label: "DISK C: (NVMe SSD)",
    disk_d_label: "DISK D: (DATA)",
    disk_free_default: "Free 0 GB",
    disk_free_fmt: "Free {free} of {total} GB",
    ping_label: "NETWORK & PING (8.8.8.8)",
    ping_online: "Online",
    ping_detail_default: "Ping to Google DNS",
    ping_excellent: "Excellent",
    ping_normal: "Normal",
    ping_high: "High",
    battery_label: "LAPTOP BATTERY",
    battery_ac_default: "AC Power Connected",
    battery_ac_detail: "Plugged into AC outlet, power loss prevented",
    battery_on_battery: "Running on Battery",
    battery_on_battery_detail: "Warning: AC disconnected! Charge: {pct}%{mins}",
    mins_short: " (~{mins} min)",
    screen_preview_heading: "PC Screen (Live Preview)",
    download_snapshot: "Download screen snapshot",
    refresh_snapshot: "Refresh screen snapshot",
    snapshot_btn: "Snapshot",
    snapshot_placeholder: "Tap Snapshot to view your PC screen",
    active_window_heading: "Active window on display:",
    clipboard_heading: "PC Clipboard (Sync)",
    copy_clip_phone_title: "Copy PC clipboard text to phone",
    to_phone_btn: "To Phone",
    clip_placeholder: "Tap Refresh to read PC clipboard",
    clip_input_placeholder: "Text for PC clipboard...",
    paste_phone_title: "Paste from phone clipboard",
    from_phone_btn: "From Phone",
    send_btn: "Send",
    brightness_heading: "Laptop Screen Brightness",
    brightness_eco: "0% (Eco)",
    nav_chat: "Chat",
    nav_controls: "Controls",
    nav_apps: "Apps",
    nav_monitor: "Monitor",
    drawer_heading: "Conversation History",
    close_menu: "Close menu",
    new_conversation: "New Conversation",
    search_conversations: "Search conversations...",
    loading_conversations: "Loading conversations...",
    settings_title: "Connect to PC",
    settings_desc: "Enter local IP or Cloudflare URL:",
    settings_host_label: "Local IP or Cloudflare URL:",
    settings_host_placeholder: "192.168.1.100 or https://xxxx.trycloudflare.com",
    settings_port_label: "HTTP Port (for local IP):",
    cloud_url_label: "Cloudflare URL (sent via Telegram / Beacon):",
    paste_btn: "Paste",
    download_apk_btn: "Download latest PCRemote.apk",
    save_btn: "Save",
    screenshot_title: "Screenshot",
    zoom_out: "Zoom out",
    zoom_reset: "Reset zoom (100%)",
    zoom_in: "Zoom in",
    close_preview: "Close preview",
    zoom_hint: "Double-tap or pinch to zoom",
    // Dynamic JS strings
    toast_reconnected_cf: "Connection restored via Cloudflare!",
    toast_reconnected_lan: "Connection restored over local Wi-Fi!",
    to_terminal_btn: "To Terminal",
    toast_copied_clip: "Copied to clipboard!",
    toast_copy_failed: "Failed to copy",
    toast_pasted_terminal: "Inserted into PC terminal",
    toast_msg_copied: "Message copied to clipboard!",
    toast_code_copied: "Code copied to clipboard!",
    toast_invalid_img: "Invalid image format",
    toast_attach_image_hint: "Please attach an image (PNG, JPG, WEBP)",
    toast_screenshot_attached: "Screenshot attached!",
    toast_capturing_screen: "Capturing PC screen...",
    src_desktop: "PC Desktop",
    src_antigravity: "Antigravity Window",
    toast_screenshot_ready: "Screenshot ({src}) ready to send!",
    toast_screenshot_failed: "Failed to take screenshot: {err}",
    toast_capture_error: "Screen capture error: {err}",
    err_word: "error",
    toast_stopping_agent: "Stopping agent execution...",
    toast_agent_stopped: "Agent stopped!",
    toast_stop_failed: "Failed to stop: {err}",
    btn_not_found: "button not found",
    toast_stop_error: "Stop error: {err}",
    notif_task_done: "Task completed successfully!",
    toast_task_done: "Agent task finished!",
    voice_listening: "Listening... Speak into microphone",
    toast_voice_on: "Voice input enabled",
    toast_mic_denied: "Allow microphone access in app settings",
    toast_speech_err: "Recognition error: {err}",
    toast_voice_unsupported: "Voice input is not supported on this device",
    capturing_screen_label: "Capturing PC screen...",
    capture_failed_label: "Failed to capture screen",
    snapshot_error_label: "Error loading snapshot",
    edit_msg_placeholder: "Edit message text...",
    toast_text_empty: "Text cannot be empty",
    img_no_text: "Image without text",
    send_now_title: "Send now",
    edit_title: "Edit",
    delete_queue_title: "Remove from queue",
    toast_queue_deleted: "Message removed from queue",
    toast_queue_sent_now: "Message sent now!",
    toast_queue_updated: "Queued message updated",
    toast_action_error: "Error: {err}",
    action_failed: "action failed",
    toast_queue_error: "Queue error: {err}",
    screenshot_attached_badge: "Screenshot attached",
    copy_msg_title: "Copy message",
    toast_enter_msg_or_img: "Enter message text or attach a screenshot",
    queued_banner: "Added to Antigravity queue...",
    sent_banner: "Sent to Antigravity. Waiting for reply...",
    toast_queued_ok: "Message queued in Antigravity!",
    toast_sent_ok: "Prompt sent to IDE!",
    send_failed: "Failed to send",
    toast_conn_error: "Connection error: {err}",
    conn_timeout: "Connection timeout",
    yesterday_label: "Yesterday",
    new_conv_title: "New Conversation",
    conv_prefix: "Chat {id}",
    toast_pinned: "Conversation pinned",
    toast_unpinned: "Conversation unpinned",
    toast_pin_failed: "Failed to update pin status",
    agent_running_title: "Agent is running a task",
    running_badge: "Running",
    pin_label: "Pin",
    unpin_label: "Unpin",
    nothing_found: "Nothing found",
    no_saved_convs: "No saved conversations",
    pinned_section: "Pinned",
    other_results: "Other results",
    recent_section: "Recent",
    toast_switch_conv_err: "Failed to switch conversation",
    toast_new_conv_err: "Failed to create conversation",
    pc_online: "PC Online",
    offline_label: "Offline",
    gm_toast_auto: "Game Mode: AUTO (enables automatically when a game launches)",
    gm_toast_on: "Game Mode: ON (game protected from Alt-Tab and stutters)",
    gm_toast_off: "Game Mode: OFF (unrestricted controls)",
    gm_mode_updated: "Mode updated",
    gm_toast_err: "Failed to configure Game Mode",
    toast_done_action: "Done: {action}",
    gm_blocked_default: "Blocked by Game Mode",
    toast_pc_conn_err: "PC connection error",
    no_active_windows: "No active visible windows",
    focus_title: "Bring to front",
    focus_btn: "Focus",
    close_win_title: "Close window",
    toast_focused_win: "Focused: {title}",
    toast_closed_win: "Closed: {title}",
    windows_load_err: "Failed to load window list",
    pc_clip_empty: "(PC clipboard is empty)",
    toast_clip_read: "PC clipboard loaded",
    toast_clip_read_err: "Failed to read PC clipboard",
    toast_clip_sent: "Copied to PC clipboard!",
    toast_clip_send_err: "Failed to update PC clipboard",
    pc_screen_modal_title: "PC Screen",
    toast_refreshing_snapshot: "Refreshing screen snapshot...",
    pc_live_view_title: "PC Screen (Live View)",
    chat_screenshot_title: "Chat Screenshot",
    toast_telemetry_updated: "Telemetry updated",
    toast_wol_sent: "Magic Packet (WoL) sent to Wi-Fi and LAN! Waiting for PC...",
    toast_wol_apk_only: "WoL is available from the Android APK on the same Wi-Fi",
    toast_ide_restarting: "Restarting Antigravity IDE...",
    toast_ide_launching: "Launching Antigravity IDE on PC...",
    toast_ide_ready: "Antigravity is ready!",
    toast_ide_waiting: "Waiting for IDE to start...",
    toast_ide_launch_err: "IDE launch error: {err}",
    toast_searching_pc: "Searching for active PC address...",
    toast_connecting_cf: "Connecting via Cloudflare...",
    toast_paste_cf_settings: "Paste Cloudflare URL from Telegram in Settings",
    confirm_sleep: "WARNING: If you are traveling without the laptop, putting it to sleep will drop connectivity and remote wake over the internet without your home router will not work.\n\nPut PC to sleep?",
    confirm_shutdown: "Are you sure you want to SHUT DOWN the PC completely?\n\nOn the same Wi-Fi network you can wake it via WoL (if enabled in BIOS), but remotely over the internet a powered-off PC cannot wake.",
    toast_shutdown_5s: "Shutting down PC in 5s... Tap Cancel if you changed your mind!",
    confirm_restart: "Restart PC? Server and Antigravity will auto-restart and reconnect in 15-25 seconds.",
    toast_restarting_pc: "Restarting PC... Server and Antigravity will recover automatically.",
    toast_shutdown_cancelled: "Shutdown / restart cancelled!",
    toast_enter_url: "Enter URL or search query",
    toast_opening_url: "Opening on PC: {q}",
    toast_windows_updated: "Window list updated",
    toast_cf_pasted: "Cloudflare URL inserted!",
    toast_apk_downloading: "Downloading PCRemote.apk...",
    toast_settings_saved: "Settings saved. Checking connection...",
    cmd_starting: "Running command...",
    cmd_exit_code: "Code: {code}",
    error_label: "Error",
    unknown_error: "Unknown error",
    net_failure: "Network error",
    toast_output_copied: "Output copied to clipboard",
    gm_mouse_blocked: "Game Mode: mouse suppressed",
    gm_click_blocked: "Game Mode: click blocked",
    gm_type_blocked: "Game Mode: typing blocked",
    toast_typed_ok: "Text typed into PC window",
    toast_type_err: "Typing error: {err}",
    proc_load_err: "Failed to load processes",
    proc_meta_fmt: "PID: {pid} • RAM: {mem} MB • CPU: {cpu}%",
    kill_proc_btn: "End",
    confirm_kill_proc: "Terminate process {name} (PID: {pid})?",
    toast_proc_killed: "Process {name} terminated",
    kill_failed: "Failed to terminate",
    proc_fetch_fail: "Process loading failed",
    loading_files: "Loading files...",
    folder_read_err: "Failed to read folder",
    folder_empty: "Folder is empty",
    folder_word: "Folder",
    read_fail_fmt: "Read error: {err}",
    bytes_units: ["B", "KB", "MB", "GB"],
    toast_brightness: "Screen brightness: {level}%",
    toast_brightness_err: "Brightness error: {err}",
    delete_macro_title: "Delete macro",
    toast_macro_deleted: "Macro deleted",
    prompt_macro_name: "Macro button label (e.g. 'Run Tests'):",
    prompt_macro_text: "Prompt text for '{name}':",
    toast_macro_added: "Macro '{name}' added!",
    toast_awake_on: "Caffeine enabled: PC will stay awake!",
    toast_awake_off: "Caffeine disabled: standard Windows sleep",
    toast_awake_err: "Failed to toggle keep-awake mode",
    net_reconnecting: "Reconnecting network...",
    net_online_fmt: "Online · {profile}",
    net_offline_fmt: "Offline · {profile}",
    tunnel_running: "Tunnel active",
    tunnel_stopped: "Tunnel stopped",
    tunnel_restarts_fmt: "{txt} (restarts: {count})",
    vpn_active_hint: " · VPN active",
    wifi_none: "No Wi-Fi profiles found",
    wifi_current_fmt: "✓ {name} (current)",
    toast_net_updated: "Network status updated",
    toast_net_reconnecting: "Reconnecting internet and tunnel...",
    toast_net_reconnect_sent: "Reconnect request sent (connection resetting)",
    toast_select_wifi: "Select a Wi-Fi network from the list",
    toast_switching_wifi: "Switching Wi-Fi to {profile}...",
    toast_wifi_err: "Wi-Fi switch error: {err}",
    toast_tunnel_restarting: "Cloudflare restarting, new URL will be sent to Telegram",
    toast_tunnel_err: "Failed to restart tunnel",
    toast_guard_on: "Auto-Reconnect enabled (24/7)",
    toast_guard_off: "Auto-Reconnect paused",
    toast_guard_err: "Failed to toggle Network Guard",
    accounts_load_err: "Failed to load accounts: {err}",
    accounts_empty: "No saved accounts. Tap Sign in with Google.",
    account_active_badge: "● Active (IDE Quotas)",
    account_saved_badge: "Saved",
    switch_btn: "Switch",
    remove_from_list_title: "Remove from list",
    current_label: "Current",
    switching_label: "Switching...",
    toast_switching_auto: "Switching to {email}... Chat and task will resume automatically!",
    toast_switching_manual: "Account {email} selected! Restarting IDE...",
    launching_ide_label: "Starting IDE...",
    restarting_ide_label: "Restarting IDE...",
    waiting_cdp_label: "Waiting for IDE...",
    restoring_chat_label: "Opening chat...",
    continuing_task_label: "Resuming task...",
    toast_profile_active: "Profile {email} is active, work continues!",
    done_email_fmt: "Done: {email}",
    switch_failed: "Failed to switch",
    toast_net_err: "Network error: {err}",
    confirm_delete_profile: "Delete profile {email}?",
    toast_profile_deleted: "Profile {email} deleted.",
    server_conn_err: "Server connection error",
    toast_oauth_confirmed: "Google authorization confirmed! Saving account...",
    toast_account_added: "Account {email} added to Antigravity!",
    toast_auth_err: "Authorization error: {err}",
    save_failed: "failed to save",
    toast_save_err: "Save error: {err}",
    toast_oauth_browser: "Opening Google OAuth in external browser...",
    toast_oauth_url_err: "Failed to get OAuth URL",
    toast_opened_pc_auth: "Google sign-in page opened on PC!",
    open_failed: "failed to open",
    toast_ide_started: "Antigravity started!",
    confirm_restart_ide: "Restart Antigravity process on PC? Conversation will reopen automatically.",
    toast_restart_done: "Restart completed!",
    toast_restart_err: "Restart error: {err}",
    invalid_code: "Invalid code",
    logs_load_failed: "Failed to load logs.",
    logs_load_err: "Failed to fetch logs: {err}",
    toast_snapshot_fail: "Failed to capture screen snapshot",
    toast_snapshot_saved: "Screenshot saved",
    toast_snapshot_dl_err: "Snapshot download error: {err}",
    toast_opened_chrome: "Opened in Chrome: {url}",
    toast_url_err: "Failed to open URL",
    toast_file_too_large: "File is too large (max 25 MB)",
    toast_uploading_file: "Uploading file: {name}...",
    toast_file_saved_pc: "File saved on PC!",
    toast_file_save_err: "File save error: {err}",
    toast_upload_fail: "Upload to PC failed: {err}",
    toast_file_read_err: "Failed to read file on phone",
    toast_pc_clip_empty: "PC clipboard is empty",
    toast_copied_phone_clip: "Copied to phone clipboard!",
    toast_clip_unavailable: "Clipboard unavailable in this context",
    toast_copy_phone_err: "Failed to copy to phone",
    toast_pasted_from_phone: "Pasted from phone!",
    toast_phone_clip_empty: "Phone clipboard is empty",
    toast_allow_clip_perm: "Allow clipboard access in browser",
    unit_gb: "GB",
    unit_mb: "MB",
    default_macros: [
      { name: "Continue", prompt: "Continue executing the task autonomously" },
      { name: "Tests", prompt: "Run automated tests and verify the result" },
      { name: "Git commit", prompt: "Create a git commit and push to origin main" },
      { name: "Fix", prompt: "Fix the detected error and run tests" },
      { name: "Logs & errors", prompt: "Check recent errors and server logs" },
      { name: "Build APK", prompt: "Build the release APK and prepare a report" },
      { name: "Minimize windows", prompt: "Minimize all windows on the desktop" }
    ]
  },
  uk: {
    all_conversations: "Усі діалоги",
    open_conversations_menu: "Відкрити меню діалогів",
    game_mode_pill_title: "Ігровий режим активний: захист від Alt-Tab і фризів",
    game_label: "Гра",
    laptop_battery: "Батарея ноутбука",
    language_label: "Мова",
    toggle_theme: "Перемкнути світлу/темну тему",
    connection_settings: "Налаштування підключення",
    settings: "Налаштування",
    pc_offline_title: "ПК не відповідає на запити",
    pc_offline_desc: "Різні мережі Wi-Fi або ПК вимкнено",
    find_via_internet: "Знайти через інтернет",
    ide_closed_title: "Antigravity на ПК не запущено",
    ide_closed_desc: "Натисніть «Запустити» або надішліть повідомлення — IDE запуститься сама",
    launch_btn: "Запустити",
    open_conv_history: "Відкрити історію діалогів",
    conv_loading: "Діалог...",
    agent_status: "Статус агента",
    agent_action: "Дія...",
    agent_thinking: "Думає...",
    agent_thinking_detail: "Обмірковує відповідь...",
    agent_executing_detail: "Агент виконує завдання...",
    search_in_chat: "Пошук у переписці",
    create_new_chat: "Створити новий діалог",
    chat_search_placeholder: "Знайти в поточному діалозі...",
    empty_title: "Чим я можу допомогти?",
    empty_desc: "Надсилайте запити, керуйте комп'ютером або прикріплюйте скриншоти для аналізу.",
    agent_processing: "Агент обробляє запит...",
    stop_agent_title: "Зупинити виконання агента",
    stop_btn: "Стоп",
    queued_title: "У черзі",
    queued_subtitle: "Надішлються після відповіді",
    queued_collapsed: "Згорнуто ({short}) • Натисніть ▾",
    screenshot_word: "Скриншот",
    message_word: "Повідомлення",
    toggle_queue: "Згорнути/розгорнути чергу",
    toggle_queue_aria: "Згорнути або розгорнути чергу",
    add_macro_title: "Додати свій макрос",
    add_macro_btn: "Макрос",
    tap_fullscreen: "Натисніть для перегляду на весь екран",
    remove_screenshot: "Видалити скриншот",
    attachment_hint: "Натисніть, щоб відкрити на весь екран",
    attach_title: "Вибрати скриншот або фото",
    attach_aria: "Прикріпити",
    capture_pc_title: "Зробити знімок екрана ПК",
    capture_pc_aria: "Скриншот ПК",
    ask_antigravity: "Запитати Antigravity...",
    msg_to_queue: "Повідомлення в чергу...",
    voice_title: "Голосове введення (диктування)",
    voice_aria: "Диктування",
    send_message: "Надіслати повідомлення",
    add_to_queue: "Додати в чергу",
    send_aria: "Надіслати",
    game_mode_heading: "Ігровий режим (Не заважати грі)",
    gm_auto: "Авто",
    gm_always_on: "Завжди УВІМК",
    gm_off: "ВИМК",
    gm_shield_on: "ЗАХИСТ УВІМК",
    gm_desc_default: "Автозахист: гучність, музика, яскравість, термінал і чат із ШІ працюють тихо у фоні — без Alt+Tab, втрати фокуса, просадок FPS і випадкових натискань тачпада.",
    gm_desc_game: "Захист активний для {game}: чат із ШІ, гучність, музика й термінал працюють тихо без Alt+Tab і просадок FPS.",
    gm_desc_forced: "Примусовий захист активний: чат із ШІ, гучність і музика працюють без Alt+Tab, фокус вікон і тачпад приглушено.",
    quota_heading: "План і Ліміти Antigravity",
    refresh_quotas: "Оновити квоти",
    refresh_btn: "Оновити",
    loading_profile: "Завантаження профілю...",
    gemini_5h_label: "Gemini · 5-годинний ліміт",
    gemini_weekly_label: "Gemini · Тижневий ліміт",
    claude_gpt_label: "Claude & GPT · Квоти",
    quota_reset_5h_default: "Повне скидання через ~4 год 20 хв",
    quota_reset_weekly_default: "Повне скидання через ~4 дні",
    claude_available: "Вільно (повний доступ)",
    pct_remaining: "{pct}% залишок",
    accounts_heading: "Акаунти Antigravity (Квоти й Ліміти)",
    refresh_accounts: "Оновити список акаунтів",
    accounts_desc: "Закінчилися ліміти? Перемкніть акаунт в 1 клік або увійдіть із телефона — Antigravity на ПК одразу підхопить новий профіль без втрати даних.",
    loading_accounts: "Завантаження акаунтів...",
    auto_continue_switch: "Автоматично продовжувати діалог після зміни акаунта",
    sign_in_google: "Увійти в Google",
    sign_in_on_pc: "Вхід на ПК",
    launch_ide: "Запустити IDE",
    restart_ide: "Перезапустити IDE",
    manual_auth_toggle: "Ввести код авторизації вручну (якщо немає прямого редиректу)",
    paste_auth_code: "Вставте код (4/0A...)",
    ok_btn: "ОК",
    volume_heading: "Гучність системи",
    media_heading: "Керування медіа",
    prev_track: "Попередній трек",
    next_track: "Наступний трек",
    power_heading: "Живлення, Екран і Запуск",
    lock_pc: "Блок ПК",
    screen_off: "Екран вимк",
    sleep_pc: "Сон",
    wake_pc: "Увімкнути ПК (WoL)",
    shutdown_pc: "Вимкнути ПК",
    restart_pc: "Перезавантажити ПК",
    cancel_shutdown: "Скасувати вимк/ребут",
    launch_antigravity_ide: "Запустити Antigravity IDE",
    ide_active_label: "Antigravity активний (Фокус / Підняти)",
    ide_closed_label: "Запустити Antigravity IDE (Зараз закрито)",
    keep_awake_on: "Антисон (Caffeine): УВІМК",
    keep_awake_off: "Антисон (Caffeine): ВИМК",
    network_heading: "Мережа, Wi-Fi та Автореконект",
    refresh_network_title: "Оновити статус мережі та Wi-Fi профілі",
    status_btn: "Статус",
    checking_network: "Перевірка мережі...",
    tunnel_unknown: "Тунель: —",
    network_guard_default: "Network Guard: моніторинг 24/7 активний",
    reconnect_network: "Перепідключити інтернет (Wi-Fi + Тунель)",
    wifi_profile_aria: "Wi-Fi профіль на ПК",
    loading_wifi: "Завантаження Wi-Fi профілів...",
    switch_wifi: "Змінити Wi-Fi",
    restart_cloudflare: "Рестарт Cloudflare",
    autoguard_on: "Автореконект: УВІМК",
    autoguard_off: "Автореконект: ВИМК",
    trackpad_heading: "Віртуальний тачпад і миша ПК",
    trackpad_status: "Ведіть пальцем",
    force_input_game: "Дозволити мишу й введення поверх Ігрового режиму",
    trackpad_hint: "Ведіть пальцем для переміщення курсора миші",
    mouse_left: "Лівий клік",
    mouse_double: "2x Клік",
    mouse_right: "Правий клік",
    direct_type_placeholder: "Надрукувати текст в активне вікно...",
    type_btn: "Ввід",
    terminal_heading: "Термінал ноутбука (PowerShell)",
    running_status: "Виконується...",
    cmd_placeholder: "Команда: ipconfig, get-process, tasklist...",
    run_btn: "Запуск",
    cmd_output_label: "ВИВІД КОМАНДИ",
    copy_btn: "Копіювати",
    clear_btn: "Очистити",
    process_heading: "Диспетчер процесів (Топ за RAM)",
    refresh_processes: "Оновити процеси",
    loading_processes: "Завантаження процесів...",
    browser_heading: "Відкрити сайт або пошук на ПК",
    web_search_placeholder: "URL або пошуковий запит...",
    open_btn: "Відкрити",
    server_logs_heading: "Логи сервера (server.log)",
    refresh_logs: "Оновити журнал логів",
    server_logs_placeholder: "Натисніть «Оновити» для читання останніх логів сервера",
    hotkeys_heading: "Гарячі клавіші",
    hotkey_close_title: "Закрити активне вікно",
    hotkey_close: "Закрити",
    hotkey_minimize_title: "Згорнути всі вікна",
    hotkey_minimize: "Згорнути",
    hotkey_switch_title: "Перемкнути вікно",
    hotkey_window: "Вікно",
    hotkey_tab_title: "Закрити вкладку браузера",
    hotkey_tab: "Вкладка",
    hotkey_fullscreen_title: "Повний екран",
    hotkey_screen: "Екран",
    hotkey_refresh_title: "Оновити сторінку",
    cancel_btn: "Скасувати",
    enter_key: "Ввід",
    space_key: "Пробіл",
    active_windows_heading: "Активні вікна і процеси",
    refresh_windows_title: "Оновити список вікон",
    loading_windows: "Завантаження списку вікон...",
    steam_games_heading: "Ігри Steam",
    apps_system_heading: "Програми та система",
    ghost_idle_desc: "Фоновий idle ігор",
    ghost_running_desc: "● ПРАЦЮЄ (Idle)",
    steam_desc: "Ігровий клієнт",
    telegram_desc: "Месенджер",
    chrome_desc: "Браузер",
    taskmgr_name: "Диспетчер завдань",
    taskmgr_desc: "Процеси Windows",
    explorer_name: "Провідник",
    explorer_desc: "Файли Windows",
    fs_heading: "Файловий менеджер ноутбука",
    fs_pc_folders: "Теки ПК",
    fs_root_folders: "Кореневі теки",
    fs_up: "Вгору",
    fs_upload_title: "Завантажити файл із телефона на ПК",
    upload_btn: "Завантажити",
    loading_folders: "Завантаження тек...",
    telemetry_heading: "Апаратна телеметрія",
    refresh_telemetry: "Оновити телеметрію",
    cpu_label: "ПРОЦЕСОР (CPU)",
    cpu_cores_default: "— ядер",
    cpu_cores_fmt: "{cores} ядер",
    ram_label: "ОЗП (RAM)",
    ram_default: "0 / 0 ГБ",
    gpu_label: "ВІДЕОКАРТА (GPU)",
    vram_default: "VRAM: 0 / 0 МБ",
    gpu_not_found: "Не виявлено",
    gpu_unavailable: "GPU недоступний",
    disk_c_label: "ДИСК C: (NVMe SSD)",
    disk_d_label: "ДИСК D: (ДАНІ)",
    disk_free_default: "Вільно 0 ГБ",
    disk_free_fmt: "Вільно {free} з {total} ГБ",
    ping_label: "МЕРЕЖА ТА ПІНГ (8.8.8.8)",
    ping_online: "Онлайн",
    ping_detail_default: "Пінг до серверів Google",
    ping_excellent: "Відмінний",
    ping_normal: "Нормальний",
    ping_high: "Високий",
    battery_label: "АКУМУЛЯТОР НОУТБУКА",
    battery_ac_default: "Підключено до мережі 220V",
    battery_ac_detail: "Живлення від розетки, вимкнення виключено",
    battery_on_battery: "Робота від батареї (АКБ)",
    battery_on_battery_detail: "Увага: живлення відключено! Заряд: {pct}%{mins}",
    mins_short: " (~{mins} хв)",
    screen_preview_heading: "Екран ПК (Live Preview)",
    download_snapshot: "Завантажити знімок екрана",
    refresh_snapshot: "Оновити знімок екрана",
    snapshot_btn: "Знімок",
    snapshot_placeholder: "Натисніть «Знімок», щоб побачити екран ПК",
    active_window_heading: "Активне вікно на моніторі:",
    clipboard_heading: "Буфер обміну ПК (Синхронізація)",
    copy_clip_phone_title: "Скопіювати текст буфера ПК на телефон",
    to_phone_btn: "На телефон",
    clip_placeholder: "Натисніть «Оновити» для читання буфера ПК",
    clip_input_placeholder: "Текст для буфера ПК...",
    paste_phone_title: "Вставити з буфера телефона",
    from_phone_btn: "З тел.",
    send_btn: "Надіслати",
    brightness_heading: "Яскравість екрана ноутбука",
    brightness_eco: "0% (Еко)",
    nav_chat: "Чат",
    nav_controls: "Пульт",
    nav_apps: "Запуск",
    nav_monitor: "Монітор",
    drawer_heading: "Історія діалогів",
    close_menu: "Закрити меню",
    new_conversation: "Новий діалог",
    search_conversations: "Пошук по діалогах...",
    loading_conversations: "Завантаження діалогів...",
    settings_title: "Підключення до ПК",
    settings_desc: "Вкажіть локальний IP або Cloudflare URL:",
    settings_host_label: "Локальний IP або Cloudflare URL:",
    settings_host_placeholder: "192.168.1.100 або https://xxxx.trycloudflare.com",
    settings_port_label: "Порт HTTP (для локального IP):",
    cloud_url_label: "Cloudflare URL (надходить у Telegram / Beacon):",
    paste_btn: "Вставити",
    download_apk_btn: "Завантажити свіжий PCRemote.apk",
    save_btn: "Зберегти",
    screenshot_title: "Знімок екрана",
    zoom_out: "Зменшити",
    zoom_reset: "Скинути масштаб (100%)",
    zoom_in: "Збільшити",
    close_preview: "Закрити перегляд",
    zoom_hint: "Подвійний тап або зведення пальців для зуму",
    // Dynamic JS strings
    toast_reconnected_cf: "Зв'язок відновлено через Cloudflare!",
    toast_reconnected_lan: "Зв'язок відновлено через локальний Wi-Fi!",
    to_terminal_btn: "У термінал",
    toast_copied_clip: "Скопійовано в буфер!",
    toast_copy_failed: "Не вдалося скопіювати",
    toast_pasted_terminal: "Вставлено в термінал ноутбука",
    toast_msg_copied: "Повідомлення скопійовано в буфер!",
    toast_code_copied: "Код скопійовано в буфер!",
    toast_invalid_img: "Некоректний формат зображення",
    toast_attach_image_hint: "Будь ласка, прикріпіть зображення (PNG, JPG, WEBP)",
    toast_screenshot_attached: "Скриншот прикріплено!",
    toast_capturing_screen: "Роблю знімок екрана ПК...",
    src_desktop: "Робочий стіл ПК",
    src_antigravity: "Вікно Antigravity",
    toast_screenshot_ready: "Скриншот ({src}) готовий до надсилання!",
    toast_screenshot_failed: "Не вдалося зробити скриншот: {err}",
    toast_capture_error: "Помилка захоплення екрана: {err}",
    err_word: "помилка",
    toast_stopping_agent: "Зупинка виконання агента...",
    toast_agent_stopped: "Агента успішно зупинено!",
    toast_stop_failed: "Не вдалося зупинити: {err}",
    btn_not_found: "кнопку не знайдено",
    toast_stop_error: "Помилка зупинки: {err}",
    notif_task_done: "Завдання успішно виконано!",
    toast_task_done: "Завдання агента завершено!",
    voice_listening: "Слухаю... Говоріть у мікрофон",
    toast_voice_on: "Голосове введення увімкнено",
    toast_mic_denied: "Дозвольте доступ до мікрофона в налаштуваннях застосунку",
    toast_speech_err: "Помилка розпізнавання: {err}",
    toast_voice_unsupported: "Голосове введення не підтримується на цьому пристрої",
    capturing_screen_label: "Захоплення екрана ПК...",
    capture_failed_label: "Не вдалося захопити екран",
    snapshot_error_label: "Помилка отримання знімка",
    edit_msg_placeholder: "Змінити текст повідомлення...",
    toast_text_empty: "Текст не може бути порожнім",
    img_no_text: "Зображення без тексту",
    send_now_title: "Надіслати зараз",
    edit_title: "Змінити",
    delete_queue_title: "Видалити з черги",
    toast_queue_deleted: "Повідомлення видалено з черги",
    toast_queue_sent_now: "Повідомлення надіслано зараз!",
    toast_queue_updated: "Повідомлення в черзі оновлено",
    toast_action_error: "Помилка: {err}",
    action_failed: "не вдалося виконати дію",
    toast_queue_error: "Помилка черги: {err}",
    screenshot_attached_badge: "Скриншот прикріплено",
    copy_msg_title: "Скопіювати повідомлення",
    toast_enter_msg_or_img: "Введіть текст повідомлення або прикріпіть скриншот",
    queued_banner: "Додано в чергу Antigravity...",
    sent_banner: "Передано в Antigravity. Очікування відповіді...",
    toast_queued_ok: "Повідомлення в черзі Antigravity!",
    toast_sent_ok: "Запит надіслано в IDE!",
    send_failed: "Не вдалося надіслати",
    toast_conn_error: "Помилка зв'язку: {err}",
    conn_timeout: "Таймаут з'єднання",
    yesterday_label: "Вчора",
    new_conv_title: "Новий діалог",
    conv_prefix: "Діалог {id}",
    toast_pinned: "Діалог закріплено",
    toast_unpinned: "Діалог відкріплено",
    toast_pin_failed: "Не вдалося змінити статус закріплення",
    agent_running_title: "Агент виконує завдання",
    running_badge: "Працює",
    pin_label: "Закріпити",
    unpin_label: "Відкріпити",
    nothing_found: "Нічого не знайдено",
    no_saved_convs: "Немає збережених діалогів",
    pinned_section: "Закріплені",
    other_results: "Інші результати",
    recent_section: "Нещодавні",
    toast_switch_conv_err: "Помилка перемикання діалогу",
    toast_new_conv_err: "Помилка створення чату",
    pc_online: "ПК онлайн",
    offline_label: "Офлайн",
    gm_toast_auto: "Ігровий режим: АВТО (увімкнеться сам при запуску гри)",
    gm_toast_on: "Ігровий режим: УВІМК (гру захищено від Alt-Tab і фризів)",
    gm_toast_off: "Ігровий режим: ВИМК (усі дії без обмежень)",
    gm_mode_updated: "Режим оновлено",
    gm_toast_err: "Помилка налаштування Ігрового режиму",
    toast_done_action: "Виконано: {action}",
    gm_blocked_default: "Заблоковано Ігровим режимом",
    toast_pc_conn_err: "Помилка зв'язку з ПК",
    no_active_windows: "Немає активних видимих вікон",
    focus_title: "Вивести на екран",
    focus_btn: "Фокус",
    close_win_title: "Закрити вікно",
    toast_focused_win: "Фокус: {title}",
    toast_closed_win: "Закрито: {title}",
    windows_load_err: "Помилка отримання списку вікон",
    pc_clip_empty: "(Буфер обміну ПК порожній)",
    toast_clip_read: "Буфер ПК прочитано",
    toast_clip_read_err: "Не вдалося прочитати буфер ПК",
    toast_clip_sent: "Скопійовано в буфер ПК!",
    toast_clip_send_err: "Помилка надсилання в буфер ПК",
    pc_screen_modal_title: "Знімок екрана ПК",
    toast_refreshing_snapshot: "Оновлення знімка екрана...",
    pc_live_view_title: "Екран ПК (Live View)",
    chat_screenshot_title: "Скриншот у чаті",
    toast_telemetry_updated: "Телеметрію оновлено",
    toast_wol_sent: "Magic Packet (WoL) надіслано на Wi-Fi і LAN! Чекаємо ПК...",
    toast_wol_apk_only: "WoL доступний з Android APK в одній мережі Wi-Fi",
    toast_ide_restarting: "Перезапускаємо Antigravity IDE...",
    toast_ide_launching: "Запускаємо Antigravity IDE на ПК...",
    toast_ide_ready: "Antigravity готовий до роботи!",
    toast_ide_waiting: "Очікування запуску IDE...",
    toast_ide_launch_err: "Помилка запуску IDE: {err}",
    toast_searching_pc: "Шукаю активну адресу ПК...",
    toast_connecting_cf: "Підключаюся через Cloudflare...",
    toast_paste_cf_settings: "Вставте Cloudflare URL із Telegram у Налаштуваннях",
    confirm_sleep: "УВАГА: Якщо ви їдете без ноутбука, у режимі сну зв'язок із ПК зникне, а розбудити його віддалено через інтернет без домашнього роутера буде неможливо.\n\nПеревести ПК у сон?",
    confirm_shutdown: "Точно ПОВНІСТЮ ВИМКНУТИ комп'ютер?\n\nВ одній мережі Wi-Fi його можна розбудити кнопкою WoL (якщо увімкнено в BIOS), але віддалено через інтернет вимкнений ПК не увімкнеться.",
    toast_shutdown_5s: "Вимкнення ПК через 5 сек... Натисніть «Скасувати», якщо передумали!",
    confirm_restart: "Перезавантажити ПК? Сервер і Antigravity перезапустяться автоматично та відновлять зв'язок за 15-25 секунд.",
    toast_restarting_pc: "Перезавантаження ПК... Сервер і Antigravity відновляться самі.",
    toast_shutdown_cancelled: "Вимкнення / перезавантаження скасовано!",
    toast_enter_url: "Введіть URL або пошуковий запит",
    toast_opening_url: "Відкриваю на ПК: {q}",
    toast_windows_updated: "Список вікон оновлено",
    toast_cf_pasted: "Cloudflare URL вставлено в поле!",
    toast_apk_downloading: "Завантаження PCRemote.apk почалося!",
    toast_settings_saved: "Налаштування збережено. Перевірка зв'язку...",
    cmd_starting: "Запуск команди...",
    cmd_exit_code: "Код: {code}",
    error_label: "Помилка",
    unknown_error: "Невідома помилка",
    net_failure: "Збій мережі",
    toast_output_copied: "Вивід скопійовано в буфер",
    gm_mouse_blocked: "Ігровий режим: мишу приглушено",
    gm_click_blocked: "Ігровий режим: клік заблоковано",
    gm_type_blocked: "Ігровий режим: введення тексту заблоковано",
    toast_typed_ok: "Текст надруковано у вікно ПК",
    toast_type_err: "Помилка введення: {err}",
    proc_load_err: "Помилка отримання процесів",
    proc_meta_fmt: "PID: {pid} • RAM: {mem} МБ • CPU: {cpu}%",
    kill_proc_btn: "Завершити",
    confirm_kill_proc: "Завершити процес {name} (PID: {pid})?",
    toast_proc_killed: "Процес {name} завершено",
    kill_failed: "Не вдалося завершити",
    proc_fetch_fail: "Збій завантаження процесів",
    loading_files: "Завантаження файлів...",
    folder_read_err: "Помилка читання теки",
    folder_empty: "Тека порожня",
    folder_word: "Тека",
    read_fail_fmt: "Збій читання: {err}",
    bytes_units: ["Б", "КБ", "МБ", "ГБ"],
    toast_brightness: "Яскравість екрана: {level}%",
    toast_brightness_err: "Помилка зміни яскравості: {err}",
    delete_macro_title: "Видалити макрос",
    toast_macro_deleted: "Макрос видалено",
    prompt_macro_name: "Назва кнопки макроса (наприклад, 'Тести'):",
    prompt_macro_text: "Текст промпта для '{name}':",
    toast_macro_added: "Макрос '{name}' додано!",
    toast_awake_on: "Антисон увімкнено: ПК не засне!",
    toast_awake_off: "Антисон вимкнено: стандартний сон Windows",
    toast_awake_err: "Помилка перемикання режиму сну",
    net_reconnecting: "Перепідключення мережі...",
    net_online_fmt: "Інтернет ОК · {profile}",
    net_offline_fmt: "Немає інтернету · {profile}",
    tunnel_running: "Тунель активний",
    tunnel_stopped: "Тунель зупинено",
    tunnel_restarts_fmt: "{txt} (рестартів: {count})",
    vpn_active_hint: " · VPN активний",
    wifi_none: "Wi-Fi профілі не знайдено",
    wifi_current_fmt: "✓ {name} (поточна)",
    toast_net_updated: "Статус мережі оновлено",
    toast_net_reconnecting: "Перепідключаю інтернет і тунель...",
    toast_net_reconnect_sent: "Запит на реконект надіслано (зв'язок скидається)",
    toast_select_wifi: "Виберіть Wi-Fi мережу зі списку",
    toast_switching_wifi: "Перемикаю Wi-Fi на {profile}...",
    toast_wifi_err: "Помилка зміни Wi-Fi: {err}",
    toast_tunnel_restarting: "Cloudflare перезапускається, нове посилання надійде в TG",
    toast_tunnel_err: "Помилка перезапуску тунелю",
    toast_guard_on: "Автореконект увімкнено (24/7)",
    toast_guard_off: "Автореконект поставлено на паузу",
    toast_guard_err: "Помилка перемикання Network Guard",
    accounts_load_err: "Не вдалося завантажити акаунти: {err}",
    accounts_empty: "Немає збережених акаунтів. Натисніть «Увійти в Google».",
    account_active_badge: "● Активний (Квоти IDE)",
    account_saved_badge: "Збережено",
    switch_btn: "Перемкнути",
    remove_from_list_title: "Видалити зі списку",
    current_label: "Поточний",
    switching_label: "Перемикання...",
    toast_switching_auto: "Перемикаємо на {email}... Діалог і завдання підхопляться самі!",
    toast_switching_manual: "Акаунт {email} вибрано! Перезапускаємо IDE...",
    launching_ide_label: "Запуск IDE...",
    restarting_ide_label: "Рестарт IDE...",
    waiting_cdp_label: "Чекаємо IDE...",
    restoring_chat_label: "Відкриваємо чат...",
    continuing_task_label: "Запускаємо завдання...",
    toast_profile_active: "Профіль {email} активний, робота триває!",
    done_email_fmt: "Готово: {email}",
    switch_failed: "Не вдалося перемкнути",
    toast_net_err: "Помилка мережі: {err}",
    confirm_delete_profile: "Видалити профіль {email}?",
    toast_profile_deleted: "Профіль {email} видалено.",
    server_conn_err: "Помилка підключення до сервера",
    toast_oauth_confirmed: "Авторизацію в Google підтверджено! Зберігаємо акаунт...",
    toast_account_added: "Акаунт {email} успішно додано в Antigravity!",
    toast_auth_err: "Помилка авторизації: {err}",
    save_failed: "не вдалося зберегти",
    toast_save_err: "Помилка збереження: {err}",
    toast_oauth_browser: "Відкриваємо Google OAuth у зовнішньому браузері...",
    toast_oauth_url_err: "Не вдалося отримати OAuth URL",
    toast_opened_pc_auth: "Сторінку входу в Google відкрито на ПК!",
    open_failed: "не вдалося відкрити",
    toast_ide_started: "Antigravity запущено!",
    confirm_restart_ide: "Перезапустити процес Antigravity на ПК? Діалог автоматично відкриється знову.",
    toast_restart_done: "Перезапуск завершено!",
    toast_restart_err: "Помилка перезапуску: {err}",
    invalid_code: "Невірний код",
    logs_load_failed: "Не вдалося завантажити логи.",
    logs_load_err: "Помилка отримання логів: {err}",
    toast_snapshot_fail: "Не вдалося отримати знімок екрана",
    toast_snapshot_saved: "Скриншот збережено",
    toast_snapshot_dl_err: "Помилка завантаження знімка: {err}",
    toast_opened_chrome: "Відкрито в Chrome: {url}",
    toast_url_err: "Помилка запуску URL",
    toast_file_too_large: "Файл завеликий (макс 25 МБ)",
    toast_uploading_file: "Завантаження файлу: {name}...",
    toast_file_saved_pc: "Файл успішно збережено на ПК!",
    toast_file_save_err: "Помилка збереження файлу: {err}",
    toast_upload_fail: "Збій завантаження на ПК: {err}",
    toast_file_read_err: "Помилка читання файлу на телефоні",
    toast_pc_clip_empty: "Буфер ПК порожній",
    toast_copied_phone_clip: "Текст скопійовано в буфер телефона!",
    toast_clip_unavailable: "Буфер недоступний у цьому контексті",
    toast_copy_phone_err: "Не вдалося скопіювати на телефон",
    toast_pasted_from_phone: "Вставлено з телефона!",
    toast_phone_clip_empty: "Буфер телефона порожній",
    toast_allow_clip_perm: "Дозвольте доступ до буфера в браузері",
    unit_gb: "ГБ",
    unit_mb: "МБ",
    default_macros: [
      { name: "Продовжуй", prompt: "Продовжуй виконання завдання автономно" },
      { name: "Тести", prompt: "Запусти автоматичні тести та перевір результат" },
      { name: "Git commit", prompt: "Зроби git commit та запуш в origin main" },
      { name: "Виправ", prompt: "Виправ знайдену помилку та протестуй" },
      { name: "Логи й помилки", prompt: "Перевір останні помилки та логи сервера" },
      { name: "Збірка APK", prompt: "Збери релізний APK та підготуй звіт" },
      { name: "Згорни вікна", prompt: "Згорни всі вікна на робочому столі" }
    ]
  }
};

function normalizeLang(raw) {
  return SUPPORTED_LANGS.includes(raw) ? raw : "en";
}

function getCurrentLang() {
  try {
    return normalizeLang(localStorage.getItem(LANG_STORAGE_KEY));
  } catch (e) {
    return "en";
  }
}

let currentLang = getCurrentLang();

function t(key, vars = null) {
  const dict = I18N[currentLang] || I18N.en;
  let val = dict[key];
  if (val === undefined) val = I18N.en[key];
  if (val === undefined) return key;
  if (typeof val === "string" && vars) {
    for (const [k, v] of Object.entries(vars)) {
      val = val.replaceAll(`{${k}}`, String(v));
    }
  }
  return val;
}

function applyTheme(theme) {
  const normalized = theme === "light" ? "light" : "dark";
  try {
    localStorage.setItem(THEME_STORAGE_KEY, normalized);
  } catch (e) {}
  document.documentElement.dataset.theme = normalized;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute("content", normalized === "light" ? "#FFFFFF" : "#09090b");
  const sun = document.getElementById("themeIconSun");
  const moon = document.getElementById("themeIconMoon");
  if (sun && moon) {
    sun.style.display = normalized === "light" ? "block" : "none";
    moon.style.display = normalized === "light" ? "none" : "block";
  }
}

function applyLanguage(lang) {
  currentLang = normalizeLang(lang);
  try {
    localStorage.setItem(LANG_STORAGE_KEY, currentLang);
  } catch (e) {}
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-lang-btn]").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-lang-btn") === currentLang);
  });

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key) el.setAttribute("placeholder", t(key));
  });
  document.querySelectorAll("[data-i18n-title]").forEach(el => {
    const key = el.getAttribute("data-i18n-title");
    if (key) el.setAttribute("title", t(key));
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => {
    const key = el.getAttribute("data-i18n-aria");
    if (key) el.setAttribute("aria-label", t(key));
  });

  if (typeof speechRecognizer !== "undefined" && speechRecognizer) {
    speechRecognizer.lang = currentLang === "uk" ? "uk-UA" : "en-US";
  }
  if (typeof renderCustomMacros === "function") renderCustomMacros();
  if (typeof updateActiveConvTitle === "function") updateActiveConvTitle(currentConvId);
  if (typeof updateKeepAwakeUI === "function") updateKeepAwakeUI(isKeepAwakeActive);
  if (typeof updateAutoGuardUI === "function") updateAutoGuardUI(isNetworkAutoGuardActive);
  if (typeof updateSendButtonState === "function") updateSendButtonState();
  if (typeof renderQueuedMessages === "function") renderQueuedMessages(true);
  if (typeof renderDrawerList === "function") {
    const searchInput = document.getElementById("drawerSearchInput");
    renderDrawerList(searchInput ? searchInput.value : "");
  }
  if (typeof lastMessageCount !== "undefined" && lastMessageCount > 0 && typeof fetchChat === "function") {
    isSwitchingConv = true;
    fetchChat(false).finally(() => { isSwitchingConv = false; });
  }
}

function initLanguageAndTheme() {
  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "dark";
  } catch (e) {}
  applyTheme(savedTheme);
  applyLanguage(getCurrentLang());

  document.querySelectorAll("[data-lang-btn]").forEach(btn => {
    btn.addEventListener("click", () => {
      haptic(15);
      applyLanguage(btn.getAttribute("data-lang-btn"));
    });
  });

  const btnTheme = document.getElementById("btnThemeToggle");
  if (btnTheme) {
    btnTheme.addEventListener("click", () => {
      haptic(15);
      const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      applyTheme(next);
    });
  }
}

// Global Configuration & State (placeholders below are injected in-memory only during APK build)
const BUNDLED_CLOUD_URL = "__PC_REMOTE_BUNDLED_CLOUD_URL__";
const BUNDLED_BEACON_API_URL = "__PC_REMOTE_BEACON_API_URL__";
const BUNDLED_BEACON_RAW_URL = "__PC_REMOTE_BEACON_RAW_URL__";

function getBundledCloudUrl() {
  return BUNDLED_CLOUD_URL.startsWith("__PC_REMOTE_") ? "" : BUNDLED_CLOUD_URL.trim().replace(/\/+$/, "");
}

function getBeaconApiUrl() {
  return BUNDLED_BEACON_API_URL.startsWith("__PC_REMOTE_") ? "" : BUNDLED_BEACON_API_URL.trim();
}

function getBeaconRawUrl() {
  return BUNDLED_BEACON_RAW_URL.startsWith("__PC_REMOTE_") ? "" : BUNDLED_BEACON_RAW_URL.trim();
}

let config = {
  host: localStorage.getItem("pc_remote_host") || ((window.location.hostname && window.location.hostname !== "pcremote.local" && window.location.origin && window.location.origin !== "null") ? window.location.origin : (getBundledCloudUrl() || "10.0.0.85")),
  port: localStorage.getItem("pc_remote_port") || (window.location.port ? window.location.port : "8765"),
  mac: localStorage.getItem("pc_remote_mac") || "A8-3B-76-76-20-8F"
};

let isConnected = false;
let activeTab = "tabAntigravity";
let currentConvId = localStorage.getItem("pc_remote_active_conv_id") || "";
let allConversations = [];
let lastMessageCount = 0;
let isSwitchingConv = false;
let isSendingPrompt = false;
let currentAgentStatus = "idle";
let userIsAwaitingResponse = false;
let lastConvSyncTs = 0;

// Antigravity-style Queued Messages state
let queuedMessages = [];
let optimisticQueuedItems = [];
let queueExpandedOverride = null;
let prevQueueCount = 0;
let editingQueueIndex = null;
let lastQueueRenderKey = "";

// Active screenshot attachment
let currentAttachedImage = null; // Base64 dataURL
let currentAttachedFileName = "";

let chatPollTimer = null;
let statusPollTimer = null;
let cloudUrl = localStorage.getItem("pc_remote_cloud_url") || getBundledCloudUrl();
let lastBeaconFetchTs = 0;
let beaconDiscoveryInFlight = null;

function isValidTunnelUrl(raw) {
  const clean = (raw || "").trim().replace(/\/+$/, "");
  return (clean.startsWith("https://") && clean.includes("trycloudflare.com") && !clean.includes("api.trycloudflare.com")) ? clean : "";
}

function applyConnectionConfig() {
  try {
    try { localStorage.removeItem("pc_remote_token"); } catch (e) {}

    // 1. If a newly built APK brings a newer bundled tunnel URL, auto-migrate stale trycloudflare hosts
    const bundledUrl = getBundledCloudUrl();
    const lastBundled = localStorage.getItem("pc_remote_bundled_cloud_url") || "";
    if (bundledUrl && bundledUrl !== lastBundled) {
      localStorage.setItem("pc_remote_bundled_cloud_url", bundledUrl);
      cloudUrl = bundledUrl;
      localStorage.setItem("pc_remote_cloud_url", bundledUrl);
      if (!config.host || config.host === "10.0.0.85" || config.host.includes("trycloudflare.com")) {
        config.host = bundledUrl;
        localStorage.setItem("pc_remote_host", bundledUrl);
      }
    }

    // 2. If running directly from server web URL (LAN IP or trycloudflare.com), always target this origin
    const loc = window.location;
    if (loc && loc.hostname && loc.hostname !== "pcremote.local" && loc.origin && loc.origin !== "null") {
      config.host = loc.origin;
      localStorage.setItem("pc_remote_host", loc.origin);
      if (loc.origin.includes("trycloudflare.com")) {
        cloudUrl = loc.origin;
        localStorage.setItem("pc_remote_cloud_url", loc.origin);
      }
    }

    // 3. Support optional #host=... override from quick links
    const rawHash = (loc && loc.hash) ? loc.hash.replace(/^#/, "") : "";
    if (rawHash) {
      const params = new URLSearchParams(rawHash);
      const hashHost = (params.get("host") || "").trim();
      if (hashHost) {
        config.host = hashHost;
        localStorage.setItem("pc_remote_host", hashHost);
      }
      if (hashHost && window.history && typeof window.history.replaceState === "function") {
        window.history.replaceState(null, "", loc.pathname + loc.search);
      }
    }
  } catch (e) {}
}

// Auto-Discovery of Live Cloudflare Tunnel URL from Private Secret Gist Beacon (fallback to cache/bundled)
async function _fetchRemoteBeaconUrl() {
  const apiUrl = getBeaconApiUrl();
  const rawUrl = getBeaconRawUrl();
  if (!apiUrl && !rawUrl) return "";

  const fetchWithTimeout = async (url, headers = {}) => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 4500);
    try {
      return await fetch(url, { cache: "no-store", headers, signal: ctrl.signal });
    } finally {
      clearTimeout(timer);
    }
  };

  if (apiUrl) {
    try {
      const res = await fetchWithTimeout(`${apiUrl}?t=${Date.now()}`, { "Accept": "application/vnd.github+json" });
      if (res.ok) {
        const data = await res.json();
        const content = data?.files?.["tunnel_url.txt"]?.content || "";
        const valid = isValidTunnelUrl(content);
        if (valid) return valid;
      }
    } catch (e) {}
  }

  if (rawUrl) {
    try {
      const res = await fetchWithTimeout(`${rawUrl}?t=${Date.now()}`);
      if (res.ok) {
        const txt = await res.text();
        const valid = isValidTunnelUrl(txt);
        if (valid) return valid;
      }
    } catch (e) {}
  }
  return "";
}

async function discoverCloudUrl(force = false, refreshRemote = false) {
  let discovered = "";

  if (refreshRemote && (getBeaconApiUrl() || getBeaconRawUrl())) {
    const now = Date.now();
    if (beaconDiscoveryInFlight) {
      discovered = await beaconDiscoveryInFlight;
    } else if (force || (now - lastBeaconFetchTs > 5000)) {
      lastBeaconFetchTs = now;
      beaconDiscoveryInFlight = _fetchRemoteBeaconUrl().finally(() => { beaconDiscoveryInFlight = null; });
      discovered = await beaconDiscoveryInFlight;
    }
  }

  const candidates = [
    discovered,
    cloudUrl,
    localStorage.getItem("pc_remote_cloud_url") || "",
    getBundledCloudUrl()
  ];
  for (const raw of candidates) {
    const valid = isValidTunnelUrl(raw);
    if (valid) {
      cloudUrl = valid;
      localStorage.setItem("pc_remote_cloud_url", valid);
      const disp = document.getElementById("cloudUrlDisplay");
      if (disp) disp.value = valid;
      const shouldAutoMigrate = force || !config.host || (config.host.includes("trycloudflare.com") && config.host !== valid);
      if (shouldAutoMigrate) {
        if (config.host !== valid) {
          config.host = valid;
          localStorage.setItem("pc_remote_host", valid);
        }
      }
      return valid;
    }
  }
  return "";
}

// Helpers: Intelligent URL Resolver (LAN IP vs Global Cloudflare Tunnel)
function getApiUrl(path) {
  let host = (config.host || "").trim();
  
  if (host.startsWith("http://") || host.startsWith("https://")) {
    const clean = host.replace(/\/+$/, "");
    if (clean.includes("trycloudflare.com") || clean.includes("ngrok") || clean.includes("loca.lt")) {
      return `${clean}${path}`;
    }
    if (config.port && config.port !== "80" && config.port !== "443" && !clean.includes(":")) {
      return `${clean}:${config.port}${path}`;
    }
    return `${clean}${path}`;
  }

  if (host.includes("trycloudflare.com") || host.includes("ngrok") || host.includes("loca.lt")) {
    return `https://${host}${path}`;
  }

  const port = config.port ? `:${config.port}` : ":8765";
  return `http://${host}${port}${path}`;
}

// Haptic feedback via native Android Bridge or browser vibration API
function haptic(ms = 20) {
  try {
    if (window.AndroidBridge && typeof window.AndroidBridge.vibrate === "function") {
      window.AndroidBridge.vibrate(ms);
    } else if (navigator.vibrate) {
      navigator.vibrate(ms);
    }
  } catch (e) {}
}

// Sleek, Non-Intrusive Floating Toast Notification
let activeToastTimer = null;
function showToast(message, duration = 2000) {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  container.innerHTML = "";
  if (activeToastTimer) clearTimeout(activeToastTimer);

  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = message;
  container.appendChild(t);

  requestAnimationFrame(() => {
    t.classList.add("show");
  });

  activeToastTimer = setTimeout(() => {
    t.classList.remove("show");
    setTimeout(() => t.remove(), 250);
  }, duration);
}

function openSettingsModal() {
  const modal = document.getElementById("settingsModal");
  const hostInput = document.getElementById("serverHostInput");
  const portInput = document.getElementById("serverPortInput");
  if (!modal) return;
  if (hostInput) hostInput.value = config.host;
  if (portInput) portInput.value = config.port;
  const box = document.getElementById("cloudTunnelInfoBox");
  const disp = document.getElementById("cloudUrlDisplay");
  const bestCloud = cloudUrl || getBundledCloudUrl();
  if (box && disp && bestCloud) {
    box.style.display = "block";
    disp.value = bestCloud;
  }
  modal.classList.add("active");
}

// Generic Fetch Wrapper with Safe Offline Cloudflare Beacon + LAN Fallback
async function apiCall(path, method = "GET", body = null) {
  const url = getApiUrl(path);
  const opts = {
    method,
    headers: { "Content-Type": "application/json" }
  };
  if (body) {
    opts.body = JSON.stringify(body);
  }

  const isLocalHost = !config.host.includes("trycloudflare.com");
  let timeoutMs = isLocalHost ? 3000 : 12000;
  if (path.includes("/send") || path.includes("/screenshot")) {
    timeoutMs = 45000;
  }
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  opts.signal = controller.signal;

  try {
    const res = await fetch(url, opts);
    clearTimeout(timeoutId);
    if (!res.ok) {
      const err = new Error(`HTTP ${res.status}`);
      err.httpStatus = res.status;
      throw err;
    }
    return await res.json();
  } catch (err) {
    clearTimeout(timeoutId);

    // Auto-fallback to Secret Gist beacon / Cloudflare / LAN on network errors, GET timeouts, or dead tunnel edge statuses
    const isHttpError = typeof err.httpStatus === "number";
    const isCloudDead = isHttpError && !isLocalHost && [404, 502, 503, 520, 521, 522, 524, 530].includes(err.httpStatus);
    const isDeadTunnelStatus = isCloudDead || (isHttpError && [502, 503, 530].includes(err.httpStatus));
    const isPostTimeout = method !== "GET" && err.name === "AbortError";
    if ((isHttpError && !isDeadTunnelStatus) || isPostTimeout || (method !== "GET" && isDeadTunnelStatus)) {
      throw err;
    }

    // Fallback to fresh Secret Gist beacon URL / cached Cloudflare / cached LAN IP
    try {
      const fallbackCandidates = [];
      const addCandidate = (raw, isCloud, timeout) => {
        const clean = (raw || "").trim().replace(/\/+$/, "");
        if (!clean || clean === config.host) return;
        if (isCloud) {
          const valid = isValidTunnelUrl(clean);
          if (valid && valid !== config.host && !fallbackCandidates.some(c => c.host === valid)) {
            fallbackCandidates.push({ host: valid, url: `${valid}${path}`, isCloud: true, timeout });
          }
        } else if (!clean.includes("trycloudflare.com") && !fallbackCandidates.some(c => c.host === clean)) {
          const lanPort = config.port || "8765";
          const lanOrigin = clean.startsWith("http") ? clean : `http://${clean}:${lanPort}`;
          fallbackCandidates.push({ host: clean, url: `${lanOrigin}${path}`, isCloud: false, timeout });
        }
      };

      const discovered = await discoverCloudUrl(false, true);
      addCandidate(discovered, true, 9000);
      addCandidate(cloudUrl, true, 9000);
      addCandidate(localStorage.getItem("pc_remote_cloud_url") || "", true, 9000);
      addCandidate(getBundledCloudUrl(), true, 9000);

      const canTryLanHttp = !window.location || window.location.protocol !== "https:" || window.location.hostname === "pcremote.local" || !!window.AndroidBridge;
      const savedLanIp = (localStorage.getItem("pc_remote_lan_ip") || "").trim();
      if (canTryLanHttp && savedLanIp) {
        addCandidate(savedLanIp, false, 2500);
      }

      for (const cand of fallbackCandidates) {
        const retryController = new AbortController();
        const retryTimer = setTimeout(() => retryController.abort(), cand.timeout);
        try {
          const retryRes = await fetch(cand.url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: body ? JSON.stringify(body) : undefined,
            signal: retryController.signal
          });
          clearTimeout(retryTimer);
          if (retryRes.ok) {
            config.host = cand.host;
            localStorage.setItem("pc_remote_host", cand.host);
            if (cand.isCloud) {
              cloudUrl = cand.host;
              localStorage.setItem("pc_remote_cloud_url", cand.host);
              showToast(t("toast_reconnected_cf"));
            } else {
              showToast(t("toast_reconnected_lan"));
            }
            return await retryRes.json();
          }
        } catch (retryErr) {
          clearTimeout(retryTimer);
        }
      }
    } catch (fallbackErr) {
      console.warn("Connection fallback failed:", fallbackErr);
    }

    throw err;
  }
}

// --- LIGHTWEIGHT CLIENT-SIDE MARKDOWN RENDERER ---
function escapeHtml(str) {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderMarkdown(md) {
  if (!md) return "";

  // 1. Extract code blocks first to protect formatting
  const codeBlocks = [];
  let text = md.replace(/```([a-zA-Z0-9_\-\.]*)\n([\s\S]*?)```/g, (match, lang, code) => {
    const id = `__CODE_BLOCK_${codeBlocks.length}__`;
    codeBlocks.push({ lang: lang || "code", code: code.trimEnd() });
    return id;
  });

  // 2. Escape HTML
  text = escapeHtml(text);

  // 3. Inline code
  text = text.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');

  // 4. Headers
  text = text.replace(/^### (.*$)/gim, '<h4 class="md-h4">$1</h4>');
  text = text.replace(/^## (.*$)/gim, '<h3 class="md-h3">$1</h3>');
  text = text.replace(/^# (.*$)/gim, '<h3 class="md-h3">$1</h3>');

  // 5. Bold & Italic
  text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  text = text.replace(/\*(.*?)\*/g, '<em>$1</em>');

  // 6. Blockquotes
  text = text.replace(/^>\s?(.*$)/gim, '<blockquote>$1</blockquote>');

  // 7. Unordered lists
  text = text.replace(/^\s*[-*]\s+(.*$)/gim, '<li>$1</li>');
  text = text.replace(/(<li>.*<\/li>)/gim, '<ul>$1</ul>');

  // 8. Numbered lists
  text = text.replace(/^\s*\d+\.\s+(.*$)/gim, '<li>$1</li>');

  // 9. Paragraphs and line breaks
  text = text.replace(/\n\n+/g, '</p><p>');
  text = text.replace(/\n/g, '<br>');
  text = `<p>${text}</p>`;

  text = text.replace(/<p>\s*<\/p>/g, '');

  // 10. Restore code blocks with 1-click Copy button
  codeBlocks.forEach((item, index) => {
    const placeholder = `__CODE_BLOCK_${index}__`;
    const escapedCode = escapeHtml(item.code);
    const htmlBlock = `
      <div class="code-block">
        <div class="code-header" style="display: flex; justify-content: space-between; align-items: center; padding: 4px 8px; background: #1c1c1f; border-bottom: 1px solid #27272a; border-radius: 6px 6px 0 0; font-size: 11px; color: #a1a1aa;">
          <span class="code-lang">${escapeHtml(item.lang)}</span>
          <div>
            <button class="btn-send-to-terminal" data-code="${encodeURIComponent(item.code)}" style="background: transparent; border: 1px solid #27272a; color: #34d399; font-size: 11px; padding: 2px 6px; border-radius: 4px; cursor: pointer; margin-right: 6px;">${escapeHtml(t("to_terminal_btn"))}</button>
            <button class="btn-copy-code" data-code="${encodeURIComponent(item.code)}" style="background: transparent; border: 1px solid #27272a; color: #f4f4f5; font-size: 11px; padding: 2px 6px; border-radius: 4px; cursor: pointer;">${escapeHtml(t("copy_btn"))}</button>
          </div>
        </div>
        <pre style="margin: 0; padding: 10px; background: #141416; border-radius: 0 0 6px 6px; overflow-x: auto;"><code>${escapedCode}</code></pre>
      </div>
    `;
    text = text.replace(placeholder, () => htmlBlock);
  });

  return text;
}

// --- UNIFIED CLIPBOARD COPY HELPER ---
function copyTextToClipboard(text, customToastMsg = null) {
  const toastMsg = customToastMsg || t("toast_copied_clip");
  if (!text) return;
  haptic(20);
  if (window.AndroidBridge && typeof window.AndroidBridge.copyToClipboard === "function") {
    window.AndroidBridge.copyToClipboard(text);
    showToast(toastMsg);
    return;
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(toastMsg);
    }).catch(() => fallbackCopyText(text, toastMsg));
  } else {
    fallbackCopyText(text, toastMsg);
  }
}

function fallbackCopyText(text, customToastMsg) {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    ta.style.top = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast(customToastMsg);
  } catch (e) {
    showToast(t("toast_copy_failed"));
  }
}

// Copy Code, Message & Send to Terminal Handler
document.addEventListener("click", (e) => {
  if (e.target && e.target.classList.contains("btn-send-to-terminal")) {
    const code = decodeURIComponent(e.target.getAttribute("data-code") || "");
    if (!code) return;
    haptic(25);
    const navBtn = document.querySelector('.nav-item[data-tab="tabControls"]');
    if (navBtn) navBtn.click();
    const cmdInput = document.getElementById("cmdInput");
    if (cmdInput) {
      cmdInput.value = code.trim();
      setTimeout(() => {
        cmdInput.scrollIntoView({ behavior: "smooth", block: "center" });
        cmdInput.focus();
      }, 100);
    }
    showToast(t("toast_pasted_terminal"));
    return;
  }

  const copyMsgBtn = e.target.closest ? e.target.closest(".btn-copy-msg") : null;
  if (copyMsgBtn) {
    const raw = decodeURIComponent(copyMsgBtn.getAttribute("data-raw-msg") || "");
    if (raw) {
      copyTextToClipboard(raw, t("toast_msg_copied"));
    }
    return;
  }

  const copyCodeBtn = e.target.closest ? e.target.closest(".btn-copy-code") : null;
  if (copyCodeBtn) {
    const code = decodeURIComponent(copyCodeBtn.getAttribute("data-code") || "");
    if (code) {
      copyTextToClipboard(code, t("toast_code_copied"));
    }
    return;
  }
});

// --- SCREENSHOT & IMAGE ATTACHMENT LOGIC ---
function isSafeImageDataUrl(dataUrl) {
  return typeof dataUrl === "string" && /^data:image\/(png|jpe?g|webp);base64,[A-Za-z0-9+/=]+$/i.test(dataUrl);
}

function attachBase64Image(dataUrl, fileName = "screenshot.jpg") {
  if (!isSafeImageDataUrl(dataUrl)) {
    showToast(t("toast_invalid_img"));
    return;
  }
  currentAttachedImage = dataUrl;
  currentAttachedFileName = fileName;

  const previewContainer = document.getElementById("imagePreviewContainer");
  const previewImg = document.getElementById("imagePreviewImg");
  const previewName = document.getElementById("previewFileName");

  if (previewImg) previewImg.src = currentAttachedImage;
  if (previewName) previewName.textContent = currentAttachedFileName;
  if (previewContainer) previewContainer.style.display = "flex";

  updateSendButtonState();
  haptic(30);
}

function attachImageFile(file) {
  if (!file || !file.type || !file.type.startsWith("image/")) {
    showToast(t("toast_attach_image_hint"));
    return;
  }
  const reader = new FileReader();
  reader.onload = (e) => {
    attachBase64Image(e.target.result, file.name || "screenshot.png");
    showToast(t("toast_screenshot_attached"));
  };
  reader.readAsDataURL(file);
}

function clearAttachedImage() {
  currentAttachedImage = null;
  currentAttachedFileName = "";
  const previewContainer = document.getElementById("imagePreviewContainer");
  const previewImg = document.getElementById("imagePreviewImg");
  const fileInput = document.getElementById("imageFileInput");
  if (previewImg) previewImg.src = "";
  if (previewContainer) previewContainer.style.display = "none";
  if (fileInput) fileInput.value = "";
  updateSendButtonState();
}

// 1. Capture PC Screenshot into Composer (+ fallback to CDP workspace)
async function capturePCScreen() {
  haptic(30);
  showToast(t("toast_capturing_screen"));
  try {
    const res = await apiCall("/api/pc/screenshot");
    if (res && res.status === "ok" && res.image) {
      const srcName = res.source === "desktop" ? t("src_desktop") : t("src_antigravity");
      attachBase64Image(res.image, `pc_${res.source}.jpg`);
      showToast(t("toast_screenshot_ready", { src: srcName }));
    } else {
      showToast(t("toast_screenshot_failed", { err: res?.message || t("err_word") }));
    }
  } catch (e) {
    showToast(t("toast_capture_error", { err: e.message }));
  }
}

// --- INTERACTIVE ZOOM & PAN ENGINE FOR SCREEN PREVIEW ---
let zoomState = {
  scale: 1,
  translateX: 0,
  translateY: 0,
  minScale: 1,
  maxScale: 6,
  isDragging: false,
  startX: 0,
  startY: 0,
  initialDistance: 0,
  initialScale: 1,
  lastTapTime: 0
};

let zoomHintTimer = null;
function showZoomHint() {
  const h = document.getElementById("imageZoomHint");
  if (!h) return;
  h.classList.remove("fade-out");
  if (zoomHintTimer) clearTimeout(zoomHintTimer);
  zoomHintTimer = setTimeout(() => {
    h.classList.add("fade-out");
  }, 2600);
}

function hideZoomHint() {
  const h = document.getElementById("imageZoomHint");
  if (h) h.classList.add("fade-out");
  if (zoomHintTimer) clearTimeout(zoomHintTimer);
}

function applyZoomTransform(animate = false) {
  const vp = document.getElementById("imageZoomViewport");
  const badge = document.getElementById("btnZoomReset");
  if (!vp) return;

  if (animate) {
    vp.style.transition = "transform 0.22s cubic-bezier(0.2, 0, 0, 1)";
  } else {
    vp.style.transition = "none";
  }

  // Constrain scale
  zoomState.scale = Math.min(Math.max(zoomState.scale, zoomState.minScale), zoomState.maxScale);

  if (zoomState.scale <= 1) {
    zoomState.scale = 1;
    zoomState.translateX = 0;
    zoomState.translateY = 0;
  } else {
    // Clamping translations based on viewport dimensions
    const body = document.getElementById("imageModalBody");
    if (body) {
      const maxTx = (body.clientWidth * (zoomState.scale - 1)) / 2 + 60;
      const maxTy = (body.clientHeight * (zoomState.scale - 1)) / 2 + 60;
      zoomState.translateX = Math.min(Math.max(zoomState.translateX, -maxTx), maxTx);
      zoomState.translateY = Math.min(Math.max(zoomState.translateY, -maxTy), maxTy);
    }
  }

  vp.style.transform = `translate(${zoomState.translateX}px, ${zoomState.translateY}px) scale(${zoomState.scale})`;
  if (badge) {
    badge.textContent = `${Math.round(zoomState.scale * 100)}%`;
  }
}

function resetZoom(animate = true) {
  haptic(15);
  zoomState.scale = 1;
  zoomState.translateX = 0;
  zoomState.translateY = 0;
  applyZoomTransform(animate);
}

function zoomBy(delta, animate = true) {
  haptic(15);
  hideZoomHint();
  zoomState.scale = Math.min(Math.max(zoomState.scale + delta, zoomState.minScale), zoomState.maxScale);
  applyZoomTransform(animate);
}

function initZoomGestures() {
  const body = document.getElementById("imageModalBody");
  if (!body) return;

  const getDistance = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);

  body.addEventListener("touchstart", (e) => {
    hideZoomHint();
    if (e.touches.length === 1) {
      const now = Date.now();
      if (now - zoomState.lastTapTime < 320) {
        // Double-tap detected
        e.preventDefault();
        haptic(30);
        if (zoomState.scale > 1.2) {
          resetZoom(true);
        } else {
          // Zoom into double-tap spot
          const rect = body.getBoundingClientRect();
          const tapX = e.touches[0].clientX - rect.left - rect.width / 2;
          const tapY = e.touches[0].clientY - rect.top - rect.height / 2;
          zoomState.scale = 2.5;
          zoomState.translateX = -tapX * 1.5;
          zoomState.translateY = -tapY * 1.5;
          applyZoomTransform(true);
        }
        zoomState.lastTapTime = 0;
        return;
      }
      zoomState.lastTapTime = now;

      // Start drag
      zoomState.isDragging = true;
      zoomState.startX = e.touches[0].clientX - zoomState.translateX;
      zoomState.startY = e.touches[0].clientY - zoomState.translateY;
    } else if (e.touches.length === 2) {
      // Start pinch
      zoomState.isDragging = false;
      zoomState.initialDistance = getDistance(e.touches);
      zoomState.initialScale = zoomState.scale;
    }
  }, { passive: false });

  body.addEventListener("touchmove", (e) => {
    if (e.touches.length === 2 && zoomState.initialDistance > 0) {
      e.preventDefault();
      const dist = getDistance(e.touches);
      const factor = dist / zoomState.initialDistance;
      zoomState.scale = Math.min(Math.max(zoomState.initialScale * factor, zoomState.minScale), zoomState.maxScale);
      applyZoomTransform(false);
    } else if (e.touches.length === 1 && zoomState.isDragging && zoomState.scale > 1) {
      e.preventDefault();
      zoomState.translateX = e.touches[0].clientX - zoomState.startX;
      zoomState.translateY = e.touches[0].clientY - zoomState.startY;
      applyZoomTransform(false);
    }
  }, { passive: false });

  const endDrag = () => {
    zoomState.isDragging = false;
    zoomState.initialDistance = 0;
    applyZoomTransform(true);
  };

  body.addEventListener("touchend", endDrag);
  body.addEventListener("touchcancel", endDrag);

  // Mouse wheel support (Desktop / Mouse)
  body.addEventListener("wheel", (e) => {
    e.preventDefault();
    hideZoomHint();
    if (e.deltaY < 0) {
      zoomBy(0.3, true);
    } else {
      zoomBy(-0.3, true);
    }
  }, { passive: false });

  // Mouse Drag Support
  let isMouseDown = false;
  let mouseStartX = 0;
  let mouseStartY = 0;

  body.addEventListener("mousedown", (e) => {
    if (e.button !== 0) return;
    if (zoomState.scale > 1) {
      isMouseDown = true;
      mouseStartX = e.clientX - zoomState.translateX;
      mouseStartY = e.clientY - zoomState.translateY;
    }
  });

  window.addEventListener("mousemove", (e) => {
    if (isMouseDown && zoomState.scale > 1) {
      zoomState.translateX = e.clientX - mouseStartX;
      zoomState.translateY = e.clientY - mouseStartY;
      applyZoomTransform(false);
    }
  });

  window.addEventListener("mouseup", () => {
    if (isMouseDown) {
      isMouseDown = false;
      applyZoomTransform(true);
    }
  });

  // Buttons in Header
  const btnIn = document.getElementById("btnZoomIn");
  const btnOut = document.getElementById("btnZoomOut");
  const btnReset = document.getElementById("btnZoomReset");

  if (btnIn) btnIn.addEventListener("click", () => zoomBy(0.5, true));
  if (btnOut) btnOut.addEventListener("click", () => zoomBy(-0.5, true));
  if (btnReset) btnReset.addEventListener("click", () => resetZoom(true));
}

// Fullscreen Image Preview Modal
function openImageModal(imgSrc, title = null) {
  if (!imgSrc) return;
  haptic(15);
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("imageModalImg");
  const modalTitle = document.getElementById("imageModalTitle");
  if (!modal || !modalImg) return;

  modalImg.src = imgSrc;
  if (modalTitle) modalTitle.textContent = title || t("screenshot_title");
  resetZoom(false);
  modal.style.display = "flex";
  showZoomHint();
}

function closeImageModal() {
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("imageModalImg");
  resetZoom(false);
  hideZoomHint();
  if (modal) modal.style.display = "none";
  if (modalImg) modalImg.src = "";
}

// 2. Emergency Stop Execution
async function stopAgentExecution() {
  haptic(40);
  const btn = document.getElementById("btnStopExecution");
  if (btn) btn.disabled = true;
  showToast(t("toast_stopping_agent"));

  try {
    const res = await apiCall("/api/antigravity/stop", "POST", {
      conversation_id: currentConvId || null
    });
    if (res && res.status === "ok" && res.result && res.result.clicked) {
      userIsAwaitingResponse = false;
      showToast(t("toast_agent_stopped"));
      const activityBanner = document.getElementById("agentActivityBanner");
      if (activityBanner) activityBanner.style.display = "none";
      currentAgentStatus = "idle";
      updateSendButtonState();
      setTimeout(() => fetchChat(false), 500);
    } else {
      showToast(t("toast_stop_failed", { err: res?.result?.message || res?.message || t("btn_not_found") }));
    }
  } catch (e) {
    showToast(t("toast_stop_error", { err: e.message }));
  } finally {
    if (btn) btn.disabled = false;
  }
}

// 3. Task Completion Push Notification
function notifyTaskCompleted() {
  haptic([80, 50, 100]);
  try {
    if (window.AndroidBridge && typeof window.AndroidBridge.showNotification === "function") {
      window.AndroidBridge.showNotification("Antigravity IDE", t("notif_task_done"));
    } else if ("Notification" in window && Notification.permission === "granted") {
      new Notification("Antigravity IDE", {
        body: t("notif_task_done"),
        icon: "icon-192.png"
      });
    }
  } catch (e) {}
  showToast(t("toast_task_done"));
}

// 4. Voice Input (Dictation) via Web Speech API
let speechRecognizer = null;
let isVoiceRecording = false;

function initVoiceInput() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return null;

  const recognizer = new SpeechRecognition();
  recognizer.lang = currentLang === "uk" ? "uk-UA" : "en-US";
  recognizer.continuous = true;
  recognizer.interimResults = true;

  let baseText = "";

  recognizer.onstart = () => {
    isVoiceRecording = true;
    haptic(40);
    const btn = document.getElementById("btnVoiceInput");
    const input = document.getElementById("promptInput");
    if (btn) btn.classList.add("recording");
    if (input) {
      baseText = input.value.trim() ? input.value.trim() + " " : "";
      input.setAttribute("placeholder", t("voice_listening"));
    }
    showToast(t("toast_voice_on"));
  };

  recognizer.onresult = (event) => {
    const input = document.getElementById("promptInput");
    if (!input) return;

    let transcript = "";
    for (let i = 0; i < event.results.length; ++i) {
      transcript += event.results[i][0].transcript;
    }

    input.value = baseText + transcript;
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 120) + "px";
    updateSendButtonState();
  };

  recognizer.onerror = (event) => {
    console.warn("Speech error:", event.error);
    stopVoiceInput();
    if (event.error === "not-allowed") {
      showToast(t("toast_mic_denied"));
    } else if (event.error !== "no-speech") {
      showToast(t("toast_speech_err", { err: event.error }));
    }
  };

  recognizer.onend = () => {
    stopVoiceInput();
  };

  return recognizer;
}

function toggleVoiceInput() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    showToast(t("toast_voice_unsupported"));
    return;
  }

  if (isVoiceRecording) {
    stopVoiceInput();
  } else {
    startVoiceInput();
  }
}

function startVoiceInput() {
  if (!speechRecognizer) {
    speechRecognizer = initVoiceInput();
  }
  if (speechRecognizer) {
    speechRecognizer.lang = currentLang === "uk" ? "uk-UA" : "en-US";
    try {
      speechRecognizer.start();
    } catch (e) {
      try {
        speechRecognizer.stop();
        setTimeout(() => speechRecognizer.start(), 200);
      } catch (err) {}
    }
  }
}

function stopVoiceInput() {
  isVoiceRecording = false;
  const btn = document.getElementById("btnVoiceInput");
  const input = document.getElementById("promptInput");
  if (btn) btn.classList.remove("recording");
  if (input) input.setAttribute("placeholder", t("ask_antigravity"));
  if (speechRecognizer) {
    try { speechRecognizer.stop(); } catch (e) {}
  }
}

// Battery & Power State Display
function updateBatteryDisplay(battery) {
  if (!battery) return;
  const pct = battery.percent;
  const plugged = battery.power_plugged;

  // Header badge
  const headerBattery = document.getElementById("headerBattery");
  const headerIcon = document.getElementById("headerBatteryIcon");
  const headerVal = document.getElementById("headerBatteryVal");
  if (headerBattery && headerIcon && headerVal) {
    headerBattery.style.display = "inline-flex";
    headerIcon.textContent = plugged ? "⚡" : (pct < 25 ? "🪫" : "🔋");
    headerVal.textContent = `${pct}%`;
    if (!plugged) {
      headerBattery.style.borderColor = pct < 25 ? "rgba(239, 68, 68, 0.6)" : "rgba(245, 158, 11, 0.6)";
      headerBattery.style.color = pct < 25 ? "#EF4444" : "#F59E0B";
    } else {
      headerBattery.style.borderColor = "var(--border-subtle)";
      headerBattery.style.color = "var(--text-primary)";
    }
  }

  // Monitor tile
  const bStat = document.getElementById("batteryStat");
  const bFill = document.getElementById("batteryFill");
  const bStatus = document.getElementById("batteryStatus");
  const bDetail = document.getElementById("batteryDetail");
  if (bStat) bStat.textContent = `${pct}%`;
  if (bFill) {
    bFill.style.width = `${Math.min(pct, 100)}%`;
    bFill.style.backgroundColor = plugged ? "#10B981" : (pct < 25 ? "#EF4444" : "#F59E0B");
  }
  if (bStatus) {
    bStatus.textContent = plugged ? t("battery_ac_default") : t("battery_on_battery");
    bStatus.style.color = plugged ? "#10B981" : "#EF4444";
  }
  if (bDetail) {
    const minsStr = battery.secs_left ? t("mins_short", { mins: Math.round(battery.secs_left / 60) }) : "";
    bDetail.textContent = plugged
      ? t("battery_ac_detail")
      : t("battery_on_battery_detail", { pct, mins: minsStr });
  }
}

// 5. Hardware Telemetry Gatherer
async function pollTelemetry() {
  try {
    const data = await apiCall("/api/pc/telemetry");
    if (!data || data.status !== "ok") return;

    // Battery
    if (data.battery) {
      updateBatteryDisplay(data.battery);
    }

    // CPU
    const cpuStat = document.getElementById("cpuStat");
    const cpuFill = document.getElementById("cpuFill");
    const cpuCores = document.getElementById("cpuCores");
    if (data.cpu) {
      if (cpuStat) cpuStat.textContent = `${data.cpu.percent}%`;
      if (cpuFill) cpuFill.style.width = `${Math.min(data.cpu.percent, 100)}%`;
      if (cpuCores) cpuCores.textContent = t("cpu_cores_fmt", { cores: data.cpu.cores });
    }

    // RAM
    const ramStat = document.getElementById("ramStat");
    const ramFill = document.getElementById("ramFill");
    const ramDetail = document.getElementById("ramDetail");
    if (data.ram) {
      if (ramStat) ramStat.textContent = `${data.ram.percent}%`;
      if (ramFill) ramFill.style.width = `${Math.min(data.ram.percent, 100)}%`;
      if (ramDetail) ramDetail.textContent = `${data.ram.used_gb} / ${data.ram.total_gb} ${t("unit_gb")}`;
    }

    // GPU
    const gpuStat = document.getElementById("gpuStat");
    const gpuFill = document.getElementById("gpuFill");
    const gpuTemp = document.getElementById("gpuTemp");
    const gpuName = document.getElementById("gpuName");
    const gpuVram = document.getElementById("gpuVram");
    if (data.gpu) {
      if (gpuStat) gpuStat.textContent = `${data.gpu.percent}%`;
      if (gpuFill) gpuFill.style.width = `${Math.min(data.gpu.percent, 100)}%`;
      if (gpuTemp) {
        gpuTemp.textContent = `${data.gpu.temp_c}°C`;
        gpuTemp.style.color = data.gpu.temp_c > 80 ? "#EF4444" : (data.gpu.temp_c > 68 ? "#F59E0B" : "#10B981");
      }
      if (gpuName) gpuName.textContent = data.gpu.name || "NVIDIA RTX 2050";
      if (gpuVram) gpuVram.textContent = `VRAM: ${data.gpu.vram_used_mb} / ${data.gpu.vram_total_mb} ${t("unit_mb")}`;
    } else {
      if (gpuStat) gpuStat.textContent = "—";
      if (gpuName) gpuName.textContent = t("gpu_not_found");
      if (gpuTemp) gpuTemp.textContent = "—";
      if (gpuVram) gpuVram.textContent = t("gpu_unavailable");
    }

    // DISK C:
    const diskStat = document.getElementById("diskStat");
    const diskFill = document.getElementById("diskFill");
    const diskDetail = document.getElementById("diskDetail");
    if (data.disk) {
      if (diskStat) diskStat.textContent = `${data.disk.percent}%`;
      if (diskFill) diskFill.style.width = `${Math.min(data.disk.percent, 100)}%`;
      if (diskDetail) diskDetail.textContent = t("disk_free_fmt", { free: data.disk.free_gb, total: data.disk.total_gb });
    }

    // Ping check
    checkNetworkPing();
  } catch (e) {
    console.debug("Telemetry error:", e);
  }
}

// 6. Live Screen Snapshot Gatherer for Monitor Tab
let currentMonitorScreenshot = "";
async function loadMonitorScreenshot() {
  const ph = document.getElementById("screenPlaceholder");
  const img = document.getElementById("screenPreviewImg");
  try {
    const span = ph ? ph.querySelector("span") : null;
    if (span) span.textContent = t("capturing_screen_label");
    const res = await apiCall("/api/pc/screenshot");
    if (res && res.status === "ok" && res.image) {
      currentMonitorScreenshot = res.image;
      if (img) {
        img.src = res.image;
        img.style.display = "block";
      }
      if (ph) ph.style.display = "none";
    } else {
      if (span) span.textContent = t("capture_failed_label");
    }
  } catch (e) {
    const span = ph ? ph.querySelector("span") : null;
    if (span) span.textContent = t("snapshot_error_label");
  }
}

function updateSendButtonState() {
  const input = document.getElementById("promptInput");
  const btn = document.getElementById("btnSendPrompt");
  if (!btn) return;
  const hasText = input && input.value.trim().length > 0;
  const hasImage = !!currentAttachedImage;
  if (hasText || hasImage) {
    btn.classList.add("active");
  } else {
    btn.classList.remove("active");
  }

  // Antigravity Queue Mode: adjust input placeholder and button tooltip
  const isAgentBusy = (currentAgentStatus === "executing" || currentAgentStatus === "thinking");
  if (isAgentBusy) {
    if (input) {
      input.placeholder = t("msg_to_queue");
    }
    btn.setAttribute("title", t("add_to_queue"));
  } else {
    if (input) {
      input.placeholder = t("ask_antigravity");
    }
    btn.setAttribute("title", t("send_message"));
  }
}

// Dedicated multi-frame smooth scroll to bottom for chat feed
function scrollChatToBottom(force = false) {
  const feed = document.getElementById("chatFeed");
  if (!feed) return;
  const doScroll = () => {
    feed.scrollTop = feed.scrollHeight;
  };
  doScroll();
  requestAnimationFrame(doScroll);
  setTimeout(doScroll, 40);
  setTimeout(doScroll, 120);
  setTimeout(doScroll, 300);
}

// --- ANTIGRAVITY-STYLE QUEUED MESSAGES UI ---
function getEffectiveQueuedMessages() {
  const now = Date.now();
  optimisticQueuedItems = optimisticQueuedItems.filter(it => now - it.ts < 5500);

  const live = Array.isArray(queuedMessages) ? queuedMessages.map((m, idx) => ({
    index: typeof m.index === "number" ? m.index : idx,
    text: String(m.text || ""),
    has_media: !!m.has_media,
    can_edit: m.can_edit !== false,
    can_delete: m.can_delete !== false,
    can_send_now: m.can_send_now !== false,
    optimistic: false
  })) : [];

  // Reconcile optimistic items with live CDP queue items
  const liveTexts = new Set(live.map(m => m.text.trim()));
  const remainingOpt = [];
  for (const opt of optimisticQueuedItems) {
    const clean = (opt.text || "").trim();
    if (clean && liveTexts.has(clean)) {
      continue;
    }
    if (!clean && live.some(m => m.has_media)) {
      continue;
    }
    remainingOpt.push({
      index: live.length + remainingOpt.length,
      text: opt.text,
      has_media: !!opt.has_media,
      can_edit: false,
      can_delete: false,
      can_send_now: false,
      optimistic: true,
      isNew: !!opt.isNew
    });
  }
  return [...live, ...remainingOpt];
}

function renderQueuedMessages(forceRender = false) {
  const card = document.getElementById("queuedMessagesCard");
  const listEl = document.getElementById("queuedMessagesList");
  const badgeEl = document.getElementById("queuedCountBadge");
  const subEl = document.getElementById("queuedSubtitle");
  if (!card || !listEl) return;

  const items = getEffectiveQueuedMessages();
  if (items.length === 0) {
    card.style.display = "none";
    card.classList.remove("expanded");
    listEl.innerHTML = "";
    queueExpandedOverride = null;
    prevQueueCount = 0;
    editingQueueIndex = null;
    lastQueueRenderKey = "";
    return;
  }

  // Auto-collapse when queue grows past 2 messages unless already expanded at >2
  if (prevQueueCount <= 2 && items.length > 2) {
    queueExpandedOverride = null;
  }
  prevQueueCount = items.length;

  const isExpanded = (queueExpandedOverride !== null)
    ? queueExpandedOverride
    : (items.length <= 2);

  card.style.display = "flex";
  card.classList.toggle("expanded", isExpanded);
  if (badgeEl) badgeEl.textContent = String(items.length);

  if (subEl) {
    if (isExpanded) {
      subEl.textContent = t("queued_subtitle");
    } else {
      const firstPreview = (items[0].text || (items[0].has_media ? t("screenshot_word") : t("message_word"))).trim();
      const short = firstPreview.length > 28 ? firstPreview.slice(0, 28) + "…" : firstPreview;
      subEl.textContent = t("queued_collapsed", { short });
    }
  }

  // Never clobber active inline edit box during background 1.8s polling
  if (editingQueueIndex !== null && !forceRender) {
    return;
  }

  const renderKey = JSON.stringify(items.map(i => [i.index, i.text, i.has_media, i.optimistic])) + `|${editingQueueIndex}|${isExpanded}|${currentLang}`;
  if (!forceRender && renderKey === lastQueueRenderKey) {
    return;
  }
  lastQueueRenderKey = renderKey;

  listEl.innerHTML = "";
  items.forEach((item) => {
    const row = document.createElement("div");
    row.className = "queued-msg-row" + (item.isNew ? " fly-up" : "");

    if (editingQueueIndex === item.index && !item.optimistic) {
      const editWrap = document.createElement("div");
      editWrap.className = "queued-edit-row";

      const ta = document.createElement("textarea");
      ta.className = "queued-edit-input";
      ta.value = item.text;
      ta.placeholder = t("edit_msg_placeholder");

      const btns = document.createElement("div");
      btns.className = "queued-edit-buttons";

      const btnCancel = document.createElement("button");
      btnCancel.type = "button";
      btnCancel.className = "btn-queue-edit-cancel";
      btnCancel.textContent = t("cancel_btn");
      btnCancel.addEventListener("click", () => {
        haptic(15);
        editingQueueIndex = null;
        renderQueuedMessages(true);
      });

      const btnSave = document.createElement("button");
      btnSave.type = "button";
      btnSave.className = "btn-queue-edit-save";
      btnSave.textContent = t("save_btn");
      btnSave.addEventListener("click", async () => {
        const updated = ta.value.trim();
        if (!updated) {
          showToast(t("toast_text_empty"));
          return;
        }
        btnSave.disabled = true;
        btnSave.textContent = "...";
        await performQueueAction("edit", item.index, item.text, updated);
      });

      ta.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          btnSave.click();
        } else if (e.key === "Escape") {
          btnCancel.click();
        }
      });

      btns.appendChild(btnCancel);
      btns.appendChild(btnSave);
      editWrap.appendChild(ta);
      editWrap.appendChild(btns);
      row.appendChild(editWrap);
      listEl.appendChild(row);
      setTimeout(() => {
        ta.focus();
        ta.setSelectionRange(ta.value.length, ta.value.length);
      }, 20);
      return;
    }

    const content = document.createElement("div");
    content.className = "queued-msg-content";
    if (item.has_media) {
      const mBadge = document.createElement("span");
      mBadge.className = "queued-msg-media-badge";
      mBadge.textContent = "📎";
      content.appendChild(mBadge);
    }
    const textEl = document.createElement("span");
    textEl.className = "queued-msg-text" + (item.text ? "" : " empty");
    textEl.textContent = item.text || t("img_no_text");
    content.appendChild(textEl);

    const actions = document.createElement("div");
    actions.className = "queued-msg-actions";

    const btnSendNow = document.createElement("button");
    btnSendNow.type = "button";
    btnSendNow.className = "btn-queue-action send-now";
    btnSendNow.title = t("send_now_title");
    btnSendNow.disabled = item.optimistic || !item.can_send_now;
    btnSendNow.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`;
    btnSendNow.addEventListener("click", () => {
      haptic(30);
      performQueueAction("send_now", item.index, item.text);
    });

    const btnEdit = document.createElement("button");
    btnEdit.type = "button";
    btnEdit.className = "btn-queue-action edit";
    btnEdit.title = t("edit_title");
    btnEdit.disabled = item.optimistic || !item.can_edit;
    btnEdit.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>`;
    btnEdit.addEventListener("click", () => {
      haptic(20);
      editingQueueIndex = item.index;
      queueExpandedOverride = true;
      renderQueuedMessages(true);
    });

    const btnDel = document.createElement("button");
    btnDel.type = "button";
    btnDel.className = "btn-queue-action delete";
    btnDel.title = t("delete_queue_title");
    btnDel.disabled = item.optimistic || !item.can_delete;
    btnDel.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path></svg>`;
    btnDel.addEventListener("click", () => {
      haptic(25);
      performQueueAction("delete", item.index, item.text);
    });

    actions.appendChild(btnSendNow);
    actions.appendChild(btnEdit);
    actions.appendChild(btnDel);

    row.appendChild(content);
    row.appendChild(actions);
    listEl.appendChild(row);
  });
}

async function performQueueAction(action, index, text, newText = "") {
  const endpointMap = {
    delete: "/api/antigravity/queue/delete",
    send_now: "/api/antigravity/queue/send_now",
    edit: "/api/antigravity/queue/edit"
  };
  const ep = endpointMap[action];
  if (!ep) return;

  try {
    const payload = {
      index,
      text,
      conversation_id: currentConvId || null
    };
    if (action === "edit") {
      payload.new_text = newText;
    }
    const res = await apiCall(ep, "POST", payload);
    if (res && res.status === "ok") {
      editingQueueIndex = null;
      queuedMessages = Array.isArray(res.queued_messages) ? res.queued_messages : [];
      renderQueuedMessages(true);
      if (action === "delete") showToast(t("toast_queue_deleted"));
      else if (action === "send_now") {
        userIsAwaitingResponse = true;
        showToast(t("toast_queue_sent_now"));
      } else if (action === "edit") showToast(t("toast_queue_updated"));
      setTimeout(() => fetchChat(false), 450);
    } else {
      showToast(t("toast_action_error", { err: res?.message || t("action_failed") }));
      editingQueueIndex = null;
      await fetchChat(false);
    }
  } catch (e) {
    showToast(t("toast_queue_error", { err: e.message }));
    editingQueueIndex = null;
  }
}

// --- CHAT LOGIC ---
async function fetchChat(autoScroll = true) {
  const feed = document.getElementById("chatFeed");
  const emptyState = document.getElementById("chatEmptyState");
  const activityBanner = document.getElementById("agentActivityBanner");
  const activityText = document.getElementById("agentActivityText");
  const statusPill = document.getElementById("agentStatusPill");
  const statusLabel = document.getElementById("agentStatusLabel");
  if (!feed) return;

  const targetConvId = currentConvId;
  try {
    const params = targetConvId ? `?conversation_id=${encodeURIComponent(targetConvId)}` : "";
    const res = await apiCall(`/api/antigravity/chat${params}`);
    if (!res || res.status !== "ok") {
      if (activityBanner && !isSendingPrompt) activityBanner.style.display = "none";
      return;
    }

    // Race condition guard: ignore stale fetch if conversation changed in the meantime
    if (targetConvId && currentConvId && targetConvId !== currentConvId) {
      return;
    }

    if (currentConvId === "new") {
      if (res.conversation_id && res.conversation_id !== "new") {
        currentConvId = res.conversation_id;
        localStorage.setItem("pc_remote_active_conv_id", currentConvId);
        updateActiveConvTitle(currentConvId);
        loadConversations();
      } else {
        if (emptyState) emptyState.style.display = "flex";
        feed.querySelectorAll(".chat-msg").forEach(m => m.remove());
        lastMessageCount = 0;
        queuedMessages = Array.isArray(res.queued_messages) ? res.queued_messages : [];
        renderQueuedMessages();
        if (activityBanner) activityBanner.style.display = "none";
        return;
      }
    } else if (res.conversation_id && !currentConvId) {
      if (res.conversation_id !== "new") {
        currentConvId = res.conversation_id;
        localStorage.setItem("pc_remote_active_conv_id", currentConvId);
        updateActiveConvTitle(currentConvId);
      }
    } else if (currentConvId && currentConvId !== "new") {
      updateActiveConvTitle(currentConvId);
    }

    // Sync queued messages card from Antigravity live DOM
    queuedMessages = Array.isArray(res.queued_messages) ? res.queued_messages : [];
    renderQueuedMessages();

    // Update Agent Live Status & Task Completion Notification
    const agentStatus = res.agent_status || "idle";
    const currentAction = res.current_action || "";

    // Truthful notification: ONLY fire when the user was actively awaiting response for this chat
    if (userIsAwaitingResponse && (currentAgentStatus === "executing" || currentAgentStatus === "thinking") && agentStatus === "idle") {
      userIsAwaitingResponse = false;
      notifyTaskCompleted();
    }

    currentAgentStatus = agentStatus;
    updateSendButtonState();

    if (statusPill && statusLabel) {
      if (agentStatus === "executing") {
        statusPill.style.display = "flex";
        statusPill.className = "agent-live-pill executing";
        statusLabel.textContent = currentAction ? currentAction : t("agent_action");
      } else if (agentStatus === "thinking") {
        statusPill.style.display = "flex";
        statusPill.className = "agent-live-pill thinking";
        statusLabel.textContent = t("agent_thinking");
      } else {
        statusPill.style.display = "none";
      }
    }

    // Truthful Activity Banner: only show when genuinely executing / thinking
    if (activityBanner && activityText) {
      if (agentStatus === "executing" || agentStatus === "thinking") {
        activityBanner.style.display = "flex";
        activityText.textContent = currentAction ? currentAction : (agentStatus === "thinking" ? t("agent_thinking_detail") : t("agent_executing_detail"));
      } else {
        // Absolutely idle: immediately hide banner
        activityBanner.style.display = "none";
      }
    }

    // Render Messages if count changed or empty
    const messages = res.messages || [];
    if (messages.length === 0) {
      if (emptyState) emptyState.style.display = "flex";
      feed.querySelectorAll(".chat-msg").forEach(m => m.remove());
      lastMessageCount = 0;
      return;
    }

    if (emptyState) emptyState.style.display = "none";

    const isNearBottom = (feed.scrollHeight - feed.scrollTop - feed.clientHeight) < 140;

    // Only re-render if count changed or switching conv (don't clobber optimistic send while in-flight)
    if (messages.length !== lastMessageCount || isSwitchingConv) {
      lastMessageCount = messages.length;

      feed.querySelectorAll(".chat-msg").forEach(m => m.remove());

      messages.forEach(msg => {
        const bubble = document.createElement("div");
        const safeRole = msg.role === "user" ? "user" : "assistant";
        bubble.className = `chat-msg msg-${safeRole}`;
        
        let timeStr = "";
        if (msg.created_at) {
          try {
            const d = new Date(msg.created_at);
            timeStr = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          } catch (e) {}
        }

        if (safeRole === "user") {
          let imgTag = "";
          if (msg.has_image) {
            imgTag = `<div style="font-size: 11px; color: var(--text-secondary); margin-bottom: 4px; display: flex; align-items: center; gap: 4px;"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg> ${escapeHtml(t("screenshot_attached_badge"))}</div>`;
          }
          bubble.innerHTML = `
            <div class="msg-bubble-user">
              ${imgTag}
              <div>${escapeHtml(msg.text)}</div>
            </div>
            <div class="msg-meta" style="display: flex; align-items: center; justify-content: space-between;">
              <span>${timeStr || ""}</span>
              <button class="btn-copy-msg" data-raw-msg="${encodeURIComponent(msg.text)}" title="${escapeHtml(t("copy_msg_title"))}" type="button">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                <span>${escapeHtml(t("copy_btn"))}</span>
              </button>
            </div>
          `;
        } else {
          bubble.innerHTML = `
            <div class="msg-bubble-assistant">${renderMarkdown(msg.text)}</div>
            <div class="msg-meta" style="display: flex; align-items: center; justify-content: space-between;">
              <div>
                <span>Antigravity</span>
                ${timeStr ? `<span>• ${timeStr}</span>` : ""}
              </div>
              <button class="btn-copy-msg" data-raw-msg="${encodeURIComponent(msg.text)}" title="${escapeHtml(t("copy_msg_title"))}" type="button">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                <span>${escapeHtml(t("copy_btn"))}</span>
              </button>
            </div>
          `;
        }
        feed.appendChild(bubble);
      });

      if (autoScroll || isSwitchingConv || isNearBottom) {
        scrollChatToBottom(true);
      }
    }
  } catch (err) {
    if (activityBanner && !isSendingPrompt) activityBanner.style.display = "none";
  }
}

// Send Prompt to Antigravity (Supports text and screenshots)
async function sendPrompt() {
  const input = document.getElementById("promptInput");
  const btn = document.getElementById("btnSendPrompt");
  if (!input || !btn) return;

  const text = input.value.trim();
  const attachedImg = currentAttachedImage;

  if (!text && !attachedImg) {
    showToast(t("toast_enter_msg_or_img"));
    return;
  }

  haptic(35);
  btn.disabled = true;
  isSendingPrompt = true;

  const isAgentBusy = (currentAgentStatus === "executing" || currentAgentStatus === "thinking");

  const feed = document.getElementById("chatFeed");
  const emptyState = document.getElementById("chatEmptyState");
  if (emptyState) emptyState.style.display = "none";

  if (isAgentBusy) {
    // Antigravity-style: fly message UP into the Queued Messages card above the composer
    optimisticQueuedItems.push({
      text: text || t("screenshot_word"),
      has_media: !!attachedImg,
      ts: Date.now(),
      isNew: true
    });
    renderQueuedMessages(true);
  } else if (feed) {
    // Optimistic UI: append user message to feed immediately when agent is idle
    const bubble = document.createElement("div");
    bubble.className = "chat-msg msg-user";
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    let imageHtml = "";
    if (attachedImg && isSafeImageDataUrl(attachedImg)) {
      imageHtml = `<img class="msg-attachment-thumb" src="${attachedImg}" alt="Attached Screenshot">`;
    }
    bubble.innerHTML = `
      <div class="msg-bubble-user">
        ${imageHtml}
        ${text ? `<div>${escapeHtml(text)}</div>` : ""}
      </div>
      <div class="msg-meta">${nowStr}</div>
    `;
    feed.appendChild(bubble);
    scrollChatToBottom(true);
  }

  // Clear input & reset attachment
  input.value = "";
  input.style.height = "auto";
  clearAttachedImage();

  // Show activity banner right away
  const activityBanner = document.getElementById("agentActivityBanner");
  const activityText = document.getElementById("agentActivityText");
  if (activityBanner && activityText) {
    activityBanner.style.display = "flex";
    activityText.textContent = isAgentBusy ? t("queued_banner") : t("sent_banner");
  }

  try {
    const isNew = (currentConvId === "new");
    const res = await apiCall("/api/antigravity/send", "POST", {
      text: text,
      image: attachedImg,
      focus: false,
      conversation_id: isNew ? "new" : (currentConvId || null)
    });

    if (res.status === "ok") {
      userIsAwaitingResponse = true;
      if (Array.isArray(res.queued_messages) && res.queued_messages.length > 0) {
        queuedMessages = res.queued_messages;
        optimisticQueuedItems = [];
        renderQueuedMessages(true);
      }
      if (isAgentBusy) {
        showToast(t("toast_queued_ok"));
      } else {
        showToast(t("toast_sent_ok"));
      }
      if (isNew) {
        setTimeout(async () => {
          currentConvId = "";
          await loadConversations();
          fetchChat(true);
        }, 2200);
      } else {
        for (let i = 1; i <= 6; i++) {
          setTimeout(() => fetchChat(true), i * 750);
        }
      }
    } else {
      optimisticQueuedItems = [];
      renderQueuedMessages(true);
      showToast(t("toast_action_error", { err: res.message || t("send_failed") }));
      if (activityBanner) activityBanner.style.display = "none";
    }
  } catch (e) {
    optimisticQueuedItems = [];
    renderQueuedMessages(true);
    showToast(t("toast_conn_error", { err: e.message || t("conn_timeout") }));
    if (activityBanner) activityBanner.style.display = "none";
  } finally {
    isSendingPrompt = false;
    btn.disabled = false;
    updateSendButtonState();
  }
}

// --- CONVERSATION DRAWER & SELECTION ---
function formatConvTime(mtime) {
  if (!mtime) return "";
  try {
    const d = new Date(mtime * 1000);
    const now = new Date();
    const isToday = d.toDateString() === now.toDateString();
    const timeStr = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    if (isToday) return timeStr;
    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    if (d.toDateString() === yesterday.toDateString()) return t("yesterday_label");
    return `${d.getDate().toString().padStart(2, "0")}.${(d.getMonth() + 1).toString().padStart(2, "0")}`;
  } catch (e) {
    return "";
  }
}

function updateActiveConvTitle(convId, directTitle) {
  const titleEl = document.getElementById("activeConvTitle");
  if (!titleEl) return;
  if (!convId || convId === "new") {
    titleEl.textContent = t("new_conv_title");
    return;
  }
  let title = directTitle;
  let isPinned = false;
  const match = allConversations.find(c => c.id === convId);
  if (match) {
    if (!title) title = match.title;
    isPinned = !!match.isPinned;
  }

  if (!title) {
    title = t("conv_prefix", { id: convId.substring(0, 8) });
  }

  if (isPinned) {
    titleEl.innerHTML = `
      <svg class="header-pin-icon" width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5.2v6h1.6v-6H18v-2l-2-2z"/>
      </svg>
      <span>${escapeHtml(title)}</span>
    `;
  } else {
    titleEl.textContent = title;
  }
}

async function togglePinConversation(e, convId) {
  e.stopPropagation();
  e.preventDefault();
  haptic(25);
  const match = allConversations.find(c => c.id === convId);
  const willBePinned = match ? !match.isPinned : true;
  if (match) match.isPinned = willBePinned;

  renderDrawerList(document.getElementById("drawerSearchInput")?.value || "");
  updateActiveConvTitle(currentConvId);

  try {
    const res = await apiCall("/api/antigravity/conversation/pin", "POST", { id: convId, pinned: willBePinned });
    if (res && res.status === "ok") {
      showToast(willBePinned ? t("toast_pinned") : t("toast_unpinned"));
    }
  } catch (err) {
    showToast(t("toast_pin_failed"));
  }
}

function createDrawerItem(c) {
  const item = document.createElement("button");
  const isActive = (c.id === currentConvId) || (!currentConvId && c.isCurrent);
  const isPinned = !!c.isPinned;
  const isRunning = !!c.isRunning;
  item.className = "drawer-item" + (isActive ? " active" : "") + (isPinned ? " pinned" : "") + (isRunning ? " running" : "");
  item.dataset.id = c.id;

  const timeLabel = formatConvTime(c.mtime);
  const safeTitle = escapeHtml(c.title || t("conv_prefix", { id: c.id.substring(0, 8) }));

  const runningBadgeSvg = `
    <span class="drawer-item-running-badge" title="${escapeHtml(t("agent_running_title"))}">
      <span class="pulse-dot"></span>
      <span>${escapeHtml(t("running_badge"))}</span>
    </span>
  `;

  const pinIconSvg = `
    <svg class="drawer-item-pin-badge" width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5.2v6h1.6v-6H18v-2l-2-2z"/>
    </svg>
  `;

  const chatIconSvg = `
    <svg class="drawer-item-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
    </svg>
  `;

  item.innerHTML = `
    <div class="drawer-item-left">
      ${isPinned ? pinIconSvg : chatIconSvg}
      <span class="drawer-item-title">${safeTitle}</span>
    </div>
    <div class="drawer-item-actions">
      ${isRunning ? runningBadgeSvg : (timeLabel ? `<span class="drawer-item-time">${timeLabel}</span>` : "")}
      <button class="btn-pin-toggle ${isPinned ? "pinned" : ""}" title="${escapeHtml(isPinned ? t("unpin_label") : t("pin_label"))}" type="button">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="${isPinned ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
          <path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5.2v6h1.6v-6H18v-2l-2-2z"/>
        </svg>
      </button>
      ${isActive ? `<span class="drawer-item-active-dot"></span>` : ""}
    </div>
  `;

  item.addEventListener("click", () => switchConversation(c.id, c.title));

  const pinBtn = item.querySelector(".btn-pin-toggle");
  if (pinBtn) {
    pinBtn.addEventListener("click", (e) => togglePinConversation(e, c.id));
  }

  return item;
}

function renderDrawerList(filter = "") {
  const listEl = document.getElementById("drawerList");
  if (!listEl) return;

  const query = (filter || "").toLowerCase().trim();
  const filtered = query
    ? allConversations.filter(c => (c.title && c.title.toLowerCase().includes(query)) || c.id.toLowerCase().includes(query))
    : allConversations;

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="loading-state-text">${escapeHtml(query ? t("nothing_found") : t("no_saved_convs"))}</div>`;
    return;
  }

  listEl.innerHTML = "";

  const pinned = filtered.filter(c => !!c.isPinned);
  const recent = filtered.filter(c => !c.isPinned);

  if (pinned.length > 0) {
    const pinnedHeader = document.createElement("div");
    pinnedHeader.className = "drawer-section-title";
    pinnedHeader.innerHTML = `
      <div class="drawer-section-title-left">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5.2v6h1.6v-6H18v-2l-2-2z"/>
        </svg>
        <span>${escapeHtml(t("pinned_section"))}</span>
      </div>
      <span class="drawer-section-badge">${pinned.length}</span>
    `;
    listEl.appendChild(pinnedHeader);

    pinned.forEach(c => {
      listEl.appendChild(createDrawerItem(c));
    });
  }

  if (recent.length > 0) {
    if (pinned.length > 0 || query) {
      const recentHeader = document.createElement("div");
      recentHeader.className = "drawer-section-title";
      recentHeader.innerHTML = `
        <div class="drawer-section-title-left">
          <span>${escapeHtml(query ? t("other_results") : t("recent_section"))}</span>
        </div>
      `;
      listEl.appendChild(recentHeader);
    }

    recent.forEach(c => {
      listEl.appendChild(createDrawerItem(c));
    });
  }
}

async function loadConversations() {
  if (isSwitchingConv) return;
  try {
    const res = await apiCall("/api/antigravity/conversations");
    if (!res || !res.conversations) return;

    allConversations = res.conversations;
    const badge = document.getElementById("drawerCountBadge");
    if (badge) badge.textContent = allConversations.length;

    if (!currentConvId && res.active_id) {
      currentConvId = res.active_id;
      localStorage.setItem("pc_remote_active_conv_id", currentConvId);
    }
    updateActiveConvTitle(currentConvId);

    const searchInput = document.getElementById("drawerSearchInput");
    renderDrawerList(searchInput ? searchInput.value : "");
  } catch (e) {
    console.error("Failed to load conversations:", e);
  }
}

async function switchConversation(convId, optTitle) {
  if (!convId || convId === currentConvId) {
    closeSidebar();
    return;
  }
  haptic(20);
  closeSidebar();

  currentConvId = convId;
  localStorage.setItem("pc_remote_active_conv_id", convId);
  updateActiveConvTitle(convId, optTitle);
  isSwitchingConv = true;
  userIsAwaitingResponse = false;
  lastMessageCount = 0;
  queuedMessages = [];
  optimisticQueuedItems = [];
  queueExpandedOverride = null;
  editingQueueIndex = null;
  renderQueuedMessages(true);

  const feed = document.getElementById("chatFeed");
  const emptyState = document.getElementById("chatEmptyState");
  const activityBanner = document.getElementById("agentActivityBanner");
  if (activityBanner) activityBanner.style.display = "none";
  currentAgentStatus = "idle";
  updateSendButtonState();
  if (feed) feed.querySelectorAll(".chat-msg").forEach(m => m.remove());
  if (emptyState) emptyState.style.display = "none";

  try {
    await apiCall("/api/antigravity/conversation/switch", "POST", { id: convId });
    await fetchChat(true);
    scrollChatToBottom(true);
    renderDrawerList();
  } catch (e) {
    showToast(t("toast_switch_conv_err"));
  } finally {
    isSwitchingConv = false;
  }
}

async function startNewConversation() {
  haptic(30);
  closeSidebar();

  isSwitchingConv = true;
  userIsAwaitingResponse = false;
  currentConvId = "new";
  lastMessageCount = 0;
  queuedMessages = [];
  optimisticQueuedItems = [];
  queueExpandedOverride = null;
  editingQueueIndex = null;
  renderQueuedMessages(true);
  updateActiveConvTitle("new");

  const feed = document.getElementById("chatFeed");
  const emptyState = document.getElementById("chatEmptyState");
  if (feed) feed.querySelectorAll(".chat-msg").forEach(m => m.remove());
  if (emptyState) emptyState.style.display = "flex";

  try {
    await apiCall("/api/antigravity/conversation/new", "POST");
    await loadConversations();
  } catch (e) {
    showToast(t("toast_new_conv_err"));
  } finally {
    isSwitchingConv = false;
  }
}

function openSidebar() {
  haptic(15);
  const drawer = document.getElementById("conversationsDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  if (drawer) drawer.classList.add("open");
  if (backdrop) backdrop.classList.add("active");
  loadConversations();
  try {
    history.pushState({ drawerOpen: true }, "");
  } catch (e) {}
}

function closeSidebar() {
  const drawer = document.getElementById("conversationsDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  if (drawer && drawer.classList.contains("open")) {
    drawer.classList.remove("open");
  }
  if (backdrop && backdrop.classList.contains("active")) {
    backdrop.classList.remove("active");
  }
}

window.addEventListener("popstate", () => {
  closeSidebar();
});

// --- TELEMETRY & STATUS ---
async function pollStatus() {
  try {
    const pcStatus = await apiCall("/api/pc/status");
    setConnectionState(true);

    if (pcStatus.mac_address) {
      config.mac = pcStatus.mac_address;
      localStorage.setItem("pc_remote_mac", pcStatus.mac_address);
    }

    // Battery & Power State
    if (pcStatus.battery) {
      updateBatteryDisplay(pcStatus.battery);
    }

    // Keep-Awake / Caffeine Mode
    if (pcStatus.keep_awake !== undefined) {
      updateKeepAwakeUI(pcStatus.keep_awake);
    }

    // Game Mode Shield State
    if (pcStatus.game_mode) {
      updateGameModeUI(pcStatus.game_mode);
    }

    // Disks Telemetry (C: & D:)
    if (pcStatus.disks && Array.isArray(pcStatus.disks)) {
      updateDisksUI(pcStatus.disks);
    }

    // Telemetry Gauges
    const cpuStat = document.getElementById("cpuStat");
    const cpuFill = document.getElementById("cpuFill");
    if (cpuStat && cpuFill) {
      const cpu = pcStatus.cpu_pct || 0;
      cpuStat.textContent = `${cpu}%`;
      cpuFill.style.width = `${cpu}%`;
    }

    const ramStat = document.getElementById("ramStat");
    const ramFill = document.getElementById("ramFill");
    if (ramStat && ramFill && pcStatus.memory) {
      const mem = pcStatus.memory;
      ramStat.textContent = `${mem.used_gb} / ${mem.total_gb} ${t("unit_gb")}`;
      ramFill.style.width = `${mem.load_pct}%`;
    }

    const activeWin = document.getElementById("activeWindowTitle");
    if (activeWin) {
      activeWin.textContent = pcStatus.active_window || "—";
    }

    // SteamGhost status badge
    const ghostDesc = document.getElementById("ghostStatusDesc");
    if (ghostDesc) {
      if (pcStatus.steamghost_running) {
        ghostDesc.textContent = t("ghost_running_desc");
        ghostDesc.style.color = "var(--success)";
      } else {
        ghostDesc.textContent = t("ghost_idle_desc");
        ghostDesc.style.color = "var(--text-muted)";
      }
    }

    // Save LAN IP for bidirectional offline fallback (Cloudflare <-> LAN)
    if (pcStatus.lan_ip) {
      localStorage.setItem("pc_remote_lan_ip", pcStatus.lan_ip);
    }

    // Network Guard quick badge update
    if (pcStatus.network) {
      updateNetworkQuickUI(pcStatus.network, pcStatus.cloud_url);
    }

    // Cloudflare Tunnel URL auto-detection & sync
    if (pcStatus.cloud_url) {
      cloudUrl = pcStatus.cloud_url;
      localStorage.setItem("pc_remote_cloud_url", pcStatus.cloud_url);
      if (config.host && config.host.includes("trycloudflare.com") && config.host !== pcStatus.cloud_url) {
        config.host = pcStatus.cloud_url;
        localStorage.setItem("pc_remote_host", pcStatus.cloud_url);
      }
      const box = document.getElementById("cloudTunnelInfoBox");
      const disp = document.getElementById("cloudUrlDisplay");
      if (box && disp) {
        box.style.display = "block";
        disp.value = pcStatus.cloud_url;
      }
    }

    // Antigravity Bridge Status
    const agRes = await apiCall("/api/antigravity/status");
    const ideClosedBanner = document.getElementById("ideClosedBanner");
    const controlsIdeLabel = document.getElementById("controlsIdeStatusLabel");
    if (agRes && agRes.connected) {
      if (ideClosedBanner) ideClosedBanner.style.display = "none";
      if (controlsIdeLabel) controlsIdeLabel.textContent = t("ide_active_label");
      const convInterval = isGameModeActive ? 30000 : 15000;
      if (Date.now() - lastConvSyncTs > convInterval || allConversations.length === 0) {
        lastConvSyncTs = Date.now();
        loadConversations();
      }
    } else {
      if (ideClosedBanner) ideClosedBanner.style.display = "flex";
      if (controlsIdeLabel) controlsIdeLabel.textContent = t("ide_closed_label");
    }

  } catch (err) {
    setConnectionState(false);
  }
}

function setConnectionState(online) {
  isConnected = online;
  const badge = document.getElementById("connBadge");
  const text = document.getElementById("connText");
  const offlineCard = document.getElementById("offlineCard");
  const ideClosedBanner = document.getElementById("ideClosedBanner");

  if (offlineCard) {
    offlineCard.style.display = online ? "none" : "flex";
  }
  if (!online && ideClosedBanner) {
    ideClosedBanner.style.display = "none";
  }

  if (!badge || !text) return;

  if (online) {
    badge.className = "connection-pill connected";
    text.textContent = t("pc_online");
  } else {
    badge.className = "connection-pill disconnected";
    text.textContent = t("offline_label");
  }
}

let isGameModeActive = false;

function updateGameModeUI(gm) {
  if (!gm) return;
  isGameModeActive = !!gm.active;
  const pill = document.getElementById("headerGameModePill");
  const pillName = document.getElementById("headerGameModeName");
  const badge = document.getElementById("gameModeStatusBadge");
  const desc = document.getElementById("gameModeDesc");

  if (pill) {
    pill.style.display = gm.active ? "inline-flex" : "none";
    if (pillName) {
      pillName.textContent = gm.detected_game ? gm.detected_game.replace(/\.exe$/i, "") : t("game_label");
    }
  }

  document.querySelectorAll(".game-mode-btn[data-gamemode]").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-gamemode") === gm.mode);
  });

  if (badge) {
    if (gm.active) {
      badge.textContent = gm.detected_game ? `● ${gm.detected_game}` : `● ${t("gm_shield_on")}`;
      badge.style.color = "#A855F7";
    } else if (gm.mode === "off") {
      badge.textContent = t("gm_off");
      badge.style.color = "var(--text-muted)";
    } else {
      badge.textContent = t("gm_auto");
      badge.style.color = "var(--text-muted)";
    }
  }

  if (desc) {
    if (gm.active) {
      desc.textContent = gm.detected_game
        ? t("gm_desc_game", { game: gm.detected_game })
        : t("gm_desc_forced");
    } else {
      desc.textContent = t("gm_desc_default");
    }
  }
}

function initGameModeControls() {
  const pill = document.getElementById("headerGameModePill");
  if (pill) {
    pill.addEventListener("click", () => {
      haptic(15);
      const navBtn = document.querySelector('.nav-item[data-tab="tabControls"]');
      if (navBtn) navBtn.click();
    });
  }

  document.querySelectorAll(".game-mode-btn[data-gamemode]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const mode = btn.getAttribute("data-gamemode");
      haptic(25);
      try {
        const res = await apiCall("/api/pc/gamemode", "POST", { mode });
        if (res && res.status === "ok") {
          updateGameModeUI(res);
          const msgs = {
            auto: t("gm_toast_auto"),
            on: t("gm_toast_on"),
            off: t("gm_toast_off")
          };
          showToast(msgs[mode] || t("gm_mode_updated"));
        }
      } catch (e) {
        showToast(t("gm_toast_err"));
      }
    });
  });
}

// PC Action Trigger
async function triggerAction(action, extra = {}) {
  haptic(25);
  try {
    const body = Object.assign({ action }, extra);
    const res = await apiCall("/api/pc/action", "POST", body);
    if (res.status === "ok") {
      showToast(t("toast_done_action", { action }));
    } else if (res.blocked_by_game_mode) {
      showToast(res.message || t("gm_blocked_default"));
    } else {
      showToast(t("toast_action_error", { err: res.message || action }));
    }
  } catch (e) {
    showToast(t("toast_pc_conn_err"));
  }
}

// Active Windows & Process Manager
async function fetchActiveWindows() {
  const container = document.getElementById("activeWindowsList");
  if (!container) return;

  try {
    const res = await apiCall("/api/pc/windows");
    if (!res || !res.windows) return;

    if (res.windows.length === 0) {
      container.innerHTML = `<div style="text-align: center; color: var(--text-muted); font-size: 12px; padding: 12px 0;">${escapeHtml(t("no_active_windows"))}</div>`;
      return;
    }

    container.innerHTML = "";
    res.windows.forEach(w => {
      const item = document.createElement("div");
      item.className = "window-item";

      item.innerHTML = `
        <div style="display: flex; align-items: center; gap: 8px; flex: 1; overflow: hidden;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--text-secondary); flex-shrink: 0;"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line></svg>
          <div style="display: flex; flex-direction: column; overflow: hidden;">
            <span class="window-title" title="${escapeHtml(w.title)}">${escapeHtml(w.title)}</span>
            <span style="font-size: 10px; color: var(--text-muted);">${escapeHtml(w.process_name || "pid: " + w.pid)}</span>
          </div>
        </div>
        <div class="window-actions">
          <button class="btn-win-action btn-window-focus" title="${escapeHtml(t("focus_title"))}">${escapeHtml(t("focus_btn"))}</button>
          <button class="btn-win-action btn-window-kill" title="${escapeHtml(t("close_win_title"))}">${escapeHtml(t("hotkey_close"))}</button>
        </div>
      `;

      item.querySelector(".btn-window-focus").addEventListener("click", () => {
        triggerAction("focus_window", { hwnd: w.hwnd });
        showToast(t("toast_focused_win", { title: w.title.slice(0, 20) }));
      });

      item.querySelector(".btn-window-kill").addEventListener("click", () => {
        triggerAction("close_window", { hwnd: w.hwnd, force: true });
        showToast(t("toast_closed_win", { title: w.process_name || w.title.slice(0, 15) }));
        setTimeout(fetchActiveWindows, 600);
      });

      container.appendChild(item);
    });
  } catch (e) {
    if (container) {
      container.innerHTML = `<div style="text-align: center; color: var(--text-muted); font-size: 12px; padding: 12px 0;">${escapeHtml(t("windows_load_err"))}</div>`;
    }
  }
}

// Clipboard Functions
async function refreshClipboard() {
  haptic(20);
  try {
    const res = await apiCall("/api/clipboard");
    const box = document.getElementById("pcClipboardView");
    if (box) {
      box.textContent = res.text || t("pc_clip_empty");
    }
    showToast(t("toast_clip_read"));
  } catch (e) {
    showToast(t("toast_clip_read_err"));
  }
}

async function sendClipboardText() {
  const input = document.getElementById("clipInput");
  if (!input) return;
  const text = input.value;
  if (!text) return;
  haptic(30);

  try {
    const res = await apiCall("/api/clipboard", "POST", { text });
    if (res.status === "ok") {
      showToast(t("toast_clip_sent"));
      input.value = "";
      refreshClipboard();
    }
  } catch (e) {
    showToast(t("toast_clip_send_err"));
  }
}

// --- EVENT LISTENERS SETUP ---
function setupEvents() {
  // Navigation Tabs
  const navItems = document.querySelectorAll(".nav-item");
  navItems.forEach(item => {
    item.addEventListener("click", () => {
      haptic(15);
      navItems.forEach(n => n.classList.remove("active"));
      document.querySelectorAll(".tab-pane").forEach(p => p.classList.remove("active"));

      item.classList.add("active");
      const targetId = item.getAttribute("data-tab");
      activeTab = targetId;
      const targetPane = document.getElementById(targetId);
      if (targetPane) targetPane.classList.add("active");

      if (targetId === "tabAntigravity") {
        fetchChat(true);
      } else if (targetId === "tabControls") {
        fetchActiveWindows();
        fetchProcesses();
        fetchAccounts();
        fetchQuotaAndPlan();
        refreshNetworkStatus();
      } else if (targetId === "tabApps") {
        fetchActiveWindows();
        if (!currentFsPath) loadFsDirectory("");
      } else if (targetId === "tabMonitor") {
        pollTelemetry();
        if (!currentMonitorScreenshot) loadMonitorScreenshot();
      }
    });
  });

  // Prompt Textarea & Auto-resize
  const promptInput = document.getElementById("promptInput");
  if (promptInput) {
    promptInput.addEventListener("input", () => {
      promptInput.style.height = "auto";
      promptInput.style.height = Math.min(promptInput.scrollHeight, 120) + "px";
      updateSendButtonState();
    });

    promptInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendPrompt();
      }
    });
  }

  // Queued Messages Card Toggle Arrow
  const queuedHeader = document.getElementById("queuedCardHeader");
  if (queuedHeader) {
    queuedHeader.addEventListener("click", () => {
      haptic(15);
      const items = getEffectiveQueuedMessages();
      const currentlyExpanded = (queueExpandedOverride !== null)
        ? queueExpandedOverride
        : (items.length <= 2);
      queueExpandedOverride = !currentlyExpanded;
      renderQueuedMessages(true);
    });
  }

  // Send Button
  const btnSend = document.getElementById("btnSendPrompt");
  if (btnSend) btnSend.addEventListener("click", sendPrompt);

  // Emergency Stop Execution Button
  const btnStop = document.getElementById("btnStopExecution");
  if (btnStop) btnStop.addEventListener("click", stopAgentExecution);

  // PC Screenshot Capture Button
  const btnCapturePC = document.getElementById("btnCapturePCScreen");
  if (btnCapturePC) btnCapturePC.addEventListener("click", capturePCScreen);

  // Voice Input (Dictation) Button
  const btnVoice = document.getElementById("btnVoiceInput");
  if (btnVoice) btnVoice.addEventListener("click", toggleVoiceInput);

  // Fullscreen Image Modal Events for Chat Composer
  const previewBox = document.getElementById("imagePreviewContainer");
  if (previewBox) {
    previewBox.addEventListener("click", (e) => {
      if (e.target.closest("#btnRemoveAttachment")) return;
      if (currentAttachedImage) {
        openImageModal(currentAttachedImage, currentAttachedFileName || t("pc_screen_modal_title"));
      }
    });
  }

  const btnCloseModal = document.getElementById("btnCloseImageModal");
  if (btnCloseModal) btnCloseModal.addEventListener("click", closeImageModal);

  const imgModal = document.getElementById("imageModal");
  if (imgModal) {
    imgModal.addEventListener("click", (e) => {
      // Only close if user tapped the dark backdrop outside the modal card
      if (e.target === imgModal) {
        closeImageModal();
      }
    });
  }

  // Initialize interactive pinch-to-zoom, pan, double-tap and button controls for screenshots
  initZoomGestures();

  // Live Screen Snapshot in Monitor Tab
  const btnRefreshScreen = document.getElementById("btnRefreshScreenSnapshot");
  if (btnRefreshScreen) {
    btnRefreshScreen.addEventListener("click", () => {
      haptic(25);
      showToast(t("toast_refreshing_snapshot"));
      loadMonitorScreenshot();
    });
  }

  const screenBox = document.getElementById("screenPreviewBox");
  if (screenBox) {
    screenBox.addEventListener("click", () => {
      if (currentMonitorScreenshot) {
        openImageModal(currentMonitorScreenshot, t("pc_live_view_title"));
      } else {
        loadMonitorScreenshot();
      }
    });
  }

  // Chat Feed Image Click Delegation (open modal for sent screenshots)
  const chatFeed = document.getElementById("chatFeed");
  if (chatFeed) {
    chatFeed.addEventListener("click", (e) => {
      const thumb = e.target.closest(".msg-attachment-thumb");
      if (thumb && thumb.src) {
        openImageModal(thumb.src, t("chat_screenshot_title"));
      }
    });
  }

  // Refresh Telemetry Button
  const btnRefTelemetry = document.getElementById("btnRefreshTelemetry");
  if (btnRefTelemetry) {
    btnRefTelemetry.addEventListener("click", () => {
      haptic(20);
      pollTelemetry();
      showToast(t("toast_telemetry_updated"));
    });
  }

  // File Attachment & Image Picking
  const btnAttach = document.getElementById("btnAttach");
  const fileInput = document.getElementById("imageFileInput");
  const btnRemoveAttach = document.getElementById("btnRemoveAttachment");

  if (btnAttach && fileInput) {
    btnAttach.addEventListener("click", () => {
      haptic(20);
      fileInput.click();
    });
    fileInput.addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) {
        attachImageFile(e.target.files[0]);
      }
    });
  }

  if (btnRemoveAttach) {
    btnRemoveAttach.addEventListener("click", () => {
      haptic(15);
      clearAttachedImage();
    });
  }

  // Clipboard Paste Listener (Ctrl+V / Mobile Paste)
  window.addEventListener("paste", (e) => {
    if (!e.clipboardData || !e.clipboardData.items) return;
    const items = e.clipboardData.items;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf("image") !== -1) {
        e.preventDefault();
        const file = items[i].getAsFile();
        if (file) {
          attachImageFile(file);
          break;
        }
      }
    }
  });

  // Quick Chips
  document.querySelectorAll(".chip[data-prompt]").forEach(chip => {
    chip.addEventListener("click", () => {
      haptic(15);
      const text = chip.getAttribute("data-prompt");
      if (promptInput) {
        promptInput.value = text;
        promptInput.focus();
        promptInput.style.height = "auto";
        updateSendButtonState();
      }
    });
  });

  // Sidebar Drawer Events
  const btnToggleSidebar = document.getElementById("btnToggleSidebar");
  const btnOpenSidebar = document.getElementById("btnOpenSidebar");
  const btnCloseDrawer = document.getElementById("btnCloseDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const btnDrawerNewChat = document.getElementById("btnDrawerNewChat");
  const btnNewChat = document.getElementById("btnNewChat");
  const drawerSearchInput = document.getElementById("drawerSearchInput");

  if (btnToggleSidebar) btnToggleSidebar.addEventListener("click", openSidebar);
  if (btnOpenSidebar) btnOpenSidebar.addEventListener("click", openSidebar);
  if (btnCloseDrawer) btnCloseDrawer.addEventListener("click", closeSidebar);
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeSidebar);
  if (btnDrawerNewChat) btnDrawerNewChat.addEventListener("click", startNewConversation);
  if (btnNewChat) btnNewChat.addEventListener("click", startNewConversation);

  if (drawerSearchInput) {
    drawerSearchInput.addEventListener("input", (e) => {
      renderDrawerList(e.target.value);
    });
  }

  // Wake-on-LAN Shared Trigger (Wi-Fi + Ethernet MACs)
  function sendWakeOnLanPacket() {
    haptic(40);
    if (window.AndroidBridge && typeof window.AndroidBridge.sendWakeOnLan === "function") {
      const macs = new Set([config.mac || "A83B7676208F", "A83B7676208F", "BCECA04104C0"]);
      macs.forEach(m => {
        try { window.AndroidBridge.sendWakeOnLan(m); } catch (e) {}
      });
      showToast(t("toast_wol_sent"));
    } else {
      showToast(t("toast_wol_apk_only"));
    }
    for (let i = 1; i <= 10; i++) {
      setTimeout(pollStatus, i * 1500);
    }
  }

  // Launch / Restart Antigravity IDE helper
  async function triggerLaunchAntigravity(restart = false, triggerBtn = null) {
    haptic(30);
    if (triggerBtn) triggerBtn.disabled = true;
    showToast(restart ? t("toast_ide_restarting") : t("toast_ide_launching"));
    try {
      const res = await apiCall("/api/antigravity/launch", "POST", {
        restart,
        conversation_id: currentConvId || ""
      });
      if (res && res.status === "ok") {
        showToast(res.message || t("toast_ide_ready"));
        await pollStatus();
        if (currentConvId) await fetchChat(true);
      } else {
        showToast(res?.message || t("toast_ide_waiting"));
      }
    } catch (e) {
      showToast(t("toast_ide_launch_err", { err: e.message }));
    } finally {
      if (triggerBtn) setTimeout(() => { triggerBtn.disabled = false; }, 2500);
    }
  }

  const btnWol = document.getElementById("btnWakeOnLan");
  if (btnWol) btnWol.addEventListener("click", sendWakeOnLanPacket);

  const btnControlsWakePc = document.getElementById("btnControlsWakePc");
  if (btnControlsWakePc) btnControlsWakePc.addEventListener("click", sendWakeOnLanPacket);

  const btnBannerLaunchIde = document.getElementById("btnBannerLaunchIde");
  if (btnBannerLaunchIde) btnBannerLaunchIde.addEventListener("click", () => triggerLaunchAntigravity(false, btnBannerLaunchIde));

  const btnControlsLaunchIde = document.getElementById("btnControlsLaunchIde");
  if (btnControlsLaunchIde) btnControlsLaunchIde.addEventListener("click", () => triggerLaunchAntigravity(false, btnControlsLaunchIde));

  // Connect via live Secret Gist Beacon / Cloudflare URL from offline banner
  const btnConnectCloud = document.getElementById("btnConnectCloud");
  if (btnConnectCloud) {
    btnConnectCloud.addEventListener("click", async () => {
      haptic(30);
      showToast(t("toast_searching_pc"));
      const url = await discoverCloudUrl(true, true);
      if (url) {
        config.host = url;
        localStorage.setItem("pc_remote_host", url);
        showToast(t("toast_connecting_cf"));
        pollStatus();
        loadConversations();
        fetchChat(true);
      } else {
        showToast(t("toast_paste_cf_settings"));
        openSettingsModal(false);
      }
    });
  }

  // Volume Buttons
  const btnVolDown = document.getElementById("btnVolDown");
  if (btnVolDown) btnVolDown.addEventListener("click", () => triggerAction("volume_down", { steps: 3 }));

  const btnVolUp = document.getElementById("btnVolUp");
  if (btnVolUp) btnVolUp.addEventListener("click", () => triggerAction("volume_up", { steps: 3 }));

  const btnVolMute = document.getElementById("btnVolMute");
  if (btnVolMute) btnVolMute.addEventListener("click", () => triggerAction("volume_mute"));

  // Media Buttons
  const btnMediaPrev = document.getElementById("btnMediaPrev");
  if (btnMediaPrev) btnMediaPrev.addEventListener("click", () => triggerAction("media_prev"));

  const btnMediaPlay = document.getElementById("btnMediaPlay");
  if (btnMediaPlay) btnMediaPlay.addEventListener("click", () => triggerAction("play_pause"));

  const btnMediaNext = document.getElementById("btnMediaNext");
  if (btnMediaNext) btnMediaNext.addEventListener("click", () => triggerAction("media_next"));

  // System Buttons
  const btnLockPc = document.getElementById("btnLockPc");
  if (btnLockPc) btnLockPc.addEventListener("click", () => triggerAction("lock"));

  const btnScreenOff = document.getElementById("btnScreenOff");
  if (btnScreenOff) btnScreenOff.addEventListener("click", () => triggerAction("screen_off"));

  const btnSleepPc = document.getElementById("btnSleepPc");
  if (btnSleepPc) btnSleepPc.addEventListener("click", () => {
    if (confirm(t("confirm_sleep"))) {
      triggerAction("sleep");
    }
  });

  const btnShutdownPc = document.getElementById("btnShutdownPc");
  if (btnShutdownPc) btnShutdownPc.addEventListener("click", () => {
    if (confirm(t("confirm_shutdown"))) {
      triggerAction("shutdown");
      showToast(t("toast_shutdown_5s"));
    }
  });

  const btnRestartPc = document.getElementById("btnRestartPc");
  if (btnRestartPc) btnRestartPc.addEventListener("click", () => {
    if (confirm(t("confirm_restart"))) {
      triggerAction("restart");
      showToast(t("toast_restarting_pc"));
    }
  });

  const btnCancelRestart = document.getElementById("btnCancelRestart");
  if (btnCancelRestart) btnCancelRestart.addEventListener("click", () => {
    triggerAction("cancel_shutdown");
    showToast(t("toast_shutdown_cancelled"));
  });

  // Browser Search
  const webSearchInput = document.getElementById("webSearchInput");
  const btnOpenWebSearch = document.getElementById("btnOpenWebSearch");
  const handleOpenWeb = () => {
    if (!webSearchInput) return;
    const q = webSearchInput.value.trim();
    if (!q) {
      showToast(t("toast_enter_url"));
      return;
    }
    triggerAction("open_url", { text: q });
    showToast(t("toast_opening_url", { q }));
  };

  if (btnOpenWebSearch) btnOpenWebSearch.addEventListener("click", handleOpenWeb);
  if (webSearchInput) {
    webSearchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleOpenWeb();
      }
    });
  }

  // Window Hotkeys Pad
  const btnHotCloseActive = document.getElementById("btnHotCloseActive");
  if (btnHotCloseActive) {
    btnHotCloseActive.addEventListener("click", () => {
      triggerAction("close_active");
      setTimeout(fetchActiveWindows, 700);
    });
  }

  const hotkeysMap = {
    btnHotMinimizeAll: "win_d",
    btnHotAltTab: "alt_tab",
    btnHotCloseTab: "ctrl_w",
    btnHotFullscreen: "f11",
    btnHotRefresh: "f5",
    btnHotEsc: "esc",
    btnHotEnter: "enter",
    btnHotSpace: "space",
  };

  Object.entries(hotkeysMap).forEach(([btnId, key]) => {
    const el = document.getElementById(btnId);
    if (el) {
      el.addEventListener("click", () => triggerAction("hotkey", { key }));
    }
  });

  // Windows List Refresh
  const btnRefWin = document.getElementById("btnRefreshWindows");
  if (btnRefWin) {
    btnRefWin.addEventListener("click", () => {
      haptic(20);
      fetchActiveWindows();
      showToast(t("toast_windows_updated"));
    });
  }

  // App Cards
  document.querySelectorAll(".app-card[data-app]").forEach(card => {
    card.addEventListener("click", () => {
      const app = card.getAttribute("data-app");
      triggerAction("launch", { app });
    });
  });

  // Clipboard
  const btnRefreshClip = document.getElementById("btnRefreshClip");
  if (btnRefreshClip) btnRefreshClip.addEventListener("click", refreshClipboard);

  const btnSendClip = document.getElementById("btnSendClip");
  if (btnSendClip) btnSendClip.addEventListener("click", sendClipboardText);

  // Settings Modal
  const modal = document.getElementById("settingsModal");
  const btnSettings = document.getElementById("btnSettings");
  const btnCancel = document.getElementById("btnCancelSettings");
  const btnSave = document.getElementById("btnSaveSettings");
  const hostInput = document.getElementById("serverHostInput");
  const portInput = document.getElementById("serverPortInput");

  if (btnSettings && modal) {
    btnSettings.addEventListener("click", () => {
      haptic(20);
      openSettingsModal();
    });
  }

  const btnUseCloud = document.getElementById("btnUseCloudUrl");
  if (btnUseCloud) {
    btnUseCloud.addEventListener("click", () => {
      haptic(25);
      const disp = document.getElementById("cloudUrlDisplay");
      if (disp && hostInput && disp.value) {
        hostInput.value = disp.value;
        showToast(t("toast_cf_pasted"));
      }
    });
  }

  const btnDownloadApk = document.getElementById("btnDownloadApkFromWeb");
  if (btnDownloadApk) {
    btnDownloadApk.addEventListener("click", () => {
      haptic(25);
      const apkUrl = getApiUrl("/download/apk");
      if (window.AndroidBridge && typeof window.AndroidBridge.openInExternalBrowser === "function") {
        window.AndroidBridge.openInExternalBrowser(apkUrl);
      } else {
        window.location.href = apkUrl;
      }
      showToast(t("toast_apk_downloading"));
    });
  }

  if (btnCancel && modal) {
    btnCancel.addEventListener("click", () => {
      haptic(15);
      modal.classList.remove("active");
    });
  }

  if (btnSave && modal) {
    btnSave.addEventListener("click", () => {
      haptic(25);
      const newHost = hostInput ? hostInput.value.trim() : "";
      const newPort = portInput ? portInput.value.trim() : "";
      if (newHost) {
        config.host = newHost;
        localStorage.setItem("pc_remote_host", newHost);
      }
      if (newPort) {
        config.port = newPort;
        localStorage.setItem("pc_remote_port", newPort);
      }
      modal.classList.remove("active");
      showToast(t("toast_settings_saved"));
      pollStatus();
      loadConversations();
      fetchChat(true);
    });
  }

  // Remote Terminal & Extended Remote Tools
  initRemoteTerminal();
  initChatSearch();
  initTrackpad();
  initCmdPresets();
  initProcessManager();
  initFileExplorer();
  initBrightnessControls();
}

// Remote Terminal Execution
function initRemoteTerminal() {
  const btnRun = document.getElementById("btnRunCmd");
  const input = document.getElementById("cmdInput");
  const outWrapper = document.getElementById("cmdOutputWrapper");
  const outPre = document.getElementById("cmdOutput");
  const statusBadge = document.getElementById("cmdStatusBadge");
  const btnCopy = document.getElementById("btnCopyCmdOutput");
  const btnClear = document.getElementById("btnClearCmdOutput");

  if (!btnRun || !input) return;

  const runCommand = async () => {
    const cmd = input.value.trim();
    if (!cmd) return;
    haptic(30);
    btnRun.disabled = true;
    if (statusBadge) {
      statusBadge.style.display = "inline-block";
      statusBadge.textContent = t("running_status");
      statusBadge.style.color = "var(--text-muted)";
    }
    if (outWrapper) outWrapper.style.display = "block";
    if (outPre) outPre.textContent = t("cmd_starting");

    try {
      const res = await apiCall("/api/pc/cmd", "POST", { command: cmd });
      if (res && res.status === "ok") {
        if (statusBadge) {
          statusBadge.textContent = t("cmd_exit_code", { code: res.exit_code });
          statusBadge.style.color = res.exit_code === 0 ? "var(--success)" : "var(--danger)";
        }
        if (outPre) outPre.textContent = res.output;
      } else {
        if (statusBadge) {
          statusBadge.textContent = t("error_label");
          statusBadge.style.color = "var(--danger)";
        }
        if (outPre) outPre.textContent = res?.message || t("unknown_error");
      }
    } catch (e) {
      if (statusBadge) {
        statusBadge.textContent = t("net_failure");
        statusBadge.style.color = "var(--danger)";
      }
      if (outPre) outPre.textContent = t("toast_conn_error", { err: e.message });
    } finally {
      btnRun.disabled = false;
    }
  };

  btnRun.addEventListener("click", runCommand);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand();
    }
  });

  if (btnCopy && outPre) {
    btnCopy.addEventListener("click", () => {
      if (!outPre.textContent) return;
      navigator.clipboard.writeText(outPre.textContent).then(() => {
        showToast(t("toast_output_copied"));
      }).catch(() => {});
    });
  }

  if (btnClear && outPre && outWrapper && statusBadge) {
    btnClear.addEventListener("click", () => {
      outPre.textContent = "";
      outWrapper.style.display = "none";
      statusBadge.style.display = "none";
    });
  }
}

// --- 1. CHAT SEARCH ---
function initChatSearch() {
  const btnToggle = document.getElementById("btnToggleChatSearch");
  const bar = document.getElementById("chatSearchBar");
  const input = document.getElementById("chatSearchInput");
  const btnClose = document.getElementById("btnCloseChatSearch");

  if (!btnToggle || !bar || !input) return;

  btnToggle.addEventListener("click", () => {
    haptic(15);
    const isOpen = bar.style.display !== "none";
    bar.style.display = isOpen ? "none" : "flex";
    if (!isOpen) {
      input.focus();
    } else {
      input.value = "";
      filterChatMessages("");
    }
  });

  if (btnClose) {
    btnClose.addEventListener("click", () => {
      bar.style.display = "none";
      input.value = "";
      filterChatMessages("");
    });
  }

  input.addEventListener("input", () => {
    filterChatMessages(input.value.trim().toLowerCase());
  });
}

function filterChatMessages(query) {
  const feed = document.getElementById("chatFeed");
  if (!feed) return;
  const msgs = feed.querySelectorAll(".chat-msg");
  msgs.forEach(m => {
    if (!query) {
      m.style.display = "";
      m.style.opacity = "";
    } else {
      const txt = m.textContent.toLowerCase();
      if (txt.includes(query)) {
        m.style.display = "";
        m.style.opacity = "1";
      } else {
        m.style.opacity = "0.2";
      }
    }
  });
}

// --- 2. VIRTUAL TRACKPAD & REMOTE TYPING ---
function initTrackpad() {
  const surface = document.getElementById("trackpadSurface");
  const btnLeft = document.getElementById("btnMouseLeft");
  const btnDouble = document.getElementById("btnMouseDouble");
  const btnRight = document.getElementById("btnMouseRight");
  const directInput = document.getElementById("directTypeInput");
  const btnDirectType = document.getElementById("btnDirectType");

  if (!surface) return;

  let lastX = 0, lastY = 0;
  let pendingDx = 0, pendingDy = 0;
  let isTouching = false;
  let moved = false;
  let throttleTimer = null;

  surface.addEventListener("touchstart", (e) => {
    if (e.touches.length === 1) {
      isTouching = true;
      moved = false;
      pendingDx = 0;
      pendingDy = 0;
      lastX = e.touches[0].clientX;
      lastY = e.touches[0].clientY;
      surface.classList.add("active");
    }
  }, { passive: false });

  surface.addEventListener("touchmove", (e) => {
    if (!isTouching || e.touches.length !== 1) return;
    e.preventDefault();
    const curX = e.touches[0].clientX;
    const curY = e.touches[0].clientY;
    const dx = Math.round((curX - lastX) * 1.8);
    const dy = Math.round((curY - lastY) * 1.8);
    lastX = curX;
    lastY = curY;

    if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
      moved = true;
      pendingDx += dx;
      pendingDy += dy;
      const isForceInput = () => !!document.getElementById("chkForceInputInGame")?.checked;
      let lastGameBlockToastTs = 0;
      const sendMouseCmd = (payload) => {
        const body = Object.assign({}, payload, { force: isForceInput() });
        apiCall("/api/pc/mouse", "POST", body).then(r => {
          if (r && r.blocked_by_game_mode && Date.now() - lastGameBlockToastTs > 2500) {
            lastGameBlockToastTs = Date.now();
            showToast(r.message || t("gm_mouse_blocked"));
          }
        }).catch(() => {});
      };

      if (!throttleTimer) {
        throttleTimer = setTimeout(() => {
          throttleTimer = null;
          const sendDx = pendingDx;
          const sendDy = pendingDy;
          pendingDx = 0;
          pendingDy = 0;
          if (sendDx !== 0 || sendDy !== 0) {
            sendMouseCmd({ action: "move", dx: sendDx, dy: sendDy });
          }
        }, 25);
      }
    }
  }, { passive: false });

  const isForceInputClick = () => !!document.getElementById("chkForceInputInGame")?.checked;
  const sendTrackClick = (btnType) => {
    apiCall("/api/pc/mouse", "POST", { action: "click", button: btnType, force: isForceInputClick() }).then(r => {
      if (r && r.blocked_by_game_mode) {
        showToast(r.message || t("gm_click_blocked"));
      }
    }).catch(() => {});
  };

  surface.addEventListener("touchend", () => {
    surface.classList.remove("active");
    if (isTouching && !moved) {
      haptic(20);
      sendTrackClick("left");
    }
    isTouching = false;
  });

  if (btnLeft) {
    btnLeft.addEventListener("click", () => {
      haptic(15);
      sendTrackClick("left");
    });
  }

  if (btnDouble) {
    btnDouble.addEventListener("click", () => {
      haptic(25);
      sendTrackClick("double");
    });
  }

  if (btnRight) {
    btnRight.addEventListener("click", () => {
      haptic(20);
      sendTrackClick("right");
    });
  }

  // Virtual Hotkeys
  document.querySelectorAll(".vkey-btn[data-key]").forEach(btn => {
    btn.addEventListener("click", () => {
      haptic(20);
      const key = btn.getAttribute("data-key");
      triggerAction("hotkey", { key, name: key, force: isForceInputClick() });
    });
  });

  // Direct Unicode Typing
  const sendTypedText = () => {
    const text = directInput ? directInput.value : "";
    if (!text) return;
    haptic(25);
    apiCall("/api/pc/type", "POST", { text, force: isForceInputClick() }).then(r => {
      if (r && r.blocked_by_game_mode) {
        showToast(r.message || t("gm_type_blocked"));
      } else {
        showToast(t("toast_typed_ok"));
        if (directInput) directInput.value = "";
      }
    }).catch(e => {
      showToast(t("toast_type_err", { err: e.message }));
    });
  };

  if (btnDirectType) btnDirectType.addEventListener("click", sendTypedText);
  if (directInput) {
    directInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        sendTypedText();
      }
    });
  }
}

// --- 3. TERMINAL PRESETS ---
function initCmdPresets() {
  const chips = document.querySelectorAll(".cmd-preset-chip[data-cmd]");
  const input = document.getElementById("cmdInput");
  const btnRun = document.getElementById("btnRunCmd");
  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      haptic(15);
      if (input) {
        input.value = chip.getAttribute("data-cmd");
        if (btnRun) btnRun.click();
      }
    });
  });
}

// --- 4. PROCESS MANAGER ---
async function fetchProcesses() {
  const list = document.getElementById("processList");
  if (!list) return;
  try {
    const res = await apiCall("/api/pc/processes?limit=12");
    if (!res || !res.processes) {
      list.innerHTML = `<div class="loading-state-text">${escapeHtml(t("proc_load_err"))}</div>`;
      return;
    }
    list.innerHTML = "";
    res.processes.forEach(p => {
      const item = document.createElement("div");
      item.className = "process-item";
      item.innerHTML = `
        <div class="process-info">
          <span class="process-name">${escapeHtml(p.name)}</span>
          <span class="process-meta">${escapeHtml(t("proc_meta_fmt", { pid: p.pid, mem: p.mem_mb, cpu: p.cpu }))}</span>
        </div>
        <button class="btn-kill-proc" data-pid="${p.pid}" type="button">${escapeHtml(t("kill_proc_btn"))}</button>
      `;
      const killBtn = item.querySelector(".btn-kill-proc");
      killBtn.addEventListener("click", async () => {
        haptic(30);
        if (confirm(t("confirm_kill_proc", { name: p.name, pid: p.pid }))) {
          const kRes = await apiCall("/api/pc/process/kill", "POST", { pid: p.pid });
          if (kRes && kRes.status === "ok") {
            showToast(t("toast_proc_killed", { name: p.name }));
            item.remove();
          } else {
            showToast(t("toast_action_error", { err: kRes?.message || t("kill_failed") }));
          }
        }
      });
      list.appendChild(item);
    });
  } catch (e) {
    list.innerHTML = `<div class="loading-state-text">${escapeHtml(t("proc_fetch_fail"))}</div>`;
  }
}

function initProcessManager() {
  const btnRefresh = document.getElementById("btnRefreshProcesses");
  if (btnRefresh) {
    btnRefresh.addEventListener("click", () => {
      haptic(15);
      fetchProcesses();
    });
  }
}

// --- 5. REMOTE FILE EXPLORER ---
let currentFsPath = "";
async function loadFsDirectory(path = "") {
  const list = document.getElementById("fsFileList");
  const label = document.getElementById("fsCurrentDirLabel");
  const btnUp = document.getElementById("btnFsUp");
  const btnHome = document.getElementById("btnFsHome");
  if (!list) return;

  list.innerHTML = `<div class="loading-state-text">${escapeHtml(t("loading_files"))}</div>`;
  try {
    const pParam = path ? `?path=${encodeURIComponent(path)}` : "";
    const res = await apiCall(`/api/fs/list${pParam}`);
    if (!res || res.status !== "ok") {
      list.innerHTML = `<div class="loading-state-text">${escapeHtml(res?.message || t("folder_read_err"))}</div>`;
      return;
    }

    currentFsPath = res.current || "";
    if (label) label.textContent = res.is_root ? t("fs_root_folders") : (currentFsPath.split(/[\\\\/]/).pop() || currentFsPath);
    if (btnUp) {
      btnUp.style.display = res.is_root ? "none" : "inline-block";
      btnUp.onclick = () => loadFsDirectory(res.parent);
    }
    if (btnHome) {
      btnHome.className = "fs-crumb-btn" + (res.is_root ? " active" : "");
    }

    if (res.items.length === 0) {
      list.innerHTML = `<div class="loading-state-text">${escapeHtml(t("folder_empty"))}</div>`;
      return;
    }

    list.innerHTML = "";
    res.items.forEach(it => {
      const itemEl = document.createElement("div");
      itemEl.className = "fs-item";
      const iconSvg = it.is_dir
        ? `<svg class="fs-item-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>`
        : `<svg class="fs-item-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path><polyline points="13 2 13 9 20 9"></polyline></svg>`;
      const sizeLabel = it.is_dir ? t("folder_word") : formatBytes(it.size);

      itemEl.innerHTML = `
        <div class="fs-item-left">
          ${iconSvg}
          <span class="fs-item-name" title="${escapeHtml(it.path)}">${escapeHtml(it.name)}</span>
        </div>
        <span class="fs-item-size">${sizeLabel}</span>
      `;

      itemEl.addEventListener("click", () => {
        haptic(15);
        if (it.is_dir) {
          loadFsDirectory(it.path);
        } else {
          const dlUrl = getApiUrl(`/api/fs/download?path=${encodeURIComponent(it.path)}`);
          if (window.AndroidBridge && typeof window.AndroidBridge.openInExternalBrowser === "function") {
            window.AndroidBridge.openInExternalBrowser(dlUrl);
          } else {
            window.open(dlUrl, "_blank");
          }
        }
      });

      list.appendChild(itemEl);
    });
  } catch (e) {
    list.innerHTML = `<div class="loading-state-text">${escapeHtml(t("read_fail_fmt", { err: e.message }))}</div>`;
  }
}

function formatBytes(bytes) {
  const sizes = t("bytes_units");
  if (!bytes || bytes === 0) return `0 ${sizes[0]}`;
  const k = 1024;
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + (sizes[i] || sizes[0]);
}

function initFileExplorer() {
  const btnHome = document.getElementById("btnFsHome");
  const btnRefresh = document.getElementById("btnRefreshFs");
  if (btnHome) btnHome.addEventListener("click", () => loadFsDirectory(""));
  if (btnRefresh) btnRefresh.addEventListener("click", () => loadFsDirectory(currentFsPath));
}

// --- 6. LAPTOP BRIGHTNESS ---
function initBrightnessControls() {
  const label = document.getElementById("brightnessLabel");
  document.querySelectorAll(".btn-brightness-step[data-level]").forEach(btn => {
    btn.addEventListener("click", async () => {
      haptic(20);
      const level = parseInt(btn.getAttribute("data-level"), 10);
      try {
        const res = await apiCall("/api/pc/brightness", "POST", { level });
        if (res && res.status === "ok") {
          showToast(t("toast_brightness", { level }));
          if (label) label.textContent = `${level}%`;
        }
      } catch (e) {
        showToast(t("toast_brightness_err", { err: e.message }));
      }
    });
  });
}

// --- 7. USER CUSTOM MACROS ---
function getSavedMacros() {
  try {
    const raw = localStorage.getItem("pc_remote_custom_macros");
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return [...(I18N[currentLang]?.default_macros || I18N.en.default_macros)];
}

function saveMacros(macros) {
  try {
    localStorage.setItem("pc_remote_custom_macros", JSON.stringify(macros));
  } catch (e) {}
}

function renderCustomMacros() {
  const container = document.getElementById("customMacrosList");
  if (!container) return;
  const macros = getSavedMacros();
  container.innerHTML = "";

  macros.forEach((m, idx) => {
    const chip = document.createElement("button");
    chip.className = "macro-chip";
    chip.type = "button";
    chip.innerHTML = `
      <span>${escapeHtml(m.name)}</span>
      <span class="macro-chip-del" data-idx="${idx}" title="${escapeHtml(t("delete_macro_title"))}">✕</span>
    `;

    chip.addEventListener("click", (e) => {
      if (e.target.classList.contains("macro-chip-del")) {
        e.stopPropagation();
        macros.splice(idx, 1);
        saveMacros(macros);
        renderCustomMacros();
        showToast(t("toast_macro_deleted"));
        return;
      }
      haptic(25);
      injectAndSendPrompt(m.prompt);
    });

    container.appendChild(chip);
  });
}

function initCustomMacros() {
  renderCustomMacros();
  const btnAdd = document.getElementById("btnAddCustomMacro");
  if (btnAdd) {
    btnAdd.addEventListener("click", () => {
      haptic(20);
      const name = prompt(t("prompt_macro_name"));
      if (!name || !name.trim()) return;
      const promptText = prompt(t("prompt_macro_text", { name: name.trim() }));
      if (!promptText || !promptText.trim()) return;
      const macros = getSavedMacros();
      macros.push({ name: name.trim(), prompt: promptText.trim() });
      saveMacros(macros);
      renderCustomMacros();
      showToast(t("toast_macro_added", { name: name.trim() }));
    });
  }
}

function injectAndSendPrompt(text) {
  const input = document.getElementById("promptInput");
  if (!input) return;
  input.value = text;
  updateSendButtonState();
  const btnSend = document.getElementById("btnSendPrompt");
  if (btnSend) btnSend.click();
}

// --- 8. CAFFEINE / KEEP-AWAKE AWAY MODE ---
let isKeepAwakeActive = true;
function updateKeepAwakeUI(active) {
  isKeepAwakeActive = !!active;
  const btn = document.getElementById("btnToggleKeepAwake");
  const label = document.getElementById("keepAwakeLabel");
  if (btn) {
    if (isKeepAwakeActive) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  }
  if (label) {
    label.textContent = isKeepAwakeActive ? t("keep_awake_on") : t("keep_awake_off");
  }
}

function initCaffeineControls() {
  const btn = document.getElementById("btnToggleKeepAwake");
  if (!btn) return;
  btn.addEventListener("click", async () => {
    haptic(30);
    const targetState = !isKeepAwakeActive;
    try {
      const res = await apiCall("/api/pc/keepawake", "POST", { enable: targetState });
      if (res && res.status === "ok") {
        updateKeepAwakeUI(res.keep_awake);
        showToast(res.keep_awake ? t("toast_awake_on") : t("toast_awake_off"));
      }
    } catch (e) {
      showToast(t("toast_awake_err"));
    }
  });
}

// --- 8B. NETWORK GUARD, WI-FI SWITCHER & TUNNEL RECOVERY ---
let isNetworkAutoGuardActive = true;
function updateAutoGuardUI(enabled) {
  isNetworkAutoGuardActive = !!enabled;
  const btn = document.getElementById("btnToggleAutoGuard");
  const label = document.getElementById("autoGuardLabel");
  if (btn) btn.classList.toggle("active", isNetworkAutoGuardActive);
  if (label) {
    label.textContent = isNetworkAutoGuardActive ? t("autoguard_on") : t("autoguard_off");
  }
}

function updateNetworkQuickUI(netInfo, currentCloudUrl = null) {
  if (!netInfo) return;
  const badge = document.getElementById("networkCardBadge");
  const tunnelBadge = document.getElementById("networkTunnelBadge");
  const eventLine = document.getElementById("networkEventLine");

  const reconnecting = !!(netInfo.network_reconnecting || netInfo.is_reconnecting);
  const online = netInfo.internet_online !== undefined ? !!netInfo.internet_online : !!netInfo.online;
  const profile = netInfo.wifi_profile || "LAN / Wi-Fi";

  if (badge) {
    badge.classList.remove("offline", "reconnecting");
    if (reconnecting) {
      badge.classList.add("reconnecting");
      badge.textContent = t("net_reconnecting");
    } else if (online) {
      badge.textContent = t("net_online_fmt", { profile });
    } else {
      badge.classList.add("offline");
      badge.textContent = t("net_offline_fmt", { profile });
    }
  }

  const autoFlag = netInfo.network_guard_enabled !== undefined ? netInfo.network_guard_enabled : netInfo.auto_guard;
  if (autoFlag !== undefined) {
    updateAutoGuardUI(autoFlag);
  }

  if (tunnelBadge) {
    if (netInfo.tunnel && typeof netInfo.tunnel === "object") {
      const restarts = netInfo.tunnel.restarts || 0;
      const runTxt = netInfo.tunnel.running ? t("tunnel_running") : t("tunnel_stopped");
      tunnelBadge.textContent = restarts > 0 ? t("tunnel_restarts_fmt", { txt: runTxt, count: restarts }) : runTxt;
    } else if (currentCloudUrl) {
      tunnelBadge.textContent = t("tunnel_running");
    }
  }

  const ev = netInfo.network_last_event || netInfo.last_event;
  if (eventLine && ev) {
    const vpnHint = netInfo.vpn_active ? t("vpn_active_hint") : "";
    eventLine.textContent = `${ev}${vpnHint}`;
  }
}

async function refreshNetworkStatus() {
  try {
    const res = await apiCall("/api/pc/network/status", "GET");
    if (!res || res.status !== "ok") return;
    updateNetworkQuickUI(res, res.tunnel ? res.tunnel.url : null);

    const sel = document.getElementById("wifiProfileSelect");
    if (sel && Array.isArray(res.profiles)) {
      const currentVal = sel.value;
      sel.innerHTML = "";
      if (res.profiles.length === 0) {
        const opt = document.createElement("option");
        opt.value = "";
        opt.textContent = t("wifi_none");
        sel.appendChild(opt);
      } else {
        res.profiles.forEach(p => {
          const opt = document.createElement("option");
          opt.value = p;
          opt.textContent = (res.wifi_profile && p === res.wifi_profile) ? t("wifi_current_fmt", { name: p }) : p;
          sel.appendChild(opt);
        });
        if (res.wifi_profile && res.profiles.includes(res.wifi_profile)) {
          sel.value = res.wifi_profile;
        } else if (currentVal && res.profiles.includes(currentVal)) {
          sel.value = currentVal;
        }
      }
    }
  } catch (e) {}
}

function initNetworkGuardControls() {
  const btnRefresh = document.getElementById("btnRefreshNetworkStatus");
  if (btnRefresh) {
    btnRefresh.addEventListener("click", () => {
      haptic(20);
      refreshNetworkStatus();
      showToast(t("toast_net_updated"));
    });
  }

  const btnReconnect = document.getElementById("btnReconnectNetwork");
  if (btnReconnect) {
    btnReconnect.addEventListener("click", async () => {
      haptic(35);
      btnReconnect.disabled = true;
      try {
        const res = await apiCall("/api/pc/network/reconnect", "POST", {});
        showToast(res?.message || t("toast_net_reconnecting"));
        setTimeout(refreshNetworkStatus, 5000);
        setTimeout(() => { pollStatus(); refreshNetworkStatus(); }, 11000);
      } catch (e) {
        showToast(t("toast_net_reconnect_sent"));
        setTimeout(() => { pollStatus(); refreshNetworkStatus(); }, 9000);
      } finally {
        setTimeout(() => { btnReconnect.disabled = false; }, 3500);
      }
    });
  }

  const btnSwitchWifi = document.getElementById("btnSwitchWifi");
  const wifiSelect = document.getElementById("wifiProfileSelect");
  if (btnSwitchWifi && wifiSelect) {
    btnSwitchWifi.addEventListener("click", async () => {
      const targetProfile = (wifiSelect.value || "").trim();
      if (!targetProfile) {
        showToast(t("toast_select_wifi"));
        return;
      }
      haptic(30);
      btnSwitchWifi.disabled = true;
      try {
        const res = await apiCall("/api/pc/network/switch", "POST", { profile: targetProfile });
        showToast(res?.message || t("toast_switching_wifi", { profile: targetProfile }));
        setTimeout(() => { pollStatus(); refreshNetworkStatus(); }, 9000);
      } catch (e) {
        showToast(t("toast_wifi_err", { err: e.message || t("err_word") }));
      } finally {
        setTimeout(() => { btnSwitchWifi.disabled = false; }, 3500);
      }
    });
  }

  const btnRestartTunnel = document.getElementById("btnRestartTunnel");
  if (btnRestartTunnel) {
    btnRestartTunnel.addEventListener("click", async () => {
      haptic(25);
      btnRestartTunnel.disabled = true;
      try {
        const res = await apiCall("/api/pc/network/restart_tunnel", "POST", {});
        showToast(res?.message || t("toast_tunnel_restarting"));
        setTimeout(() => { pollStatus(); refreshNetworkStatus(); }, 7000);
      } catch (e) {
        showToast(t("toast_tunnel_err"));
      } finally {
        setTimeout(() => { btnRestartTunnel.disabled = false; }, 3500);
      }
    });
  }

  const btnToggleGuard = document.getElementById("btnToggleAutoGuard");
  if (btnToggleGuard) {
    btnToggleGuard.addEventListener("click", async () => {
      haptic(25);
      const nextState = !isNetworkAutoGuardActive;
      try {
        const res = await apiCall("/api/pc/network/autoguard", "POST", { enable: nextState });
        if (res && res.status === "ok") {
          updateAutoGuardUI(res.auto_guard);
          showToast(res.auto_guard ? t("toast_guard_on") : t("toast_guard_off"));
          refreshNetworkStatus();
        }
      } catch (e) {
        showToast(t("toast_guard_err"));
      }
    });
  }
}

// --- 9. ANTIGRAVITY ACCOUNTS VAULT & REMOTE SWITCHER ---
async function fetchAccounts() {
  const container = document.getElementById("accountsVaultList");
  if (!container) return;
  try {
    const res = await apiCall("/api/antigravity/accounts", "GET");
    if (!res || res.status !== "ok") {
      container.innerHTML = `<div style="font-size: 13px; color: #EF4444; padding: 8px;">${escapeHtml(t("accounts_load_err", { err: res?.message || t("err_word") }))}</div>`;
      return;
    }
    const accounts = res.accounts || [];
    const activeEmail = res.active_account || res.active_email || "";

    if (accounts.length === 0) {
      container.innerHTML = `<div style="font-size: 13px; color: var(--text-muted); text-align: center; padding: 10px;">${escapeHtml(t("accounts_empty"))}</div>`;
      return;
    }

    container.innerHTML = accounts.map(acc => {
      const email = acc.email || "Unknown";
      const safeEmail = escapeHtml(email);
      const isActive = acc.is_active || (email === activeEmail);
      const updated = acc.saved_at ? new Date(acc.saved_at * 1000).toLocaleDateString() : "";

      return `
        <div class="account-vault-row ${isActive ? 'is-active' : ''}">
          <div class="account-info">
            <span class="account-email" title="${safeEmail}">${safeEmail}</span>
            <div class="account-meta">
              ${isActive ? `<span class="account-badge-active">${escapeHtml(t("account_active_badge"))}</span>` : `<span>${escapeHtml(t("account_saved_badge"))}</span>`}
              ${updated ? `<span>· ${escapeHtml(updated)}</span>` : ''}
            </div>
          </div>
          <div class="account-actions">
            ${!isActive ? `
              <button class="btn-switch-account" data-email="${safeEmail}">
                ${escapeHtml(t("switch_btn"))}
              </button>
              <button class="btn-delete-account" data-delete-email="${safeEmail}" title="${escapeHtml(t("remove_from_list_title"))}">
                ✕
              </button>
            ` : `<span style="font-size: 12px; font-weight: 600; color: #10B981; padding: 4px 8px;">${escapeHtml(t("current_label"))}</span>`}
          </div>
        </div>
      `;
    }).join("");

    // Wire switch buttons
    container.querySelectorAll(".btn-switch-account[data-email]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const email = btn.getAttribute("data-email");
        if (!email) return;
        const chkAuto = document.getElementById("chkAutoContinueOnSwitch");
        const autoContinue = chkAuto ? chkAuto.checked : true;
        haptic(25);
        btn.textContent = t("switching_label");
        btn.disabled = true;
        try {
          const switchRes = await apiCall("/api/antigravity/account/switch", "POST", {
            email,
            conversation_id: currentConvId || "",
            auto_continue: autoContinue
          });
          if (switchRes && switchRes.status === "ok") {
            showToast(autoContinue
              ? t("toast_switching_auto", { email })
              : t("toast_switching_manual", { email }));
            btn.textContent = t("launching_ide_label");

            // Poll backend resume status every 1.5s up to 35s
            let attempts = 0;
            const pollTimer = setInterval(async () => {
              attempts++;
              try {
                const st = await apiCall("/api/antigravity/account/switch_status", "GET");
                if (st && st.step) {
                  if (st.step === "restarting_ide") btn.textContent = t("restarting_ide_label");
                  else if (st.step === "waiting_cdp") btn.textContent = t("waiting_cdp_label");
                  else if (st.step === "restoring_chat") btn.textContent = t("restoring_chat_label");
                  else if (st.step === "continuing_task") btn.textContent = t("continuing_task_label");

                  if (!st.in_progress || attempts >= 24) {
                    clearInterval(pollTimer);
                    await fetchAccounts();
                    await fetchQuotaAndPlan(true);
                    if (currentConvId) await fetchChat(true);
                    showToast(st.step === "done"
                      ? t("toast_profile_active", { email })
                      : (st.message || t("done_email_fmt", { email })));
                  }
                }
              } catch (pollErr) {
                if (attempts >= 24) {
                  clearInterval(pollTimer);
                  fetchAccounts();
                }
              }
            }, 1500);
          } else {
            showToast(t("toast_action_error", { err: switchRes?.message || t("switch_failed") }));
            btn.textContent = t("switch_btn");
            btn.disabled = false;
          }
        } catch (e) {
          showToast(t("toast_net_err", { err: e.message }));
          btn.textContent = t("switch_btn");
          btn.disabled = false;
        }
      });
    });

    // Wire delete buttons
    container.querySelectorAll(".btn-delete-account[data-delete-email]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const email = btn.getAttribute("data-delete-email");
        if (!email || !confirm(t("confirm_delete_profile", { email }))) return;
        haptic(20);
        try {
          const delRes = await apiCall("/api/antigravity/account/delete", "POST", { email });
          if (delRes && delRes.status === "ok") {
            showToast(t("toast_profile_deleted", { email }));
            await fetchAccounts();
          }
        } catch (e) {
          showToast(t("toast_action_error", { err: e.message }));
        }
      });
    });

  } catch (e) {
    container.innerHTML = `<div style="font-size: 13px; color: #EF4444; padding: 8px;">${escapeHtml(t("server_conn_err"))}</div>`;
  }
}

// --- 8.5 ANTIGRAVITY QUOTA & PLAN VIEWER ---
async function fetchQuotaAndPlan(forceRefresh = false) {
  const card = document.getElementById("quotaPlanCard");
  if (!card) return;
  const btnRefresh = document.getElementById("btnRefreshQuota");
  if (btnRefresh && forceRefresh) {
    btnRefresh.classList.add("spinning");
  }
  try {
    const url = forceRefresh ? "/api/antigravity/quota?refresh=1" : "/api/antigravity/quota";
    const res = await apiCall(url, "GET");
    if (!res || res.status !== "ok" || !res.quota) return;
    const q = res.quota || res;

    // Plan & User
    const badge = document.getElementById("planCrownBadge");
    if (badge && q.plan) badge.textContent = `👑 ${q.plan}`;

    const userEmail = document.getElementById("planUserEmail");
    const emailStr = q.user_email || q.user || "";
    if (userEmail && emailStr) {
      userEmail.textContent = q.user_name ? `${q.user_name} (${emailStr})` : emailStr;
    }

    const credits = document.getElementById("planCreditsPill");
    const creditsVal = q.credits !== undefined ? q.credits : (q.ai_credits !== undefined ? q.ai_credits : 0);
    if (credits) credits.textContent = `⚡ ${creditsVal} AI Credits`;

    // Gemini 5h Limit
    const g5h = q.gemini ? { percent: q.gemini.five_hour_percent, reset: q.gemini.five_hour_desc } : q.gemini_5h;
    if (g5h) {
      const pct = typeof g5h.percent === "number" ? g5h.percent : 100;
      const elPct = document.getElementById("quotaGemini5hPercent");
      const elBar = document.getElementById("quotaGemini5hBar");
      const elReset = document.getElementById("quotaGemini5hReset");
      const color = pct < 20 ? "#EF4444" : (pct < 50 ? "#F59E0B" : "#10B981");
      if (elPct) {
        elPct.textContent = t("pct_remaining", { pct });
        elPct.style.color = color;
      }
      if (elBar) {
        elBar.style.width = `${Math.max(0, Math.min(100, pct))}%`;
        elBar.style.background = color;
      }
      if (elReset && g5h.reset) {
        elReset.textContent = g5h.reset;
      }
    }

    // Gemini Weekly Limit
    const gWeekly = q.gemini ? { percent: q.gemini.weekly_percent, reset: q.gemini.weekly_desc } : q.gemini_weekly;
    if (gWeekly) {
      const pct = typeof gWeekly.percent === "number" ? gWeekly.percent : 100;
      const elPct = document.getElementById("quotaGeminiWeeklyPercent");
      const elBar = document.getElementById("quotaGeminiWeeklyBar");
      const elReset = document.getElementById("quotaGeminiWeeklyReset");
      const color = pct < 20 ? "#EF4444" : (pct < 50 ? "#F59E0B" : "#10B981");
      if (elPct) {
        elPct.textContent = t("pct_remaining", { pct });
        elPct.style.color = color;
      }
      if (elBar) {
        elBar.style.width = `${Math.max(0, Math.min(100, pct))}%`;
        elBar.style.background = color;
      }
      if (elReset && gWeekly.reset) {
        elReset.textContent = gWeekly.reset;
      }
    }

    // Claude & GPT
    const cGpt = q.claude_gpt;
    if (cGpt) {
      const pct = typeof cGpt.weekly_percent === "number" ? cGpt.weekly_percent : (typeof cGpt.percent === "number" ? cGpt.percent : 100);
      const elPct = document.getElementById("quotaClaudePercent");
      const elBar = document.getElementById("quotaClaudeBar");
      if (elPct) elPct.textContent = `${pct}% (5h & 7d)`;
      if (elBar) elBar.style.width = `${pct}%`;
    }

  } catch (e) {
    console.warn("fetchQuotaAndPlan error:", e);
  } finally {
    if (btnRefresh) {
      setTimeout(() => btnRefresh.classList.remove("spinning"), 500);
    }
  }
}

// Global hook called by Android native loopback interceptor
window.handleOAuthCodeReceived = async function(rawCode) {
  if (!rawCode) return;
  haptic(35);
  showToast(t("toast_oauth_confirmed"));
  try {
    const res = await apiCall("/api/antigravity/account/code", "POST", { code: rawCode });
    if (res && res.status === "ok") {
      showToast(t("toast_account_added", { email: res.email }));
      await fetchAccounts();
      await fetchQuotaAndPlan(true);
    } else {
      showToast(t("toast_auth_err", { err: res?.message || t("save_failed") }));
    }
  } catch (e) {
    showToast(t("toast_save_err", { err: e.message }));
  }
};

function initAccountManager() {
  const btnRefresh = document.getElementById("btnRefreshAccounts");
  if (btnRefresh) {
    btnRefresh.addEventListener("click", () => {
      haptic(15);
      fetchAccounts();
    });
  }

  const btnRefreshQuota = document.getElementById("btnRefreshQuota");
  if (btnRefreshQuota) {
    btnRefreshQuota.addEventListener("click", () => {
      haptic(15);
      fetchQuotaAndPlan(true);
    });
  }

  const btnAdd = document.getElementById("btnAddGoogleAccount");
  if (btnAdd) {
    btnAdd.addEventListener("click", async () => {
      haptic(20);
      try {
        const res = await apiCall("/api/antigravity/auth/url", "GET");
        if (res && res.url) {
          showToast(t("toast_oauth_browser"));
          // Google blocks embedded WebViews with 403 disallowed_useragent.
          // Open in native system browser (Chrome):
          if (window.AndroidBridge && typeof window.AndroidBridge.openInExternalBrowser === "function") {
            window.AndroidBridge.openInExternalBrowser(res.url);
          } else {
            window.open(res.url, "_blank");
          }
        } else {
          showToast(t("toast_oauth_url_err"));
        }
      } catch (e) {
        showToast(t("toast_action_error", { err: e.message }));
      }
    });
  }

  const btnOpenPc = document.getElementById("btnOpenGoogleOnPc");
  if (btnOpenPc) {
    btnOpenPc.addEventListener("click", async () => {
      haptic(20);
      try {
        btnOpenPc.disabled = true;
        const res = await apiCall("/api/antigravity/auth/open_on_pc", "POST", {});
        if (res && res.status === "ok") {
          showToast(t("toast_opened_pc_auth"));
        } else {
          showToast(t("toast_action_error", { err: res?.message || t("open_failed") }));
        }
      } catch (e) {
        showToast(t("toast_action_error", { err: e.message }));
      } finally {
        setTimeout(() => { btnOpenPc.disabled = false; }, 2500);
      }
    });
  }

  const chkAutoContinue = document.getElementById("chkAutoContinueOnSwitch");
  if (chkAutoContinue) {
    const savedPref = localStorage.getItem("pc_remote_auto_continue_switch");
    if (savedPref !== null) chkAutoContinue.checked = savedPref === "true";
    chkAutoContinue.addEventListener("change", () => {
      localStorage.setItem("pc_remote_auto_continue_switch", String(chkAutoContinue.checked));
    });
  }

  const btnLaunchIde = document.getElementById("btnLaunchAntigravity");
  if (btnLaunchIde) {
    btnLaunchIde.addEventListener("click", async () => {
      haptic(25);
      btnLaunchIde.disabled = true;
      showToast(t("toast_ide_launching"));
      try {
        const res = await apiCall("/api/antigravity/launch", "POST", {
          restart: false,
          conversation_id: currentConvId || ""
        });
        showToast(res?.message || t("toast_ide_started"));
        await pollStatus();
        await fetchQuotaAndPlan(true);
      } catch (e) {
        showToast(t("toast_ide_launch_err", { err: e.message }));
      } finally {
        setTimeout(() => { btnLaunchIde.disabled = false; }, 2500);
      }
    });
  }

  const btnRestart = document.getElementById("btnRestartAntigravity");
  if (btnRestart) {
    btnRestart.addEventListener("click", async () => {
      if (!confirm(t("confirm_restart_ide"))) return;
      haptic(30);
      btnRestart.disabled = true;
      showToast(t("toast_ide_restarting"));
      try {
        const res = await apiCall("/api/antigravity/launch", "POST", {
          restart: true,
          conversation_id: currentConvId || ""
        });
        showToast(res?.message || t("toast_restart_done"));
        await pollStatus();
        await fetchQuotaAndPlan(true);
      } catch (e) {
        showToast(t("toast_restart_err", { err: e.message }));
      } finally {
        setTimeout(() => { btnRestart.disabled = false; }, 3500);
      }
    });
  }

  const btnToggleManual = document.getElementById("btnToggleManualCode");
  const manualBox = document.getElementById("manualCodeBox");
  if (btnToggleManual && manualBox) {
    btnToggleManual.addEventListener("click", () => {
      manualBox.style.display = manualBox.style.display === "none" ? "block" : "none";
    });
  }

  const btnSubmitManual = document.getElementById("btnSubmitManualCode");
  const inputManual = document.getElementById("inputManualAuthCode");
  if (btnSubmitManual && inputManual) {
    btnSubmitManual.addEventListener("click", async () => {
      let code = inputManual.value.trim();
      if (!code) return;
      // Auto-extract code if full URL was pasted
      if (code.includes("code=")) {
        try {
          const match = code.match(/[?&]code=([^&]+)/);
          if (match && match[1]) {
            code = decodeURIComponent(match[1]);
          }
        } catch (e) {}
      }
      haptic(25);
      btnSubmitManual.textContent = "...";
      btnSubmitManual.disabled = true;
      try {
        const res = await apiCall("/api/antigravity/account/code", "POST", { code });
        if (res && res.status === "ok") {
          showToast(t("toast_account_added", { email: res.email }));
          inputManual.value = "";
          manualBox.style.display = "none";
          await fetchAccounts();
          await fetchQuotaAndPlan(true);
        } else {
          showToast(t("toast_action_error", { err: res?.message || t("invalid_code") }));
        }
      } catch (e) {
        showToast(t("toast_action_error", { err: e.message }));
      } finally {
        btnSubmitManual.textContent = t("ok_btn");
        btnSubmitManual.disabled = false;
      }
    });
  }

  // Initial load
  fetchAccounts();
  fetchQuotaAndPlan();
}

// --- 10. SERVER LIVE LOGS VIEWER ---
function initServerLogs() {
  const btnRefresh = document.getElementById("btnRefreshServerLogs");
  const output = document.getElementById("serverLogsOutput");
  if (!btnRefresh || !output) return;

  const loadLogs = async () => {
    haptic(15);
    btnRefresh.classList.add("spinning");
    try {
      const res = await apiCall("/api/server/logs?limit=40", "GET");
      if (res && res.status === "ok" && res.lines) {
        output.textContent = res.lines.join("\n");
        output.scrollTop = output.scrollHeight;
      } else {
        output.textContent = t("logs_load_failed");
      }
    } catch (e) {
      output.textContent = t("logs_load_err", { err: e.message });
    } finally {
      setTimeout(() => btnRefresh.classList.remove("spinning"), 400);
    }
  };

  btnRefresh.addEventListener("click", loadLogs);
}

// --- 10.1 SCREENSHOT HD DOWNLOAD ---
function initScreenshotDownload() {
  const btn = document.getElementById("btnDownloadScreenSnapshot");
  if (!btn) return;
  btn.addEventListener("click", async () => {
    haptic(20);
    try {
      let dataUrl = currentMonitorScreenshot;
      if (!dataUrl) {
        const res = await apiCall("/api/pc/screenshot");
        if (res && res.status === "ok" && res.image) {
          dataUrl = res.image;
          currentMonitorScreenshot = dataUrl;
        }
      }
      if (!dataUrl || !isSafeImageDataUrl(dataUrl)) {
        showToast(t("toast_snapshot_fail"));
        return;
      }
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `pc_screenshot_${Date.now()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast(t("toast_snapshot_saved"));
    } catch (e) {
      showToast(t("toast_snapshot_dl_err", { err: e.message }));
    }
  });
}

// --- 11. QUICK URL LAUNCHER ---
function initUrlPresets() {
  document.querySelectorAll(".url-preset-chip[data-url]").forEach(chip => {
    chip.addEventListener("click", async () => {
      const url = chip.getAttribute("data-url");
      if (!url) return;
      haptic(25);
      try {
        await triggerAction("open_url", { url });
        showToast(t("toast_opened_chrome", { url }));
      } catch (e) {
        showToast(t("toast_url_err"));
      }
    });
  });
}

// --- 12. REMOTE FILE UPLOAD (PHONE -> PC) ---
function initFileUpload() {
  const btnUpload = document.getElementById("btnFsUpload");
  const fileInput = document.getElementById("fsUploadInput");
  if (!btnUpload || !fileInput) return;

  btnUpload.addEventListener("click", () => {
    haptic(15);
    fileInput.click();
  });

  fileInput.addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 25 * 1024 * 1024) {
      showToast(t("toast_file_too_large"));
      fileInput.value = "";
      return;
    }

    showToast(t("toast_uploading_file", { name: file.name }));
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const res = await apiCall("/api/fs/upload", "POST", {
          filename: file.name,
          folder: currentFsPath,
          data: reader.result
        });
        if (res && res.status === "ok") {
          showToast(res.message || t("toast_file_saved_pc"));
          fileInput.value = "";
          loadFsDirectory(currentFsPath);
        } else {
          showToast(t("toast_file_save_err", { err: res.message || "" }));
        }
      } catch (err) {
        showToast(t("toast_upload_fail", { err: err.message }));
      }
    };
    reader.onerror = () => {
      showToast(t("toast_file_read_err"));
    };
    reader.readAsDataURL(file);
  });
}

// --- 13. BIDIRECTIONAL CLIPBOARD SYNC ---
function initClipboardSync() {
  const btnToPhone = document.getElementById("btnCopyClipToPhone");
  const btnFromPhone = document.getElementById("btnPastePhoneToClip");
  const clipBox = document.getElementById("pcClipboardView");
  const clipInput = document.getElementById("clipInput");

  if (btnToPhone && clipBox) {
    btnToPhone.addEventListener("click", async () => {
      haptic(20);
      const text = clipBox.textContent;
      if (!text || text === t("pc_clip_empty") || text === t("clip_placeholder")) {
        showToast(t("toast_pc_clip_empty"));
        return;
      }
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          showToast(t("toast_copied_phone_clip"));
        } else {
          showToast(t("toast_clip_unavailable"));
        }
      } catch (e) {
        showToast(t("toast_copy_phone_err"));
      }
    });
  }

  if (btnFromPhone && clipInput) {
    btnFromPhone.addEventListener("click", async () => {
      haptic(20);
      try {
        if (navigator.clipboard && navigator.clipboard.readText) {
          const text = await navigator.clipboard.readText();
          if (text) {
            clipInput.value = text;
            showToast(t("toast_pasted_from_phone"));
          } else {
            showToast(t("toast_phone_clip_empty"));
          }
        }
      } catch (e) {
        showToast(t("toast_allow_clip_perm"));
      }
    });
  }
}

// --- 14. DISKS & PING TELEMETRY ---
function updateDisksUI(disks) {
  if (!disks || !Array.isArray(disks)) return;
  disks.forEach(d => {
    const isC = d.device.startsWith("C") || d.mountpoint.startsWith("C");
    const isD = d.device.startsWith("D") || d.mountpoint.startsWith("D");

    if (isC) {
      const stat = document.getElementById("diskStat");
      const fill = document.getElementById("diskFill");
      const detail = document.getElementById("diskDetail");
      if (stat) stat.textContent = `${d.percent}%`;
      if (fill) {
        fill.style.width = `${Math.min(d.percent, 100)}%`;
        fill.style.background = d.percent > 90 ? "#EF4444" : (d.percent > 75 ? "#F59E0B" : "var(--accent-primary)");
      }
      if (detail) detail.textContent = t("disk_free_fmt", { free: d.free_gb, total: d.total_gb });
    } else if (isD) {
      const cardD = document.getElementById("diskCardD");
      if (cardD) cardD.style.display = "block";
      const statD = document.getElementById("diskStatD");
      const fillD = document.getElementById("diskFillD");
      const detailD = document.getElementById("diskDetailD");
      if (statD) statD.textContent = `${d.percent}%`;
      if (fillD) {
        fillD.style.width = `${Math.min(d.percent, 100)}%`;
        fillD.style.background = d.percent > 90 ? "#EF4444" : (d.percent > 75 ? "#F59E0B" : "var(--accent-primary)");
      }
      if (detailD) detailD.textContent = t("disk_free_fmt", { free: d.free_gb, total: d.total_gb });
    }
  });
}

let lastPingCheck = 0;
async function checkNetworkPing() {
  const now = Date.now();
  if (now - lastPingCheck < 8000) return;
  lastPingCheck = now;
  try {
    const res = await apiCall("/api/pc/ping");
    const stat = document.getElementById("pingStat");
    const fill = document.getElementById("pingFill");
    const status = document.getElementById("pingStatus");
    const detail = document.getElementById("pingDetail");

    if (res && res.status === "ok") {
      const ms = res.latency_ms;
      if (stat) stat.textContent = `${ms} ms`;
      if (status) {
        status.textContent = ms < 50 ? t("ping_excellent") : (ms < 120 ? t("ping_normal") : t("ping_high"));
      }
      if (fill) {
        fill.style.width = `${Math.min(ms, 100)}%`;
        fill.style.background = ms > 120 ? "#EF4444" : (ms > 50 ? "#F59E0B" : "#10B981");
      }
      if (detail) detail.textContent = `Google DNS (${res.host || "8.8.8.8"})`;
    }
  } catch (e) {}
}

// Initializer
window.addEventListener("DOMContentLoaded", () => {
  applyConnectionConfig();
  initLanguageAndTheme();
  setupEvents();
  initCustomMacros();
  initCaffeineControls();
  initGameModeControls();
  initNetworkGuardControls();
  initAccountManager();
  initServerLogs();
  initScreenshotDownload();
  initUrlPresets();
  initFileUpload();
  initClipboardSync();
  initFileExplorer();
  initBrightnessControls();
  const prevInitHost = config.host;
  discoverCloudUrl(false, true).then((freshUrl) => {
    if (freshUrl && config.host !== prevInitHost) {
      pollStatus();
      refreshNetworkStatus();
      loadConversations();
      fetchChat(true);
    }
  });
  pollStatus();
  refreshNetworkStatus();
  loadConversations();
  fetchChat(true);
  fetchActiveWindows();
  pollTelemetry();
  checkNetworkPing();

  // Notification permissions request if supported
  try {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().catch(() => {});
    }
  } catch (e) {}

  // Regular Polling intervals (throttled automatically when Game Mode is active)
  let pollTick = 0;
  statusPollTimer = setInterval(() => {
    pollTick++;
    if (isGameModeActive && pollTick % 2 !== 0) return;
    pollStatus();
  }, 3000);
  chatPollTimer = setInterval(() => {
    if (activeTab === "tabAntigravity") {
      fetchChat(false);
    }
  }, 1800);

  let monitorTick = 0;
  setInterval(() => {
    monitorTick++;
    if (isGameModeActive && monitorTick % 2 !== 0) return;
    if (activeTab === "tabControls") {
      fetchActiveWindows();
    } else if (activeTab === "tabMonitor") {
      pollTelemetry();
    }
  }, 3500);
});
