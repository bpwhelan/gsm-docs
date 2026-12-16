---
title: Cleaning Up Text (Text Processing)
sidebar_label: Text Processing
slug: /features/text-processing
description: Clean hooked or OCR text with GSM's drag-and-drop pipeline, Live Preview, per-game Excluded Sentences, and Skip Detection.
---

# Cleaning Up Text (Text Processing)

Games sometimes emit repeated chars (`AAABBBCCC`), script markup (`{ruby:漢字}`, `<br>`), HUD words, or stray line breaks. **Text Processing** cleans text **before** it hits Reading Pane, Overlay, Anki cards, or Stats.

Test changes in **Live Preview** on the right (including live game text).

<ImageFrame
  src="/img/desktop/text-processing-en.png"
  alt="GSM Text Processing tab displaying the drag-and-drop 14-step processor pipeline and Live Preview panel"
  caption="Drag processors into order and check the result in Live Preview."
  badge="Text Processing"
/>

---

## Built-In Processing Pipeline

Runs **top to bottom**, saved per mining profile. Drag handles or use up/down arrows to reorder.

| Processor | Default | What It Does | Example / Tip |
|---|---|---|---|
| **String Replacement** | Off | Plain-text or regex find/replace (case-sensitive, whole-word, lookarounds, `\1` / `$1`). | Strip speaker prefixes, fix quirks, replace symbols. |
| **Remove Repeated Characters** | Off | Collapses duplicated hook letters (`AAAABBBBCCCC` → `ABC`). | Fixes RPG/VN hooks printing chars 2–4×. |
| **Remove Repeated Lines** | **On** | Removes repeated line blocks (`ABCDABCD` → `ABCD`), keeping 1-char repeats like `いい`. | Catches double-printed hooks. |
| **Remove Control Characters** | **On** | Strips invisible ASCII control chars; keeps line breaks and tabs. | Prevents broken Anki fields from binary bytes. |
| **Target Language Filter** | Off | Filters by profile target script: **Filter blocks** (drops non-target lines), **Filter blocks & trim edges**, or **Keep matching characters only**. | Place **above** *Remove Newlines* so lines stay separate. |
| **Remove Non-Shift-JIS Characters** | Off | Keeps Shift-JIS-encodable chars only. | Cleans garbage bytes from older Japanese hooks. |
| **Remove Newlines** | Off | Joins multi-line dialogue without spaces. | Fixes mid-sentence wraps so Yomitan doesn't cut sentences early. |
| **Remove Numbers** | Off | Strips ASCII `0–9`. | Removes leaking HP/MP or timer digits. |
| **Remove English Letters** | Off | Strips ASCII `a–z`, `A–Z`. | Removes English button hints (`OK`, `NEXT`). |
| **Remove Curly Braces / Script Tags** | Off | `{tag}text{/tag}` → `text`, `{kanji:kana}` → `kanji`, `{code}` → removed. | Cleans leaked VN inline formatting. |
| **Remove Angle Brackets / HTML** | Off | Strips `<br>`, `<ruby>`, and `<...>` HTML/XML tags. | Cleans browser-engine / Unity RichText markup. |
| **Extract `「」` Bracketed Text** | Off | Keeps dialogue inside `「...」` when the prefix before `「` is short (e.g., speaker name). | Strips speaker prefixes. |
| **Extract / Limit Lines** | Off | Keeps first or last `N` lines (default: last 3). | Stops scrolling logs resending full backlogs. |
| **Unicode Normalization** | Off | Normalizes full/half-width chars (`NFKC` default, `NFC`, `NFD`, `NFKD`). | Converts `ＡＢＣ１２３` or half-width katakana. |

:::tip[Looking for advanced sub-options on a processor?]
Use the gear icon on **String Replacement** or **Target Language Filter**. For fine-grained options on *Remove Repeated Characters*, *Remove Repeated Lines*, *Extract / Limit Lines*, or *Unicode Normalization*, open **Settings → Mining → Text processing** (their pipeline-tab gear icon is hidden in the current build, though settings work normally).
:::

---

## Excluded Sentences (Per Game)

Block recurring messages like `"オートモード"` (*Auto Mode*), `"セーブしました"` (*Game Saved*), or UI labels:

1. **Fastest**: Click `⋯` in OCR's **Captured text** → **Exclude this sentence for this game**.
2. **Manage**: View, add, or delete entries under **Excluded sentences** at the bottom of **Text Processing**.

- Saved **per game** (independent of mining profiles).
- Checked **before** text processing on raw trimmed text (case-sensitive) across **all** sources (OCR, Text Hooking, Speech, WebSockets, Clipboard, HTTP).

---

## Automatic Deduplication & Fast-Forward (Skip) Detection

Two background safeguards keep reading stats honest without interrupting play:

1. **Cross-Source Deduplication**: Compares lines within 2s (same-source) or 5s (cross-source, 70% similarity) so OCR + Text Hook or accidental copies aren't double-counted.
2. **Fast-Forward / Skip Detection**: Holding <KeyCombo keys="Ctrl" /> or mashing through dialogue?
   - Detects rapid bursts (and plain <KeyCombo keys="Ctrl" /> held in focused Windows games) and **excludes skipped text from reading stats, character counts, goals, and Kechimochi/Tadoku sync**.
   - **Never blocks manual mining**: After ~1.5–2.5s of quiet, GSM refreshes the landing line and resumes stats. Manual OCR hotkeys always bypass skip detection.

:::info[Looking for legacy Python `plugins.py`?]
Scheduled Python plugins were retired in the native Rust app. Most tasks now live in **Text Processing**, **Stats → Tools**, **Game Automation**, or `POST /api/text`. See [Migrating From Legacy GSM & Plugins](/docs/guides/plugins).
:::
