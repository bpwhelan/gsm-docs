---
title: Linux Installation
sidebar_label: Linux
slug: /getting-started/linux
description: Install GameSentenceMiner on Linux (AppImage or .deb) with FFmpeg, Native Capture or OBS, Wayland tips, and Wine/Proton text hooking.
---

# Installing GameSentenceMiner on Linux

GameSentenceMiner runs natively on **Linux (`x64`)** as a self-contained desktop app — **no Python virtual environment, no `uv` workarounds, and no manual OwOCR setup required.** Built-in OCR (ScreenAI, MeikiOCR, VOCR, Google Lens), built-in text hooking for **Wine / Proton** games, the In-Game Overlay, Native Capture, and Game Pausing all work on Linux.

## Step 1: Install Required System Packages

Unlike Windows, GSM does **not** bundle or auto-download FFmpeg or OBS on Linux.

### Required: `ffmpeg` and `ffprobe`

GSM needs both **`ffmpeg`** and **`ffprobe`** on your `PATH` to trim voice audio and create screenshots. (Alternatively, you can place both binaries in the `ffmpeg/` subfolder inside your GSM data directory at `~/.config/GameSentenceMiner/ffmpeg/`.)

<Tabs>
<TabItem value="debian" label="Ubuntu / Debian" default>

```bash
sudo apt update
sudo apt install ffmpeg libwebkit2gtk-4.1-0 libayatana-appindicator3-1 libxdo3 libpipewire-0.3-0 libxtst6 libudev1
```

Optional (recommended on Wayland so the overlay stays above fullscreen games):

```bash
sudo apt install libgtk-layer-shell0
```

</TabItem>
<TabItem value="fedora" label="Fedora">

```bash
# Enable RPM Fusion Free first if full ffmpeg isn't already installed
sudo dnf install ffmpeg webkit2gtk4.1 libappindicator-gtk3 xdotool pipewire-libs libXtst
```

Optional (recommended on Wayland):

```bash
sudo dnf install gtk-layer-shell
```

</TabItem>
<TabItem value="arch" label="Arch / CachyOS / EndeavourOS">

```bash
sudo pacman -S ffmpeg webkit2gtk-4.1 libappindicator-gtk3 xdotool pipewire libxtst
```

Optional (recommended on Wayland):

```bash
sudo pacman -S gtk-layer-shell
```

</TabItem>
</Tabs>

## Step 2: Download & Install GSM

Download the latest Linux build from the [GameSentenceMiner Releases page](https://github.com/bpwhelan/GameSentenceMiner/releases/latest):

<Tabs>
<TabItem value="appimage" label="AppImage (All Distros · Auto-Updates)" default>

1. Download **`GameSentenceMiner-<version>.AppImage`**.
2. Make it executable and launch it:

```bash
chmod +x GameSentenceMiner-*.AppImage
./GameSentenceMiner-*.AppImage
```

:::tip[Missing FUSE on newer Ubuntu / immutable distros?]
If the AppImage fails to launch with a FUSE error, either install `libfuse2` / `fuse2`, or run it without FUSE using:
```bash
APPIMAGE_EXTRACT_AND_RUN=1 ./GameSentenceMiner-*.AppImage
```
:::

</TabItem>
<TabItem value="deb" label=".deb Package (Ubuntu / Debian)">

1. Download **`GameSentenceMiner-<version>.deb`**.
2. Install with `apt` so dependencies are resolved automatically:

```bash
sudo apt install ./GameSentenceMiner-*.deb
```

</TabItem>
</Tabs>

## Step 3: Choose Capture Mode (OBS vs. Native Capture)

You have two ways to capture games on Linux:

### Option A: System OBS Studio (Default)

1. Install **OBS Studio** from your distro repositories or Flathub (`/usr/bin/obs` or Flatpak).
2. In OBS, open **Tools → WebSocket Server Settings**:
   - Check **Enable WebSocket Server**
   - Set **Server Port** to **`7274`**
   - Leave **Enable Authentication** checked (recommended), click **Show Connect Info**, and copy the password into GSM under **Settings → Mining → General / OBS**.
3. Open OBS **Settings → Output → Replay Buffer**, enable it, and set **Maximum Replay Time** to **300 seconds** (5 minutes).
4. Add your game scene in OBS (using **Window Capture (XComposite)** on X11 or **Screen/Window Capture (PipeWire)** on Wayland).

### Option B: Built-In Native Capture (Experimental — No OBS Required)

Enable **Settings → Desktop → Capture/OBS → Use native replay capture (experimental)**.
- **X11**: Directly lists and captures windows.
- **Wayland**: Uses the XDG Desktop Portal ScreenCast picker (`Choose in system picker`).
- **Audio**: Uses **PipeWire** (`libpipewire`). Note that PipeWire capture records your default system audio output (it cannot isolate a single game window on Linux), and **PulseAudio-only** setups are not supported for Native Capture audio.

## Linux & Wayland Notes Worth Knowing

- **Wayland Overlay layering**: Installing **`gtk-layer-shell`** (`libgtk-layer-shell0`) allows GSM's overlay to stay cleanly above fullscreen Wayland games.
- **Wayland Global Shortcuts**: Under Wayland portals, modifier-only keys (like holding bare `Shift`) and extra mouse buttons (like `Mouse4`) cannot be registered globally. GSM uses **`Shift+Space`** as the Linux default Push-to-Show shortcut instead.
- **Wayland Desktop Portals**: Make sure your desktop's `xdg-desktop-portal` backend is running (e.g., `xdg-desktop-portal-kde`, `xdg-desktop-portal-gnome`, or `xdg-desktop-portal-hyprland`). The AppImage automatically writes a helper `.desktop` entry so portals recognize GSM.
- **Wine / Proton Text Hooking**: Built-in **LunaHook**, **Textractor**, and **Agent** work on Linux games running under Wine or Proton! GSM automatically inspects `/proc` to find your Wine prefix and architecture. *(Note: Flatpak-sandboxed launchers can occasionally hide process info; native Steam/Lutris/Bottles work best.)*
- **OneOCR on Linux**: Because OneOCR uses Microsoft's proprietary Windows Snipping Tool model, GSM cannot distribute it. Use **ScreenAI (Default)**, **MeikiOCR**, **MIDA+VOCR**, or **Google Lens** out of the box — or, if you own Windows, copy your own OneOCR model files into `~/.config/oneocr/models/`.
- **Anki on Wayland**: If Anki looks blurry or behaves oddly under Wayland, launch it with `ANKI_WAYLAND=1 anki`.
- **Feature exclusions**: The **Speech Recognition** tab is Windows-only. Remote Capture currently requires OBS mode on Linux (Native Capture Remote Streaming is Windows-only).

## Next Step

<CardGrid columns={2}>
  <NavCard title="Quick Start & Your First Card" description="Complete the Setup Wizard and mine your first voiced card." to="/docs/getting-started" icon="zap" />
  <NavCard title="Anki & Dictionary Setup" description="Connect AnkiConnect and configure Yomitan, OwOtan, or Hachidori." to="/docs/getting-started/yomitan-anki" icon="book" />
</CardGrid>
