---
title: "Game Capture: OBS vs. Native Capture"
sidebar_label: Game Capture (OBS & Native)
slug: /getting-text/game-capture
description: Comparing managed OBS Studio and built-in Native Capture, plus cropping, Magpie, and upcoming GSM Remote support.
---

# Game Capture: OBS vs. Native Capture

GSM uses a rolling **Replay Buffer** (last 1–5 minutes in memory) for screenshots, voice-line trimming, and OCR frames.

Choose between **two mutually exclusive engines** in **Settings → Desktop → Capture/OBS** (enabling Native Capture closes managed OBS; both share your game list and replay settings):

1. **OBS Studio Mode** *(Default — battle-tested, capture cards)*
2. **Native Capture Mode** *(Experimental opt-in — lightweight, no OBS)*

<VideoTutorial
  placeholder
  title="Adding a Game, Choosing Capture Mode & Cropping Black Bars"
  duration="~75 sec"
  description="Adding a game from Home, checking Capture Wizard preview, toggling Native Capture vs OBS, and cropping black bars."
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
| **Requires OBS Studio?** | Yes (managed on Windows; system OBS on Linux/macOS) | **No** — built into GSM |
| **Windows Video & Audio** | Window / Game / Display + per-app audio | Windows Graphics Capture + **per-game WASAPI audio** (no Discord/browser) |
| **Linux Video & Audio** | XComposite (X11) / PipeWire (Wayland) | X11, Wayland XDG Desktop Portal, **SteamOS Gamescope** + PipeWire system audio |
| **macOS Video & Audio** | System OBS + ScreenCaptureKit | Native **ScreenCaptureKit** video + system audio (auto-excludes GSM) |
| **Hardware GPU Encoding** | Configured in OBS | Automatic (`AV1 NVENC` / `H.264 NVENC` / `QSV` / `AMF` / `VAAPI` / `VideoToolbox` → `x264` fallback) |
| **Capture Cards (Switch / PS5)** | **Supported** (Windows) | Not yet — use OBS |
| **GSM Remote Streaming *(not released yet)*** | All OSes | Windows only |
| **Max Replay Buffer** | 3600s (1 hour) | 3600s (1 hour) |

---

## Adding a Game

1. Launch your game (windowed or borderless fullscreen works best for overlays and capture).
2. Click **`+ Add a game`** (top-right of **Home**).
3. Pick your game from the live thumbnails (recently focused first) and click **Setup Capture**.

<ImageFrame
  src="/img/desktop/home-capture-en.png"
  alt="Add a game picker dialog displaying thumbnails of running game windows"
  caption="Pick any running game, display, or capture card from Home."
  badge="Home Tab"
/>

Switch games anytime via **Your games** on Home, or automate on Windows with [Automatic Scene Switching](/docs/features/autolauncher).

---

## Using OBS Studio Mode (Default)

- **Windows**: Zero setup. GSM manages a private portable OBS in its data folder (WebSocket port **`7274`**), separate from your streaming OBS. Update or roll back in **Settings → Desktop → Capture/OBS → OBS Studio**.
- **Linux & macOS**: Connects to system OBS (`/usr/bin/obs`, port `7274`; `/Applications/OBS.app`, port `4455`). Enable WebSocket and Replay Buffer once ([Linux](/docs/getting-started/linux) / [macOS](/docs/getting-started/macos)).
- **Capture Cards (Windows)**: Check **Check for Capture Cards/Cameras** in `+ Add a game` to add the card and auto-pair its audio device.
- **Automatic Safety**: Auto-starts the replay buffer when visible, pauses on extended inactivity/blank frames, and restarts managed OBS if screenshots stall.

---

## Using Native Capture Mode (Experimental)

1. Open **Settings → Desktop → Capture/OBS**.
2. Enable **Use native replay capture (experimental)**.
3. Pick a **Quality Preset**:

| Preset | FPS | Max Height | Quality (CRF) | Best For |
|---|---|---|---|---|
| **Low Power** | 10 FPS | 720p | 28 | VNs, laptops, Steam Deck battery |
| **Balanced** | 15 FPS | Source | 23 | Everyday mining: sharp screenshots, small files |
| **Highly Animated** | 30 FPS | 1080p | 18 | Action games, smooth Animated AVIF |
| **Custom** | 1–60 FPS | Source / 480p–2160p | 16–32 | Full manual control |

### Important Native Capture Platform Notes

- **Windows audio needs a Window target**: Native Capture isolates audio to the window's process tree (no Discord, music, or system sounds), so full **Display/Monitor** capture has no audio. Select the game **window** (Windows 10 2004+).
- **Linux audio needs PipeWire**: PulseAudio-only setups have no audio. PipeWire records default system output.
- **Wayland picker**: Click **Choose in system picker** when adding a game; single-use restore tokens may occasionally re-prompt.
- **macOS permission**: Grant **Screen & System Audio Recording** to GameSentenceMiner in System Settings, then restart GSM.

---

## Cropping Black Bars

For 4:3 visual novels or letterboxed cutscenes:

1. **Interactive Capture Crop (Best)**: Open Capture Preview — click the auto-detected **Crop black bars** banner (letterbox/pillarbox) or drag handles manually. *(Applying a crop restarts the replay buffer and starts a fresh Longplay file.)*
2. **Automatic Screenshot Trim**: **Settings → Mining → Screenshots → Trim Black Bars** (default on) trims borders on mined screenshots and auto-skips if already cropped at capture.

---

## Magpie Upscaling & Remote Capture

- **Magpie Scaled Output (Windows)**: For **Magpie** (verified v0.12.1), enable **Capture Magpie's scaled output when it scales the selected game** in OBS/Capture settings to record upscaled video while targeting the original window for audio, OCR, and hooks. *(In Native Capture, enable beforehand to reserve canvas size.)*
- **GSM Remote *(not released yet — Android & Steam Deck)***: **Settings → Desktop → Capture/OBS → Remote capture** runs a local LAN server on port **`7279`** with one-time pairing for the upcoming companion app (video, text feed, remote mining). *(OBS: all OSes; Native: Windows only.)*
- **Game Auto-Mute (Windows)**: Mutes the captured game on minimize, focus loss, or hotkey.
