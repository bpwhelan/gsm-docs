---
title: Choosing Your Text Source
sidebar_label: Choosing a Text Source
slug: /getting-text/choosing-a-method
description: A plain-English decision guide for picking between Text Hooking, OCR, Speech Recognition, or external tools for any game.
---

# Choosing Your Text Source

Before you can look up words or mine cards, GSM needs to know what dialogue is currently on screen. Different games work best with different capture methods — here is the quick rule of thumb so you never waste time fiddling with the wrong tool.

## Quick Decision Guide

```mermaid
flowchart TD
    A["What kind of game are you playing?"] --> B{"PC Visual Novel, RPG Maker,\nWine/Proton, or Switch Emulator?"}
    B -- "Yes (Windows or Linux)" --> C["Try Built-In Text Hooking First\n(LunaHook / Textractor / Agent)"]
    B -- "No (Console, Action/3D Game,\nAnti-Cheat, or macOS)" --> D{"Does the game show\non-screen subtitles?"}
    C --> E{"Clean dialogue found?"}
    E -- "Yes!" --> F["🎉 Done! Instant, 100% accurate text"]
    E -- "No / Unsupported engine" --> D
    D -- "Yes" --> G["Use Built-In OCR\n(ScreenAI / OneOCR / MeikiOCR / Lens)"]
    D -- "No (Voice-only / Unsubtitled)" --> H["Try Speech Recognition\n(Windows, Experimental)"]
```

## Comparing Every Method Side by Side

| Method | Accuracy | Setup Effort | Supported Platforms | Best Used For |
|---|---|---|---|---|
| **Built-In Text Hooking** *(LunaHook, Textractor, Agent)* | **100% exact** (reads game memory) | Very low — click **Search for hooks** and pick the dialogue line | Windows, Linux (Wine / Proton) | Visual novels, classic RPGs, Unity/Unreal games with Agent scripts, Switch emulators (Yuzu/Ryujinx forks). |
| **Built-In OCR** *(ScreenAI, OneOCR, MeikiOCR, VOCR, Lens)* | **Very high** (95–99%+) | Low — draw a green box around the dialogue box and click **Start** | Windows, Linux, macOS, Steam Deck | Modern 3D/action games, console games via capture card, hard-subbed videos, games with anti-cheat, macOS games. |
| **Speech Recognition** *(Experimental)* | Good for clear speech | Very low — pick game & click **Start** | Windows only | Unsubtitled cutscenes, voice-only dialogue, podcasts/streams without text. |
| **External WebSocket / Clipboard / HTTP API** | Depends on external tool | Low | All OSes | Power users connecting external Agent, LunaTranslator, Textractor, or custom scripts via `POST /api/text`. |

## Can I Combine Methods?

Yes! A very popular setup for modern Japanese games is:

- **Text Hooking** for main story dialogue (instant, zero typos) + **Manual Menu OCR hotkey** (<KeyCombo keys="Ctrl+Shift+G" />) or **Area Select OCR** (<KeyCombo keys="Ctrl+Shift+O" />) whenever you open an inventory screen, tutorial popup, or world map!
- Or **Auto OCR** for dialogue + **In-Game Overlay** so you can hover any text directly inside the game window without ever alt-tabbing.

:::tip[Built-in duplicate protection]
If both a Text Hook and OCR accidentally send the exact same line within a few seconds, GSM's text intake pipeline correlates them automatically so you don't get flooded with double entries in your log or reading stats.
:::

## Dive Into Your Method

<CardGrid columns={2}>
  <NavCard title="Game Capture: OBS vs. Native Capture" description="Learn how GSM records video & audio for screenshots, replay buffers, and OCR." to="/docs/getting-text/game-capture" icon="camera" />
  <NavCard title="Text Hooking (LunaHook, Textractor & Agent)" description="Zero-setup built-in memory hooking with ScreenAI-assisted HookFinder." to="/docs/features/text-hook" icon="terminal" />
  <NavCard title="OCR (Reading Text From Screen)" description="Offline ScreenAI, OneOCR, MeikiOCR, VOCR, and 5-color capture areas." to="/docs/features/ocr" icon="scan" />
  <NavCard title="Speech Recognition" description="Experimental live speech-to-text straight from Windows game audio." to="/docs/features/windows-speech-recognition" icon="mic" badge="Windows" />
</CardGrid>
