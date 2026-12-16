---
title: Desktop Reader, Text Feed & Saved Clips
sidebar_label: Reading Pane & Text Feed
slug: /reading-and-mining/reading-and-text-feed
description: Read game dialogue in GSM's Home Reading Pane or browser Text Feed, mine multi-line sentences, and save clips for later.
---

# Desktop Reader, Text Feed & Saved Clips

You don't need the In-Game Overlay to mine Anki cards—keep GSM's **Home Reading Pane** or browser **Text Feed** on a second monitor, or Alt+Tab as needed.

---

## 1. The Built-In Home Reading Pane (Desktop Reader)

GSM's **Home** tab shows a live, searchable transcript using your selected reader (**Yomitan**, **OwOtan**, or **Hachidori**).

<ImageFrame
  src="/img/desktop/home-en.png"
  alt="GSM Home Reading Pane showing session stats, Shift+hover lookup indicator, and live Japanese dialogue lines"
  caption="Hold Shift and hover any word for instant lookups and card creation."
  badge="Home Reading Pane"
/>

### Key Features

- **Instant Dictionary Lookups**: Hold <KeyCombo keys="Shift" /> + hover any word for Yomitan, OwOtan, or Hachidori lookups and one-click card creation (`Shift` keeps scrolling and clicking unobstructed).
- **Live Session Bar**: Tracks characters read, duration, speed (`chars/h`), and cards mined in real time.
- **Focus Mode & Font Sizing**: Resize with `A−` / `A+`, search history (kana/kanji matching), or collapse the sidebar for full-width reading.
- **Per-Line Actions**: Hover a line to replay audio, screenshot, run **AI Translate** or **AI Help (Explain)**, copy text, or **Save clip** for later mining.
- **Recent History**: Retains up to **1,000 lines per profile**.

---

## 2. Browser Text Feed

To read in Chrome, Firefox, or Brave with your browser extensions, open the **Text Feed**:

```text
http://127.0.0.1:7275/textfeed
```

*(Also opens from Home. Default port moved from legacy `55000/texthooker` to `7275/textfeed`.)*

<ImageFrame
  src="/img/features/anki/texthooker-buttons.png"
  alt="Per-line controls on the Text Feed page for multi-line mining, screenshots, audio playback, and AI translation"
  caption="Select lines, replay audio, or trigger AI translation/explanations from the Text Feed."
  width="560px"
/>

### Multi-Line Mining (Combining Split Dialogue)

Combine dialogue split across boxes—or a question and reply—into one Anki card:

1. Check boxes beside the lines (or **click-and-drag** / **`Shift+click`** a range).
2. Look up and mine any word in the selection via Yomitan, OwOtan, Hachidori, or your browser extension.
3. GSM merges **all selected lines** into the Sentence field and extracts the **combined audio span**.

### Infinite History & AI Help

- **Scroll up** to load older lines from SQLite, including past sessions.
- Click **AI Help** on any line for **Sentence Breakdown**, **Grammar Explanation**, **Vocabulary**, **Nuance**, **Scene Context**, or a **Custom Question** (via [AI Features](/docs/features/ai-features)).

:::tip[Fixing cut-off sentences in an external browser?]
If Yomitan in Chrome or Firefox only captures part of a Japanese line from `http://127.0.0.1:7275/textfeed`, see [Incomplete Sentences in Yomitan](/docs/guides/incomplete-sentences).
:::

---

## 3. Saved Clips (Mine Later From Cutscenes & History)

The rolling replay buffer holds only a few minutes, so waiting during boss fights or fast cutscenes loses audio and screenshots. **Saved Clips** preserves them:

1. Select lines in **Home Reading Pane** or **Text Feed** and click **Save clip**.
2. GSM saves text, replay video/audio, and pause intervals to `Clips/<YYYY-MM-DD>/...`.
3. Later (hours or days), open **Clips** in the Text Feed (or search history) and mine any word to Anki.
4. GSM auto-detects the clip and attaches its voice line, trimmed VAD audio, and screenshot.

:::tip[Combine with After-Session Review]
To mine live with `+` without popups during cutscenes, use **After-Session Review** ([Anki Enhancement & Review](/docs/features/anki-enhancement#immediate-confirmation-vs-after-session-review)) to queue cards and refine audio/screenshots after closing the game.
:::
