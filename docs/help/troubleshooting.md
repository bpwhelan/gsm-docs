---
title: Troubleshooting & FAQ
sidebar_label: Troubleshooting & FAQ
slug: /troubleshooting
description: Verified, up-to-date solutions for real GameSentenceMiner issues across Windows, Linux, Wayland, macOS, Steam Deck, Capture, OCR, Hooking, Overlay, and Anki.
---

# Troubleshooting & FAQ

Every troubleshooting step on this page has been verified against the current native Rust/Tauri GameSentenceMiner app. Before digging deep, try the quick check that solves half of all issues: **check the green status dots at the bottom of GSM's Home tab** (GSM, OBS/Native Replay, Anki, and OCR/Texthook) — they usually point straight to what's disconnected.

---

## Outdated Myths You Can Safely Ignore

If you read older Reddit posts, YouTube comments, or Discord threads, you may run into legacy advice that **no longer applies** to modern GSM:

| Old Myth | Current Reality |
|---|---|
| *"Razer Synapse conflicts with GSM port `55000`."* | **Obsolete.** GSM's unified port moved to **`7275`** (auto-migrating old `55000` configs). |
| *"Repair Python Environment / reinstall `psutil`, `PIL`, or `owocr`."* | **Obsolete.** GSM no longer uses Python at all. There is no Python venv or `Install/Update OWOCR Dependencies` button. |
| *"Whisper VAD is hallucinating speech on music."* | **Obsolete.** Whisper VAD was retired and replaced with **FireRedVAD** *(default)* and **Silero VAD v6.3**. |
| *"You can't move GSM off your `C:` drive."* | **False.** Open **Settings → Desktop → Data Folder → Change Data Folder** to relocate everything cleanly. |
| *"Adjust the Furigana Filter pixel slider in OCR."* | **Obsolete.** Japanese furigana filtering is now automatic. |
| *"Steam Deck Gaming Mode is impossible because of OBS."* | **Outdated.** Experimental **Native Capture** supports **SteamOS Gamescope** natively! |

---

## Startup, Installation & Permissions

### Windows: Game runs as Administrator and won't capture, hook, or respond to hotkeys
Windows security blocks normal apps from reading windows, injecting text hooks, or detecting hotkeys over elevated (Administrator) games (common with some launchers and older visual novels).
- **Fix**: GSM detects this automatically and shows a **Restart GSM as administrator** prompt — click it. *(Games you launch via GSM's **Launch game** button still safely launch as a normal non-admin user.)*

### Linux: AppImage won't launch ("FUSE" error)
Newer Ubuntu/Fedora and immutable distros sometimes omit `libfuse2`.
- **Fix**: Install `libfuse2` / `fuse2`, **or** launch without FUSE:
  ```bash
  APPIMAGE_EXTRACT_AND_RUN=1 ./GameSentenceMiner-*.AppImage
  ```

### Linux & macOS: Media cutting, audio, or screenshots fail ("ffmpeg / ffprobe not found")
Unlike Windows (which auto-downloads FFmpeg on startup), Linux and macOS require `ffmpeg` and `ffprobe` to be installed separately.
- **Linux**: Install `ffmpeg` from your package manager (e.g., `sudo apt install ffmpeg`).
- **macOS**: Run `brew install ffmpeg` (GSM automatically checks `/opt/homebrew/bin` and `/usr/local/bin` even when opened from Finder).
- **Fallback (both OSes)**: Place `ffmpeg` and `ffprobe` binaries directly inside `~/.config/GameSentenceMiner/ffmpeg/`.

### macOS: Gatekeeper says the app cannot be opened / damaged
Ad-hoc builds without Apple Developer ID notarization trigger Gatekeeper on first launch.
- **Fix**: Open **System Settings → Privacy & Security**, scroll to Security, and click **Open Anyway** next to GameSentenceMiner.

### macOS: Screen capture is blank even after granting Screen Recording permission
- **Fix**: macOS only applies new **Screen & System Audio Recording** toggles after an app restarts. Completely quit (`Cmd+Q`) and relaunch GSM (and OBS if using OBS mode). Also confirm you are on **macOS 14.0 (Sonoma) or newer**.

---

## Capture, Audio & Screenshots

### Black screen when capturing a game or browser
- **Browser / DRM streams (Netflix, Crunchyroll, etc.)**: Disable **Hardware / Graphics Acceleration** in your browser settings and restart the browser.
- **OBS Mode (Windows)**: Try switching the source between **Window Capture** (with capture method `Windows 10 (1903 and up)`) and **Game Capture** — or run the game in **Borderless Windowed** instead of Exclusive Fullscreen.
- **Native Capture (Windows)**: Make sure you selected the game **window** (not a minimized window). If using **Magpie**, enable *Capture Magpie's scaled output* **before** starting capture.
- **macOS OBS**: macOS can change window IDs when a game relaunches; re-select the window in OBS source properties (or switch to Native Capture).

### Windows Native Capture has video, but NO audio
Windows Native Capture uses per-process WASAPI loopback (it never records general desktop audio).
- **Fix**: Make sure you captured a **Window** (not a full Display/Monitor), and that you are on **Windows 10 version 2004 or newer**.

### Linux Native Capture says audio is `unavailable`
- **Fix**: Linux Native Capture audio requires **PipeWire** (`libpipewire`). PulseAudio-only Linux setups aren't supported for Native Capture audio — either switch to PipeWire or use OBS mode.

### Steam Deck Gaming Mode Native Capture reports `busy`
- **Fix**: SteamOS's built-in **Game Recording** feature locks Gamescope's PipeWire stream. Disable Steam's Game Recording while using GSM Native Capture.

### Double audio / echo in mined clips (OBS Mode)
This happens when OBS is capturing both the specific game's Application Audio **and** your general Desktop Audio at the same time.
- **Fix**: In OBS's **Audio Mixer**, mute **Desktop Audio** (or remove the extra audio source).

### Audio is slightly cut off at the start or end
- **Fix**: Open **Settings → Mining → Audio** and tune:
  - **Beginning Offset** (default `-0.5s` — try `-0.75s` or `-1.0s` if voice lines start before text appears).
  - **End Offset** (default `+0.5s` — increase slightly if trailing words clip).
  - In the Card Review window, you can also drag the waveform edges outward directly from the replay buffer!

### Voice wasn't detected on a very short exclamation ("えっ！", "うん")
To avoid noise false positives, GSM rejects ultra-short VAD detections shorter than `max(0.5s, chars × 0.05s)`.
- **Fix**: Use the Card Review waveform to adjust the clip manually, enable **Add Audio on No Results** under **Settings → Mining → Audio → Voice detection**, or test **Silero VAD** as a backup model.

### Opus audio doesn't play on AnkiMobile (iOS)
Apple's iOS / AnkiMobile does not support `.opus` audio playback.
- **Fix**: Keep **Audio Output Extension** set to **`mp3`** (the default) or `m4a`/`aac` under **Settings → Mining → Audio**.

### Animated screenshots aren't animating on some cards
- Check **Settings → Mining → Screenshots → Only animate voiced lines**: when enabled, unvoiced lines or cards using TTS fallback intentionally stay as lightweight static screenshots!
- Animated screenshots always output **AVIF** (`libsvtav1` / `libaom-av1`), not GIF. Make sure your Anki version is up to date so it renders animated AVIF smoothly.

---

## OCR Issues

### OCR only grabs the first few characters of a line
Your game prints dialogue letter-by-letter (typewriter effect) slowly.
- **Fix**: First, check your game's own settings for **Instant Text Speed**! Second, in GSM's **OCR** tab make sure **Text Appears Instantly** (Advanced Mode) is **OFF**, and slow **Scan Speed** from `Normal (0.5s)` to `Slow (0.8s)` or `Very Slow (1.0s)`.

### Vertical Japanese text comes out scrambled or empty
- **Fix**: **MIDA + VOCR** and **VOCR** only support **horizontal** Japanese! Switch your OCR engine to **Screen AI (Default)**, **MeikiOCR**, **OneOCR**, **Google Lens**, or **Apple Live Text**.

### OCR hotkeys don't trigger
- GSM's OCR shortcuts require the captured game window to be **visible and not minimized** (though it doesn't need foreground focus).
- On Windows, if the game runs as Administrator, restart GSM as Administrator too.
- On Linux Wayland, make sure `xdg-desktop-portal` is running and avoid modifier-only or mouse-button shortcuts.

### Clipboard Image OCR stopped working
- **Known quirk**: **Also scan images copied to clipboard** only runs while **Advanced Mode** is toggled ON (or in Manual/Screenshot-Only mode). Flipping back to Basic Auto OCR turns clipboard image watching off.

### OneOCR fails on Linux or macOS
- OneOCR uses Microsoft's proprietary Windows Snipping Tool model, which GSM cannot redistribute on Linux/macOS. Use **Screen AI (Default)**, **MeikiOCR**, or **Google Lens** instead (or place your own extracted OneOCR models into `~/.config/oneocr/models`).

---

## Text Hooking & Speech Recognition

### "Another hook is already attached" warning in Texthook / Agent
Another tool (or a leftover crashed hooker) already injected `LunaHook` or `texthook.dll` into the game process.
- **Fix**: Save your game, close and reopen the game completely, then attach fresh from GSM's **Texthook / Agent** tab.

### Clipboard text intake stopped working as soon as I started OCR or a Text Hook
- **By design!** GSM automatically pauses clipboard monitoring whenever built-in OCR, Text Hooking, or an external WebSocket is active so everyday copy-pasting doesn't spam your log. Enable **Allow Both Clipboard and WebSocket** under **Settings → Mining → General** if you genuinely need both.

### Speech Recognition stopped when I switched games
- **By design!** Speech Recognition locks onto one game's Windows PID and stops cleanly when you switch scenes so it doesn't stay stuck on the old window. Click **Start Speech Recognition** again for the new game.

### Custom script sending to `POST /api/text` gets HTTP `403 Forbidden`
- GSM rejects requests containing a browser `Origin` header for CSRF protection, and only accepts loopback (`127.0.0.1`) connections on port **`7275`**. Send from a local script without an `Origin` header.

---

## Overlay, Dictionaries & Gamepad

### Dictionary popup opens, but I can't hover or click inside it
- **Fix**: Open Yomitan Settings (<KeyCombo keys="Alt+Shift+Y" />) and turn **OFF** **Allow Scanning Popup Content**.

### Can't import my Yomitan/Hachidori dictionaries from Chrome / Edge / Brave
- **Fix**: **Close your browser completely** (check the system tray so no background browser process is holding a LevelDB file lock), then retry **Settings → Desktop → Dictionary → Import from browser**.
- **Firefox users**: Direct profile import isn't supported for Firefox; export your Yomitan settings backup from Firefox and import it inside GSM's reader settings.

### Character Dictionary isn't showing my newly linked game in Yomitan yet
- **By design!** To avoid causing micro-stutters while you're actively reading, GSM waits **3 minutes (180 seconds) of dialogue inactivity** before auto-importing the updated Character Dictionary into Yomitan. (OwOtan and Hachidori update immediately.)

### PlayStation or Switch Pro controller isn't detected in Overlay Gamepad mode
- **Fix**: Open **Overlay Settings → Controller**, enable **Extended Controller Support (DirectInput / SDL)**, and **fully restart GSM**.

### Wayland (Linux): Fullscreen game covers the Overlay, or `Shift` push-to-show won't bind
- **Fullscreen layering**: Install **`libgtk-layer-shell0` / `gtk-layer-shell`** on your distro.
- **Hotkeys**: Wayland's `GlobalShortcuts` portal does not allow bare modifier keys (`Shift`) or mouse buttons (`Mouse4`). Use a key chord like **`Shift+Space`** (the Linux default).

### Gamepad presses also control the game behind the overlay
- **Fix (Windows)**: Enable **Block gamepad input when unfocused** under **Home → Game options → Game hook (experimental)** *(offline single-player games without Special K/anti-cheat)* — or enable [Game Pausing](/docs/features/game-pausing) during gamepad navigation!

---

## Anki, AI & Stats

### Yomitan only puts part of the sentence on my Anki card
- **Fix**: Follow our 2-minute [Fixing Incomplete Sentences in Yomitan](/docs/guides/incomplete-sentences) guide (set Yomitan's **Sentence termination characters** to **`Newlines only`**).

### Migaku browser extension breaks Yomitan scanning on the Text Feed
- **Fix**: In Yomitan Settings → **Scanning**, turn **OFF** **Enable layout-aware scanning** (or disable Migaku on `127.0.0.1:7275`).

### Repeat Encounters says "Anki did not retain the repeat encounter"
- **Fix**: Close Anki's **Edit / Browse** note editor on that card — Anki ignores API updates to a note that is open in the editor.

### AI Help / Explain fails when using DeepL
- **By design!** DeepL is a translation-only API and cannot answer grammar or breakdown questions. Switch to **Gemini, Groq, OpenAI/OpenRouter, Ollama, or LM Studio** for AI Help.

### My late-night reading showed up on "yesterday" in Stats
- **By design!** GSM's **Day Rollover Hour** defaults to **4:00 AM** so midnight gaming sessions count toward the day you started playing. Adjust it under **Settings → Mining → Advanced → Statistics**.

---

## Still Stuck? Export a Safe Debug Package!

Before asking for help in the [GameSentenceMiner Discord](https://discord.gg/yP8Qse6bb8), grab a privacy-safe log bundle in two clicks:

1. Open GSM's top-right App Menu (**`☰`**) and click **Export Debug Package** (or open the **Logs** tab → **Open Logs Folder**).
2. GSM bundles your recent `desktop.log`, `ocr.log`, `anki-timing.log`, and config files into a ZIP and **automatically redacts** usernames, home paths, emails, IPs, passwords, API keys, and tokens!
3. Give the files a quick glance (game dialogue text isn't redacted) and drop the ZIP in the Discord support channel along with a brief note about what happened.
