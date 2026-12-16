---
title: Settings, Profiles, Ports & Shortcuts Reference
sidebar_label: Settings & Shortcuts
slug: /settings
description: Plain-English map of GSM's unified Settings tab, Scoped Profile Layering, data folder paths, network ports, and default keyboard shortcuts.
---

# Settings, Profiles, Ports & Shortcuts Reference

Every setting in GameSentenceMiner now lives inside the unified **Settings** tab — complete with a global **`Search all settings…`** box at the top-left so you never have to hunt through nested menus.

<ImageFrame
  src="/img/desktop/settings-desktop-en.png"
  alt="GSM unified Settings tab showing Search all settings bar, Desktop preferences, theme picker, and startup options"
  caption="Use 'Search all settings…' in the top-left of Settings to jump straight to any option across Desktop and Mining settings."
  badge="Settings Tab"
/>

---

## How Settings Are Organized

GSM splits settings cleanly into two top-level areas:

### 1. Desktop Settings (App-Wide Preferences)

Controls how the desktop app itself looks, starts, captures, and stores files:

- **General**: Reopen the **Setup Guide**, Icon Style, Display Language (`en`, `ja`, `ukr`, `zh`, `ko`, `es`), Theme (**GSM Dark**, Light, Dracula, Nord, Catppuccin Mocha, Solarized, High Contrast), seasonal effects toggle, startup/close behavior, **Tabs & windows** visibility (`Speech Recognition`, `Game Automation`, `Stats`, `Logs`, Desktop vs Web Stats default), and **Updates** (auto-update + beta/prerelease channel).
- **Dictionary**: Switch built-in reader (**Yomitan**, **OwOtan**, **Hachidori**), open reader/Jiten settings, or import libraries from Chromium browsers.
- **Notifications & sounds**: Customize **Confirmations**, **Card errors**, **Pause / resume**, and **App alerts** (Off / Sound only / Silent banner / Banner + sound) with 14 synthesized tones and a global volume slider (default `15%`).
- **Capture/OBS**: Toggle **OBS Studio** vs. **Native Capture (experimental)**, manage portable OBS updates & rollback (Windows), and pair **GSM Remote** devices.
- **Backup and Restore**: Automatic database backup schedule/retention and Selective Backup & Restore.
- **Resource usage** *(Windows)*: Live CPU & RAM breakdown per GSM component, loaded OCR/VAD/dictionary models, and Hachidori memory inspector.
- **Data Folder**: View active paths, relocate GSM's entire data folder off `C:`, or restore the default location.

### 2. Mining Settings (Scoped Profile Layering!)

Controls Anki fields, VAD audio trimming, screenshots, AI, hotkeys, and features — using **3-tier Scoped Profile Layering**:

1. **Global / Shared**: Connection settings that always apply across all profiles (Anki URL/API key, unified port `7275`, OBS/Native Capture connection, AI API keys, Discord/Stats settings, overlay monitor).
2. **Base Profiles** (`Default` + any custom presets you create, like `Japanese VN` or `Action Game`): Reusable mining presets.
3. **Scene / Game Profiles**: Inherit from a Base Profile, and let you **override individual settings for a single game** (e.g., longer audio offset or animated screenshots for one game) without duplicating your entire config!

| Mining Section | What Lives Inside |
|---|---|
| **Key Settings** | The handful of everyday essentials (Anki basics, audio offsets, screenshot format, quick toggles). |
| **General** | Text input sources (WebSocket URIs, Clipboard), **Files and folders** (recordings/output folder), and **Discord** rich presence. |
| **Features** | **Longplay Recording**, **Tokenization** (Sudachi dictionary size), and **Game Pausing**. |
| **Anki** | AnkiConnect connection, **Recommended Card Setup Assistant**, field mappings, **Confirmation** (Immediate vs After-Session), **Field Grouping & Repeat Encounters**, and **Tags**. |
| **Screenshots** | Static format (`avif` default / `webp` / `png` / `jpeg`), quality, timing, Black Bar Removal, and **Animated AVIF** sizing/FPS. |
| **Audio** | Output format (`mp3` default / `opus` / `ogg` / `aac` / `m4a`), FFmpeg presets, timing offsets, and **Voice detection** (**FireRedVAD** / **Silero VAD** / TTS fallback). |
| **Hotkeys** | Global mining & pause keyboard shortcuts plus Card Review controller bindings. |
| **AI and translation** | Provider & API keys (**Gemini, Groq, OpenAI/OpenRouter, Ollama, LM Studio, DeepL**), Backup Models, **Prompt Presets**, **Custom Full Prompt Builder**, and **Preview prompt**. |
| **Advanced** | Advanced capture/timing options, **Network** ports, and **Statistics** (Day Rollover Hour `4 AM`, Session Gap, Streak Requirement). |

---

## Where GSM Stores Your Files

| Item | Windows | Linux & macOS |
|---|---|---|
| **Default Data Folder** | `%APPDATA%\GameSentenceMiner` | `~/.config/GameSentenceMiner` |
| **Data Folder Pointer** *(always here)* | `%USERPROFILE%\.config\GameSentenceMiner\data_dir.json` | `~/.config/GameSentenceMiner/data_dir.json` |
| **Database (`gsm.db`)** | `<Data Folder>\gsm.db` | `<Data Folder>/gsm.db` |
| **Default Recordings Folder** | `%USERPROFILE%\Videos\GSM` | `~/Videos/GSM` |
| **Logs Folder** | `<Data Folder>\logs\` | `<Data Folder>/logs/` |
| **OCR Area Configs** | `<Data Folder>\ocr_config\` | `<Data Folder>/ocr_config/` |
| **Overlay & Dictionary Profile** | `<Data Folder>\Overlay\` | `<Data Folder>/gsm_overlay/` |
| **Saved Clips** | `<Recordings Folder>\Clips\` | `<Recordings Folder>/Clips/` |

---

## Network Ports Quick Reference

All GSM services bind locally (`127.0.0.1`) unless explicitly paired for LAN Remote Capture:

| Port | Service | Notes |
|---|---|---|
| **`7275`** | **GSM Unified HTTP & WebSocket Gateway** | Text Feed (`/texthooker`), Stats Web Dashboard (`/overview`, `/stats`, `/tools`), `POST /api/text`, AnkiBeacon (`/anki/events`), and outgoing WebSockets (`/ws/texthooker`, `/ws/plaintext`, `/ws/overlay`). *(Replaced legacy port `55000`.)* |
| **`7276`** | **Overlay Input & Gamepad Server** | Local Rust server for controller navigation & overlay input. |
| **`7274`** *(Win/Linux)* / **`4455`** *(macOS)* | **OBS WebSocket** | Connection between GSM and OBS Studio (only used in OBS mode). |
| **`7279`** | **GSM Remote Capture** | Paired LAN server for Android / Steam Deck GSM Remote clients. |
| **`8765`** | **AnkiConnect** | Local Anki add-on API (`2055492159`). |
| `9001` / `6677` / `2333` | **External Hookers (Input)** | Optional client connections to external Agent (`9001`), Textractor (`6677`), or LunaTranslator (`2333`). |

---

## Default Keyboard Shortcuts Cheat Sheet

### OCR Shortcuts (**OCR → Shortcuts**)

| Shortcut | Action |
|---|---|
| <KeyCombo keys="Ctrl+Shift+M" /> | Manual OCR (Green areas) |
| <KeyCombo keys="Ctrl+Shift+G" /> | Menu OCR (Purple areas) |
| <KeyCombo keys="Ctrl+Shift+O" /> | One-shot Area Select OCR |
| <KeyCombo keys="Alt+Shift+N" /> | Add new OCR area |
| <KeyCombo keys="Ctrl+Shift+W" /> | Whole Window OCR |
| <KeyCombo keys="Ctrl+Shift+P" /> | Pause / Resume Auto OCR |

### In-Game Overlay Shortcuts (**Overlay Settings**)

| Shortcut | Action |
|---|---|
| <KeyCombo keys="Alt+Shift+S" /> | Open Overlay Settings |
| <KeyCombo keys="Alt+Shift+Y" /> | Open Yomitan Settings |
| <KeyCombo keys="Alt+F" /> | Toggle Auto-Furigana / Pinyin |
| <KeyCombo keys="Alt+T" /> | Translate On-Screen Text (AI) |
| <KeyCombo keys="Alt+Shift+C" /> | Toggle Click-Through Mode |
| <KeyCombo keys="Alt+Shift+H" /> | Toggle Floating Text Box |
| <KeyCombo keys="Alt+Shift+J" /> | Hide / Show Overlay |
| <KeyCombo keys="Alt+Shift+U" /> | Toggle Custom Page Overlay |
| <KeyCombo keys="Alt+G" /> | Toggle Keyboard/Gamepad Overlay Navigation |
| <KeyCombo keys="Shift+Space" /> | Toggle Push-to-Show (Linux default / Toggle mode) |
| <KeyCombo keys="F8" /> | Manual Overlay OCR Scan |

### Home Reading Pane & Card Editor

| Shortcut | Action |
|---|---|
| Hold <KeyCombo keys="Shift" /> + Hover | Dictionary lookup in the Home Reading Pane |
| <KeyCombo keys="Ctrl+Z" /> / <KeyCombo keys="Ctrl+Y" /> | Undo / Redo in Card Review & Area Selector |
| <KeyCombo keys="Shift" /> + Drag *(Audio Waveform)* | Cut out a middle section (SFX / pause) |
| <KeyCombo keys="Ctrl+S" /> *(Area Selector)* | Save & Quit Area Selector |
