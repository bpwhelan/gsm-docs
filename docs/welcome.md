---
title: Welcome to GameSentenceMiner
sidebar_label: Welcome
slug: /overview
description: Plain-English introduction to GameSentenceMiner — what it does, how the pieces fit together, and where to begin.
---

# Welcome to GameSentenceMiner

**GameSentenceMiner (GSM)** turns any video game into a comfortable language-learning tool. It sits quietly between your game and Anki so you can look up words on the fly, turn sentences into flashcards with exact voice audio and screenshots, and track your immersion progress — without constantly alt-tabbing or manually recording clips.

If you used older versions of GSM, you will notice a huge change: **GSM is now a self-contained native desktop app.** There is no Python environment to install, no terminal setup, and most of the tools you used to juggle separately (OCR, text hookers, popup dictionaries, and a reading feed) are now built right in.

<ImageFrame
  src="/img/desktop/home-en.png"
  alt="GameSentenceMiner Home screen showing the live reading feed, game switcher, overlay controls, and connection status bar"
  caption="GSM's Home workspace keeps your live dialogue feed, game launcher, overlay toggle, and connection indicators in one window."
  badge="Desktop App"
/>

## How GSM Works (The 30-Second Version)

You do not need to memorize technical details to use GSM. Every session follows the same simple loop:

```mermaid
flowchart LR
    A["🎮 Your Game"] --> B["📝 Capture Dialogue\n(Text Hook, OCR, or Speech)"]
    B --> C["🔍 Look Up Words\n(In-Game Overlay or Home Feed)"]
    C --> D["🗂️ Create Anki Card\n(Yomitan, OwOtan, Hachidori, or JL)"]
    D --> E["✨ GSM Auto-Enhances\n(Voice Audio + Screenshot + AI)"]
    B --> F["📊 Immersion Stats\n(Chars, Speed, Kanji, Goals)"]
```

1. **You play your game** normally while GSM records a rolling video and audio replay buffer in the background (using OBS Studio or GSM's experimental built-in Native Capture).
2. **Dialogue flows into GSM** automatically — either straight from game memory using built-in text hookers, by reading the screen with built-in offline OCR, or even from spoken audio via Windows Speech Recognition.
3. **You look up unknown words** right over the game using the transparent In-Game Overlay (with mouse or controller), or in GSM's built-in Home Reading Pane.
4. **When you mine a word to Anki**, GSM notices the new card, trims the exact spoken voice line from the replay buffer using Voice Activity Detection, grabs a screenshot (or animated AVIF), optionally adds an AI translation, and updates the card automatically.

<VideoTutorial
  title="GameSentenceMiner in Action (Game Mining)"
  src="/img/game_example.mp4"
  autoPlay
  loop
  caption="Real-time OCR, in-game dictionary lookup, and automatic Anki card enhancement with audio and screenshot."
/>

## What's Built Right Into GSM?

<CardGrid columns={2}>
  <NavCard
    title="Automatic Anki Cards"
    description="Voice trimming with FireRedVAD & Silero, static or animated AVIF screenshots, immediate or after-session review, and Repeat Encounters."
    to="/docs/features/anki-enhancement"
    icon="zap"
  />
  <NavCard
    title="Built-In OCR & Text Hooking"
    description="Offline ScreenAI, OneOCR, MeikiOCR, and VOCR alongside built-in LunaHook, Textractor, and Agent with automatic HookFinder."
    to="/docs/getting-text/choosing-a-method"
    icon="scan"
  />
  <NavCard
    title="In-Game Overlay & Gamepad Mode"
    description="Yomitan, OwOtan, and Hachidori popups right over your game, Jiten Reader highlighting, auto-furigana/pinyin, and full controller navigation."
    to="/docs/features/overlay"
    icon="layers"
  />
  <NavCard
    title="AI Translations & Explanations"
    description="Use Gemini, Groq, OpenAI, OpenRouter, Ollama, LM Studio, or DeepL for translations and on-demand grammar & nuance breakdowns."
    to="/docs/features/ai-features"
    icon="bot"
  />
  <NavCard
    title="Stats, Library & Sync"
    description="Desktop & web dashboards, 24 Kanji Grids, daily goals, game metadata from Jiten/VNDB/AniList/IGDB, plus Kechimochi & Tadoku sync."
    to="/docs/features/stats-and-library"
    icon="sparkles"
  />
  <NavCard
    title="Zero-Click Automation"
    description="Automatic scene switching, per-game OCR & overlay auto-start, Game Launcher (Steam/Yuzu/Locale Emulator), and experimental Game Pausing."
    to="/docs/features/autolauncher"
    icon="sliders"
  />
</CardGrid>

## Do I Need Everything on Day One?

**No!** Many learners start with just reading + dictionary lookups (no Anki at all), or with just OCR + Anki cards (no AI or stats sync). You can turn features on as you want them:

| What you want to do | Minimum you need |
|---|---|
| **Just read games with popup dictionaries** | GSM + a game (no Anki, no API keys) |
| **Mine Anki cards with audio & screenshots** | GSM + Anki (with AnkiConnect) + a game |
| **Add AI translations & sentence breakdowns** | Add a free or paid API key (Gemini, Groq, OpenAI, or local Ollama/LM Studio) |
| **Track reading speed, Kanji & goals** | Built in automatically — nothing extra to install |

## Platform Support at a Glance

| Platform | Support Level | Key Notes |
|---|---|---|
| **Windows (x64)** | Full support (Recommended) | Auto-downloads FFmpeg, OneOCR, and portable OBS. Supports every feature including Speech Recognition and Game Background Hooks. |
| **Linux (x64)** | Full desktop + Wine/Proton hooking | AppImage or `.deb`. Install FFmpeg separately. Supports Native Capture (X11/Wayland/PipeWire), OBS, OCR, Overlay, and Wine/Proton text hooking. |
| **Steam Deck** | Desktop Mode, Gaming Mode, or Remote | Run natively in Desktop Mode, capture in Gaming Mode via Native Capture (Gamescope), or connect to a desktop PC with GSM Remote / streaming. |
| **macOS (14.0+ Sonoma)** | Reading, OCR, Overlay, Mining & Stats | Apple Silicon & Intel `.dmg`. Install FFmpeg via Homebrew. Text Hooking and Speech Recognition tabs are not available on macOS. |

## Where Should I Go Next?

<CardGrid columns={2}>
  <NavCard
    title="Quick Start & Your First Card"
    description="Install GSM, walk through the 6-step Setup Wizard, and mine your first fully voiced card in about 10 minutes."
    to="/docs/getting-started"
    icon="download"
    badge="Start Here"
  />
  <NavCard
    title="Migrating From Older GSM?"
    description="Coming from the older Python/Electron version or looking for legacy docs? See what changed and where everything moved."
    to="/docs/guides/plugins"
    icon="refresh"
  />
</CardGrid>

:::tip[Need help from real humans?]
Join the [GameSentenceMiner Discord](https://discord.gg/yP8Qse6bb8) for friendly help, game-specific setup tips, and release updates. You can also check [Troubleshooting & FAQ](/docs/troubleshooting) for verified fixes to common issues.
:::
