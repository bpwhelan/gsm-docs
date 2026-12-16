---
title: Linux Installation
sidebar_label: Linux
slug: /getting-started/linux
description: Install GSM on Linux (AppImage or .deb) with FFmpeg, Native Capture or OBS, Wayland tips, and Wine/Proton hooking.
---

# Installing GameSentenceMiner on Linux

GameSentenceMiner runs natively on **Linux (`x64`)** — **no Python venv, `uv`, or manual OwOCR setup.** Built-in OCR (ScreenAI, MeikiOCR, VOCR, Google Lens), **Wine / Proton** text hooking, In-Game Overlay, Native Capture, and Game Pausing all work out of the box.

## Step 1: Install Required System Packages

GSM does **not** bundle or auto-download FFmpeg or OBS on Linux.

### Required: `ffmpeg` and `ffprobe`

Both **`ffmpeg`** and **`ffprobe`** must be on `PATH` (or placed in `~/.config/GameSentenceMiner/ffmpeg/`).

<Tabs>
<TabItem value="debian" label="Ubuntu / Debian" default>

```bash
sudo apt update
sudo apt install ffmpeg libwebkit2gtk-4.1-0 libayatana-appindicator3-1 libxdo3 libpipewire-0.3-0 libxtst6 libudev1
```

Optional (recommended on Wayland for fullscreen overlay layering):

```bash
sudo apt install libgtk-layer-shell0
```

</TabItem>
<TabItem value="fedora" label="Fedora">

```bash
# Enable RPM Fusion Free first if full ffmpeg isn't already installed
sudo dnf install ffmpeg webkit2gtk4.1 libappindicator-gtk3 xdotool pipewire-libs libXtst
```

Optional (Wayland):

```bash
sudo dnf install gtk-layer-shell
```

</TabItem>
<TabItem value="arch" label="Arch / CachyOS / EndeavourOS">

```bash
sudo pacman -S ffmpeg webkit2gtk-4.1 libappindicator-gtk3 xdotool pipewire libxtst
```

Optional (Wayland):

```bash
sudo pacman -S gtk-layer-shell
```

</TabItem>
</Tabs>

## Step 2: Download & Install GSM

Download the latest Linux build from [GitHub Releases](https://github.com/bpwhelan/GameSentenceMiner/releases/latest):

<Tabs>
<TabItem value="appimage" label="AppImage (All Distros · Auto-Updates)" default>

1. Download **`GameSentenceMiner-<version>.AppImage`**.
2. Make executable and run:

```bash
chmod +x GameSentenceMiner-*.AppImage
./GameSentenceMiner-*.AppImage
```

:::tip[Missing FUSE on newer Ubuntu / immutable distros?]
On a FUSE error, install `libfuse2` / `fuse2`, or run without FUSE:
```bash
APPIMAGE_EXTRACT_AND_RUN=1 ./GameSentenceMiner-*.AppImage
```
:::

</TabItem>
<TabItem value="deb" label=".deb Package (Ubuntu / Debian)">

1. Download **`GameSentenceMiner-<version>.deb`**.
2. Install via `apt` to auto-resolve dependencies:

```bash
sudo apt install ./GameSentenceMiner-*.deb
```

</TabItem>
</Tabs>

## Step 3: Choose Capture Mode (OBS vs. Native Capture)

### Option A: System OBS Studio (Default)

1. Install **OBS Studio** via your distro repo or Flathub (`/usr/bin/obs` or Flatpak).
2. **Tools → WebSocket Server Settings**:
   - Enable **WebSocket Server** on port **`7274`**.
   - Keep **Enable Authentication** checked, click **Show Connect Info**, and paste the password into GSM (**Settings → Mining → General / OBS**).
3. **Settings → Output → Replay Buffer**: enable; set **Maximum Replay Time** to **300 seconds** (5 min).
4. Add a game scene (**Window Capture (XComposite)** on X11, or **Screen/Window Capture (PipeWire)** on Wayland).

### Option B: Built-In Native Capture (Experimental — No OBS Required)

Enable **Settings → Desktop → Capture/OBS → Use native replay capture (experimental)**:
- **X11**: Directly lists and captures windows.
- **Wayland**: Uses the XDG Desktop Portal ScreenCast picker (`Choose in system picker`).
- **Audio**: Uses **PipeWire** (`libpipewire`) on your default output (cannot isolate a single game window on Linux). **PulseAudio-only** setups are unsupported.

## Linux & Wayland Notes Worth Knowing

- **Wayland Overlay layering**: Install **`gtk-layer-shell`** (`libgtk-layer-shell0`) to keep the overlay above fullscreen Wayland games.
- **Wayland Global Shortcuts**: Portals block bare modifiers (`Shift`) and extra mouse buttons (`Mouse4`); Linux defaults Push-to-Show to **`Shift+Space`**.
- **Wayland Desktop Portals**: Ensure your desktop's `xdg-desktop-portal` backend is running (`xdg-desktop-portal-kde`, `xdg-desktop-portal-gnome`, `xdg-desktop-portal-hyprland`, etc.). The AppImage writes a helper `.desktop` entry automatically.
- **Wine / Proton Text Hooking**: Built-in **LunaHook**, **Textractor**, and **Agent** inspect `/proc` to detect Wine prefix and architecture. *(Flatpak-sandboxed launchers may hide process info; native Steam/Lutris/Bottles work best.)*
- **OneOCR on Linux**: Microsoft's proprietary Windows Snipping Tool model cannot be bundled. Use **ScreenAI (Default)**, **MeikiOCR**, **MIDA+VOCR**, or **Google Lens** — or copy your Windows OneOCR models into `~/.config/oneocr/models/`.
- **Anki on Wayland**: If blurry or glitchy, run `ANKI_WAYLAND=1 anki`.
- **Feature exclusions**: **Speech Recognition** is Windows-only. Remote Capture for **GSM Remote (not released yet)** currently requires OBS mode on Linux.

## Next Step

<CardGrid columns={2}>
  <NavCard title="Quick Start & Your First Card" description="Complete the Setup Wizard and mine your first voiced card." to="/docs/getting-started" icon="zap" />
  <NavCard title="Anki & Dictionary Setup" description="Connect AnkiConnect and configure Yomitan, OwOtan, or Hachidori." to="/docs/getting-started/yomitan-anki" icon="book" />
</CardGrid>
