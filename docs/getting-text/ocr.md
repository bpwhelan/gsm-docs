---
title: OCR (Reading Text From Screen)
sidebar_label: OCR (Screen Reading)
slug: /features/ocr
description: Set up built-in offline or online OCR for any game — engines, 5-color capture areas, automatic furigana filtering, hotkeys, and tuning tips.
---

# OCR (Reading Text From Screen)

When a game doesn't have a text hook — modern 3D RPGs, console games on a capture card, games with anti-cheat, or games on macOS — GSM's **built-in OCR** reads dialogue straight off the screen and feeds it to your Reading Pane, Overlay, Anki cards, and Stats automatically.

Everything runs natively inside GSM with **no Python, no OwOCR downloads, and no external setup.**

<VideoTutorial
  title="Real-Time OCR in Action"
  src="/img/ocr_example.mp4"
  autoPlay
  loop
  caption="GSM watches your dialogue zone and streams clean sentences into your feed automatically as you play."
/>

<ImageFrame
  src="/img/desktop/ocr-tab-en.png"
  alt="GSM OCR tab showing green and purple capture boxes, live captured Japanese text, Screen AI default engine, and quick capture shortcuts"
  caption="The OCR tab brings your capture area map, live captured text feed, engine picker, and shortcuts into one screen."
  badge="OCR Tab"
/>

---

## Quick Setup (60 Seconds)

<Steps>

### Select your game

Make sure your game is selected in **Home** (or in the **Game** picker at the top of the **OCR** tab).

### Draw a green box around the dialogue area

Click the edit button on the **Capture areas** preview (or launch the standalone Area Selector) and drag a **green rectangle** around where dialogue normally appears.

- Don't forget to include a little extra breathing room for multi-line dialogue or character nameplates (unless you want to exclude the nameplate!).
- If you draw **no green boxes at all**, GSM scans the entire game window.

### Leave Basic Mode on and click Start Auto OCR

By default, GSM starts in **Basic Mode** with **Screen AI (Default)** — an offline, fast, accurate engine that works right out of the box on Windows, Linux, and macOS. Click **Start Auto OCR** and advance a line in your game to watch text appear in **Captured text**.

</Steps>

<VideoTutorial
  placeholder
  title="Drawing OCR Boxes: Text, Exclusions, Menus & Black Holes"
  duration="~60 sec"
  description="Shows editing capture zones directly in the inline preview or standalone Area Selector, using an orange Exclusion box for character names, a purple Menu box for item descriptions, and testing hotkeys."
  targetPath="static/media/tutorials/ocr-areas.mp4"
  shots={[
    "Open the OCR Area Selector over a live RPG frame.",
    "Draw a green dialogue box, an orange exclusion box over a speaker badge, and a purple menu box over a skill description.",
    "Save with Ctrl+S and trigger Menu OCR with Ctrl+Shift+G."
  ]}
/>

---

## Choosing an OCR Engine

GSM uses a **two-pass system**: Pass 1 (*Stability OCR*) watches cheaply until text stops typing out on screen, and Pass 2 (*Main OCR*) runs once at full resolution when the line finishes. In **Basic Mode**, GSM pairs this automatically for you.

### Recommended Engines (Basic Mode)

| Engine | Offline? | Best For | Notes |
|---|---|---|---|
| **Screen AI *(Default)*** | Yes (Bundled) | Almost every game on Windows, Linux & macOS | Fast, accurate Chrome ScreenAI engine; handles both horizontal and vertical text. Unloads when idle. |
| **Google Lens** | Online | Stylized fonts, low-contrast text, complex vertical layouts | Very high accuracy; pairs automatically with local ScreenAI for stability detection so it only sends settled lines. |
| **OneOCR** | Yes | Windows users wanting ultra-fast local Japanese/mixed OCR | Uses Windows Snipping Tool's native engine on Windows. *(On Linux/macOS, requires supplying your own model files in `~/.config/oneocr/models`.)* |
| **MeikiOCR** | Yes (Auto-downloads) | Japanese video games & pixel/stylized game fonts | Built specifically for Japanese games! Supports horizontal & vertical text, numbered-menu recovery, and Small (faster) or Large (default) detector models. |
| **MIDA + VOCR** | Yes (Auto-downloads) | Ultra-fast lightweight **horizontal Japanese** | Tiny, blazing-fast ONNX pipeline for horizontal Japanese dialogue boxes. |

### Additional Engines in Advanced Mode

Flip the **Advanced** toggle in the OCR tab if you want to mix-and-match **Stability OCR** (Pass 1) and **Main OCR** (Pass 2) separately, or access specialized engines:

- **Apple Live Text** *(macOS only)* — Native macOS VisionKit text recognition.
- **VOCR (Japanese only, experimental)** — Bundled offline horizontal Japanese OCR with Small, Normal (default), and Large model choices.
- **Bing** *(Online)* — Alternative cloud OCR backend.
- **Google Vision** *(Online)* — Requires your own Google Cloud service account JSON (`google_vision.json`).
- **Detector-only Pass 1 options** (*MIDA horizontal line detector*, *VOCR Line Detector*, *Meiki Text Detector*) — Skip text recognition during Pass 1 and only detect text boxes + pixel changes before invoking Pass 2 (such as Google Lens).

:::warning[Horizontal-Only Engines]
**MIDA + VOCR** and **VOCR** only read **horizontal Japanese** text. If your game uses vertical dialogue boxes, use **ScreenAI**, **MeikiOCR**, **OneOCR**, **Google Lens**, or **Apple Live Text**.
:::

---

## The 5 Capture Area Box Colors

You can edit areas directly inside the **Capture areas** inline preview or in the standalone **OCR Area Selector** window. Each modifier key draws a different kind of zone:

<ImageFrame
  src="/img/features/ocr/area-selector.png"
  alt="GSM OCR Area Selector showing colored capture rectangles drawn over a game screen"
  caption="Draw different box types to capture dialogue cleanly while ignoring HUD clutter, speaker names, or pause menus."
  badge="Area Selector"
/>

| Color | How to Draw | What It Does | When to Use It |
|---|---|---|---|
| **Green** *(Text / Primary)* | Click + Drag | Scanned continuously by Auto OCR and by Manual OCR. | Main dialogue boxes and subtitles. |
| **Orange** *(Exclusion)* | <KeyCombo keys="Shift" /> + Drag | Masked out completely — ignored by OCR. | Character speaker tags, button prompts (`A` / `X`), or mini-maps overlapping the dialogue area. |
| **Purple** *(Menu / Secondary)* | <KeyCombo keys="Ctrl" /> + Drag | Ignored by Auto OCR; scanned **only** when you press your **Menu OCR** hotkey. | Item descriptions, skill trees, quest logs, or side menus. |
| **Cyan** *(Exclusive)* | <KeyCombo keys="Alt" /> + Drag | When any text appears fully inside a Cyan box, **all text outside Cyan boxes is ignored** for that frame. | Dialogue choices or tutorial popups that appear on top of a dialogue box. |
| **Black** *(Black Hole)* | <KeyCombo keys="Ctrl+Alt" /> + Drag | If **any** target-language text appears inside a Black Hole box, the **entire frame is discarded**. | Pause menus, title headers, or battle HUDs that would otherwise spam your text log. *(Bypassed if you manually trigger Green-area OCR.)* |

<ImageFrame
  src="/img/features/ocr/menu-box-filtering.png"
  alt="Purple menu capture box highlighting an in-game menu area"
  caption="Purple Menu boxes stay silent during normal play and scan on demand when you press Ctrl+Shift+G."
/>

### Area Selector Tips & Sharing Configs

- **Right-click** any box to delete it.
- Press <KeyCombo keys="Ctrl+S" /> (or middle-click / double-click empty space) to **Save & Quit**. Press <KeyCombo keys="Ctrl+Z" /> / <KeyCombo keys="Ctrl+Y" /> to undo/redo, or <KeyCombo keys="R" /> to refresh the game frame.
- **Import / Export areas**: Click **Export areas** to copy your game's box layout as JSON to your clipboard and share it with friends on Discord — or click **Import areas** to paste someone else's layout in one click! GSM automatically backs up your previous layout before importing.
- **Separate Overlay areas**: Note that Overlay-only OCR areas are saved separately (edited inside **Overlay Settings → Edit overlay OCR areas**).

---

## Automatic Furigana Filtering

When your OCR language is set to **Japanese**, GSM filters out small furigana (ruby readings) above kanji **automatically** based on line geometry and character script. You do not need to tune a furigana slider.

---

## Keyboard & Gamepad Shortcuts

GSM's OCR shortcuts are **passive** — they never swallow keystrokes from your game, and they work whenever the game window is visible (not minimized), even if another window currently has focus. You can customize every shortcut and even bind **controller chords** (like `LB+A`) under **OCR → Shortcuts**:

| Action | Default Shortcut | What It Does |
|---|---|---|
| **Manual (Green Areas)** | <KeyCombo keys="Ctrl+Shift+M" /> | Scans your green dialogue areas once on demand. |
| **Menu (Purple Areas)** | <KeyCombo keys="Ctrl+Shift+G" /> | Scans your purple menu areas once on demand (can use a different engine like Google Lens under *More settings*). |
| **Area Select** | <KeyCombo keys="Ctrl+Shift+O" /> | Freezes the screen so you can drag a one-off box anywhere on any monitor. |
| **Add new area** | <KeyCombo keys="Alt+Shift+N" /> | Quickly adds a new capture area. |
| **Whole Window** | <KeyCombo keys="Ctrl+Shift+W" /> | Scans the entire captured game window once. |
| **Pause / Resume OCR** | <KeyCombo keys="Ctrl+Shift+P" /> | Temporarily pauses or resumes automatic scanning. |

You can also use the **Quick capture** buttons in the bottom-left of the OCR tab — or pop them out into a tiny floating mini-window!

---

## Useful Settings & Tuning Tips

- **Text types out slowly (typewriter effect)?** Keep **Text Appears Instantly** **OFF** (the default), and if your game has a very slow text speed, raise **Scan Speed** from **Normal (`0.5s`)** to **Slow (`0.8s`)** or **Very Slow (`1.0s`)** — or set the game's own in-game text speed option to **Instant**!
- **Pixelated retro / DS text splitting or duplicating?** Try **MeikiOCR** (trained on Japanese game fonts) or slow down **Scan Speed** to `0.8s`. Under **OCR → More settings**, you can also test toggling **Preprocess Images** (on by default).
- **Clipboard image scanning**: In **Advanced Mode**, turning on **Also scan images copied to clipboard** lets you screenshot manga panels or untargeted windows (e.g., with `Win+Shift+S`) and have GSM OCR them automatically. *(Note: this setting only activates while Advanced Mode or Manual/Screenshot-Only mode is active.)*
- **Fixing recurring OCR typos**: Open **OCR → Tools → OCR Error Fixes** to add automatic plain-text or regex replacements specifically for OCR output (great for a stubborn font where one kanji always gets misread).
- **Keeping CPU usage light**: Under **OCR → Tools → Diagnostics & runtime**, you can lower **Process Priority**, park OCR workers onto **Efficiency / E-Cores**, or cap **ONNX Max Threads** (`2` or `4` is plenty for most setups).
- **Blocking noisy HUD text permanently**: In the **Captured text** feed on the right side of the OCR tab, click `⋯` on any unwanted line and pick **Exclude this sentence for this game**.
