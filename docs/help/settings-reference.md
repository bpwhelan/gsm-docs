---
title: Settings, Profiles, Ports & Shortcuts Reference
sidebar_label: Settings & Shortcuts
slug: /settings
description: Plain-English map of GSM's unified Settings tab, Scoped Profile Layering, data folder paths, network ports, and default keyboard shortcuts.
---

# Settings, Profiles, Ports & Shortcuts Reference

All settings live in **Settings** with a top-left **`Search all settings…`** bar.

<ImageFrame
  src="/img/desktop/settings-desktop-en.png"
  alt="GSM unified Settings tab with Search all settings bar, Desktop preferences, theme picker, and startup options"
  caption="Jump to any Desktop or Mining option via 'Search all settings…'."
  badge="Settings Tab"
/>

---

## How Settings Are Organized

### 1. Desktop Settings (App-Wide Preferences)

- **General**: **Setup Guide**, Icon Style, Language (`en`, `ja`, `ukr`, `zh`, `ko`, `es`), Theme (**GSM Dark**, Light, Dracula, Nord, Catppuccin Mocha, Solarized, High Contrast), seasonal effects, startup/close, **Tabs & windows** (`Speech Recognition`, `Game Automation`, `Stats`, `Logs`, Desktop vs Web Stats), **Updates** (auto + beta/prerelease).
- **Dictionary**: Built-in reader (**Yomitan**, **OwOtan**, **Hachidori**), reader/Jiten settings, Chromium import.
- **Notifications & sounds**: **Confirmations**, **Card errors**, **Pause / resume**, **App alerts** (Off / Sound only / Silent banner / Banner + sound), 14 tones, volume (default `15%`).
- **Capture/OBS**: **OBS Studio** vs. **Native Capture (experimental)**, portable OBS updates/rollback (Windows), **GSM Remote** pairing *(not released yet)*.
- **Backup and Restore**: Auto DB backups (schedule/retention), Selective Backup & Restore.
- **Resource usage** *(Windows)*: Per-component CPU/RAM, loaded OCR/VAD/dictionary models, Hachidori memory inspector.
- **Data Folder**: View paths, move off `C:`, restore default.

### 2. Mining Settings (Scoped Profile Layering!)

Anki, VAD audio, screenshots, AI, hotkeys, and features use **3-tier Scoped Profile Layering**:

1. **Global / Shared**: Cross-profile connections (Anki URL/key, port `7275`, OBS/Native Capture, AI keys, Discord/Stats, overlay monitor).
2. **Base Profiles** (`Default` + custom presets like `Japanese VN`, `Action Game`): Reusable presets.
3. **Scene / Game Profiles**: Inherit a Base Profile and **override individual settings per game** (e.g., audio offset, animated screenshots) without duplicating config.

| Mining Section | Contents |
|---|---|
| **Key Settings** | Everyday essentials (Anki, audio offsets, screenshot format, quick toggles). |
| **General** | Text inputs (WebSocket URIs, Clipboard), **Files and folders**, **Discord** rich presence. |
| **Features** | **Longplay Recording**, **Tokenization** (Sudachi size), **Game Pausing**. |
| **Anki** | AnkiConnect, **Recommended Card Setup Assistant**, field mappings, **Confirmation** (Immediate vs After-Session), **Field Grouping & Repeat Encounters**, **Tags**. |
| **Screenshots** | Static (`avif` default / `webp` / `png` / `jpeg`), quality, timing, Black Bar Removal, **Animated AVIF** size/FPS. |
| **Audio** | Format (`mp3` default / `opus` / `ogg` / `aac` / `m4a`), FFmpeg presets, offsets, **Voice detection** (**FireRedVAD** / **Silero VAD** / TTS fallback). |
| **Hotkeys** | Global mining/pause shortcuts, Card Review controller bindings. |
| **AI and translation** | Providers/keys (**Gemini, Groq, OpenAI/OpenRouter, Ollama, LM Studio, DeepL**), Backup Models, **Prompt Presets**, **Custom Full Prompt Builder**, **Preview prompt**. |
| **Advanced** | Capture/timing, **Network** ports, **Statistics** (Day Rollover Hour `4 AM`, Session Gap, Streak Requirement). |

---

## Where GSM Stores Your Files

| Item | Windows | Linux & macOS |
|---|---|---|
| **Default Data Folder** | `%APPDATA%\GameSentenceMiner` | `~/.config/GameSentenceMiner` |
| **Data Folder Pointer** *(fixed)* | `%USERPROFILE%\.config\GameSentenceMiner\data_dir.json` | `~/.config/GameSentenceMiner/data_dir.json` |
| **Database (`gsm.db`)** | `<Data Folder>\gsm.db` | `<Data Folder>/gsm.db` |
| **Default Recordings Folder** | `%USERPROFILE%\Videos\GSM` | `~/Videos/GSM` |
| **Logs Folder** | `<Data Folder>\logs\` | `<Data Folder>/logs/` |
| **OCR Area Configs** | `<Data Folder>\ocr_config\` | `<Data Folder>/ocr_config/` |
| **Overlay & Dictionary Profile** | `<Data Folder>\Overlay\` | `<Data Folder>/gsm_overlay/` |
| **Saved Clips** | `<Recordings Folder>\Clips\` | `<Recordings Folder>/Clips/` |

---

## Network Ports Quick Reference

Services bind to `127.0.0.1` unless paired for LAN Remote Capture:

| Port | Service | Notes |
|---|---|---|
| **`7275`** | **Unified HTTP & WebSocket Gateway** | Text Feed (`7275/textfeed`), Stats (`/overview`, `/stats`, `/tools`), `POST /api/text`, AnkiBeacon (`/anki/events`), outgoing WebSockets (`/ws/texthooker`, `/ws/plaintext`, `/ws/overlay`). *(Replaces `55000`.)* |
| **`7276`** | **Overlay Input & Gamepad Server** | Local Rust server for overlay/controller input. |
| **`7274`** *(Win/Linux)* / **`4455`** *(macOS)* | **OBS WebSocket** | GSM ↔ OBS Studio (OBS mode only). |
| **`7279`** | **GSM Remote Capture** | Paired LAN server for Android / Steam Deck GSM Remote *(not released yet)*. |
| **`8765`** | **AnkiConnect** | Local Anki add-on (`2055492159`). |
| `9001` / `6677` / `2333` | **External Hookers (Input)** | Optional: Agent (`9001`), Textractor (`6677`), LunaTranslator (`2333`). |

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
| <KeyCombo keys="Alt+Shift+S" /> | Overlay Settings |
| <KeyCombo keys="Alt+Shift+Y" /> | Yomitan Settings |
| <KeyCombo keys="Alt+F" /> | Toggle Auto-Furigana / Pinyin |
| <KeyCombo keys="Alt+T" /> | Translate On-Screen Text (AI) |
| <KeyCombo keys="Alt+Shift+C" /> | Toggle Click-Through |
| <KeyCombo keys="Alt+Shift+H" /> | Toggle Floating Text Box |
| <KeyCombo keys="Alt+Shift+J" /> | Hide / Show Overlay |
| <KeyCombo keys="Alt+Shift+U" /> | Toggle Custom Page Overlay |
| <KeyCombo keys="Alt+G" /> | Toggle Keyboard/Gamepad Navigation |
| <KeyCombo keys="Shift+Space" /> | Push-to-Show (Linux default / Toggle) |
| <KeyCombo keys="F8" /> | Manual Overlay OCR Scan |

### Home Reading Pane & Card Editor

| Shortcut | Action |
|---|---|
| Hold <KeyCombo keys="Shift" /> + Hover | Lookup in Home Reading Pane |
| <KeyCombo keys="Ctrl+Z" /> / <KeyCombo keys="Ctrl+Y" /> | Undo / Redo (Card Review & Area Selector) |
| <KeyCombo keys="Shift" /> + Drag *(Waveform)* | Cut middle section (SFX / pause) |
| <KeyCombo keys="Ctrl+S" /> *(Area Selector)* | Save & Quit Area Selector |
