---
title: Anki Card Enhancement & Review
sidebar_label: Anki Enhancement & Review
slug: /features/anki-enhancement
description: Automatically add voice-trimmed audio, crisp static or animated AVIF screenshots, AI translations, furigana, Field Grouping, and Repeat Encounters to your Anki cards.
---

# Anki Card Enhancement & Review

Card enhancement is the heart of GameSentenceMiner. Whenever you create a card with Yomitan, OwOtan, Hachidori, or JL, GSM detects the new card, locates the exact moment that sentence appeared in your game's replay buffer, trims the spoken voice line with Voice Activity Detection, grabs a screenshot (or animated clip), and attaches everything cleanly to Anki.

<ImageFrame
  src="/img/features/anki/enhanced-card.png"
  alt="Comparison of an Anki card before and after GameSentenceMiner adds voice audio, screenshot, and context"
  caption="GSM turns plain dictionary lookups into vivid, context-rich flashcards automatically."
  badge="Before & After"
/>

---

## How GSM Detects New Cards

GSM stays synced with Anki in two ways:

1. **AnkiBeacon (Instant Push)**: If you use AnkiBeacon, Anki pushes new card events straight to GSM on port `7275` (`POST /anki/events`) for instant enhancement with zero polling delay.
2. **AnkiConnect Polling (Built-in Fallback)**: Whenever AnkiBeacon isn't active, GSM checks AnkiConnect (`http://127.0.0.1:8765`) every **1 second** by default.

As soon as GSM matches the card's sentence against your game dialogue, it runs the enhancement pipeline!

---

## Immediate Confirmation vs. After-Session Review

Under **Settings → Mining → Anki → Confirmation**, choose between two completely different workflows depending on how you like to play:

<ImageFrame
  src="/img/desktop/card-en.png"
  alt="GSM native Card Review window with sentence editor, screenshot picker, audio waveform tools, and Confirm button"
  caption="The built-in Card Review window lets you tweak screenshots, trim audio waveforms, add neighboring lines, and confirm cards."
  badge="Card Review"
/>

<Tabs>
<TabItem value="immediate" label="As Soon As Possible (Immediate)" default>

### Immediate Confirmation *(Default)*

Right after you click `+` in your dictionary, GSM pops up the **Card Review** window so you can inspect and approve the card on the spot.

- **Auto-Accept Timer**: Defaults to **10 seconds** (configurable) so if the card looks great, you don't even have to click Confirm — or set it to `0` to wait for manual approval.
- **Skip confirmation for unvoiced lines**: Optional shortcut so cards with no detected speech save automatically.
- **Gamepad ready**: Bind controller buttons under **Settings → Mining → Hotkeys** to confirm, cancel, or adjust audio trim from the couch.
- **Pause for the session**: Check **Disable for this session** at the bottom of the window to temporarily auto-accept everything during a long cutscene (resets automatically after 15 minutes without a replay).

</TabItem>

<TabItem value="after-session" label="After Session (Uninterrupted Gameplay!)">

### After-Session Review

Hate getting pulled out of an intense story scene every time you mine a word? Switch Confirmation mode to **After session**!

1. **While you play**: GSM immediately writes the initial card media to Anki and saves a durable snapshot + replay copy locally (plus up to **3 future dialogue lines** automatically so you can use **Add next** later!). **Zero popups interrupt your game.**
2. **When you close the game**: The **Card Review** queue opens automatically so you can breeze through every card from your session, pick better screenshots, or fine-tune audio clips at your own pace.
3. **Zero data loss**: Pending review cards never expire automatically. If you close GSM before finishing, it alerts you on next startup, and you can click **Review pending cards now** anytime. Only changed fields are re-written to Anki, and replaced media files are cleaned up automatically.

</TabItem>
</Tabs>

<VideoTutorial
  placeholder
  title="Using the Card Editor: Waveform Trimming, Audio Filters & After-Session Review"
  duration="~75 sec"
  description="Shows dragging waveform handles to tighten a voice clip, cutting out a cough/SFX with Shift+drag, picking a cleaner screenshot frame, adding the previous/next dialogue line, and reviewing queued cards after closing a game."
  targetPath="static/media/tutorials/card-review.mp4"
  shots={[
    "Mine a card and open the Card Review window.",
    "Drag blue waveform handles to trim, Shift+drag a red cut region to remove an unwanted sound, and apply 'Boost Quiet' or 'Reduce Noise'.",
    "Click 'Change screenshot' to pick a cleaner frame and click 'Add previous/next line'.",
    "Show After-Session Review batch-confirming 3 cards after closing a game."
  ]}
/>

### Built-In Card Editor Tools (Both Modes)

- **Interactive Audio Waveform**: Drag the blue handles to trim start/end, **Shift+drag** (or switch to Cut mode) to cut a middle segment out (e.g., a loud SFX or pause), or expand the window outward from the replay buffer.
- **One-Click Audio Filters**: **Boost Quiet** (`+6 dB` + limiter), **Reduce Rumble** (100 Hz high-pass), or **Reduce Noise** (spectral denoise).
- **Undo / Redo**: Full <KeyCombo keys="Ctrl+Z" /> / <KeyCombo keys="Ctrl+Y" /> history inside the editor.
- **Expand Context**: Add the **previous** or **next** dialogue line (along with its audio!) straight into your sentence.
- **Frame / Screenshot Picker**: Scrub frames around the line to pick a crisp moment without blinking eyes or transitions.
- **TTS, Watch & NSFW toggles**: Generate/regenerate TTS fallback audio, mark the word for **Repeat Encounters**, or tag as NSFW in one click.

---

## Audio Capture & Voice Activity Detection (VAD)

GSM uses native, offline ONNX **Voice Activity Detection** to pinpoint the exact start and end of spoken dialogue inside your replay buffer — cutting out long silences and background music before/after the line.

### VAD Models (**Settings → Mining → Audio → Voice detection**)

| Model | Notes |
|---|---|
| **FireRedVAD *(Default)*** | Fast, highly accurate offline speech detector designed to resist false triggers from background music. *(Replaces legacy Whisper VAD — older Whisper configs automatically migrate to FireRedVAD.)* |
| **Silero VAD v6.3** | Ultra-lightweight alternative; great as a backup or on lower-powered devices. |

- **Smart memory management**: VAD models preload for instant response and **automatically unload after 3 minutes idle** to keep RAM low.
- **Audio format**: Defaults to **`mp3`** (plays everywhere, including **AnkiMobile on iOS**, which does not support Opus!). Also supports `opus`, `ogg`, `aac`, and `m4a`.
- **FFmpeg Audio Presets**: Pick *Simple fade-in* (Windows default, eliminates start clicks), *Loudness normalization* (even volume across quiet/loud games), *Downmix mono + loudnorm*, *No Re-encode*, or a custom filter.
- **Timing Offsets**:
  - **Beginning Offset (`-0.5s` default)**: Starts looking slightly *before* the text appeared — catches voice lines that start speaking a split-second early.
  - **Pre-VAD End Offset (`0.0s` default)** & **End Offset (`+0.5s` default)**: Adds a tiny breathing room after speech ends so trailing syllables never clip.
  - **VAD Trim Beginning** (off by default, offset `-0.25s`): Turn on if you want VAD to trim dead silence at the start of lines too.
  - **Condense Audio**: Splices out long mid-sentence pauses inside slow dramatic lines.
  - **TTS Fallback**: If a line is completely unvoiced, optionally generate fallback audio via a local TTS endpoint (e.g., VOICEVOX / local TTS at `http://127.0.0.1:5050/?term=$s`) and tag the card `tts`.
- **Automatic Pause Compensation**: If you use [Game Pausing](/docs/features/game-pausing), GSM automatically removes frozen pause gaps from the extracted audio!

---

## Screenshots, Animated AVIFs & Video Clips

Configure visuals under **Settings → Mining → Screenshots**:

- **Static Screenshots**: Defaults to **`avif`** (tiny files, great quality), with **`webp`**, **`png`**, and **`jpeg`** also supported. Default quality is `85`, captured at **`beginning + 1.0s`** (configurable to `beginning`, `middle`, or `end`).
- **Black Bar Removal**: **Trim Black Bars** is enabled by default and cleanly trims letterbox/pillarbox borders automatically.
- **Animated Screenshots (Always AVIF)**: Turn on **Animated Screenshots** to turn your card's Picture field into a smooth looping animated **AVIF**!
  - Uses fast **`libsvtav1`** by default (or slower, higher-efficiency `libaom-av1`), 10–30 FPS (default `15`), max width `960px`.
  - **Target Size (KB)**: Set a file-size cap (e.g., `250 KB`) so AnkiWeb sync stays fast and lean — GSM automatically picks the best quality/FPS to fit your budget!
  - **Only animate voiced lines**: Keeps unvoiced/TTS lines as lightweight static screenshots and only animates spoken lines.
  - *(Note: Animated screenshots always output **AVIF** — GIF is not used. If you want full video + audio clips, map the separate **`video`** field under Anki fields, which saves an AV1 + Opus `.webm` clip!)*

<ImageFrame
  src="/img/settings/animated.webp"
  alt="Example of an animated game screenshot attached to an Anki card"
  caption="Animated screenshots bring action scenes and character expressions to life during Anki reviews."
  width="560px"
  zoomable={false}
/>

---

## Power Features: Field Grouping & Repeat Encounters

### Field Grouping (**Settings → Mining → Anki → Field grouping**)

When you mine the **same word a second time** in a new context, instead of creating a messy duplicate note, **Field Grouping** merges the new sentence, audio, and screenshot cleanly onto your existing card (fully compatible with **Kiku**'s `data-group-id` tabs, or configurable in overwrite mode for other note types) and deletes the duplicate stub automatically.

### Repeat Encounters (**Settings → Mining → Anki → Field grouping → Repeat encounters**)

Ever mine a word from an unvoiced line (or a leech you keep forgetting) and wish GSM would automatically upgrade that card the next time a voice actor says that word in-game?

**Repeat Encounters** does exactly that! GSM watches incoming dialogue (using Sudachi lemmas and surface forms) and automatically attaches a fresh voiced clip and screenshot (up to `3` audio / `3` screenshots by default) whenever a watched word appears again. You can target:
- Notes tagged `gsm_watch` (toggleable right inside the Card Review window!)
- **`unvoiced`** notes (automatically removes the `unvoiced` tag once real voiced audio is added!)
- **`tts`** or custom-tagged notes, **`leech`** notes, or **new / learning** cards.

:::warning[Close Anki's Note Editor for Repeat Encounters]
Anki ignores API edits to a note that is currently open in Anki's **Edit** window. Keep the note editor closed while gaming so Repeat Encounters save cleanly.
:::

---

## Tags & Field Mapping Essentials

Under **Settings → Mining → Anki**:

- **Core Fields**: `Word`, `Sentence`, `Sentence Audio`, `Picture`, plus optional `Previous Sentence`, `Previous Image`, `Video` (`.webm`), `Sentence Furigana` (generated cleanly via Sudachi without breaking bold target words!), `Game Name` (`MiscInfo`), and `AI Translation`.
- **Tags**: Automatically adds `GSM` and `Game::<GameTitle>` by default.
- **Only Enhance Specific Cards (`Tags to Check`)**: If you also mine from browsers, books, or anime outside GSM, add a tag like `GSM` to **Tags to Check** and configure your game Yomitan profile to apply that tag — GSM will leave all other Anki cards untouched!
- **Case Mismatches Auto-Fixed**: If you accidentally type `sentence` instead of `Sentence`, GSM detects and repairs the capitalization automatically against your Anki note type.
