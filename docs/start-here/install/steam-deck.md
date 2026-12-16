---
title: Steam Deck Setup
sidebar_label: Steam Deck
slug: /getting-started/deck
description: Three ways to mine on Steam Deck — Gaming Mode Native Capture, Desktop Mode AppImage, or PC streaming.
---

# Using GameSentenceMiner on Steam Deck

GSM runs natively on Linux with experimental **Gamescope Native Capture**, giving you **three setups**:

| Setup | Best For | Gaming PC? |
|---|---|---|
| **1. Native on Steam Deck (Desktop Mode)** | Playing Steam/VN games on Deck with Anki, OCR, Overlay, and Proton text hooks. | No |
| **2. Gaming Mode with Native Capture (Experimental)** | Capturing Steam games inside **Gamescope** (SteamOS 3.8+ / Gamescope 3.16+) without OBS. | No |
| **3. PC Streaming (Apollo / Moonlight)** | Demanding PC games streamed while your Windows PC runs GSM, OCR, and Anki. | Yes (Windows PC) |

<VideoTutorial
  placeholder
  title="Steam Deck Setup Walkthrough (Native & Streaming)"
  duration="~90 sec"
  description="Running GSM AppImage on Steam Deck, Gamescope Native Capture or OBS, binding a back grip button, and mining with Deck controls."
  targetPath="static/media/tutorials/steam-deck.mp4"
  shots={[
    "Launch GSM AppImage in Desktop Mode and verify FFmpeg.",
    "Enable Native Capture (or configure OBS Flatpak) and capture a game.",
    "Controller dictionary lookup and 2-stage mining on Deck controls."
  ]}
/>

---

<Tabs>
<TabItem value="desktop" label="Native on Steam Deck (Desktop & Gaming Mode)" default>

### Prerequisites

1. Switch to **Desktop Mode** (Power → Switch to Desktop).
2. Verify **`ffmpeg`** and **`ffprobe`**:
   - Check in Konsole: `which ffmpeg ffprobe` (often preinstalled on SteamOS).
   - If missing (or to avoid modifying read-only root), place static Linux `x64` `ffmpeg` and `ffprobe` binaries in `~/.config/GameSentenceMiner/ffmpeg/`.
3. Optional local flashcards: install **Anki** (Discover Flatpak or Linux tarball from [apps.ankiweb.net](https://apps.ankiweb.net/)) and **AnkiConnect** (`2055492159`).
4. Download **`GameSentenceMiner-<version>.AppImage`** from [GitHub Releases](https://github.com/bpwhelan/GameSentenceMiner/releases/latest), run `chmod +x GameSentenceMiner-*.AppImage`, and launch.

### Capture Option A: Native Capture (Recommended for Steam Deck / Gamescope)

GSM's experimental **Native Capture** supports **SteamOS Gamescope**:

1. Open **Settings → Desktop → Capture/OBS** and enable **Use native replay capture (experimental)**.
2. Choose **Low Power** (10 FPS / 720p) or **Balanced** (15 FPS) for battery life and smooth FPS.
3. In **Gaming Mode (SteamOS 3.8+ / Gamescope 3.16+)**, GSM auto-detects the focused Steam app via Gamescope's PipeWire stream (no window picker).

:::warning[Steam Built-In Game Recording Conflict]
Active Steam **Game Recording** locks Gamescope's capture stream and GSM reports **`busy`**. Disable Steam Game Recording while using Native Capture (or use the system screen picker in Desktop Mode).
:::

### Capture Option B: OBS Studio (Desktop Mode)

1. Install **OBS Studio** from **Discover** (Flatpak).
2. In OBS:
   - **Tools → WebSocket Server Settings**: enable on port **`7274`**, keep **Enable Authentication** on, and copy the password into GSM's OBS settings.
   - **Settings → Output → Replay Buffer**: enable and set **Maximum Replay Time** to **120–300 seconds**.
   - **Settings → Video**: set **Common FPS Values** to **10–15** to save battery and CPU.
3. Add a **Window Capture (PipeWire)** source for your game.

### Steam Deck Controller & Performance Tips

- **Gamepad Navigation**: Enable **Overlay → Controller Navigation** (`LB + D-Pad` default) to look up and mine with Deck controls ([Gamepad & Controller Navigation](/docs/features/overlay-gamepad)).
- **Back Grip Hotkeys**: Map `L4` or `R4` in Steam Input to OCR Manual Scan or Overlay Toggle.
- **Lightweight VAD**: Default **FireRedVAD** runs on CPU and unloads after 3 minutes idle; use **Silero VAD** for the lightest footprint.
- **Skip Anki's Edit Window**: Keep **Open Anki Note in Edit View** off and use **After-Session Review** (**Settings → Mining → Anki → Confirmation → After session**) for uninterrupted play.
- **Proton Text Hooking**: Try **Texthook / Agent** before OCR for Proton visual novels (native Wine/Proton hooking).

</TabItem>

<TabItem value="streaming" label="Streaming From a Windows PC (Apollo / Moonlight)">

Offload OBS/Native Capture, OCR, and Anki to a Windows gaming PC while playing in **Gaming Mode**.

### How It Works

1. Your **Windows PC** runs the game, **GameSentenceMiner** (Overlay + Gamepad Navigation), and **Anki**.
2. **Apollo** (Sunshine fork with automatic 1280×800 virtual display matching) streams to **Moonlight** on the Deck.
3. GSM Overlay runs over the PC game and responds to Moonlight's virtual Xbox controller for in-stream lookups and mining.

### Setup Steps

1. **Windows PC**:
   - Install and launch [Apollo](https://github.com/ClassicOldSong/Apollo) (opens a local web dashboard).
   - Enable [In-Game Overlay](/docs/features/overlay) and [Gamepad Navigation](/docs/features/overlay-gamepad) in GSM.
2. **Steam Deck**:
   - In **Desktop Mode**, install **Moonlight** from Discover and add it as a Non-Steam Game for **Gaming Mode**.
   - Open Moonlight, pick your PC, and enter the pairing PIN in Apollo's web UI (`PIN` tab).
3. **Apollo Virtual Display (Recommended)**:
   - Enable **Virtual Display** for your Moonlight client to auto-switch to 1280×800 and turn off your desktop monitor while streaming.
4. **Play in Gaming Mode**:
   - Launch Moonlight, open Desktop or your game, and use `LB + D-Pad` (or custom bindings) to look up and mine over the stream.

:::tip[Upcoming: GSM Remote (not released yet)]
GSM includes a built-in **Remote Capture** server (port `7279`) under **Settings → Desktop → Capture/OBS → Remote capture** for the upcoming **GSM Remote** companion app (Android / Steam Deck, not released yet).
:::

</TabItem>
</Tabs>
