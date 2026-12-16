---
title: Cleaning Up Text (Text Processing)
sidebar_label: Text Processing
slug: /features/text-processing
description: Clean up messy hooked or OCR text with GSM's drag-and-drop processor pipeline, Live Preview, per-game Excluded Sentences, and automatic Skip Detection.
---

# Cleaning Up Text (Text Processing)

Sometimes a game outputs messy text — repeated characters (`AAABBBCCC`), script markup tags (`{ruby:漢字}` or `<br>`), stray HUD words, or extra line breaks. GSM's **Text Processing** tab lets you clean text automatically **before** it hits your Reading Pane, Overlay, Anki cards, or Stats.

You can test every change immediately in the **Live Preview** pane on the right (including following real incoming text from your game!).

<ImageFrame
  src="/img/desktop/text-processing-en.png"
  alt="GSM Text Processing tab displaying the drag-and-drop 14-step processor pipeline and Live Preview panel"
  caption="Drag processors into the order you want and verify the cleaned result immediately in Live Preview."
  badge="Text Processing"
/>

---

## Built-In Processing Pipeline

Processors run **top to bottom** and save per GSM mining profile. Drag any row by its handle (or use the up/down arrows) to change the order.

| Processor | Default | What It Does | Example / Tip |
|---|---|---|---|
| **String Replacement** | Off | Custom plain-text or regex find-and-replace rules (case-sensitive & whole-word options; supports regex lookarounds and capture groups `\1` / `$1`). | Strip speaker prefixes, fix recurring game quirks, or replace special symbols. |
| **Remove Repeated Characters** | Off | Collapses duplicated letters from quirky text hooks (`AAAABBBBCCCC` → `ABC`). | Great for older RPG/VN hooks that print every character 2–4 times. |
| **Remove Repeated Lines** | **On** | Removes exact repeated line blocks (`ABCDABCD` → `ABCD`) while preserving genuine 1-char repetitions like `いい`. | Catches double-printed hook outputs automatically. |
| **Remove Control Characters** | **On** | Strips invisible ASCII control characters while keeping normal line breaks and tabs. | Prevents broken Anki fields from hidden binary bytes. |
| **Target Language Filter** | Off | Filters noise based on your profile's target language script. Three strength levels: **Filter blocks** (drops non-target lines), **Filter blocks & trim edges**, or **Keep matching characters only**. | Place **above** *Remove Newlines* so GSM can tell separate lines apart! |
| **Remove Non-Shift-JIS Characters** | Off | Keeps only characters encodable in Shift-JIS. | Helpful for old Japanese games whose hooks emit garbage bytes. |
| **Remove Newlines** | Off | Joins multi-line dialogue into a single continuous line without inserting spaces. | Great for Japanese games that hard-wrap lines mid-sentence (prevents Yomitan from cutting sentences early!). |
| **Remove Numbers** | Off | Strips ASCII digits `0–9`. | Useful when HP/MP or timer digits leak into an OCR box. |
| **Remove English Letters** | Off | Strips ASCII letters `a–z`, `A–Z`. | Cleans leftover English button hints (`OK`, `NEXT`). |
| **Remove Curly Braces / Script Tags** | Off | Cleans game script tags: `{tag}text{/tag}` → `text`, `{kanji:kana}` → `kanji`, `{code}` → removed. | Essential for VNs that leak inline engine formatting. |
| **Remove Angle Brackets / HTML** | Off | Strips `<br>`, `<ruby>`, and other `<...>` HTML/XML tags. | Cleans browser-engine / Unity RichText markup. |
| **Extract `「」` Bracketed Text** | Off | Keeps only spoken dialogue inside Japanese quotation marks `「...」` (when the prefix before `「` is short, like a character name). | Handy if you want pure dialogue without speaker prefixes. |
| **Extract / Limit Lines** | Off | Keeps only the first or last `N` lines (default: last 3). | Stops scrolling text logs from sending an entire backlog on every line. |
| **Unicode Normalization** | Off | Normalizes full-width/half-width characters (`NFKC` default, `NFC`, `NFD`, `NFKD`). | Turns `ＡＢＣ１２３` or half-width katakana into standard text. |

:::tip[Looking for advanced sub-options on a processor?]
Click the gear icon next to **String Replacement** or **Target Language Filter** right in the Text Processing tab. If you want to adjust fine-grained parameters on *Remove Repeated Characters*, *Remove Repeated Lines*, *Extract / Limit Lines*, or *Unicode Normalization*, open them under **Settings → Mining → Text processing** (in the current build, their gear icon is hidden on the pipeline tab, though the settings themselves work normally).
:::

---

## Excluded Sentences (Per Game)

Have a recurring game message you never want logged — like `"オートモード"` (*Auto Mode*), `"セーブしました"` (*Game Saved*), or a stubborn UI label?

1. **Fastest way**: In the OCR tab's **Captured text** feed, click `⋯` on the unwanted line and choose **Exclude this sentence for this game**.
2. **Manage the list**: Scroll to **Excluded sentences** at the bottom of the **Text Processing** tab to view, add, or delete exclusions for the active game.

- Excluded sentences are saved **per game** (independent of mining profiles).
- They are checked **before** text processing on the raw trimmed text (case-sensitive) and block matches from **all** sources (OCR, Text Hooking, Speech, WebSockets, Clipboard, and HTTP).

---

## Automatic Deduplication & Fast-Forward (Skip) Detection

Two smart safeguards run automatically in the background so your reading stats stay honest without interrupting gameplay:

1. **Cross-Source Deduplication**: If you run OCR alongside a Text Hook (or copy a line accidentally), GSM compares incoming lines within a short window (2 seconds same-source, 5 seconds cross-source at 70% similarity) so identical dialogue isn't counted twice.
2. **Fast-Forward / Skip Detection**: Ever hold <KeyCombo keys="Ctrl" /> to skip through a visual novel route you already read, or mash through a cutscene?
   - GSM automatically detects rapid text bursts (and watches for plain <KeyCombo keys="Ctrl" /> held while a Windows game is focused) and **excludes skipped text from your reading stats, character counts, goals, and Kechimochi/Tadoku sync**.
   - **It never blocks manual mining**: As soon as you stop skipping (after ~1.5–2.5 seconds of quiet), GSM refreshes the visible landing line and resumes normal reading stats immediately. Manual OCR hotkeys always bypass skip detection.

:::info[Looking for legacy Python `plugins.py`?]
The old scheduled Python plugin system was retired when GSM moved to the native Rust desktop app. Most common plugin tasks are now built directly into **Text Processing**, **Stats → Tools**, **Game Automation**, or external `POST /api/text` integrations. See [Migrating From Legacy GSM & Plugins](/docs/guides/plugins).
:::
