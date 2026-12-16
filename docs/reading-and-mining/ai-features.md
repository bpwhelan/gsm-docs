---
title: AI Translation & Sentence Explanations
sidebar_label: AI Features
slug: /features/ai-features
description: Set up Gemini, Groq, OpenAI, OpenRouter, Ollama, LM Studio, or DeepL for context-aware translations, grammar breakdowns, and custom prompts.
---

# AI Translation & Sentence Explanations

Stuck on a slang-heavy sentence, a tricky grammar pattern, or a cryptic line with zero context? GSM integrates directly with cloud and local AI models to give you **context-aware translations** (using the last 10 lines of dialogue and character info!) and interactive **AI Help / Sentence Explanations** right inside the Home Reading Pane, Text Feed, Overlay, and Anki cards.

<ImageFrame
  src="/img/desktop/ai-en.png"
  alt="GSM Mining Settings AI and translation panel showing provider picker, model selection, and backup model"
  caption="Configure your preferred cloud or local AI provider under Settings → Mining → AI and translation."
  badge="AI & Translation"
/>

:::info["Add To Anki" vs. Manual Translate / AI Help]
In **Settings → Mining → AI and translation**, the **Add To Anki** toggle (`ai.enabled`) **only** controls whether GSM automatically generates and writes an AI translation onto every new Anki card.

You can leave **Add To Anki** turned **OFF** and still use **Translate** (<KeyCombo keys="Alt+T" /> in Overlay or the Translate button in Text Feed) and **AI Help / Explain** anytime you want on-demand help!
:::

---

## Supported Providers

Pick whichever fits your budget, privacy preference, and hardware under **Settings → Mining → AI and translation → General**:

| Provider | Cost / Tier | Default Model | Supports AI Help / Explain? | Best For |
|---|---|---|---|---|
| **Gemini** *(Default)* | Free tier available (regional limits) or paid API | `gemini-3.5-flash-lite` *(backup: `gemma-4-31b-it`)* | Yes | Fast, affordable everyday translations & breakdowns with built-in safety relaxation for game fiction. |
| **Groq** | Free tier available + fast paid | `openai/gpt-oss-120b` *(backup: `openai/gpt-oss-20b`; also `llama-3.3-70b-versatile` & `llama-4-scout`)* | Yes | Ultra-low-latency responses. |
| **OpenAI / OpenRouter / Custom** | Pay-per-use API *(separate from ChatGPT Plus!)* | Custom / GPT models | Yes | Use OpenAI directly (`https://api.openai.com/v1`), **OpenRouter** (`https://openrouter.ai/api/v1` for Claude/DeepSeek/etc.), or any OpenAI-compatible endpoint. Includes **Reasoning Effort** control (`none` to `max`). |
| **Ollama** *(Local)* | **100% Free & Private** (runs on your PC) | `llama3` (any pulled Ollama model) | Yes | Offline users with a good GPU (`http://localhost:11434`, no API key needed). |
| **LM Studio** *(Local)* | **100% Free & Private** | Any loaded LM Studio model | Yes | Easy GUI for local GGUF/MLX models (`http://localhost:1234/v1`). |
| **DeepL** | Free API tier (500k chars/mo) or Pro API | DeepL Translator API | **No** *(Translation only!)* | Crisp, literal machine translations without LLM chatter. Requires a **DeepL API** key (different from a DeepL Translator subscription). |

### Automatic Backup Model (Zero Rate-Limit Headaches!)

Every LLM provider includes a **Backup Model** field. If your primary model hits a rate limit or temporary outage, GSM automatically retries with your backup model so your gaming session stays uninterrupted.

---

## Quick Setup Guides

<Tabs>
<TabItem value="gemini" label="Gemini (Recommended)" default>

1. Visit [Google AI Studio](https://aistudio.google.com/apikey) and create an API key.
2. In GSM, open **Settings → Mining → AI and translation → General**.
3. Set **Provider** to **Gemini** and paste your API key.
4. Keep the default model (`gemini-3.5-flash-lite`) and backup (`gemma-4-31b-it`), or click **Refresh models** (toggle *Show other API models* if you want the full catalog).

</TabItem>

<TabItem value="groq" label="Groq">

1. Create a free API key at [console.groq.com/keys](https://console.groq.com/keys).
2. Set **Provider** to **Groq** and paste your key.
3. Pick `openai/gpt-oss-120b`, `llama-3.3-70b-versatile`, or `meta-llama/llama-4-scout-17b-16e-instruct` (with `openai/gpt-oss-20b` as a snappy backup).

</TabItem>

<TabItem value="openai" label="OpenAI / OpenRouter">

1. Create an API key at [platform.openai.com](https://platform.openai.com/) *(note: API billing is separate from a ChatGPT subscription)* or [openrouter.ai/keys](https://openrouter.ai/keys).
2. Set **Provider** to **OpenAI**.
3. Set **Base URL**:
   - OpenAI: `https://api.openai.com/v1`
   - OpenRouter: `https://openrouter.ai/api/v1`
4. Enter your API key and pick or type your model ID. Adjust **Reasoning Effort** if using a reasoning model (lower effort = faster translations while gaming).

</TabItem>

<TabItem value="local" label="Ollama / LM Studio (Offline)">

- **Ollama**: Install [Ollama](https://ollama.com/), pull a model (e.g., `ollama pull qwen3:8b` or `gemma3:12b`), set GSM Provider to **Ollama**, keep URL at `http://localhost:11434`, and pick your model. *(Tip: keep model sizes reasonable so they don't compete for VRAM with 3D games!)*
- **LM Studio**: Install [LM Studio](https://lmstudio.ai/), load a model, start its Local Server (`http://localhost:1234`), and set GSM Provider to **LM Studio** (default URL `http://localhost:1234/v1`).

</TabItem>

<TabItem value="deepl" label="DeepL (Translation Only)">

1. Sign up for a **DeepL API Free** or **API Pro** account at [deepl.com/pro-api](https://www.deepl.com/pro-api) *(a regular DeepL Translator Pro web subscription will not work)*.
2. Set **Provider** to **DeepL**, paste your API key, and set **Target Language** (e.g., `EN-US` or `EN-GB`).
3. Remember: DeepL only performs translations — **AI Help / Explain** requires an LLM provider instead.

</TabItem>
</Tabs>

---

## AI Help (Explain) & On-Screen Translation

Beyond writing translations onto Anki cards, you can ask AI for help right while reading:

- **AI Help / Explain** *(Text Feed, Home Reading Pane & Overlay Explain / Controller Quick Actions)*: Click the AI Help button on any line to request a focused explanation in 6 modes:
  - **Sentence** — Full breakdown of the sentence meaning
  - **Grammar** — Explains grammar patterns and conjugations
  - **Vocabulary** — Breaks down key words & expressions
  - **Nuance** — Explains tone, politeness, and implied meaning
  - **Context** — Summarizes what's happening in the scene
  - **Ask a question** — Type any custom question about the line!
- **In-Game Overlay Translation (<KeyCombo keys="Alt+T" />)**: Translates visible on-screen dialogue blocks cleanly in place over your game.

---

## Prompt Presets & Custom Prompt Builder

Open **Settings → Mining → AI and translation → Prompts** to tailor how GSM talks to your AI:

- **Built-in Prompt Presets**: Pick from `Translation`, `Sentence breakdown`, `Grammar`, `Vocabulary`, `Nuance`, or `Scene summary` — no prompt engineering required!
- **Copy selected preset to custom prompt**: Use any preset as a starting point and tweak the wording to your liking.
- **Preview prompt**: Inspect the exact prompt GSM will send (with sample dialogue context) locally with **zero API calls**!
- **Dialogue Context (`10` lines default)**: Controls how many recent dialogue lines GSM sends so the AI knows who is speaking and what pronouns refer to (`0` = off; avoid `-1` on huge sessions to save tokens).
- **Character Context**: If you've linked your game to Jiten/VNDB/AniList in the Game Library, enabling **Auto-generate character summary** gives the AI a compact character sheet (names, genders, relationships) so translations stop getting pronouns wrong!

### Custom Full Prompt Placeholders

If you write a **Custom Full Prompt** using the interactive Prompt Template Builder, you can insert any of these placeholders (**`{sentence}` is required**):

| Placeholder | What GSM Replaces It With |
|---|---|
| `{sentence}` *(Required)* | The target line being translated or explained |
| `{dialogue_context}` | The recent preceding lines of dialogue |
| `{game_title}` | The active game's name |
| `{character_context}` | Linked game character list / summary (if available) |
| `{prompt_to_use}` | Your selected instruction/task prompt |
| `{native_language}` | Your configured native language |

---

## Quick Troubleshooting

- **Responses get cut off mid-sentence?** Raise **Max Output Tokens** in AI settings (for low latency, Gemini defaults to shorter output caps on translations).
- **DeepL says "requires an LLM provider"?** DeepL only handles direct translation; switch to Gemini, Groq, OpenAI/OpenRouter, Ollama, or LM Studio to use **AI Help / Explain**.
- **Prompt won't save?** When using `Custom Full Prompt`, make sure `{sentence}` is included somewhere in the template.
- **Same line translates instantly the second time?** GSM caches up to 10,000 translations in memory so re-checking a line costs zero API tokens (AI Help bypasses the cache so you always get fresh answers).
