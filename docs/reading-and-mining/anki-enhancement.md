---
title: Anki Card Enhancement & Review
sidebar_label: Anki Enhancement & Review
slug: /features/anki-enhancement
description: Add VAD-trimmed audio, static or animated AVIF screenshots, AI translations, furigana, Field Grouping, and Repeat Encounters to Anki cards.
---

# Anki Card Enhancement & Review

When you create a card in Yomitan, OwOtan, Hachidori, or JL, GSM detects it, finds the line in your replay buffer, trims speech with VAD, captures a screenshot (or animated clip), and attaches both to Anki.

<ImageFrame
  src="/img/features/anki/enhanced-card.png"
  alt="Comparison of an Anki card before and after GameSentenceMiner adds voice audio, screenshot, and context"
  caption="GSM turns dictionary lookups into context-rich flashcards."
  badge="Before & After"
/>

---

## How GSM Detects New Cards

1. **AnkiBeacon (Instant Push)**: Pushes new card events to GSM on port `7275` (`POST /anki/events`) with zero polling delay.
2. **AnkiConnect Polling (Built-in Fallback)**: Polls AnkiConnect (`http://127.0.0.1:8765`) every **1 second** by default when AnkiBeacon isn't active.

Once GSM matches the card sentence against game dialogue, enhancement runs automatically.

---

## Immediate Confirmation vs. After-Session Review

Configure under **Settings → Mining → Anki → Confirmation**:

<ImageFrame
  src="/img/desktop/card-en.png"
  alt="GSM native Card Review window with sentence editor, screenshot picker, audio waveform tools, and Confirm button"
  caption="Tweak screenshots, trim waveforms, add neighboring lines, and confirm cards."
  badge="Card Review"
/>

<Tabs>
<TabItem value="immediate" label="As Soon As Possible (Immediate)" default>

### Immediate Confirmation *(Default)*

Opens **Card Review** immediately after clicking `+` so you can approve each card on the spot.

- **Auto-Accept Timer**: Defaults to **10 seconds** (`0` = manual approval only).
- **Skip confirmation for unvoiced lines**: Auto-saves cards with no detected speech.
- **Gamepad ready**: Bind buttons in **Settings → Mining → Hotkeys** to confirm, cancel, or adjust trim.
- **Pause for the session**: Check **Disable for this session** at the bottom to auto-accept during cutscenes (resets after 15 minutes without a replay).

</TabItem>

<TabItem value="after-session" label="After Session (Uninterrupted Gameplay!)">

### After-Session Review

Switch Confirmation mode to **After session** for uninterrupted play:

1. **While you play**: GSM writes initial media to Anki and saves a local snapshot, replay copy, and up to **3 future dialogue lines** (for **Add next**). **Zero popups.**
2. **When you close the game**: The **Card Review** queue opens automatically to refine screenshots and audio clips.
3. **Zero data loss**: Pending cards never expire; closing GSM early triggers a reminder on next startup, and **Review pending cards now** reopens the queue anytime. Only changed fields rewrite to Anki, and replaced media cleans up automatically.

</TabItem>
</Tabs>

<VideoTutorial
  placeholder
  title="Using the Card Editor: Waveform Trimming, Audio Filters & After-Session Review"
  duration="~75 sec"
  description="Waveform trimming, Shift+drag SFX cutting, frame selection, previous/next lines, and After-Session Review."
  targetPath="static/media/tutorials/card-review.mp4"
  shots={[
    "Mine a card and open Card Review.",
    "Drag blue handles to trim, Shift+drag a red cut region for unwanted sound, and apply 'Boost Quiet' or 'Reduce Noise'.",
    "Click 'Change screenshot' for a cleaner frame and 'Add previous/next line'.",
    "Batch-confirm 3 queued cards in After-Session Review after closing the game."
  ]}
/>

### Built-In Card Editor Tools (Both Modes)

- **Interactive Audio Waveform**: Drag blue handles to trim start/end, **Shift+drag** (or Cut mode) to remove middle SFX/pauses, or expand from the replay buffer.
- **One-Click Audio Filters**: **Boost Quiet** (`+6 dB` + limiter), **Reduce Rumble** (100 Hz high-pass), **Reduce Noise** (spectral denoise).
- **Undo / Redo**: Full <KeyCombo keys="Ctrl+Z" /> / <KeyCombo keys="Ctrl+Y" /> history.
- **Expand Context**: Append the **previous** or **next** line and its audio.
- **Frame / Screenshot Picker**: Scrub surrounding frames to avoid blinks or transitions.
- **TTS, Watch & NSFW toggles**: Generate/regenerate TTS fallback, mark for **Repeat Encounters**, or tag NSFW in one click.

---

## Audio Capture & Voice Activity Detection (VAD)

Native offline ONNX **Voice Activity Detection** trims silence and BGM before and after spoken dialogue.

### VAD Models (**Settings → Mining → Audio → Voice detection**)

| Model | Notes |
|---|---|
| **FireRedVAD *(Default)*** | Fast, accurate offline speech detector resistant to BGM false triggers. *(Replaces legacy Whisper VAD; old configs auto-migrate.)* |
| **Silero VAD v6.3** | Ultra-lightweight backup for lower-powered devices. |

- **Smart memory management**: Preloads models and **auto-unloads after 3 minutes idle**.
- **Audio format**: Defaults to **`mp3`** (compatible with **AnkiMobile on iOS**, which lacks Opus support); also supports `opus`, `ogg`, `aac`, `m4a`.
- **FFmpeg Audio Presets**: *Simple fade-in* (Windows default, prevents start clicks), *Loudness normalization*, *Downmix mono + loudnorm*, *No Re-encode*, or custom filter.
- **Timing Offsets**:
  - **Beginning Offset (`-0.5s` default)**: Starts slightly before text appears for early speech.
  - **Pre-VAD End Offset (`0.0s` default)** & **End Offset (`+0.5s` default)**: Margin after speech so trailing syllables don't clip.
  - **VAD Trim Beginning** (off by default, offset `-0.25s`): Trims leading silence.
  - **Condense Audio**: Removes long mid-sentence pauses.
  - **TTS Fallback**: Local TTS for unvoiced lines (e.g., VOICEVOX / `http://127.0.0.1:5050/?term=$s`) with `tts` tag.
- **Automatic Pause Compensation**: With [Game Pausing](/docs/features/game-pausing), removes frozen pause gaps from audio automatically.

---

## Screenshots, Animated AVIFs & Video Clips

Configure under **Settings → Mining → Screenshots**:

- **Static Screenshots**: Default **`avif`** (also **`webp`**, **`png`**, **`jpeg`**), quality `85`, timing **`beginning + 1.0s`** (`beginning`, `middle`, `end`).
- **Black Bar Removal**: **Trim Black Bars** (default on) strips letterbox/pillarbox borders.
- **Animated Screenshots (Always AVIF)**: Loops animated **AVIF** in Picture:
  - Uses **`libsvtav1`** by default (or `libaom-av1`), 10–30 FPS (default `15`), max width `960px`.
  - **Target Size (KB)**: Caps file size (e.g., `250 KB`) for fast AnkiWeb sync; auto-tunes quality/FPS.
  - **Only animate voiced lines**: Keeps unvoiced/TTS lines static.
  - *(Always outputs **AVIF**, not GIF. For video + audio, map the **`video`** field for AV1 + Opus `.webm`.)*

<ImageFrame
  src="/img/settings/animated.webp"
  alt="Example of an animated game screenshot attached to an Anki card"
  caption="Animated screenshots preserve motion and expressions in Anki."
  width="560px"
  zoomable={false}
/>

---

## Power Features: Field Grouping & Repeat Encounters

### Field Grouping (**Settings → Mining → Anki → Field grouping**)

Mining the **same word a second time** merges the new sentence, audio, and screenshot into the existing card (**Kiku** `data-group-id` tabs, or overwrite mode for other note types) and deletes the duplicate stub.

### Repeat Encounters (**Settings → Mining → Anki → Field grouping → Repeat encounters**)

Watches incoming dialogue (Sudachi lemmas and surface forms) and auto-attaches a fresh voiced clip and screenshot (default max `3` audio / `3` screenshots) when a watched word reappears:
- `gsm_watch` notes (toggleable in Card Review)
- **`unvoiced`** notes (auto-removes `unvoiced` once voiced audio is added)
- **`tts`**, custom-tagged, **`leech`**, or **new / learning** cards.

:::warning[Close Anki's Note Editor for Repeat Encounters]
Anki ignores API edits to notes open in Anki's **Edit** window. Keep it closed while gaming.
:::

---

## Tags & Field Mapping Essentials

Under **Settings → Mining → Anki**:

- **Core Fields**: `Word`, `Sentence`, `Sentence Audio`, `Picture`; optional `Previous Sentence`, `Previous Image`, `Video` (`.webm`), `Sentence Furigana` (Sudachi, preserves bold target words), `Game Name` (`MiscInfo`), `AI Translation`.
- **Tags**: Auto-adds `GSM` and `Game::<GameTitle>` by default.
- **Only Enhance Specific Cards (`Tags to Check`)**: Add a tag like `GSM` to **Tags to Check** and your game Yomitan profile so GSM skips cards mined elsewhere.
- **Case Mismatches Auto-Fixed**: Mis-cased fields (`sentence` → `Sentence`) auto-repair against your Anki note type.
