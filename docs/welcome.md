---
title: Welcome to GameSentenceMiner
sidebar_label: Welcome
slug: /overview
description: Overview of GameSentenceMiner — what it does, how it works, and where to start.
---

# Welcome to GameSentenceMiner

**GameSentenceMiner (GSM)** sits between your game and Anki for in-game word lookups, voiced flashcards with screenshots, and immersion tracking — no alt-tabbing or manual clip recording.

**GSM is now a self-contained native desktop app.** No Python environment or terminal setup: OCR, text hookers, popup dictionaries, and a reading feed are built in.

<ImageFrame
  src="/img/desktop/home-en.png"
  alt="GameSentenceMiner Home screen with reading feed, game switcher, overlay controls, and status bar"
  caption="Home keeps your live reading feed, game launcher, overlay toggle, and status bar in one window."
  badge="Desktop App"
/>

## How GSM Works (The 30-Second Version)

Every session follows one loop:

```mermaid
flowchart LR
    A["Your Game"] --> B["Capture Dialogue\nHook · OCR · Speech"]
    B --> C["Look Up Words\nOverlay · Home Feed"]
    C --> D["Create Anki Card\nYomitan · OwOtan · Hachidori"]
    D --> E["Auto-Enhanced Card\nAudio · Screenshot · AI"]
    B --> F["Immersion Stats\nSpeed · Kanji · Goals"]
```

1. **Play normally** while GSM records a rolling video/audio replay buffer (OBS Studio or experimental built-in Native Capture).
2. **Capture dialogue** via built-in text hookers (game memory), built-in offline OCR (screen), or Windows Speech Recognition (spoken audio).
3. **Look up words** over the game via the transparent In-Game Overlay (mouse or controller), or in GSM's Home Reading Pane.
4. **Mine to Anki** — GSM detects the new card, trims the voice line with Voice Activity Detection, grabs a screenshot (or animated AVIF), optionally adds an AI translation, and updates the card.

<VideoTutorial
  title="GameSentenceMiner in Action (Game Mining)"
  src="/img/game_example.mp4"
  autoPlay
  loop
  caption="Real-time OCR, in-game lookup, and automatic audio/screenshot Anki card enhancement."
/>

## What's Built Right Into GSM?

<CardGrid columns={2}>
  <NavCard
    title="Automatic Anki Cards"
    description="FireRedVAD & Silero voice trimming, static/animated AVIF screenshots, immediate or after-session review, and Repeat Encounters."
    to="/docs/features/anki-enhancement"
    icon="zap"
  />
  <NavCard
    title="Built-In OCR & Text Hooking"
    description="Offline ScreenAI, OneOCR, MeikiOCR, and VOCR; built-in LunaHook, Textractor, Agent, and automatic HookFinder."
    to="/docs/getting-text/choosing-a-method"
    icon="scan"
  />
  <NavCard
    title="In-Game Overlay & Gamepad Mode"
    description="Yomitan, OwOtan, and Hachidori popups, Jiten Reader highlighting, auto-furigana/pinyin, and full controller navigation."
    to="/docs/features/overlay"
    icon="layers"
  />
  <NavCard
    title="AI Translations & Explanations"
    description="Gemini, Groq, OpenAI, OpenRouter, Ollama, LM Studio, or DeepL translations and on-demand grammar & nuance breakdowns."
    to="/docs/features/ai-features"
    icon="bot"
  />
  <NavCard
    title="Stats, Library & Sync"
    description="Desktop & web dashboards, 24 Kanji Grids, daily goals, Jiten/VNDB/AniList/IGDB metadata, and Kechimochi/Tadoku sync."
    to="/docs/features/stats-and-library"
    icon="sparkles"
  />
  <NavCard
    title="Zero-Click Automation"
    description="Auto scene switching, per-game OCR & overlay auto-start, Game Launcher (Steam/Yuzu/Locale Emulator), and experimental Game Pausing."
    to="/docs/features/autolauncher"
    icon="sliders"
  />
</CardGrid>

## Do I Need Everything on Day One?

**No.** Start with reading + lookups or OCR + Anki, and enable other features anytime:

| Goal | Minimum needed |
|---|---|
| **Read with popup dictionaries** | GSM + game (no Anki or API keys) |
| **Mine voiced cards with screenshots** | GSM + Anki (AnkiConnect) + game |
| **AI translations & breakdowns** | Free or paid API key (Gemini, Groq, OpenAI, or local Ollama/LM Studio) |
| **Reading speed, Kanji & goals** | Built in — nothing extra to install |

## Platform Support at a Glance

| Platform | Support | Key Notes |
|---|---|---|
| **Windows (x64)** | Full (Recommended) | Auto-downloads FFmpeg, OneOCR, portable OBS. All features, including Speech Recognition and Game Background Hooks. |
| **Linux (x64)** | Full desktop + Wine/Proton hooking | AppImage or `.deb`; install FFmpeg separately. Native Capture (X11/Wayland/PipeWire), OBS, OCR, Overlay, Wine/Proton hooking. |
| **Steam Deck** | Desktop, Gaming Mode, or PC Streaming | Native Desktop Mode, Gaming Mode Native Capture (Gamescope), or PC streaming; GSM Remote (not released yet). |
| **macOS (14.0+ Sonoma)** | Reading, OCR, Overlay, Mining & Stats | Apple Silicon & Intel `.dmg`; FFmpeg via Homebrew. No Text Hooking or Speech Recognition tabs. |

## Where Should I Go Next?

<CardGrid columns={2}>
  <NavCard
    title="Quick Start & Your First Card"
    description="Install GSM, complete the 6-step Setup Wizard, and mine your first voiced card in ~10 minutes."
    to="/docs/getting-started"
    icon="download"
    badge="Start Here"
  />
  <NavCard
    title="Migrating From Older GSM?"
    description="Upgrading from the Python/Electron version or need legacy docs? See what changed and where features moved."
    to="/docs/guides/plugins"
    icon="refresh"
  />
</CardGrid>

:::tip[Need help from real humans?]
Join the [GameSentenceMiner Discord](https://discord.gg/yP8Qse6bb8) for help, game-specific tips, and release updates, or check [Troubleshooting & FAQ](/docs/troubleshooting) for verified fixes.
:::
