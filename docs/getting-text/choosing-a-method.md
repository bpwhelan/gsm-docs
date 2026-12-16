---
title: Choosing Your Text Source
sidebar_label: Choosing a Text Source
slug: /getting-text/choosing-a-method
description: Quick decision guide for picking Text Hooking, OCR, Speech Recognition, or external tools.
---

# Choosing Your Text Source

Pick the best way to send game dialogue to GSM for word lookups and card mining.

## Quick Decision Guide

```mermaid
flowchart TD
    A["Pick your game"] --> B{"VN, RPG Maker, Wine/Proton,\nor Switch emulator?"}
    B -- "Yes (Win / Linux)" --> C["Try Built-In Text Hooking\nLunaHook · Textractor · Agent"]
    B -- "No (3D, Console, macOS)" --> D{"On-screen subtitles\nor text boxes?"}
    C --> E{"Clean text?"}
    E -- "Yes" --> F["Done — instant, 100% accurate"]
    E -- "No" --> D
    D -- "Yes" --> G["Use Built-In OCR\nScreenAI · OneOCR · Meiki · Lens"]
    D -- "Voice only" --> H["Try Speech Recognition\nWindows · Experimental"]
```

## Comparing Every Method Side by Side

| Method | Accuracy | Setup Effort | Supported Platforms | Best Used For |
|---|---|---|---|---|
| **Built-In Text Hooking** *(LunaHook, Textractor, Agent)* | **100% exact** (game memory) | Very low — click **Search for hooks**, pick the line | Windows, Linux (Wine / Proton) | VNs, classic RPGs, Unity/Unreal (Agent scripts), Switch emulators (Yuzu/Ryujinx forks). |
| **Built-In OCR** *(ScreenAI, OneOCR, MeikiOCR, VOCR, Lens)* | **Very high** (95–99%+) | Low — draw a green box, click **Start** | Windows, Linux, macOS, Steam Deck | 3D/action, console capture cards, hard-subbed video, anti-cheat, macOS. |
| **Speech Recognition** *(Experimental)* | Good for clear speech | Very low — pick game, click **Start** | Windows only | Unsubtitled cutscenes, voice-only dialogue, textless podcasts/streams. |
| **External WebSocket / Clipboard / HTTP API** | Tool-dependent | Low | All OSes | External Agent, LunaTranslator, Textractor, or custom `POST /api/text` scripts. |

## Can I Combine Methods?

Yes — two common setups:

- **Text Hooking** for dialogue (instant, zero typos) + **Menu OCR** (<KeyCombo keys="Ctrl+Shift+G" />) or **Area Select** (<KeyCombo keys="Ctrl+Shift+O" />) for inventory, tutorials, and maps.
- **Auto OCR** + **In-Game Overlay** for in-game hover lookups without alt-tabbing.

:::tip[Built-in duplicate protection]
If a Text Hook and OCR send the same line within seconds, GSM correlates them automatically so logs and reading stats aren't double-counted.
:::

## Dive Into Your Method

<CardGrid columns={2}>
  <NavCard title="Game Capture: OBS vs. Native Capture" description="Video & audio capture for screenshots, replay buffers, and OCR." to="/docs/getting-text/game-capture" icon="camera" />
  <NavCard title="Text Hooking (LunaHook, Textractor & Agent)" description="Built-in memory hooking with ScreenAI HookFinder." to="/docs/features/text-hook" icon="terminal" />
  <NavCard title="OCR (Reading Text From Screen)" description="Offline ScreenAI, OneOCR, MeikiOCR, VOCR, and 5-color areas." to="/docs/features/ocr" icon="scan" />
  <NavCard title="Speech Recognition" description="Experimental live speech-to-text from Windows game audio." to="/docs/features/windows-speech-recognition" icon="mic" badge="Windows" />
</CardGrid>
