---
title: Quick Start & Your First Card
sidebar_label: Quick Start
slug: /getting-started
description: Install GameSentenceMiner, finish the Setup Wizard, and mine your first voiced Anki card in ~10 minutes.
---

# Quick Start & Your First Card

Install GameSentenceMiner, complete the built-in Setup Wizard, and mine your first Anki card in ~10 minutes.

<VideoTutorial
  placeholder
  title="2-Minute Quick Start: Setup Wizard to First Mined Card"
  duration="~2 min"
  description="Fresh GSM install, 6-step Setup Wizard, Capture Wizard, and mining one card with voice audio and screenshot."
  targetPath="static/media/tutorials/quick-start.mp4"
  shots={[
    "Complete Setup Wizard Steps 1–2 (Languages + Jitendex in Yomitan).",
    "Click '+ Add a game' on Home and pick a running game window.",
    "Finish the 4-step Text Capture Wizard (preview → Texthook or OCR).",
    "Hover a word in the overlay or Home Reading Pane, click '+', and review trimmed audio + screenshot in Card Confirmation."
  ]}
/>

## Before You Start

Install GSM for your OS first:

<CardGrid columns={2}>
  <NavCard title="Windows" description="Signed installer or portable ZIP. Auto-downloads FFmpeg, OneOCR, and portable OBS." to="/docs/getting-started/windows" icon="monitor" badge="Recommended" />
  <NavCard title="Linux" description="AppImage or .deb, FFmpeg setup, Wayland/X11 tips, and Wine/Proton hooking." to="/docs/getting-started/linux" icon="terminal" />
  <NavCard title="macOS" description="Apple Silicon & Intel .dmg (macOS 14.0+ Sonoma), Homebrew FFmpeg, and permissions." to="/docs/getting-started/macos" icon="cpu" />
  <NavCard title="Steam Deck" description="Desktop Mode, Gaming Mode Native Capture (Gamescope), or PC streaming." to="/docs/getting-started/deck" icon="gamepad" />
</CardGrid>

For flashcards, install **Anki** with **AnkiConnect** (code `2055492159`). Skip Anki if you only want dictionary lookups and reading stats.

---

## Walk Through the Built-In Setup Wizard

The **6-step Setup Wizard** opens on first launch (reopen anytime via **Settings → General → Open setup guide**).

<ImageFrame
  src="/img/desktop/setup-wizard-en.png"
  alt="Setup Wizard Step 1: Languages"
  caption="Step 1: choose your app language and learning language."
  badge="Setup Wizard"
/>

<Steps>

### Choose your languages

Select your **App language** (English, 日本語, Українська, 中文, 한국어, or Español) and **Learning language** (default: Japanese). This sets OCR defaults and recommends a starter dictionary.

### Pick a dictionary reader and install a starter dictionary

GSM bundles three popup readers (**Yomitan**, **OwOtan**, and **Hachidori**) — no browser extensions required.

<ImageFrame
  src="/img/desktop/setup-dictionary-en.png"
  alt="Setup Wizard Step 2: Yomitan, OwOtan, Hachidori, and Jitendex install"
  caption="Pick Yomitan, OwOtan, or Hachidori, then one-click install a starter dictionary like Jitendex."
  badge="Setup Wizard"
/>

- **New users**: Keep **Yomitan** and click **Install or enable Jitendex**.
- **Existing Chromium users (Chrome, Edge, Brave, etc.)**: One-click import Yomitan/Hachidori dictionaries later via **Settings → Dictionary** ([Anki & Dictionaries](/docs/getting-started/yomitan-anki)).

### Add your first game

Run your game in windowed or borderless fullscreen mode. On **Home**, click **`+ Add a game`** (top-right) and pick its window.

<ImageFrame
  src="/img/desktop/home-capture-en.png"
  alt="Add a game capture picker with live window thumbnails"
  caption="Pick your game window from live thumbnails in one click."
  badge="Add a Game"
/>

Next, the **Text Capture Wizard** verifies the capture preview and lets you pick a text capture method.

<ImageFrame
  src="/img/guides/capture-wizard.png"
  alt="Text Capture Wizard live preview step"
  caption="The 4-step Text Capture Wizard verifies capture before setting up Texthook or OCR."
  badge="Capture Wizard"
/>

### Start capturing text

Pick a capture method ([Choosing Your Text Source](/docs/getting-text/choosing-a-method)):

- **Visual novels & hookable PC/Wine games**: Open **Texthook / Agent** → **Search for hooks**, advance 1–2 lines, click the clean dialogue hook (auto-saves after 3 lines).
- **Other games (RPGs, console capture cards, unhookable games, macOS)**: Open **OCR**, draw a green box around dialogue, and click **Start Auto OCR**.

Live lines appear in the **Home** Reading Pane.

### Connect Anki (optional, 2 minutes)

With Anki + AnkiConnect running, click **Set up Anki** in the wizard (or **Settings → Mining → Anki → General → Set up recommended Anki cards**).

The **Recommended Card Setup Assistant** downloads and imports **Lapis**, **Kiku**, or **Senren**, maps fields, and creates a matching GSM Yomitan profile — no manual JSON or Handlebars needed.

See [Anki & Dictionary Setup](/docs/getting-started/yomitan-anki) for custom note types.

### Look up a word and mine your first card!

- **In Home**: Hold <KeyCombo keys="Shift" /> and hover any word in the Reading Pane.
- **Over your game**: Toggle **Overlay** (Home left sidebar) and hover in-game text (or use a gamepad).

Click **`+`** in the popup to create a card. GSM adds the spoken voice line and screenshot, then opens Card Confirmation to review or trim before saving.

<ImageFrame
  src="/img/desktop/card-en.png"
  alt="GSM Card Confirmation window with word, sentence, screenshot picker, and audio controls"
  caption="Review the screenshot, trim audio if needed, and click Confirm."
  badge="Card Confirmation"
/>

</Steps>

## What to Explore Next

<CardGrid columns={2}>
  <NavCard title="Anki & Dictionary Setup" description="Lapis, Kiku, and Senren note types, browser dictionary import, and AnkiConnect tips." to="/docs/getting-started/yomitan-anki" icon="book" />
  <NavCard title="In-Game Overlay" description="Push-to-Show, auto-furigana, Jiten Reader highlighting, and Magpie compatibility." to="/docs/features/overlay" icon="layers" />
  <NavCard title="OCR Guide" description="The 5 capture box colors, fastest offline OCR engines, and menu hotkeys." to="/docs/features/ocr" icon="scan" />
  <NavCard title="Troubleshooting & FAQ" description="Verified fixes for blank capture, cut-off audio, and common issues." to="/docs/troubleshooting" icon="help" />
</CardGrid>
