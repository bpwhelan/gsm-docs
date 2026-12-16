---
title: AI Translation & Sentence Explanations
sidebar_label: AI Features
slug: /features/ai-features
description: Configure Gemini, Groq, OpenAI, OpenRouter, Ollama, LM Studio, or DeepL for context-aware translations, breakdowns, and custom prompts.
---

# AI Translation & Sentence Explanations

Connect cloud or local AI models for **context-aware translations** (last 10 dialogue lines + character info) and interactive **AI Help / Sentence Explanations** across Home Reading Pane, Text Feed, Overlay, and Anki cards.

<ImageFrame
  src="/img/desktop/ai-en.png"
  alt="GSM Mining Settings AI and translation panel showing provider picker, model selection, and backup model"
  caption="Configure AI providers under Settings → Mining → AI and translation."
  badge="AI & Translation"
/>

:::info["Add To Anki" vs. Manual Translate / AI Help]
In **Settings → Mining → AI and translation**, **Add To Anki** (`ai.enabled`) **only** controls auto-writing AI translations onto new Anki cards.

Even when **OFF**, **Translate** (<KeyCombo keys="Alt+T" /> in Overlay or Text Feed's Translate button) and **AI Help / Explain** remain available on demand.
:::

---

## Supported Providers

Under **Settings → Mining → AI and translation → General**:

| Provider | Cost / Tier | Default Model | AI Help / Explain | Best For |
|---|---|---|---|---|
| **Gemini** *(Default)* | Free tier (regional limits) / paid API | `gemini-3.5-flash-lite` *(backup: `gemma-4-31b-it`)* | Yes | Fast, affordable translations & breakdowns; relaxed safety for game fiction. |
| **Groq** | Free tier + fast paid | `openai/gpt-oss-120b` *(backup: `openai/gpt-oss-20b`; also `llama-3.3-70b-versatile`, `llama-4-scout`)* | Yes | Ultra-low latency. |
| **OpenAI / OpenRouter / Custom** | Pay-per-use *(separate from ChatGPT Plus)* | Custom / GPT models | Yes | OpenAI (`https://api.openai.com/v1`), **OpenRouter** (`https://openrouter.ai/api/v1` for Claude/DeepSeek/etc.), or OpenAI-compatible APIs; **Reasoning Effort** (`none`–`max`). |
| **Ollama** *(Local)* | **Free & private** | `llama3` (any pulled model) | Yes | Offline GPU setups (`http://localhost:11434`, no key). |
| **LM Studio** *(Local)* | **Free & private** | Any loaded model | Yes | GUI for local GGUF/MLX (`http://localhost:1234/v1`). |
| **DeepL** | Free API (500k chars/mo) / Pro API | DeepL Translator API | **No** *(Translation only)* | Literal translations; requires **DeepL API** key (not DeepL Translator subscription). |

### Automatic Backup Model (Zero Rate-Limit Headaches!)

Every LLM provider has a **Backup Model** field—GSM auto-retries with it on rate limits or outages.

---

## Quick Setup Guides

<Tabs>
<TabItem value="gemini" label="Gemini (Recommended)" default>

1. Create a key at [Google AI Studio](https://aistudio.google.com/apikey).
2. In **Settings → Mining → AI and translation → General**, pick **Gemini** and paste the key.
3. Keep `gemini-3.5-flash-lite` + backup `gemma-4-31b-it`, or click **Refresh models** (*Show other API models* for the full catalog).

</TabItem>

<TabItem value="groq" label="Groq">

1. Create a free key at [console.groq.com/keys](https://console.groq.com/keys).
2. Set **Provider** to **Groq** and paste the key.
3. Pick `openai/gpt-oss-120b`, `llama-3.3-70b-versatile`, or `meta-llama/llama-4-scout-17b-16e-instruct` (backup: `openai/gpt-oss-20b`).

</TabItem>

<TabItem value="openai" label="OpenAI / OpenRouter">

1. Create a key at [platform.openai.com](https://platform.openai.com/) *(separate from ChatGPT subscriptions)* or [openrouter.ai/keys](https://openrouter.ai/keys).
2. Set **Provider** to **OpenAI** and **Base URL**:
   - OpenAI: `https://api.openai.com/v1`
   - OpenRouter: `https://openrouter.ai/api/v1`
3. Paste your key, choose/enter a model ID, and tune **Reasoning Effort** (lower = faster).

</TabItem>

<TabItem value="local" label="Ollama / LM Studio (Offline)">

- **Ollama**: Install [Ollama](https://ollama.com/), pull a model (`ollama pull qwen3:8b`, `gemma3:12b`), set Provider to **Ollama**, URL `http://localhost:11434`, and pick the model. *(Watch VRAM alongside 3D games.)*
- **LM Studio**: Install [LM Studio](https://lmstudio.ai/), load a model, start Local Server (`http://localhost:1234`), and set Provider to **LM Studio** (`http://localhost:1234/v1`).

</TabItem>

<TabItem value="deepl" label="DeepL (Translation Only)">

1. Sign up for **DeepL API Free** or **API Pro** at [deepl.com/pro-api](https://www.deepl.com/pro-api) *(Translator Pro web subscriptions do not work)*.
2. Set **Provider** to **DeepL**, paste your key, and pick **Target Language** (`EN-US`, `EN-GB`).
3. Translation only—**AI Help / Explain** requires an LLM provider.

</TabItem>
</Tabs>

---

## AI Help (Explain) & On-Screen Translation

- **AI Help / Explain** *(Text Feed, Home Reading Pane, Overlay Explain / Controller Quick Actions)* — 6 modes:
  - **Sentence** — Full breakdown
  - **Grammar** — Grammar patterns & conjugations
  - **Vocabulary** — Key words & expressions
  - **Nuance** — Tone, politeness, implied meaning
  - **Context** — Scene summary
  - **Ask a question** — Custom question
- **In-Game Overlay Translation (<KeyCombo keys="Alt+T" />)**: Translates visible dialogue blocks in place.

---

## Prompt Presets & Custom Prompt Builder

Under **Settings → Mining → AI and translation → Prompts**:

- **Built-in Prompt Presets**: `Translation`, `Sentence breakdown`, `Grammar`, `Vocabulary`, `Nuance`, `Scene summary`.
- **Copy selected preset to custom prompt**: Clone and edit any preset.
- **Preview prompt**: Inspect the exact prompt locally (sample context, **zero API calls**).
- **Dialogue Context (`10` lines default)**: Preceding lines sent for speaker/pronoun context (`0` = off; avoid `-1` on long sessions to save tokens).
- **Character Context**: With Jiten/VNDB/AniList linked in Game Library, **Auto-generate character summary** passes names, genders, and relationships to prevent pronoun errors.

### Custom Full Prompt Placeholders

Available in the Prompt Template Builder (**`{sentence}` required**):

| Placeholder | Replacement |
|---|---|
| `{sentence}` *(Required)* | Target line |
| `{dialogue_context}` | Recent preceding lines |
| `{game_title}` | Active game name |
| `{character_context}` | Linked character list / summary |
| `{prompt_to_use}` | Selected instruction/task prompt |
| `{native_language}` | Configured native language |

---

## Quick Troubleshooting

- **Cut-off responses?** Raise **Max Output Tokens** (Gemini uses shorter default caps on translations for low latency).
- **DeepL says "requires an LLM provider"?** DeepL is translation-only; use Gemini, Groq, OpenAI/OpenRouter, Ollama, or LM Studio for **AI Help / Explain**.
- **Prompt won't save?** Include `{sentence}` in `Custom Full Prompt`.
- **Instant repeat translation?** GSM caches up to 10,000 translations in memory (0 tokens on repeat; AI Help bypasses cache).
