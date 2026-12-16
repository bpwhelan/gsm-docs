---
title: Quick Start & Your First Card
sidebar_label: Quick Start
slug: /getting-started
description: Go from fresh download to looking up words and mining your first voiced Anki card in about 10 minutes.
---

# Quick Start & Your First Card

You do not need to read every page of this documentation before playing. Follow this short walkthrough to install GameSentenceMiner, finish the built-in Setup Wizard, and mine your very first Anki card.

<VideoTutorial
  placeholder
  title="2-Minute Quick Start: Setup Wizard to First Mined Card"
  duration="~2 min"
  description="A quick screen-capture walkthrough showing a fresh install of GSM, clicking through the 6-step Setup Wizard, picking a game window, running the Capture Wizard, and mining one card with voice audio and a screenshot."
  targetPath="static/media/tutorials/quick-start.mp4"
  shots={[
    "Launch GSM fresh and complete Steps 1–2 of the Setup Wizard (Languages + installing Jitendex in Yomitan).",
    "Click '+ Add a game' on Home and select a running game window.",
    "Complete the 4-step Text Capture Wizard (confirm preview → pick Texthook or OCR).",
    "Hover a word in the overlay or Home Reading Pane, click '+' to create an Anki card, and show the confirmation window with trimmed audio + screenshot."
  ]}
/>

## Before You Start

Install GSM for your operating system first — each guide is short and tells you the exact prerequisites for your OS:

<CardGrid columns={2}>
  <NavCard title="Windows" description="Signed installer or portable ZIP. Auto-downloads FFmpeg, OneOCR, and portable OBS." to="/docs/getting-started/windows" icon="monitor" badge="Recommended" />
  <NavCard title="Linux" description="AppImage or .deb package, FFmpeg setup, Wayland/X11 tips, and Wine/Proton hooking." to="/docs/getting-started/linux" icon="terminal" />
  <NavCard title="macOS" description="Apple Silicon & Intel .dmg (macOS 14.0+ Sonoma), Homebrew FFmpeg, and permissions." to="/docs/getting-started/macos" icon="cpu" />
  <NavCard title="Steam Deck" description="Native Desktop Mode, Gaming Mode Native Capture (Gamescope), or PC streaming." to="/docs/getting-started/deck" icon="gamepad" />
</CardGrid>

If you want to create flashcards, make sure **Anki** is installed with the **AnkiConnect** add-on (code `2055492159`). If you only want dictionary lookups and reading stats for now, you can skip Anki and connect it later.

---

## Walk Through the Built-In Setup Wizard

The first time you open GSM, the **6-step Setup Wizard** opens automatically. (You can reopen it anytime later under **Settings → General → Open setup guide**.)

<ImageFrame
  src="/img/desktop/setup-wizard-en.png"
  alt="GameSentenceMiner first-run Setup Wizard showing Step 1: Languages"
  caption="Step 1 of the Setup Wizard: choose your menu language and the language you are learning."
  badge="Setup Wizard"
/>

<Steps>

### Choose your languages

Pick your **App language** (English, 日本語, Українська, 中文, 한국어, or Español) and your **Learning language** (default: Japanese). Your learning language configures sensible OCR defaults and recommends a starter dictionary.

### Pick a dictionary reader and install a starter dictionary

GSM includes three built-in popup dictionary readers (**Yomitan**, **OwOtan**, and **Hachidori**) so you never have to fight with browser extensions to look up words in-game.

<ImageFrame
  src="/img/desktop/setup-dictionary-en.png"
  alt="Setup Wizard Step 2 showing Yomitan, OwOtan, and Hachidori reader choices and one-click Jitendex installation"
  caption="Pick Yomitan (most familiar), OwOtan, or Hachidori, then click once to install a starter dictionary like Jitendex."
  badge="Setup Wizard"
/>

- If you are new, stick with **Yomitan** and click **Install or enable Jitendex**.
- If you already have Yomitan or Hachidori configured in Chrome, Edge, Brave, or another Chromium browser, you can import your existing dictionaries in one click later from **Settings → Dictionary** (see [Anki & Dictionaries](/docs/getting-started/yomitan-anki)).

### Add your first game

Launch a game in windowed or borderless fullscreen mode. On GSM's **Home** tab, click **`+ Add a game`** in the top-right corner and select your game window from the visual picker.

<ImageFrame
  src="/img/desktop/home-capture-en.png"
  alt="Add a game capture picker showing live thumbnails of recently focused windows"
  caption="GSM shows live thumbnails of open windows so you can pick the right game in one click."
  badge="Add a Game"
/>

Right after adding a game, the **Text Capture Wizard** walks you through verifying the game preview and choosing how GSM should read dialogue from that game.

<ImageFrame
  src="/img/guides/capture-wizard.png"
  alt="Text Capture Wizard confirming live game capture preview before choosing Texthook or OCR"
  caption="The 4-step Text Capture Wizard checks that your game is captured cleanly before setting up Texthook or OCR."
  badge="Capture Wizard"
/>

### Start capturing text

You have two main ways to get dialogue into GSM (see [Choosing Your Text Source](/docs/getting-text/choosing-a-method) if you're unsure):

- **Visual novels & hookable PC/Wine games**: Open the **Texthook / Agent** tab and click **Search for hooks**. Advance one or two lines in your game, click the hook showing clean dialogue, and GSM auto-saves it after 3 lines.
- **Any other game (RPGs, console capture cards, unhookable games, macOS)**: Open the **OCR** tab, draw a green box around the dialogue area, and click **Start Auto OCR**.

As soon as text flows in, you will see live lines appear in the **Home** tab's Reading Pane!

### Connect Anki (optional, 2 minutes)

If Anki is running with AnkiConnect installed, click **Set up Anki** inside the Setup Wizard (or go to **Settings → Mining → Anki → General → Set up recommended Anki cards**).

GSM's built-in **Recommended Card Setup Assistant** can download and import a great community note type (**Lapis**, **Kiku**, or **Senren**), map every field automatically, and create a matching Yomitan profile inside GSM — all without manually copying JSON or Handlebars templates.

See [Anki & Dictionary Setup](/docs/getting-started/yomitan-anki) for full details or custom note types.

### Look up a word and mine your first card!

You can look up words in two places:

- **Right inside GSM's Home tab**: Hold <KeyCombo keys="Shift" /> and hover your mouse over any word in the Reading Pane.
- **Directly over your game**: Toggle **Overlay** on from the left sidebar on Home, then hover over text in your game (or use a gamepad!).

Click the **`+`** button in the dictionary popup to add a word to Anki. Within a second or two, GSM enhances the card with the exact spoken audio line and a screenshot of the game — and pops open the Card Confirmation window so you can review or tweak it before saving.

<ImageFrame
  src="/img/desktop/card-en.png"
  alt="GSM Card Confirmation window showing the mined word, sentence, screenshot picker, and audio controls"
  caption="Review your screenshot, trim audio if needed, and click Confirm — your Anki card is ready."
  badge="Card Confirmation"
/>

</Steps>

## What to Explore Next

Once your first card is in Anki, you are already up and running! When you want to fine-tune your experience, check out:

<CardGrid columns={2}>
  <NavCard title="Anki & Dictionary Setup" description="Recommended note types (Lapis, Kiku, Senren), importing browser dictionaries, and AnkiConnect tips." to="/docs/getting-started/yomitan-anki" icon="book" />
  <NavCard title="In-Game Overlay" description="Set up Push-to-Show, auto-furigana, Jiten Reader highlighting, and Magpie compatibility." to="/docs/features/overlay" icon="layers" />
  <NavCard title="OCR Guide" description="Learn the 5 capture box colors, pick the fastest offline OCR engine, and set up menu hotkeys." to="/docs/features/ocr" icon="scan" />
  <NavCard title="Troubleshooting & FAQ" description="Something look blank or audio cut off? Jump straight to verified fixes." to="/docs/troubleshooting" icon="help" />
</CardGrid>
