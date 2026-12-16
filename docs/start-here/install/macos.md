---
title: macOS Installation
sidebar_label: macOS
slug: /getting-started/macos
description: Install GameSentenceMiner on macOS 14.0+ (Apple Silicon & Intel) with Homebrew FFmpeg and Screen Recording permissions.
---

# Installing GameSentenceMiner on macOS

GameSentenceMiner runs natively on both **Apple Silicon (`arm64`)** and **Intel (`x64`)** Macs with **no Python setup required**. Reading, OCR (including native **Apple Live Text** and offline **ScreenAI**), the In-Game Overlay, Anki card enhancement, AI translation, and Stats all work on macOS.

## System Requirements

- **macOS 14.0 (Sonoma) or newer** is required (for ScreenCaptureKit and modern WebKit features).
- **FFmpeg & ffprobe** installed separately (e.g., via Homebrew).

## Step 1: Install FFmpeg

GSM does not bundle FFmpeg on macOS. Install it once via [Homebrew](https://brew.sh/):

```bash
brew install ffmpeg
```

GSM automatically checks `/opt/homebrew/bin` and `/usr/local/bin` even when launched from Finder, so you don't need to tweak your shell `PATH`. *(Alternatively, you can place `ffmpeg` and `ffprobe` inside `~/Library/Application Support/` or `~/.config/GameSentenceMiner/ffmpeg/`.)*

## Step 2: Download & Install GSM

1. Download the macOS **`.dmg`** matching your Mac from the [GameSentenceMiner Releases page](https://github.com/bpwhelan/GameSentenceMiner/releases/latest):
   - **Apple Silicon (M1 / M2 / M3 / M4)**: `darwin-arm64`
   - **Intel Mac**: `darwin-x64`
2. Open the `.dmg` and drag **GameSentenceMiner.app** into **Applications**.
3. Open **GameSentenceMiner** from Applications.

:::note[macOS Gatekeeper warning on first launch?]
If a build is not notarized with an Apple Developer ID, macOS may block it on first open. Go to **System Settings → Privacy & Security**, scroll down to the Security section, and click **Open Anyway** next to GameSentenceMiner (or right-click the app in Applications and choose **Open**).
:::

## Step 3: Grant Screen Recording Permission

Both Native Capture and OBS Studio need macOS **Screen Recording** access to capture game visuals and audio:

1. Open **System Settings → Privacy & Security → Screen & System Audio Recording**.
2. Enable the toggle for **GameSentenceMiner** (and **OBS**, if you use OBS mode).
3. **Quit and relaunch GSM** after enabling the permission — macOS only applies Screen Recording changes after an app restart.

## Step 4: Choose Capture Mode (Native Capture vs. OBS)

- **Native Capture (Experimental, easiest on macOS)**: Go to **Settings → Desktop → Capture/OBS** and turn on **Use native replay capture (experimental)**. It uses macOS's native **ScreenCaptureKit** for both video (with hardware VideoToolbox encoding) and system audio (automatically excluding GSM's own notification sounds).
- **OBS Studio (Default)**: Install [OBS Studio](https://obsproject.com/) into `/Applications/OBS.app`, open **Tools → WebSocket Server Settings**, enable the WebSocket server (OBS defaults to port **`4455`** on macOS), and enter the matching port and password in GSM's OBS settings. Enable the Replay Buffer (recommended: 300s) and add a **macOS Screen Capture** source for your game.

## What Works (and What Doesn't) on macOS

| Feature | macOS Status | Notes |
|---|---|---|
| **Built-in OCR** | Supported | **ScreenAI**, **Apple Live Text**, **Google Lens**, **MeikiOCR**, **MIDA+VOCR**, **VOCR** all work. |
| **In-Game Overlay & Readers** | Supported | Yomitan, OwOtan, Hachidori, Jiten Reader, and auto-furigana work. |
| **Anki Enhancement, AI & Stats** | Supported | Full audio/screenshot mining, Confirmation & After-Session Review, AI, Stats, Kechimochi & Tadoku sync. |
| **Texthook / Agent** | Not available | Windows/Wine memory hooking is not applicable to macOS; the tab is hidden automatically. Use OCR instead. |
| **Speech Recognition** | Not available | Windows-only feature; tab is hidden automatically. |
| **Game Pausing & Auto-Launcher** | Not available | Process suspension and Windows foreground hooks are not supported on macOS. |

:::tip[macOS OBS Window IDs]
If you use OBS mode on macOS, macOS can assign a new window ID after you close and reopen a game. If a previously set up OBS window capture turns blank on your next play session, re-select the game window inside your OBS source properties (or try Native Capture).
:::

## Next Step

<CardGrid columns={2}>
  <NavCard title="Quick Start & Your First Card" description="Complete the Setup Wizard and mine your first voiced card." to="/docs/getting-started" icon="zap" />
  <NavCard title="OCR Guide" description="Try ScreenAI or Apple Live Text to read dialogue straight off your Mac screen." to="/docs/features/ocr" icon="scan" />
</CardGrid>
