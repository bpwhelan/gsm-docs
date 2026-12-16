---
title: Anki & Dictionary Setup
sidebar_label: Anki & Dictionaries
slug: /getting-started/yomitan-anki
description: Connect AnkiConnect, auto-configure Lapis, Kiku, or Senren cards with GSM's Setup Assistant, and pick Yomitan, OwOtan, or Hachidori.
---

# Anki & Dictionary Setup

Mining cards requires two pieces alongside GSM:

1. **Anki + AnkiConnect** — stores your flashcards.
2. **Popup Dictionary Reader** — built-in (**Yomitan**, **OwOtan**, or **Hachidori**) or an external browser extension / JL.

GSM's **Recommended Card Setup Assistant** and one-click **Browser Dictionary Importer** eliminate manual field and Handlebars setup.

---

## Step 1: Install Anki & AnkiConnect

1. Install [Anki](https://apps.ankiweb.net/) *(**Anki 25.09+** required for **Kiku**)*.
2. Open **Tools → Add-ons → Get Add-ons…**
3. Enter **AnkiConnect** code **`2055492159`** and click **OK**.
4. **Restart Anki** and keep it running while mining.

:::tip[Checking the connection]
Home's bottom status bar shows green **Anki Connected** when AnkiConnect is reachable (default: `http://127.0.0.1:8765`).
:::

---

## Step 2: Choose Your Dictionary Reader & Import Dictionaries

GSM bundles **three popup readers** shared across the **Home Reading Pane** and **In-Game Overlay**. Switch anytime under **Settings → Desktop → Dictionary**:

| Built-in Reader | Best For | Highlights |
|---|---|---|
| **Yomitan** *(Default)* | Most learners & multi-language | Bundled extension; Japanese, Chinese, Korean, European languages, pitch accent, frequency lists, custom profiles. |
| **OwOtan** | Lightweight Yomitan feel | `hoshidicts` (WASM) fork; Yomitan collection import, instant GSM Character Dictionary updates. |
| **Hachidori** | Speed & low memory (Japanese) | Native WASM reader; standard Yomitan `.zip` import, gamepad navigation, Jiten grading, instant character dictionary updates. |

<ImageFrame
  src="/img/features/hachidori/dictionary-lookup.png"
  alt="Hachidori popup showing definitions, pitch accent, and Jiten grading buttons over a game"
  caption="In-game popup lookup (Hachidori + Jiten Reader grading buttons)."
  badge="In-Game Lookup"
/>

### Already Have Dictionaries in Chrome, Edge, or Brave?

1. **Close your browser completely** (Chromium locks its extension database while open).
2. Open **Settings → Desktop → Dictionary → Import from browser**.
3. Pick your profile (**Chrome, Edge, Brave, Vivaldi, Chromium, Opera, Opera GX**, or browse manually).
4. GSM clones your Yomitan/Hachidori library without altering your browser profile (switch back anytime).

:::note[Using Firefox?]
Firefox stores extension data differently, so direct import isn't supported. Export from Firefox Yomitan (**Backup → Export Settings**), keep your `.zip` dictionaries, and import via **Settings → Desktop → Dictionary → Open reader settings**.
:::

### Starting Fresh With No Dictionaries Yet?

Run **Setup Guide** (Step 2) to one-click install **Jitendex**. For extra dictionaries (pitch accent, monolingual Japanese, frequency lists, Chinese/Korean), download packs from the [Yomitan Dictionaries Guide](https://yomitan.wiki/dictionaries/) and import the `.zip` files in your reader's settings.

<ImageFrame
  src="/img/features/hachidori/dictionary-import.png"
  alt="Importing Yomitan dictionary ZIP files in Hachidori"
  caption="All three built-in readers import standard Yomitan ZIP archives."
  width="760px"
/>

---

## Step 3: Set Up Your Anki Note Type (The Easy Way!)

Auto-configure a note type in ~60 seconds:

<Steps>

### Open the Recommended Card Setup Assistant

Go to **Settings → Mining → Anki → General** → **Set up recommended Anki cards**.

### Pick a community note type

All three templates support GSM audio, screenshots, furigana, and AI translations:

| Note Type | Strengths | Requirements |
|---|---|---|
| **Lapis** | Clean, classic, distraction-free; wide community support. | Any modern Anki |
| **Kiku** | **Field Grouping** (multiple sentences/images/audio on one card) and rich theming. | **Anki 25.09+** |
| **Senren** | Customizable layout, grouped glossaries, pitch accent, rich context. | Any modern Anki |

### Let GSM download, import, and map everything

Click continue: GSM downloads the verified `.apkg`, opens Anki's import dialog, maps all fields (Word, Sentence, Sentence Audio, Picture, Furigana, Misc Info, AI Translation), and optionally creates a pre-configured **`GSM - Lapis` / `GSM - Kiku` / `GSM - Senren`** profile in overlay Yomitan while preserving your dictionaries.

</Steps>

:::info[Using your own existing note type?]
Select your note type under **Settings → Mining → Anki** and match GSM's fields (Sentence, Audio, Picture, etc.). Minor capitalization differences (`sentence` vs `Sentence`) auto-repair.
:::

---

## Card Template Previews & Manual Field Reference

Preview templates or configure an external browser's Yomitan manually:

<Tabs>
<TabItem value="kiku" label="Kiku" default>

<VideoTutorial
  title="Kiku Note Type Preview"
  src="/img/kiku.webm"
  autoPlay
  loop
  caption="Kiku layout with sentence context, audio, screenshot, and grouped definitions."
/>

- **Note Type**: [Kiku on GitHub](https://github.com/youyoumu/kiku) (**Anki 25.09+**; optional add-on **Kiku Note Manager**: `408592650`).
- **GSM Mapping**: `Expression`, `Sentence`, `SentenceAudio`, `Picture`, `SentenceFurigana`, `MiscInfo`, AI → `SentenceTranslation` (Field Grouping auto-enabled).

<details>
<summary>Manual Yomitan Field Table for Kiku</summary>

| Anki Field | Yomitan Value |
|---|---|
| `Expression` | `{expression}` |
| `ExpressionFurigana` | `{furigana-plain}` |
| `ExpressionReading` | `{reading}` |
| `ExpressionAudio` | `{audio}` |
| `SelectionText` | `{popup-selection-text}` |
| `MainDefinition` | `{single-glossary-jitendexorg-2025-11-16}` *(or preferred dictionary)* |
| `Sentence` | `{cloze-prefix}<b>{cloze-body}</b>{cloze-suffix}` |
| `SentenceFurigana` | *(Leave empty — GSM generates furigana without breaking bolding)* |
| `SentenceAudio` | *(Filled by GSM)* |
| `Picture` | *(Filled by GSM)* |
| `Glossary` | `{glossary}` |
| `PitchPosition` | `{pitch-accent-positions}` |
| `PitchCategories` | `{pitch-accent-categories}` |
| `Frequency` | `{frequencies}` |
| `FreqSort` | `{frequency-harmonic-rank}` |
| `MiscInfo` | `{document-title}` *(or Game Name via GSM)* |

</details>

</TabItem>

<TabItem value="lapis" label="Lapis">

<ImageFrame
  src="/img/Lapis.gif"
  alt="Animated preview of the Lapis Anki note type"
  caption="Lapis — clean, minimal, widely used across Japanese immersion."
  width="520px"
  zoomable={false}
/>

- **Note Type**: [Lapis on GitHub](https://github.com/donkuri/lapis).
- **GSM Mapping**: `Expression`, `Sentence`, `SentenceAudio`, `Picture`, `SentenceFurigana`, `MiscInfo`, AI → `SentenceTranslation`.

:::warning[Leave Yomitan's `SentenceFurigana` field empty]
Do not use `{sentence-furigana}` in Yomitan — it can strip bold target-word formatting. Let GSM generate `SentenceFurigana`.
:::

<details>
<summary>Manual Yomitan Field Table for Lapis</summary>

| Anki Field | Yomitan Value |
|---|---|
| `Expression` | `{expression}` |
| `ExpressionFurigana` | `{furigana-plain}` |
| `ExpressionReading` | `{reading}` |
| `ExpressionAudio` | `{audio}` |
| `SelectionText` | `{popup-selection-text}` |
| `MainDefinition` | `{single-glossary-jitendexorg-2025-11-16}` *(or preferred dictionary)* |
| `Sentence` | `{cloze-prefix}<b>{cloze-body}</b>{cloze-suffix}` |
| `SentenceFurigana` | *(Leave empty — GSM)* |
| `SentenceAudio` | *(Filled by GSM)* |
| `Picture` | *(Filled by GSM)* |
| `Glossary` | `{glossary}` |
| `PitchPosition` | `{pitch-accent-positions}` |
| `PitchCategories` | `{pitch-accent-categories}` |
| `Frequency` | `{frequencies}` |
| `FreqSort` | `{frequency-harmonic-rank}` |
| `MiscInfo` | `{document-title}` |

</details>

</TabItem>

<TabItem value="senren" label="Senren">

<VideoTutorial
  title="Senren Note Type Preview"
  src="/img/senren.mp4"
  autoPlay
  loop
  caption="Senren — flexible styling, glossary grouping, clean audio/image layout."
/>

- **Note Type**: [Senren on GitHub](https://github.com/BrenoAqua/Senren).
- **GSM Mapping**: `word`, `sentence`, `sentenceAudio`, `picture`, `sentenceFurigana`, `miscInfo`, AI → `sentenceTranslation` *(or `sentenceEng` on older Senren v4 decks)*.

:::tip[Yomitan Grouping Requirement for Senren]
For multi-dictionary `glossary` display, enable **Settings → Appearance → Result Display → Group term-reading pairs** (or **Group related terms**) in Yomitan.
:::

<details>
<summary>Manual Yomitan Field Table for Senren</summary>

| Anki Field | Yomitan Value |
|---|---|
| `word` | `{expression}` |
| `reading` | `{reading}` |
| `wordAudio` | `{audio}` |
| `sentence` | `{cloze-prefix}<b>{cloze-body}</b>{cloze-suffix}` |
| `sentenceFurigana` | *(Leave empty — GSM)* |
| `sentenceAudio` | *(Filled by GSM)* |
| `picture` | *(Filled by GSM)* |
| `definition` | `{popup-selection-text}` |
| `glossary` | `{glossary}` |
| `pitch` | `{pitch-accents}` |
| `pitchPosition` | `{pitch-accent-positions}` |
| `frequency` | `{frequencies}` |
| `freqSort` | `{frequency-harmonic-rank}` |
| `miscInfo` | `{document-title}` |

*(For the custom Senren Handlebars template, grab the matching release from the [Senren GitHub repository](https://github.com/BrenoAqua/Senren).)*

</details>

</TabItem>
</Tabs>

---

## Using an External Browser Extension Instead?

Chrome/Firefox mining on GSM's Text Feed (`http://127.0.0.1:7275/textfeed`) is also supported:

- Scope a dedicated **Yomitan Profile** to `^http://(localhost|127\.0\.0\.1):7275/textfeed(?:[/?#]|$)` (or `http://127.0.0.1:7275/*`) so your mining tag (e.g., `GSM`) and **Newlines only** sentence parsing stay isolated from normal browsing.
- See [Fixing Incomplete Sentences in Yomitan](/docs/guides/incomplete-sentences) for the 2-minute setup.

## Next Step

<CardGrid columns={2}>
  <NavCard title="Choosing Your Text Source" description="Pick between Text Hooking, OCR, and Speech Recognition." to="/docs/getting-text/choosing-a-method" icon="scan" />
  <NavCard title="Anki Enhancement & Review" description="Configure VAD trimming, animated AVIF screenshots, After-Session Review, and Repeat Encounters." to="/docs/features/anki-enhancement" icon="zap" />
</CardGrid>
