---
title: Steam Deck Setup
sidebar_label: Steam Deck
slug: /getting-started/deck
description: Three ways to mine games on Steam Deck — Native Capture in Gaming Mode, Desktop Mode with AppImage, or streaming from a PC.
---

# Using GameSentenceMiner on Steam Deck

Steam Deck is an amazing portable immersion machine. Because GSM is now a native Linux desktop app with experimental **Gamescope Native Capture**, you have **three ways** to use it depending on where your games run:

| Setup | Best For | Needs a Gaming PC? |
|---|---|---|
| **1. Native on Steam Deck (Desktop Mode)** | Playing Steam/VN games directly on the Deck with full access to Anki, OCR, Overlay & Proton text hooks. | No |
| **2. Gaming Mode with Native Capture (Experimental)** | Capturing Steam games right inside **Gamescope** (SteamOS 3.8+ / Gamescope 3.16+) without OBS. | No |
| **3. PC Streaming + GSM Remote / Moonlight** | Playing demanding PC games on the couch while your Windows PC runs GSM, OCR, and Anki. | Yes (Windows PC) |

<VideoTutorial
  placeholder
  title="Steam Deck Setup Walkthrough (Native & Streaming)"
  duration="~90 sec"
  description="Shows running the GSM AppImage on Steam Deck, configuring Gamescope Native Capture or OBS, binding a back grip button for gamepad dictionary navigation, and mining from the couch."
  targetPath="static/media/tutorials/steam-deck.mp4"
  shots={[
    "Launching the GSM AppImage in SteamOS Desktop Mode and verifying FFmpeg.",
    "Switching on Native Capture (or configuring OBS Flatpak) and capturing a game.",
    "Demonstrating controller dictionary lookup and 2-stage mining directly from the Deck controls."
  ]}
/>

---

<Tabs>
<TabItem value="desktop" label="Native on Steam Deck (Desktop & Gaming Mode)" default>

### Prerequisites

1. Switch to **Desktop Mode** (Power → Switch to Desktop).
2. Make sure **`ffmpeg`** and **`ffprobe`** are available:
   - SteamOS includes `ffmpeg` on many versions; verify in Konsole with `which ffmpeg ffprobe`.
   - If missing (or if you want to avoid touching the read-only root filesystem), place static Linux `x64` `ffmpeg` and `ffprobe` binaries inside `~/.config/GameSentenceMiner/ffmpeg/`.
3. Install **Anki** if you want local flashcards (either via Discover Flatpak or the official Linux tarball from [apps.ankiweb.net](https://apps.ankiweb.net/)), then install **AnkiConnect** (`2055492159`).
4. Download **`GameSentenceMiner-<version>.AppImage`** from [GitHub Releases](https://github.com/bpwhelan/GameSentenceMiner/releases/latest), make it executable (`chmod +x GameSentenceMiner-*.AppImage`), and launch it.

### Capture Option A: Native Capture (Recommended for Steam Deck / Gamescope)

GSM's experimental **Native Capture** supports **SteamOS Gamescope** natively!

1. Open GSM **Settings → Desktop → Capture/OBS** and turn on **Use native replay capture (experimental)**.
2. Choose **Low Power** (10 FPS / 720p) or **Balanced** (15 FPS) quality to keep battery life and frame rates smooth.
3. In **Gaming Mode (SteamOS 3.8+ / Gamescope 3.16+)**, GSM automatically detects the focused Steam app through Gamescope's PipeWire stream without needing a desktop window picker.

:::warning[Steam Built-In Game Recording Conflict]
If Steam's own **Game Recording** feature is active in SteamOS, it locks Gamescope's capture stream and GSM will report the stream as **`busy`**. Turn off Steam's built-in Game Recording while using GSM Native Capture (or use the system screen picker in Desktop Mode).
:::

### Capture Option B: OBS Studio (Desktop Mode)

If you prefer OBS Studio in Desktop Mode:

1. Install **OBS Studio** from the **Discover** store (Flatpak).
2. In OBS:
   - Open **Tools → WebSocket Server Settings** → Enable WebSocket Server on port **`7274`**, keep **Enable Authentication** on, and copy the password into GSM's OBS settings.
   - Open **Settings → Output → Replay Buffer** → Enable Replay Buffer and set **Maximum Replay Time** to **120–300 seconds**.
   - Open **Settings → Video** → Set **Common FPS Values** to **10–15** to save battery and CPU.
3. Add a **Window Capture (PipeWire)** source for your game window.

### Steam Deck Controller & Performance Tips

- **Use Built-In Gamepad Navigation**: Turn on **Overlay → Controller Navigation** (`LB + D-Pad` by default) so you can hover words and mine cards using only the Steam Deck's built-in controls — no mouse needed! See [Gamepad & Controller Navigation](/docs/features/overlay-gamepad).
- **Use Back Grip Buttons for Hotkeys**: In Steam Input for your game, map a back grip button (e.g., `L4` or `R4`) to your OCR Manual Scan or Overlay Toggle hotkey if you prefer one-button triggers.
- **Keep VAD Lightweight**: GSM's default **FireRedVAD** runs natively on CPU and unloads automatically after 3 minutes idle. You can also try **Silero VAD** if you want the lightest possible footprint.
- **Avoid Opening Anki's Edit Window While Playing**: Keep **Open Anki Note in Edit View** off and consider **After-Session Review** (**Settings → Mining → Anki → Confirmation → After session**) so you can play uninterrupted on the Deck and review all mined cards comfortably at the end!
- **Proton Text Hooking Works**: For visual novels running via Proton, try the built-in **Texthook / Agent** tab before falling back to OCR — GSM supports Linux Wine/Proton hooking natively.

</TabItem>

<TabItem value="streaming" label="Streaming From a Windows PC (Apollo / Moonlight)">

If you own a Windows gaming PC, streaming lets your PC handle OBS/Native Capture, heavy OCR, and Anki while you relax on the couch with the Steam Deck in **Gaming Mode**.

### How It Works

1. Your **Windows PC** runs the game, **GameSentenceMiner** (with Overlay + Gamepad Navigation enabled), and **Anki**.
2. **Apollo** (a fork of Sunshine with automatic virtual display matching for the Steam Deck's 1280×800 resolution) streams your PC screen to **Moonlight** on the Steam Deck.
3. Because GSM Overlay runs right on top of the game on your PC and responds to the virtual Xbox controller forwarded by Moonlight, you can look up words and mine cards seamlessly with your Steam Deck controls!

### Setup Steps

1. **On your Windows PC**:
   - Install [Apollo](https://github.com/ClassicOldSong/Apollo) and launch it (it opens a local web dashboard).
   - Make sure GSM is set up with [In-Game Overlay](/docs/features/overlay) and [Gamepad Navigation](/docs/features/overlay-gamepad) enabled.
2. **On your Steam Deck**:
   - Switch to **Desktop Mode**, install **Moonlight** from the Discover store, and add Moonlight as a Non-Steam Game so you can launch it from **Gaming Mode**.
   - Open Moonlight, select your PC, and enter the pairing PIN inside Apollo's web UI (`PIN` tab).
3. **Recommended Apollo Tip**:
   - Enable Apollo's **Virtual Display** option for your Moonlight client so your PC automatically switches to crisp 1280×800 (matching the Deck screen) and turns off your desktop monitor while streaming.
4. **Play from Gaming Mode**:
   - Open Moonlight in Gaming Mode, launch Desktop or your game, and use `LB + D-Pad` (or your configured controller bindings) to look up words and mine cards directly over the stream!

:::tip[Want a Mobile/Handheld Companion Client Instead?]
GSM also includes a built-in **Remote Capture** server (port `7279`) under **Settings → Desktop → Capture/OBS → Remote capture** that pairs securely with **GSM Remote** on Android or Steam Deck over your local network for video, live text feed, and remote mining.
:::

</TabItem>
</Tabs>
