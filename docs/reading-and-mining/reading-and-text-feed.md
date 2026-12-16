---
title: Desktop Reader, Text Feed & Saved Clips
sidebar_label: Reading Pane & Text Feed
slug: /reading-and-mining/reading-and-text-feed
description: Read game dialogue comfortably in GSM's built-in Home Reading Pane or browser Text Feed, mine multi-line sentences, and save clips to mine later from history.
---

# Desktop Reader, Text Feed & Saved Clips

You don't need to use the In-Game Overlay to look up words or make Anki cards — many players love keeping GSM's **Home Reading Pane** or the browser **Text Feed** open on a second monitor (or alt-tabbing briefly when they hit an unknown word).

---

## 1. The Built-In Home Reading Pane (Desktop Reader)

Right on GSM's **Home** tab sits a live, searchable transcript of your current game session — powered by whichever built-in dictionary reader you picked (**Yomitan**, **OwOtan**, or **Hachidori**).

<ImageFrame
  src="/img/desktop/home-en.png"
  alt="GSM Home Reading Pane showing session stats, Shift+hover lookup indicator, and live Japanese dialogue lines"
  caption="Hold Shift and hover over any word in the Home Reading Pane for instant dictionary lookups and card creation."
  badge="Home Reading Pane"
/>

### Key Features

- **Instant Dictionary Lookups**: Hold <KeyCombo keys="Shift" /> and hover over any word to pop up Yomitan, OwOtan, or Hachidori and create an Anki card in one click. *(Requiring `Shift` keeps normal scrolling and clicking distraction-free.)*
- **Live Session Bar**: See characters read, session duration, reading speed (`chars/h`), and cards mined in real time at the top of the pane.
- **Focus Mode & Font Sizing**: Use `A−` / `A+` to adjust text size, search past lines (including Japanese kana/kanji matching), or click the sidebar toggle for a distraction-free full-width reader.
- **Per-Line Actions**: Hover any line to replay its audio, grab a screenshot, trigger **AI Translate** or **AI Help (Explain)**, copy text, or click **Save clip** to preserve its audio/video replay for later mining.
- **Recent History**: Keeps up to **1,000 lines per profile** right at your fingertips.

---

## 2. Browser Text Feed (Texthooker Page)

Prefer reading in Chrome, Firefox, or Brave (for example, to use your existing browser extensions)? Open GSM's built-in **Text Feed** web page at:

```text
http://127.0.0.1:7275/texthooker
```

*(You can also click the pop-out / open-in-browser icon from GSM's Home tab. Note: GSM's default port moved from legacy `55000` to **`7275`**.)*

<ImageFrame
  src="/img/features/anki/texthooker-buttons.png"
  alt="Per-line controls on the Text Feed page for multi-line mining, screenshots, audio playback, and AI translation"
  caption="Select multiple lines, replay voice audio, or request an AI translation/explanation right from the Text Feed."
  width="560px"
/>

### Multi-Line Mining (Combining Split Dialogue)

Sometimes a single great sentence is split across two or three text boxes — or you want a character's question *and* reply on one Anki card.

1. Check the boxes next to the lines you want to combine (or **click-and-drag** / **`Shift+click`** across a range of lines).
2. Look up and mine any word from one of those selected lines using Yomitan, OwOtan, Hachidori, or your browser extension.
3. GSM automatically combines **all selected lines** into the card's Sentence field and extracts the **entire combined audio span** across those lines!

### Infinite History & AI Help

- **Scroll up** in the Text Feed to load older lines straight from your SQLite database — even from earlier sessions.
- Click the **AI Help** icon on any line to ask for a **Sentence Breakdown**, **Grammar Explanation**, **Vocabulary**, **Nuance**, **Scene Context**, or type a **Custom Question** (powered by your configured LLM under [AI Features](/docs/features/ai-features)).

:::tip[Fixing cut-off sentences in an external browser?]
If Yomitan in Chrome/Firefox only grabs part of a Japanese line from `http://127.0.0.1:7275/texthooker`, follow our 2-minute [Incomplete Sentences in Yomitan](/docs/guides/incomplete-sentences) guide.
:::

---

## 3. Saved Clips (Mine Later From Cutscenes & History)

Ever hit an awesome sentence during an intense boss fight or fast-moving cutscene where you don't want to stop and make a flashcard right away? Because the rolling replay buffer only holds the last few minutes of video, waiting too long would normally lose the voice audio and screenshot.

**Saved Clips** solves this completely:

1. Select one or more lines in the **Home Reading Pane** or **Text Feed** and click **Save clip**.
2. GSM saves the dialogue text, its exact replay video/audio clip, and any recorded pause intervals neatly into your output folder (`Clips/<YYYY-MM-DD>/...`).
3. Later — hours or even days afterward — open the **Clips** view in the Text Feed (or search your history), hover the word, and mine it to Anki.
4. GSM recognizes the saved clip automatically and attaches the original voice line, trimmed VAD audio, and screenshot as if you had mined it live!

:::tip[Combine with After-Session Review]
If you want to keep clicking `+` to mine cards live during cutscenes without any popup window interrupting your game, check out **After-Session Review** in [Anki Enhancement & Review](/docs/features/anki-enhancement#immediate-confirmation-vs-after-session-review) — GSM queues your cards and lets you fine-tune every audio clip and screenshot once you close the game!
:::
