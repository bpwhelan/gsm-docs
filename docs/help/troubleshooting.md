---
title: Troubleshooting & FAQ
sidebar_label: Troubleshooting & FAQ
slug: /troubleshooting
description: Verified, up-to-date solutions for real GameSentenceMiner issues across Windows, Linux, Wayland, macOS, Steam Deck, Capture, OCR, Hooking, Overlay, and Anki.
---

# Troubleshooting & FAQ

All fixes below are verified against the current native Rust/Tauri GameSentenceMiner app. First check the **green status dots at the bottom of Home** (GSM, OBS/Native Replay, Anki, OCR/Texthook) — they spot most disconnects immediately.

---

## Outdated Myths You Can Safely Ignore

Old Reddit, YouTube, or Discord advice that **no longer applies**:

| Old Myth | Current Reality |
|---|---|
| *"Razer Synapse conflicts with GSM port `55000`."* | **Obsolete.** Unified port moved to **`7275`** (old `55000` configs auto-migrate). |
| *"Repair Python Environment / reinstall `psutil`, `PIL`, or `owocr`."* | **Obsolete.** No Python, no venv, and no `Install/Update OWOCR Dependencies` button. |
| *"Whisper VAD is hallucinating speech on music."* | **Obsolete.** Replaced by **FireRedVAD** *(default)* and **Silero VAD v6.3**. |
| *"You can't move GSM off your `C:` drive."* | **False.** Use **Settings → Desktop → Data Folder → Change Data Folder**. |
| *"Adjust the Furigana Filter pixel slider in OCR."* | **Obsolete.** Japanese furigana filtering is automatic. |
| *"Steam Deck Gaming Mode is impossible because of OBS."* | **Outdated.** Experimental **Native Capture** supports **SteamOS Gamescope**. |

---

## Startup, Installation & Permissions

### Windows: Game runs as Administrator and won't capture, hook, or respond to hotkeys
Windows blocks normal apps from reading windows, hooking, or detecting hotkeys over elevated games (common with some launchers and older VNs).
- **Fix**: Click GSM's **Restart GSM as administrator** prompt. *(Games started via **Launch game** stay non-admin.)*

### Linux: AppImage won't launch ("FUSE" error)
Newer Ubuntu/Fedora and immutable distros often omit `libfuse2`.
- **Fix**: Install `libfuse2` / `fuse2`, or run without FUSE:
  ```bash
  APPIMAGE_EXTRACT_AND_RUN=1 ./GameSentenceMiner-*.AppImage
  ```

### Linux & macOS: Media cutting, audio, or screenshots fail ("ffmpeg / ffprobe not found")
Unlike Windows (auto-downloads FFmpeg), install `ffmpeg` and `ffprobe`:
- **Linux**: Package manager (e.g., `sudo apt install ffmpeg`).
- **macOS**: `brew install ffmpeg` (checks `/opt/homebrew/bin` and `/usr/local/bin` from Finder too).
- **Fallback (both)**: Put `ffmpeg` and `ffprobe` in `~/.config/GameSentenceMiner/ffmpeg/`.

### macOS: Gatekeeper says the app cannot be opened / damaged
Ad-hoc builds lack Apple Developer ID notarization.
- **Fix**: **System Settings → Privacy & Security** → Security → **Open Anyway** next to GameSentenceMiner.

### macOS: Screen capture is blank even after granting Screen Recording permission
- **Fix**: **Screen & System Audio Recording** requires a full restart — quit (`Cmd+Q`) and relaunch GSM (and OBS). Requires **macOS 14.0 (Sonoma)+**.

---

## Capture, Audio & Screenshots

### Black screen when capturing a game or browser
- **Browser / DRM (Netflix, Crunchyroll, etc.)**: Disable **Hardware / Graphics Acceleration** and restart the browser.
- **OBS (Windows)**: Switch between **Window Capture** (`Windows 10 (1903 and up)`) and **Game Capture**, or use **Borderless Windowed** instead of Exclusive Fullscreen.
- **Native Capture (Windows)**: Select an unminimized **window**. With **Magpie**, enable *Capture Magpie's scaled output* **before** starting capture.
- **macOS OBS**: Relaunches can change window IDs — re-select the window in OBS or use Native Capture.

### Windows Native Capture has video, but NO audio
Uses per-process WASAPI loopback (no desktop audio).
- **Fix**: Capture a **Window** (not a Display/Monitor) on **Windows 10 version 2004+**.

### Linux Native Capture says audio is `unavailable`
- **Fix**: Requires **PipeWire** (`libpipewire`). PulseAudio-only isn't supported — switch to PipeWire or OBS mode.

### Steam Deck Gaming Mode Native Capture reports `busy`
- **Fix**: Disable SteamOS **Game Recording**, which locks Gamescope's PipeWire stream.

### Double audio / echo in mined clips (OBS Mode)
OBS is recording Application Audio and Desktop Audio together.
- **Fix**: Mute **Desktop Audio** in OBS's **Audio Mixer** (or remove the extra source).

### Audio is slightly cut off at the start or end
- **Fix**: In **Settings → Mining → Audio**, tune:
  - **Beginning Offset** (default `-0.5s`; try `-0.75s` or `-1.0s` if voice starts early).
  - **End Offset** (default `+0.5s`; increase if endings clip).
  - Or drag waveform edges outward in Card Review.

### Voice wasn't detected on a very short exclamation ("えっ！", "うん")
GSM rejects VAD hits shorter than `max(0.5s, chars × 0.05s)` to avoid noise.
- **Fix**: Adjust in Card Review's waveform, enable **Add Audio on No Results** (**Settings → Mining → Audio → Voice detection**), or try **Silero VAD**.

### Opus audio doesn't play on AnkiMobile (iOS)
iOS / AnkiMobile doesn't support `.opus`.
- **Fix**: Use **`mp3`** (default) or `m4a`/`aac` for **Audio Output Extension** (**Settings → Mining → Audio**).

### Animated screenshots aren't animating on some cards
- Check **Settings → Mining → Screenshots → Only animate voiced lines** (unvoiced/TTS cards stay static).
- Outputs **AVIF** (`libsvtav1` / `libaom-av1`), not GIF — update Anki.

---

## OCR Issues

### OCR only grabs the first few characters of a line
The game prints text slowly (typewriter effect).
- **Fix**: Enable **Instant Text Speed** in the game. In **OCR**, turn **Text Appears Instantly** (Advanced Mode) **OFF** and lower **Scan Speed** from `Normal (0.5s)` to `Slow (0.8s)` or `Very Slow (1.0s)`.

### Vertical Japanese text comes out scrambled or empty
- **Fix**: **MIDA + VOCR** and **VOCR** are **horizontal** only. Switch to **Screen AI (Default)**, **MeikiOCR**, **OneOCR**, **Google Lens**, or **Apple Live Text**.

### OCR hotkeys don't trigger
- The game window must be **visible and not minimized** (focus unnecessary).
- Windows: if the game runs as Administrator, run GSM as Administrator.
- Linux Wayland: ensure `xdg-desktop-portal` runs; avoid bare modifier or mouse-button shortcuts.

### Clipboard Image OCR stopped working
- **Known quirk**: **Also scan images copied to clipboard** only runs in **Advanced Mode** (or Manual/Screenshot-Only mode). Basic Auto OCR turns it off.

### OneOCR fails on Linux or macOS
- Uses Microsoft's proprietary Windows Snipping Tool model (cannot be redistributed on Linux/macOS). Use **Screen AI (Default)**, **MeikiOCR**, or **Google Lens** (or drop your own extracted models into `~/.config/oneocr/models`).

---

## Text Hooking & Speech Recognition

### "Another hook is already attached" warning in Texthook / Agent
Another tool (or crashed hooker) already injected `LunaHook` or `texthook.dll`.
- **Fix**: Save, fully restart the game, and re-attach from **Texthook / Agent**.

### Clipboard text intake stopped working as soon as I started OCR or a Text Hook
- **By design!** Pauses clipboard monitoring while built-in OCR, Text Hooking, or an external WebSocket runs to prevent copy-paste spam. Enable **Allow Both Clipboard and WebSocket** (**Settings → Mining → General**) if needed.

### Speech Recognition stopped when I switched games
- **By design!** Locks to one Windows PID and stops on scene switch. Click **Start Speech Recognition** for the new game.

### Custom script sending to `POST /api/text` gets HTTP `403 Forbidden`
- CSRF protection rejects requests with an `Origin` header, and only loopback (`127.0.0.1`) on port **`7275`** is accepted. Send locally without `Origin`.

---

## Overlay, Dictionaries & Gamepad

### Dictionary popup opens, but I can't hover or click inside it
- **Fix**: In Yomitan Settings (<KeyCombo keys="Alt+Shift+Y" />), turn **OFF** **Allow Scanning Popup Content**.

### Can't import my Yomitan/Hachidori dictionaries from Chrome / Edge / Brave
- **Fix**: **Close the browser completely** (check the system tray for LevelDB locks), then retry **Settings → Desktop → Dictionary → Import from browser**.
- **Firefox**: Direct import isn't supported; export a Yomitan backup from Firefox and import in GSM's reader settings.

### Character Dictionary isn't showing my newly linked game in Yomitan yet
- **By design!** Waits **3 minutes (180 seconds) of dialogue inactivity** before auto-importing into Yomitan to prevent micro-stutters. (OwOtan and Hachidori update immediately.)

### PlayStation or Switch Pro controller isn't detected in Overlay Gamepad mode
- **Fix**: Enable **Extended Controller Support (DirectInput / SDL)** in **Overlay Settings → Controller**, then **fully restart GSM**.

### Wayland (Linux): Fullscreen game covers the Overlay, or `Shift` push-to-show won't bind
- **Fullscreen layering**: Install **`libgtk-layer-shell0` / `gtk-layer-shell`**.
- **Hotkeys**: `GlobalShortcuts` rejects bare modifiers (`Shift`) and mouse buttons (`Mouse4`); use a chord like **`Shift+Space`** (Linux default).

### Gamepad presses also control the game behind the overlay
- **Fix (Windows)**: Enable **Block gamepad input when unfocused** (**Home → Game options → Game hook (experimental)**, *offline single-player without Special K/anti-cheat*), or use [Game Pausing](/docs/features/game-pausing).

---

## Anki, AI & Stats

### Yomitan only puts part of the sentence on my Anki card
- **Fix**: Follow [Fixing Incomplete Sentences in Yomitan](/docs/guides/incomplete-sentences) (**Sentence termination characters** → **`Newlines only`**).

### Migaku browser extension breaks Yomitan scanning on the Text Feed
- **Fix**: Yomitan Settings → **Scanning** → turn **OFF** **Enable layout-aware scanning** (or disable Migaku on `127.0.0.1:7275`).

### Repeat Encounters says "Anki did not retain the repeat encounter"
- **Fix**: Close Anki's **Edit / Browse** editor on that card — Anki ignores API edits to open notes.

### AI Help / Explain fails when using DeepL
- **By design!** DeepL is translation-only. Use **Gemini, Groq, OpenAI/OpenRouter, Ollama, or LM Studio**.

### My late-night reading showed up on "yesterday" in Stats
- **By design!** **Day Rollover Hour** defaults to **4:00 AM** (**Settings → Mining → Advanced → Statistics**).

---

## Still Stuck? Export a Safe Debug Package!

Before posting in the [GameSentenceMiner Discord](https://discord.gg/yP8Qse6bb8):

1. Open top-right App Menu (**`☰`**) → **Export Debug Package** (or **Logs → Open Logs Folder**).
2. Zips recent `desktop.log`, `ocr.log`, `anki-timing.log`, and configs while **auto-redacting** usernames, home paths, emails, IPs, passwords, API keys, and tokens.
3. Skim the ZIP (game dialogue isn't redacted) and post it with a short summary in Discord support.
