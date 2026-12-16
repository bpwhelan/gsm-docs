---
title: OCR (Reading Text From Screen)
sidebar_label: OCR (Screen Reading)
slug: /features/ocr
description: Built-in offline and online OCR — engines, 5-color capture areas, automatic furigana filtering, hotkeys, and tuning tips.
---

# OCR (Reading Text From Screen)

For games without text hooks — 3D RPGs, console capture cards, anti-cheat, or macOS — GSM's **built-in OCR** reads on-screen dialogue straight into your Reading Pane, Overlay, Anki cards, and Stats.

Runs natively inside GSM: **no Python, no OwOCR, no external setup.**

<VideoTutorial
  title="Real-Time OCR in Action"
  src="/img/ocr_example.mp4"
  autoPlay
  loop
  caption="GSM watches your dialogue zone and streams clean sentences into your feed automatically."
/>

<ImageFrame
  src="/img/desktop/ocr-tab-en.png"
  alt="GSM OCR tab showing green and purple capture boxes, live captured Japanese text, Screen AI default engine, and quick capture shortcuts"
  caption="Capture area map, live text feed, engine picker, and shortcuts in one view."
  badge="OCR Tab"
/>

---

## Quick Setup (60 Seconds)

<Steps>

### Select your game

Pick your game in **Home** or the **OCR** tab's **Game** picker.

### Draw a green box around the dialogue area

Click edit on **Capture areas** (or open the Area Selector) and drag a **green box** around dialogue.

- Leave margin for multi-line text or nameplates (unless excluding them).
- Drawing **no green boxes** scans the full game window.

### Leave Basic Mode on and click Start Auto OCR

**Basic Mode** defaults to **Screen AI (Default)** (offline, fast, Windows/Linux/macOS). Click **Start Auto OCR** and advance a line to verify **Captured text**.

</Steps>

<VideoTutorial
  placeholder
  title="Drawing OCR Boxes: Text, Exclusions, Menus & Black Holes"
  duration="~60 sec"
  description="Editing zones in the preview or Area Selector: orange Exclusion for names, purple Menu for item descriptions, and testing hotkeys."
  targetPath="static/media/tutorials/ocr-areas.mp4"
  shots={[
    "Open the OCR Area Selector over a live RPG frame.",
    "Draw a green dialogue box, an orange exclusion box over a speaker badge, and a purple menu box over a skill description.",
    "Save with Ctrl+S and trigger Menu OCR with Ctrl+Shift+G."
  ]}
/>

---

## Choosing an OCR Engine

GSM uses **two passes**: Pass 1 (*Stability OCR*) watches cheaply until text settles; Pass 2 (*Main OCR*) runs once at full resolution. **Basic Mode** pairs them automatically.

### Recommended Engines (Basic Mode)

| Engine | Offline? | Best For | Notes |
|---|---|---|---|
| **Screen AI *(Default)*** | Yes (Bundled) | Most games (Win/Linux/macOS) | Chrome ScreenAI; horizontal & vertical; unloads when idle. |
| **Google Lens** | Online | Stylized fonts, low contrast, vertical layouts | High accuracy; pairs with local ScreenAI for stability so only settled lines upload. |
| **OneOCR** | Yes | Fast local Japanese/mixed OCR (Windows) | Native Windows Snipping Tool engine. *(Linux/macOS: place models in `~/.config/oneocr/models`.)* |
| **MeikiOCR** | Yes (Auto-downloads) | Japanese games & pixel/stylized fonts | Built for Japanese games; horizontal/vertical, numbered-menu recovery, Small (faster) or Large (default) detector. |
| **MIDA + VOCR** | Yes (Auto-downloads) | Lightweight **horizontal Japanese** | Fast ONNX pipeline for horizontal Japanese dialogue. |

### Additional Engines in Advanced Mode

Toggle **Advanced** to mix **Stability OCR** (Pass 1) and **Main OCR** (Pass 2) or use:

- **Apple Live Text** *(macOS)* — Native VisionKit OCR.
- **VOCR (Japanese only, experimental)** — Bundled offline horizontal Japanese OCR (Small, Normal default, Large).
- **Bing** *(Online)* — Alternative cloud OCR.
- **Google Vision** *(Online)* — Needs your Google Cloud service account JSON (`google_vision.json`).
- **Detector-only Pass 1** (*MIDA horizontal line detector*, *VOCR Line Detector*, *Meiki Text Detector*) — Detects text boxes and pixel changes only before Pass 2 (e.g., Google Lens).

:::warning[Horizontal-Only Engines]
**MIDA + VOCR** and **VOCR** read **horizontal Japanese** only. For vertical dialogue, use **ScreenAI**, **MeikiOCR**, **OneOCR**, **Google Lens**, or **Apple Live Text**.
:::

---

## The 5 Capture Area Box Colors

Edit zones in **Capture areas** or the standalone **OCR Area Selector**. Modifier keys set the box type:

<ImageFrame
  src="/img/features/ocr/area-selector.png"
  alt="GSM OCR Area Selector showing colored capture rectangles drawn over a game screen"
  caption="Color-coded boxes capture dialogue while ignoring HUD clutter, speaker names, or pause menus."
  badge="Area Selector"
/>

| Color | How to Draw | What It Does | When to Use It |
|---|---|---|---|
| <BoxColor color="green" subtitle="Text / Primary">Green</BoxColor> | Click + Drag | Scanned by Auto and Manual OCR. | Main dialogue and subtitles. |
| <BoxColor color="orange" subtitle="Exclusion">Orange</BoxColor> | <KeyCombo keys="Shift" /> + Drag | Masked out and ignored. | Speaker tags, button prompts (`A` / `X`), overlapping mini-maps. |
| <BoxColor color="purple" subtitle="Menu / Secondary">Purple</BoxColor> | <KeyCombo keys="Ctrl" /> + Drag | Skipped by Auto OCR; scanned **only** via **Menu OCR** hotkey. | Item descriptions, skill trees, quest logs, side menus. |
| <BoxColor color="cyan" subtitle="Exclusive">Cyan</BoxColor> | <KeyCombo keys="Alt" /> + Drag | When text sits fully inside Cyan, **all outside text is ignored** that frame. | Dialogue choices or popups over dialogue boxes. |
| <BoxColor color="black" subtitle="Black Hole">Black</BoxColor> | <KeyCombo keys="Ctrl+Alt" /> + Drag | Any target-language text inside **discards the entire frame**. | Pause menus, title headers, battle HUDs. *(Bypassed by manual Green-area OCR.)* |

<ImageFrame
  src="/img/features/ocr/menu-box-filtering.png"
  alt="Purple menu capture box highlighting an in-game menu area"
  caption="Purple Menu boxes stay silent during play and scan on demand with Ctrl+Shift+G."
/>

### Area Selector Tips & Sharing Configs

- **Right-click** deletes a box.
- <KeyCombo keys="Ctrl+S" /> (middle-click / double-click empty space) **Saves & Quits**; <KeyCombo keys="Ctrl+Z" /> / <KeyCombo keys="Ctrl+Y" /> undo/redo; <KeyCombo keys="R" /> refreshes the frame.
- **Import / Export areas**: **Export areas** copies JSON to clipboard; **Import areas** pastes it in one click and auto-backs up your previous layout.
- **Separate Overlay areas**: Saved separately in **Overlay Settings → Edit overlay OCR areas**.

---

## Automatic Furigana Filtering

With OCR language set to **Japanese**, GSM strips small furigana (ruby) above kanji **automatically** using line geometry and script — no slider needed.

---

## Keyboard & Gamepad Shortcuts

Shortcuts are **passive** (never swallow game input) and work whenever the game is visible (not minimized), even unfocused. Customize keys or **controller chords** (e.g. `LB+A`) in **OCR → Shortcuts**:

| Action | Default Shortcut | What It Does |
|---|---|---|
| **Manual (Green Areas)** | <KeyCombo keys="Ctrl+Shift+M" /> | Scans green areas once. |
| **Menu (Purple Areas)** | <KeyCombo keys="Ctrl+Shift+G" /> | Scans purple areas once (supports a separate engine like Google Lens in *More settings*). |
| **Area Select** | <KeyCombo keys="Ctrl+Shift+O" /> | Freezes screen to drag a one-off box on any monitor. |
| **Add new area** | <KeyCombo keys="Alt+Shift+N" /> | Adds a capture area. |
| **Whole Window** | <KeyCombo keys="Ctrl+Shift+W" /> | Scans the entire game window once. |
| **Pause / Resume OCR** | <KeyCombo keys="Ctrl+Shift+P" /> | Toggles auto-scanning. |

Or use **Quick capture** (bottom-left of OCR) — pop out into a floating mini-window.

---

## Useful Settings & Tuning Tips

- **Slow typewriter text**: Keep **Text Appears Instantly** **OFF** (default); raise **Scan Speed** from **Normal (`0.5s`)** to **Slow (`0.8s`)** or **Very Slow (`1.0s`)**, or set in-game text speed to **Instant**.
- **Retro / DS pixel fonts splitting**: Try **MeikiOCR**, set **Scan Speed** to `0.8s`, or toggle **Preprocess Images** (default on) in **OCR → More settings**.
- **Clipboard image scanning**: In **Advanced Mode**, enable **Also scan images copied to clipboard** to OCR screenshots (`Win+Shift+S`, manga, other windows). *(Active only in Advanced or Manual/Screenshot-Only mode.)*
- **Recurring OCR typos**: Add plain-text or regex fixes in **OCR → Tools → OCR Error Fixes**.
- **Lower CPU usage**: In **OCR → Tools → Diagnostics & runtime**, lower **Process Priority**, pin workers to **Efficiency / E-Cores**, or cap **ONNX Max Threads** (`2`–`4`).
- **Block noisy HUD text**: Click `⋯` in **Captured text** → **Exclude this sentence for this game**.
