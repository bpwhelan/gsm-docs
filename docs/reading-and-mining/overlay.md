---
title: In-Game Overlay
sidebar_label: In-Game Overlay
slug: /features/overlay
description: Look up words with Yomitan, OwOtan, or Hachidori directly over your game — with auto-furigana, Chinese pinyin, Jiten Reader highlighting, VN Guide HUD, and Magpie support.
---

# In-Game Overlay

The **In-Game Overlay** places a transparent, click-through dictionary layer directly on top of your game. Instead of alt-tabbing to a browser or reading on a second monitor, you hover right over the words on your game screen (or navigate with a controller), read definitions, see furigana or pinyin, and mine cards to Anki without leaving the game.

<ImageFrame
  src="/img/features/overlay/overlay-demo.jpg"
  alt="Transparent GSM Overlay displaying a Yomitan dictionary popup directly over Japanese game text"
  caption="Hover over in-game text to see instant dictionary definitions and mine Anki cards without leaving your game."
  badge="In-Game Overlay"
/>

<VideoTutorial
  placeholder
  title="In-Game Overlay Tour: Quick Setup, Furigana & Lookups"
  duration="~75 sec"
  description="Demonstrates launching the overlay from Home, switching between Always Available and Push-to-Show modes, enabling Japanese Furigana / Jiten highlighting, and mining a word directly over a game."
  targetPath="static/media/tutorials/overlay-tour.mp4"
  shots={[
    "Toggle Overlay on from Home and open Overlay Settings.",
    "Pick a Quick Setup mode ('Always available' vs 'Hold to look up' vs 'Toggle on demand').",
    "Hover a word on screen to trigger a popup lookup and mine a card.",
    "Toggle Auto-Furigana (Alt+F) and Overlay Translation (Alt+T) live over a game."
  ]}
/>

---

## Starting & Configuring the Overlay

1. On GSM's **Home** tab, look at the **Overlay** card on the left sidebar and flip the **Overlay** switch on.
   - Check **Open and close with active game** if you want the overlay to appear automatically whenever your game is running, or **Run on startup** to keep it ready all the time.
2. Click **Overlay Settings** on the Home card (or press <KeyCombo keys="Alt+Shift+S" /> while the overlay is active).

<ImageFrame
  src="/img/desktop/overlay-overview.png"
  alt="GSM Overlay Settings Home panel showing Quick Setup modes, Presets, Interaction toggles, and Capture source"
  caption="Overlay Settings includes one-click Quick Setup modes, visual Presets, and instant search across every option."
  badge="Overlay Settings"
/>

### Pick Your Interaction Mode (Quick Setup)

Choose whichever interaction style fits the game you're playing:

| Mode | How It Feels | Best For |
|---|---|---|
| **Always available** | Overlay stays ready on top of your game whenever your mouse cursor is visible. | Visual novels, turn-based RPGs, point-and-click games. |
| **Hold to look up** *(Push-to-Show · Hold)* | Hold a key (e.g., `Shift` on Windows) to reveal the overlay and scan; release it to return straight to gameplay. | Action games, 3D RPGs, games where you want a spotless screen while playing. |
| **Toggle on demand** *(Push-to-Show · Toggle)* | Press a shortcut (<KeyCombo keys="Shift+Space" /> default on Linux/toggle) once to show/freeze and again to hide. | Cutscenes, exclusive fullscreen games, or Wayland systems. |

- **Click through overlay text (<KeyCombo keys="Alt+Shift+C" />)**: Lets your mouse clicks pass straight through text boxes to advance dialogue in the game while keeping hover lookups active!
- **Freeze Game Frame Behind Overlay**: Playing a stubborn **exclusive fullscreen** game that minimizes or flickers when you activate the overlay? Enable **Freeze Game Frame Behind Overlay** in Interaction settings — GSM snapshots the current frame behind the overlay so you can look up words comfortably without losing your screen.

---

## Built-In Readers & Jiten Reader

The overlay shares your active dictionary reader and library with the **Home Reading Pane** (**Settings → Desktop → Dictionary**):

- **Yomitan** *(Default)* — Full bundled Yomitan extension (open its settings anytime with <KeyCombo keys="Alt+Shift+Y" />).
- **OwOtan** — Fast WASM Yomitan fork powered by `hoshidicts`.
- **Hachidori** — Lightweight, ultra-fast Japanese WASM reader.

### Jiten Reader Integration

If you use [Jiten.moe](https://jiten.moe/), enable **Jiten Reader** inside Overlay Settings and paste your **JitenAPI Key**:

- **SRS Word Highlighting**: Color-codes words directly on screen based on your Jiten vocabulary state (new, learning, known, blacklisted).
- **Popup Grader Buttons**: Adds **Blacklist / Never Forget / Again / Hard / Good / Easy** buttons right above your Yomitan or Hachidori popup — usable with mouse **or** controller (`LT`/`RT` + right stick)!

<ImageFrame
  src="/img/features/hachidori/dictionary-lookup.png"
  alt="In-game dictionary popup showing Jiten Reader grading buttons above the definition"
  caption="Jiten Reader overlays SRS grading buttons directly above your dictionary popup."
  width="640px"
/>

---

## Automatic Furigana & Chinese Pinyin

Under **Overlay Settings → Reading & display**, enable **Show furigana / pinyin** (toggle anytime with <KeyCombo keys="Alt+F" />):

- **Japanese Furigana**: Powered by GSM's built-in **Sudachi** tokenizer by default (with automatic per-game character name awareness!), or optionally by Yomitan Bridge, Yomitan API, JitenAPI, or JPDB API.
- **Chinese Pinyin**: Computed locally with optional **5-tone color coding**.
- **Smart Word Filtering**: Tired of furigana cluttering words you already know? When paired with Jiten Reader, JitenAPI, or JPDB API, filter furigana to show **only** on *Unknown & learning*, *New & due*, *New only*, or *Highlighted* words!
- Full controls for font size, colors, outline thickness, vertical offset, hide-on-startup, and auto-hide timers.

---

## Overlay Capture & OCR Settings

When you use **Text Hooking**, the overlay displays your hooked line in a sleek **Floating Text Box** (toggle with <KeyCombo keys="Alt+Shift+H" />). When you want **on-screen positional text right over the game's actual letters**, the overlay uses its own fast capture & OCR pipeline (**Overlay Settings → Capture & OCR**):

<ImageFrame
  src="/img/desktop/overlay-capture.png"
  alt="GSM Overlay Capture & OCR settings showing engine selection, area configuration, and scanning options"
  caption="Configure Overlay OCR engines, capture monitor, scale, and overlay-specific OCR zones."
  badge="Capture & OCR"
/>

- **Windows GPU Capture**: Uses persistent Windows Graphics Capture (~4 ms/frame, auto-closes after 30 s idle) with automatic OBS fallback.
- **Overlay OCR Engines**: **OneOCR** *(default on Windows)*, **ScreenAI**, **Google Lens**, **MeikiOCR** (Small/Large), **VOCR** (Small/Normal/Large), **MIDA + VOCR**, and **VOCR + Google Lens** (lightweight local line detection packed into a fast Google Lens call).
- **Use OCR Result vs. Supplement**: Choose whether the overlay reuses your main OCR tab's results directly (zero extra OCR work!) or supplements hooked text with full-screen overlay scans.
- **Overlay Area Selector**: Edit overlay-only zones (`Only Include Area` / exclusions) without touching your main OCR tab boxes.
- **Adaptive OCR Retries** *(Experimental)*: Learns a padded box around your dialogue area for faster local retries while refreshing the full frame every few seconds.

:::warning[Avoid "Add Scanned Lines to Log" (`inject_scanned_lines`)]
You do **not** need *Add Scanned Lines to Log* enabled to mine cards from the overlay! Overlay mining already works automatically, and turning this option on floods your Text Feed and reading stats with extra OCR scans.
:::

---

## Extra Built-In HUD Widgets

Explore **Overlay Settings → Widgets & tools** for handy extras:

- **Overlay Translation (<KeyCombo keys="Alt+T" />)**: Translates on-screen text blocks in place using your configured [AI provider](/docs/features/ai-features) — great for quick sanity checks on tricky sentences or menus!
- **Reading Progress & Pomodoro Widget**: Displays a subtle live stats/daily-goals chip and optional Pomodoro timer in the corner of your screen.
- **VN Guide HUD**: Integrates kanjieater's VN-Guide (or local guide folders) right into the overlay, with automatic choice detection and auto-advance per game!
- **Custom Page Overlay (<KeyCombo keys="Alt+Shift+U" />)**: Pin any local or web reference page inside the overlay.
- **Overlay Profiles**: Save different overlay layouts (e.g., *Visual Novel* vs *Action RPG* vs *Couch Controller*) and bind them to GSM profiles or games.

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

Playing an older 720p/4:3 visual novel upscaled with **Magpie** (verified against **Magpie v0.12.1**)?

- GSM's overlay automatically detects Magpie scaling, keeps the overlay cleanly above the scaled window **without stealing focus**, and projects your cursor position into the scaled frame so hover lookups work naturally!
- Want your Anki screenshots and replays to capture the crisp upscaled Magpie image too? Enable **Capture Magpie's scaled output when it scales the selected game** in **Settings → Desktop → Capture/OBS** (see [OBS vs. Native Capture](/docs/getting-text/game-capture#magpie-upscaling--remote-capture)).

---

## Quick Troubleshooting

- **Can't click inside the Yomitan popup?** Open Yomitan Settings (<KeyCombo keys="Alt+Shift+Y" />) and make sure **Allow Scanning Popup Content** is turned **OFF**.
- **Text offset slightly misaligned from game text?** Open **Home → Overlay → Calibrate** (or adjust **Text Offset** in Overlay Settings) — especially helpful on scaled monitors or non-Windows setups.
- **Fullscreen Wayland game hides the overlay (Linux)?** Make sure **`libgtk-layer-shell0` / `gtk-layer-shell`** is installed (see [Linux Installation](/docs/getting-started/linux)).
- **Exclusive fullscreen game minimizes when hovering?** Switch the game to **Borderless Windowed** if available, or enable **Freeze Game Frame Behind Overlay** + **Push-to-Show**.
