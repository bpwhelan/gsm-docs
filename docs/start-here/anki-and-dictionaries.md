---
title: Anki & Dictionary Setup
sidebar_label: Anki & Dictionaries
slug: /getting-started/yomitan-anki
description: Connect AnkiConnect, set up Lapis, Kiku, or Senren cards automatically with GSM's Setup Assistant, and choose between Yomitan, OwOtan, and Hachidori.
---

# Anki & Dictionary Setup

To turn words you look up into rich flashcards, GSM works hand-in-hand with two things:

1. **Anki + AnkiConnect** — where your flashcards live.
2. **A Popup Dictionary Reader** — built straight into GSM (**Yomitan**, **OwOtan**, or **Hachidori**), or an external browser extension / JL if you prefer.

The best part: **you no longer have to hand-copy dozens of fields or Handlebars templates.** GSM includes a built-in **Recommended Card Setup Assistant** and a one-click **Browser Dictionary Importer**.

---

## Step 1: Install Anki & AnkiConnect

1. Download and install [Anki](https://apps.ankiweb.net/). *(If you plan to use **Kiku**, make sure you are on **Anki 25.09 or newer**.)*
2. Open Anki and go to **Tools → Add-ons → Get Add-ons…**
3. Enter the **AnkiConnect** code: **`2055492159`** and click **OK**.
4. **Restart Anki.** Keep Anki open whenever you want GSM to enhance cards.

:::tip[Checking the connection]
Look at the bottom status bar on GSM's **Home** tab. When Anki is running with AnkiConnect active, you'll see a green **Anki Connected** indicator (GSM connects to `http://127.0.0.1:8765` by default).
:::

---

## Step 2: Choose Your Dictionary Reader & Import Dictionaries

GSM includes **three built-in popup dictionary readers** shared between the **Home Reading Pane** and the **In-Game Overlay**. Pick whichever feels best under **Settings → Desktop → Dictionary**:

| Built-in Reader | Best For | Highlights |
|---|---|---|
| **Yomitan** *(Default)* | Most learners & multi-language users | Familiar browser extension bundled natively; supports Japanese, Chinese, Korean, European languages, pitch accent, frequency lists, and custom profiles. |
| **OwOtan** | Fast lightweight Yomitan feel | Yomitan fork powered by `hoshidicts` (WASM) with Yomitan collection import and instant GSM Character Dictionary updates. |
| **Hachidori** | Speed & low memory for Japanese | Lightweight native WASM dictionary reader; imports standard Yomitan `.zip` dictionaries, supports gamepad navigation, Jiten grading, and instant character dictionary updates. |

<ImageFrame
  src="/img/features/hachidori/dictionary-lookup.png"
  alt="Hachidori popup dictionary showing definitions, pitch accent, and Jiten grading buttons directly over a Japanese game"
  caption="Example in-game popup lookup (shown here with Hachidori + Jiten Reader grading buttons)."
  badge="In-Game Lookup"
/>

### Already Have Dictionaries in Chrome, Edge, or Brave?

You don't need to re-import all your `.zip` dictionaries one by one!

1. **Close your web browser completely** first (Chromium locks its extension database while open).
2. In GSM, open **Settings → Desktop → Dictionary → Import from browser**.
3. Pick your browser profile (**Chrome, Edge, Brave, Vivaldi, Chromium, Opera, Opera GX** — or browse manually).
4. GSM safely clones your Yomitan or Hachidori library into GSM without modifying your original browser profile (and lets you switch back anytime).

:::note[Using Firefox?]
Firefox stores extension data differently, so direct browser import isn't possible. In Firefox, open Yomitan Settings → **Backup → Export Settings** (and keep your dictionary `.zip` files handy), then import them inside GSM's built-in Yomitan Settings (**Settings → Desktop → Dictionary → Open reader settings**).
:::

### Starting Fresh With No Dictionaries Yet?

Run **Setup Guide** (Step 2) to one-click install **Jitendex** (the recommended modern English-Japanese dictionary). For extra dictionaries (pitch accent, monolingual Japanese, frequency lists, Chinese/Korean), grab packs from the [Yomitan Dictionaries Guide](https://yomitan.wiki/dictionaries/) and import the `.zip` files inside your chosen reader's settings.

<ImageFrame
  src="/img/features/hachidori/dictionary-import.png"
  alt="Importing standard Yomitan dictionary ZIP files inside Hachidori"
  caption="All three built-in readers accept standard Yomitan dictionary ZIP archives."
  width="760px"
/>

---

## Step 3: Set Up Your Anki Note Type (The Easy Way!)

If you don't already have a favorite Anki card template, let GSM set everything up for you in about 60 seconds:

<Steps>

### Open the Recommended Card Setup Assistant

Go to **Settings → Mining → Anki → General** and click **Set up recommended Anki cards**.

### Pick a community note type

Choose from three beloved Japanese mining templates — each works great with GSM's audio, screenshots, furigana, and AI translations:

| Note Type | Style & Strengths | Requirements |
|---|---|---|
| **Lapis** | Clean, classic, distraction-free mining card with wide community support. | Any modern Anki |
| **Kiku** | Modern card with **Field Grouping** support (multiple sentences/images/audio cleanly grouped on one card) and rich theming. | **Anki 25.09+** |
| **Senren** | Sleek, customizable layout supporting grouped glossaries, pitch accent, and rich context. | Any modern Anki |

### Let GSM download, import, and map everything

Click continue — GSM downloads the verified `.apkg` release, opens Anki's native import dialog automatically, maps every GSM field (Word, Sentence, Sentence Audio, Picture, Furigana, Misc Info, AI Translation), and offers to create a pre-configured **`GSM - Lapis` / `GSM - Kiku` / `GSM - Senren`** profile inside your overlay Yomitan while keeping all your dictionaries intact!

</Steps>

:::info[Using your own existing note type?]
Already love your Anki card template? Simply select your note type in **Settings → Mining → Anki**, and match GSM's field names (Sentence, Audio, Picture, etc.) to your note type's field names. GSM even auto-repairs minor capitalization mismatches (like `sentence` vs `Sentence`) automatically!
:::

---

## Card Template Previews & Manual Field Reference

Curious what each recommended template looks like, or setting up an external browser's Yomitan manually? Expand the tabs below.

<Tabs>
<TabItem value="kiku" label="Kiku" default>

<VideoTutorial
  title="Kiku Note Type Preview"
  src="/img/kiku.webm"
  autoPlay
  loop
  caption="Kiku card layout with sentence context, voice audio, screenshot, and grouped definitions."
/>

- **Note Type**: [Kiku on GitHub](https://github.com/youyoumu/kiku) (requires **Anki 25.09+**; optional companion add-on **Kiku Note Manager**: `408592650`).
- **GSM Field Mapping**: `Expression`, `Sentence`, `SentenceAudio`, `Picture`, `SentenceFurigana`, `MiscInfo`, AI → `SentenceTranslation` (Field Grouping enabled automatically).

<details>
<summary>Manual Yomitan Field Table for Kiku</summary>

| Anki Field | Yomitan Value |
|---|---|
| `Expression` | `{expression}` |
| `ExpressionFurigana` | `{furigana-plain}` |
| `ExpressionReading` | `{reading}` |
| `ExpressionAudio` | `{audio}` |
| `SelectionText` | `{popup-selection-text}` |
| `MainDefinition` | `{single-glossary-jitendexorg-2025-11-16}` *(or your preferred dictionary)* |
| `Sentence` | `{cloze-prefix}<b>{cloze-body}</b>{cloze-suffix}` |
| `SentenceFurigana` | *(Leave empty — GSM generates clean furigana without breaking bolding)* |
| `SentenceAudio` | *(Filled automatically by GSM)* |
| `Picture` | *(Filled automatically by GSM)* |
| `Glossary` | `{glossary}` |
| `PitchPosition` | `{pitch-accent-positions}` |
| `PitchCategories` | `{pitch-accent-categories}` |
| `Frequency` | `{frequencies}` |
| `FreqSort` | `{frequency-harmonic-rank}` |
| `MiscInfo` | `{document-title}` *(or filled with Game Name by GSM)* |

</details>

</TabItem>

<TabItem value="lapis" label="Lapis">

<ImageFrame
  src="/img/Lapis.gif"
  alt="Animated preview of the Lapis Anki note type"
  caption="Lapis note type — clean, minimal, and widely used across the Japanese immersion community."
  width="520px"
  zoomable={false}
/>

- **Note Type**: [Lapis on GitHub](https://github.com/donkuri/lapis).
- **GSM Field Mapping**: `Expression`, `Sentence`, `SentenceAudio`, `Picture`, `SentenceFurigana`, `MiscInfo`, AI → `SentenceTranslation`.

:::warning[Leave Yomitan's `SentenceFurigana` field empty]
In Yomitan, leave `SentenceFurigana` blank rather than using `{sentence-furigana}` — Yomitan's built-in handlebar can strip bold target-word formatting. Let GSM generate clean `SentenceFurigana` for you instead.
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
| `MainDefinition` | `{single-glossary-jitendexorg-2025-11-16}` *(or your preferred dictionary)* |
| `Sentence` | `{cloze-prefix}<b>{cloze-body}</b>{cloze-suffix}` |
| `SentenceFurigana` | *(Leave empty — filled by GSM)* |
| `SentenceAudio` | *(Filled automatically by GSM)* |
| `Picture` | *(Filled automatically by GSM)* |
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
  caption="Senren note type — flexible styling with rich glossary grouping and clean audio/image presentation."
/>

- **Note Type**: [Senren on GitHub](https://github.com/BrenoAqua/Senren).
- **GSM Field Mapping**: `word`, `sentence`, `sentenceAudio`, `picture`, `sentenceFurigana`, `miscInfo`, AI → `sentenceTranslation` *(or `sentenceEng` on older Senren v4 decks)*.

:::tip[Yomitan Grouping Requirement for Senren]
For Senren's `glossary` field to display cleanly with multiple dictionaries, enable grouping in Yomitan: **Settings → Appearance → Result Display → Group term-reading pairs** (or **Group related terms**).
:::

<details>
<summary>Manual Yomitan Field Table for Senren</summary>

| Anki Field | Yomitan Value |
|---|---|
| `word` | `{expression}` |
| `reading` | `{reading}` |
| `wordAudio` | `{audio}` |
| `sentence` | `{cloze-prefix}<b>{cloze-body}</b>{cloze-suffix}` |
| `sentenceFurigana` | *(Leave empty — filled by GSM)* |
| `sentenceAudio` | *(Filled automatically by GSM)* |
| `picture` | *(Filled automatically by GSM)* |
| `definition` | `{popup-selection-text}` |
| `glossary` | `{glossary}` |
| `pitch` | `{pitch-accents}` |
| `pitchPosition` | `{pitch-accent-positions}` |
| `frequency` | `{frequencies}` |
| `freqSort` | `{frequency-harmonic-rank}` |
| `miscInfo` | `{document-title}` |

*(If you need the full custom Senren Handlebars template, grab the latest official release directly from the [Senren GitHub repository](https://github.com/BrenoAqua/Senren) so it always matches your card version.)*

</details>

</TabItem>
</Tabs>

---

## Using an External Browser Extension Instead?

Prefer mining from Chrome/Firefox on GSM's browser Text Feed (`http://127.0.0.1:7275/texthooker`)? That still works great!

- Set up a dedicated **Yomitan Profile** scoped to `^http://localhost:7275/texthooker(?:[/?#]|$)` (or `http://127.0.0.1:7275/*`) so your game mining tag (like `GSM`) and **Newlines only** sentence parsing don't interfere with normal web browsing.
- See [Fixing Incomplete Sentences in Yomitan](/docs/guides/incomplete-sentences) for the quick 2-minute setup.

## Next Step

<CardGrid columns={2}>
  <NavCard title="Choosing Your Text Source" description="Decide between Text Hooking, OCR, and Speech Recognition for your game." to="/docs/getting-text/choosing-a-method" icon="scan" />
  <NavCard title="Anki Enhancement & Review" description="Customize VAD voice trimming, animated AVIF screenshots, After-Session Review, and Repeat Encounters." to="/docs/features/anki-enhancement" icon="zap" />
</CardGrid>
