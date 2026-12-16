---
title: "Game Capture: OBS vs. Native Capture"
sidebar_label: Game Capture (OBS & Native)
slug: /getting-text/game-capture
description: Understand how GSM captures your game's video and audio — comparing managed OBS Studio with built-in Native Capture, plus cropping, Magpie, and GSM Remote.
---

# Game Capture: OBS vs. Native Capture

To grab crisp screenshots, trim spoken voice lines when you make a flashcard, and feed frames to OCR, GSM captures your game using a rolling **Replay Buffer** (usually keeping the last 1–5 minutes of gameplay in memory).

You can choose between **two capture engines** in **Settings → Desktop → Capture/OBS**:

1. **OBS Studio Mode** *(Default — battle-tested, supports capture cards)*
2. **Native Capture Mode** *(Experimental opt-in — lightweight, no OBS required!)*

They are mutually exclusive: turning on Native Capture automatically closes GSM's managed OBS, and both share your exact same game list and replay settings.

<VideoTutorial
  placeholder
  title="Adding a Game, Choosing Capture Mode & Cropping Black Bars"
  duration="~75 sec"
  description="Shows adding a game from Home, checking the live preview in the Capture Wizard, toggling Native Capture vs OBS, and applying one-click black-bar cropping."
  targetPath="static/media/tutorials/game-capture.mp4"
  shots={[
    "Click '+ Add a game' on Home and select a running game from the thumbnail grid.",
    "Verify the live preview inside the Text Capture Wizard.",
    "Show Settings → Desktop → Capture/OBS switching between OBS Studio and Native Capture.",
    "Show the Capture Preview Crop tool trimming black bars automatically."
  ]}
/>

---

## Side-by-Side Comparison

| Feature | OBS Studio Mode *(Default)* | Native Capture Mode *(Experimental)* |
|---|---|---|
| **Requires OBS Studio?** | Yes (auto-downloaded & managed on Windows; system OBS on Linux/macOS) | **No** — built directly into GSM |
| **Windows Video & Audio** | Window / Game / Display Capture + per-app audio | Windows Graphics Capture + **strictly per-game WASAPI audio** (never records Discord/browser audio!) |
| **Linux Video & Audio** | XComposite (X11) / PipeWire (Wayland) | X11, Wayland XDG Desktop Portal, **SteamOS Gamescope** + PipeWire system audio |
| **macOS Video & Audio** | System OBS + ScreenCaptureKit | Native **ScreenCaptureKit** video + system audio (auto-excludes GSM's own sounds) |
| **Hardware GPU Encoding** | Configured in OBS | Automatic (`AV1 NVENC` / `H.264 NVENC` / `QSV` / `AMF` / `VAAPI` / `VideoToolbox` → `x264` fallback) |
| **Capture Cards (Switch / PS5)** | **Supported** (Windows) | Not supported yet — use OBS mode |
| **GSM Remote Streaming** | Supported on all OSes | Windows only |
| **Max Replay Buffer** | Up to 3600s (1 hour) | Up to 3600s (1 hour) |

---

## Adding a Game

Adding a game takes three clicks from the **Home** tab:

1. Open your game (windowed or borderless fullscreen works best for overlays and window capture).
2. Click **`+ Add a game`** in the top-right corner of GSM's **Home** tab.
3. Click your game from the live thumbnail picker (recently focused windows appear first) and click **Setup Capture**.

<ImageFrame
  src="/img/desktop/home-capture-en.png"
  alt="Add a game picker dialog displaying thumbnails of running game windows"
  caption="Pick any running game window, display, or capture card from the Home tab."
  badge="Home Tab"
/>

You can switch between saved games anytime using the **Your games** dropdown on Home, or automate switching on Windows with [Automatic Scene Switching](/docs/features/autolauncher).

---

## Using OBS Studio Mode (Default)

- **On Windows**: You don't have to install or configure OBS yourself. GSM downloads and manages a private portable copy of OBS inside its data folder (WebSocket port **`7274`**), completely separate from any OBS install you use for streaming. You can check for OBS updates or roll back a version in one click under **Settings → Desktop → Capture/OBS → OBS Studio**.
- **On Linux & macOS**: GSM connects to your system-installed OBS (`/usr/bin/obs` on port `7274`, or `/Applications/OBS.app` on port `4455`). Enable OBS's WebSocket server and Replay Buffer once (see the [Linux](/docs/getting-started/linux) or [macOS](/docs/getting-started/macos) guides).
- **Capture Cards (Windows)**: In the `+ Add a game` picker, check **Check for Capture Cards/Cameras**. GSM adds your capture card and automatically pairs its matching audio device!
- **Automatic Safety**: GSM automatically starts the replay buffer when your game is visible, pauses it after extended inactivity or blank frames so it doesn't waste CPU/disk, and automatically restarts managed OBS if screenshot capture stalls.

---

## Using Native Capture Mode (Experimental)

Want a lighter setup with no OBS running in the background?

1. Open **Settings → Desktop → Capture/OBS**.
2. Toggle on **Use native replay capture (experimental)**.
3. Pick a **Quality Preset** that matches your hardware and card style:

| Preset | FPS | Max Height | Quality (CRF) | Best For |
|---|---|---|---|---|
| **Low Power** | 10 FPS | 720p | 28 | Visual novels, laptops, Steam Deck battery life |
| **Balanced** | 15 FPS | Source | 23 | Everyday mining with crisp screenshots and small files |
| **Highly Animated** | 30 FPS | 1080p | 18 | Action games and smooth Animated AVIF screenshots |
| **Custom** | 1–60 FPS | Source / 480p–2160p | 16–32 | Full manual control |

### Important Native Capture Platform Notes

- **Windows audio requires a Window target**: Because Windows Native Capture isolates audio strictly to the captured window's process tree (so Discord, music, and system sounds are never recorded), capturing a full **Display/Monitor** cannot capture audio. Pick the game **window** instead (requires Windows 10 2004+).
- **Linux audio requires PipeWire**: PulseAudio-only Linux installs cannot record audio in Native Capture mode. Under PipeWire, Native Capture records default system audio output.
- **Wayland picker**: On Linux Wayland, click **Choose in system picker** when adding a game. Wayland restore tokens are single-use on some compositors, so your compositor may occasionally re-prompt.
- **macOS Screen Recording permission**: Grant Screen & System Audio Recording permission to GameSentenceMiner in System Settings, then restart GSM.

---

## Cropping Black Bars

Playing a 4:3 visual novel or letterboxed cutscene? GSM handles black bars in two ways:

1. **Interactive Capture Crop (Best)**: Open the Capture Preview inside GSM — if GSM detects letterboxing or pillarboxes, it displays an automatic **Crop black bars** banner, or you can drag the crop handles manually. *(Note: applying a new crop restarts the active replay buffer and starts a fresh file if Longplay is recording.)*
2. **Automatic Screenshot Trim**: Under **Settings → Mining → Screenshots**, **Trim Black Bars** is enabled by default and automatically trims leftover black borders from mined screenshots (and smartly skips itself if you already cropped at capture time).

---

## Magpie Upscaling & Remote Capture

- **Capturing Magpie's Scaled Output (Windows)**: If you upscale older low-res games with **Magpie** (verified with v0.12.1), enable **Capture Magpie's scaled output when it scales the selected game** in OBS/Capture settings. GSM records the crisp upscaled visuals while still targeting the original game window for audio, OCR, and text hooks. *(In Native Capture mode, enable this before starting capture so the canvas size is reserved.)*
- **GSM Remote (Android & Steam Deck)**: Under **Settings → Desktop → Capture/OBS → Remote capture**, GSM runs a local LAN server on port **`7279`** with one-time device pairing so you can stream gameplay video, read the live text feed, and mine cards remotely from an Android device or Steam Deck. *(Works with OBS on all OSes, and with Native Capture on Windows.)*
- **Game Auto-Mute (Windows)**: Automatically mutes your captured game when you minimize it or switch away (or on a hotkey) — great when reviewing cards or answering messages without game BGM blasting in the background.
