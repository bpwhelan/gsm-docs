---
title: Windows Installation
sidebar_label: Windows
slug: /getting-started/windows
description: Install GameSentenceMiner on Windows 10 or Windows 11 with zero terminal or Python setup.
---

# Installing GameSentenceMiner on Windows

Windows is GSM's primary platform with full support for every feature — including automatic startup downloads for FFmpeg, OneOCR, and portable OBS Studio, built-in text hooking, Native Capture with per-game audio isolation, Speech Recognition, and Game Background Hooks.

## System Requirements

- **OS**: Windows 10 (version 2004 or newer recommended for per-game process audio capture) or Windows 11, **64-bit (`x64`)**.
- **WebView2 Runtime**: Pre-installed on Windows 11 and most Windows 10 systems. The GSM installer automatically downloads it if missing.
- **No Python, Node.js, or manual FFmpeg setup required.**

## Download & Install

Grab the latest release from the [GameSentenceMiner Releases page](https://github.com/bpwhelan/GameSentenceMiner/releases/latest):

<Tabs>
<TabItem value="installer" label="Installer (Recommended)" default>

1. Download **`GameSentenceMiner-Setup-<version>.exe`** (signed Windows installer).
2. Run the installer and pick your preferred installer language (English, Japanese, or Ukrainian).
3. It installs cleanly for your user account (no administrator rights needed to install) and creates Start Menu / Desktop shortcuts.
4. Launch **GameSentenceMiner**.

</TabItem>
<TabItem value="portable" label="Portable ZIP">

1. Download **`GameSentenceMiner-<version>-win-unpacked.zip`**.
2. Extract it to any writable folder (avoid `C:\Program Files`, which requires admin rights for updates).
3. Run **`GameSentenceMiner.exe`** (or pass `-profile <path>` if you want a completely self-contained portable profile folder).

</TabItem>
</Tabs>

:::info[Upgrading from an older Electron/Python version of GSM?]
When upgrading from the legacy Electron build, the installer asks for confirmation before migrating, backs up your `gsm.db` database and settings into `backup/electron-handoff/<timestamp>`, cleanly removes the legacy install, and retires the old `python_venv` folder automatically. Your mining history, stats, and dictionary data stay safe.
:::

## What Happens on First Launch

When you launch GSM for the first time on Windows, two friendly things happen automatically:

1. **Startup Downloads** run in the background to fetch and verify GSM's Windows helper tools:
   - **FFmpeg & ffprobe** (for trimming voice audio and creating screenshots/animated AVIFs)
   - **OneOCR** runtime (fast local offline OCR)
   - **Portable OBS Studio** (if you use the default OBS capture mode — managed privately inside GSM's data folder so it never interferes with a streaming OBS install you may already have!)
2. The **6-step Setup Wizard** opens to walk you through languages, dictionaries, adding your first game, and connecting Anki.

:::tip[Want to skip OBS completely?]
You can try GSM's built-in **Native Capture** mode under **Settings → Desktop → Capture/OBS → Use native replay capture (experimental)**. On Windows, Native Capture uses Windows Graphics Capture + per-game WASAPI audio isolation, so you get clean game-only audio (never Discord or browser noise) with no OBS needed. See [OBS vs. Native Capture](/docs/getting-text/game-capture).
:::

## Useful Windows Tips

- **Administrator games**: If a game runs as Administrator (common with certain anti-cheat launchers or older visual novels), Windows blocks normal apps from capturing or hooking it. GSM detects this automatically and shows a one-click **Restart GSM as administrator** banner when needed. Even when GSM runs as admin, games you launch through GSM's **Launch game** button still launch safely as your normal user.
- **Changing where GSM stores data**: Don't want recordings or databases on your `C:` drive? Go to **Settings → Desktop → Data Folder → Change Data Folder** to relocate everything cleanly, and change your recordings path under **Settings → Mining → General → Files and folders**.
- **Capture Cards (Switch, PS5, Steam Deck, etc.)**: Supported automatically in OBS mode (`+ Add a game` → check **Check for Capture Cards/Cameras**). GSM pairs the capture card's video and audio devices automatically.

## Next Step

<CardGrid columns={2}>
  <NavCard title="Quick Start & Your First Card" description="Complete the Setup Wizard and mine your first voiced card." to="/docs/getting-started" icon="zap" />
  <NavCard title="Anki & Dictionary Setup" description="Connect AnkiConnect and set up Lapis, Kiku, or Senren in minutes." to="/docs/getting-started/yomitan-anki" icon="book" />
</CardGrid>
