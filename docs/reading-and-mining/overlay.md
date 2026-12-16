---
title: In-Game Overlay
sidebar_label: In-Game Overlay
slug: /features/overlay
description: Look up words over your game with Yomitan, OwOtan, or Hachidori — with furigana, pinyin, Jiten Reader, VN Guide HUD, and Magpie support.
---

# In-Game Overlay

The **In-Game Overlay** places a transparent, click-through dictionary layer over your game. Hover words (or use a controller) to view definitions, furigana/pinyin, and mine Anki cards without alt-tabbing.

<ImageFrame
  src="/img/features/overlay/overlay-demo.jpg"
  alt="Transparent GSM Overlay displaying a Yomitan dictionary popup directly over Japanese game text"
  caption="Hover in-game text for instant definitions and Anki mining."
  badge="In-Game Overlay"
/>

<VideoTutorial
  placeholder
  title="In-Game Overlay Tour: Quick Setup, Furigana & Lookups"
  duration="~75 sec"
  description="Launch from Home, switch Always Available vs Push-to-Show, enable Furigana / Jiten highlighting, and mine over a game."
  targetPath="static/media/tutorials/overlay-tour.mp4"
  shots={[
    "Toggle Overlay on from Home and open Overlay Settings.",
    "Pick a Quick Setup mode ('Always available', 'Hold to look up', or 'Toggle on demand').",
    "Hover a word for a lookup popup and mine a card.",
    "Toggle Auto-Furigana (Alt+F) and Overlay Translation (Alt+T)."
  ]}
/>

---

## Starting & Configuring the Overlay

1. On **Home**, toggle **Overlay** on in the left sidebar.
   - Check **Open and close with active game** for auto-launch, or **Run on startup** to keep it ready.
2. Click **Overlay Settings** (or press <KeyCombo keys="Alt+Shift+S" /> while active).

<ImageFrame
  src="/img/desktop/overlay-overview.png"
  alt="GSM Overlay Settings Home panel showing Quick Setup modes, Presets, Interaction toggles, and Capture source"
  caption="Quick Setup modes, Presets, and instant option search."
  badge="Overlay Settings"
/>

### Pick Your Interaction Mode (Quick Setup)

| Mode | Behavior | Best For |
|---|---|---|
| **Always available** | Active whenever the mouse cursor is visible. | Visual novels, turn-based RPGs, point-and-click. |
| **Hold to look up** *(Push-to-Show · Hold)* | Hold a key (e.g., `Shift` on Windows) to show/scan; release to resume. | Action games, 3D RPGs, clutter-free play. |
| **Toggle on demand** *(Push-to-Show · Toggle)* | Press shortcut (<KeyCombo keys="Shift+Space" /> Linux/toggle default) to show/freeze or hide. | Cutscenes, exclusive fullscreen, Wayland. |

- **Click through overlay text (<KeyCombo keys="Alt+Shift+C" />)**: Passes clicks through text boxes to advance dialogue while hover lookups stay active.
- **Freeze Game Frame Behind Overlay**: Snapshots the frame behind the overlay (Interaction settings) so exclusive fullscreen games don't minimize or flicker.

---

## Built-In Readers & Jiten Reader

Shares your active reader and dictionaries with **Home Reading Pane** (**Settings → Desktop → Dictionary**):

- **Yomitan** *(Default)* — Bundled Yomitan (<KeyCombo keys="Alt+Shift+Y" /> for settings).
- **OwOtan** — Fast WASM Yomitan fork (`hoshidicts`).
- **Hachidori** — Lightweight, ultra-fast Japanese WASM reader.

### Jiten Reader Integration

For [Jiten.moe](https://jiten.moe/), enable **Jiten Reader** in Overlay Settings and paste your **JitenAPI Key**:

- **SRS Word Highlighting**: Color-codes words by Jiten state (new, learning, known, blacklisted).
- **Popup Grader Buttons**: Shows **Blacklist / Never Forget / Again / Hard / Good / Easy** above Yomitan/Hachidori popups (mouse or controller `LT`/`RT` + right stick).

<ImageFrame
  src="/img/features/hachidori/dictionary-lookup.png"
  alt="In-game dictionary popup showing Jiten Reader grading buttons above the definition"
  caption="Jiten Reader SRS grading buttons above the popup."
  width="640px"
/>

---

## Automatic Furigana & Chinese Pinyin

Enable **Show furigana / pinyin** in **Overlay Settings → Reading & display** (<KeyCombo keys="Alt+F" />):

- **Japanese Furigana**: Built-in **Sudachi** by default (per-game character name awareness), or Yomitan Bridge, Yomitan API, JitenAPI, JPDB API.
- **Chinese Pinyin**: Computed locally with optional **5-tone color coding**.
- **Smart Word Filtering**: With Jiten Reader, JitenAPI, or JPDB API, show furigana only on *Unknown & learning*, *New & due*, *New only*, or *Highlighted* words.
- Customize font size, colors, outline, vertical offset, hide-on-startup, and auto-hide timers.

---

## Overlay Capture & OCR Settings

With **Text Hooking**, lines appear in a **Floating Text Box** (<KeyCombo keys="Alt+Shift+H" />). For **positional text over game letters**, configure **Overlay Settings → Capture & OCR**:

<ImageFrame
  src="/img/desktop/overlay-capture.png"
  alt="GSM Overlay Capture & OCR settings showing engine selection, area configuration, and scanning options"
  caption="Overlay OCR engines, capture monitor, scale, and overlay-only zones."
  badge="Capture & OCR"
/>

- **Windows GPU Capture**: Persistent Windows Graphics Capture (~4 ms/frame, closes after 30 s idle) with automatic OBS fallback.
- **Overlay OCR Engines**: **OneOCR** *(Windows default)*, **ScreenAI**, **Google Lens**, **MeikiOCR** (Small/Large), **VOCR** (Small/Normal/Large), **MIDA + VOCR**, **VOCR + Google Lens** (local line detection + Google Lens).
- **Use OCR Result vs. Supplement**: Reuse main OCR tab results (zero extra OCR) or supplement hooked text with full-screen scans.
- **Overlay Area Selector**: Edit overlay-only zones (`Only Include Area` / exclusions) without affecting main OCR boxes.
- **Adaptive OCR Retries** *(Experimental)*: Learns a padded dialogue box for faster retries while refreshing the full frame every few seconds.

:::warning[Avoid "Add Scanned Lines to Log" (`inject_scanned_lines`)]
*Add Scanned Lines to Log* is **not** needed for overlay mining—it works automatically, and enabling this floods Text Feed and reading stats with extra OCR scans.
:::

---

## Extra Built-In HUD Widgets

In **Overlay Settings → Widgets & tools**:

- **Overlay Translation (<KeyCombo keys="Alt+T" />)**: Translates visible text blocks in place via your [AI provider](/docs/features/ai-features).
- **Reading Progress & Pomodoro Widget**: Corner live stats/daily-goals chip and optional Pomodoro timer.
- **VN Guide HUD**: Integrates kanjieater's VN-Guide (or local guide folders) with per-game choice detection and auto-advance.
- **Custom Page Overlay (<KeyCombo keys="Alt+Shift+U" />)**: Pin local or web reference pages in the overlay.
- **Overlay Profiles**: Save layouts (*Visual Novel*, *Action RPG*, *Couch Controller*) and bind to GSM profiles or games.

---

## Default Overlay Hotkeys

| Action | Default Shortcut |
|---|---|
| Open Overlay Settings | <KeyCombo keys="Alt+Shift+S" /> |
| Open Yomitan Settings | <KeyCombo keys="Alt+Shift+Y" /> |
| Toggle Furigana / Pinyin | <KeyCombo keys="Alt+F" /> |
| Translate On-Screen Text (AI) | <KeyCombo keys="Alt+T" /> |
| Toggle Click-Through Mode | <KeyCombo keys="Alt+Shift+C" /> |
| Toggle Floating Text Box | <KeyCombo keys="Alt+Shift+H" /> |
| Hide / Show Overlay | <KeyCombo keys="Alt+Shift+J" /> |
| Toggle Custom Page Overlay | <KeyCombo keys="Alt+Shift+U" /> |
| Manual Overlay OCR Scan | <KeyCombo keys="F8" /> |
| Toggle Push-to-Show (Linux default / Toggle mode) | <KeyCombo keys="Shift+Space" /> |

---

## Magpie Upscaling Compatibility (Windows)

Verified against **Magpie v0.12.1** for upscaled 720p/4:3 visual novels:

- Auto-detects Magpie scaling, stays above the scaled window **without stealing focus**, and projects cursor coordinates for hover lookups.
- For upscaled Anki screenshots/replays, enable **Capture Magpie's scaled output when it scales the selected game** in **Settings → Desktop → Capture/OBS** ([OBS vs. Native Capture](/docs/getting-text/game-capture#magpie-upscaling--remote-capture)).

---

## Quick Troubleshooting

- **Can't click inside Yomitan popup?** In Yomitan Settings (<KeyCombo keys="Alt+Shift+Y" />), turn **Allow Scanning Popup Content** **OFF**.
- **Overlay text misaligned?** Use **Home → Overlay → Calibrate** or **Text Offset** in Overlay Settings (scaled monitors / non-Windows).
- **Fullscreen Wayland game hides overlay (Linux)?** Install **`libgtk-layer-shell0` / `gtk-layer-shell`** ([Linux Installation](/docs/getting-started/linux)).
- **Exclusive fullscreen minimizes on hover?** Use **Borderless Windowed**, or enable **Freeze Game Frame Behind Overlay** + **Push-to-Show**.
