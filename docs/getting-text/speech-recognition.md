---
title: Speech Recognition
sidebar_label: Speech Recognition
slug: /features/windows-speech-recognition
description: Experimental Windows-only live speech-to-text from game audio for unsubtitled cutscenes, voice-only dialogue, and streams.
---

# Speech Recognition (Experimental · Windows)

Playing a game with voiced dialogue that has **no subtitles**, watching an unsubtitled cutscene, or listening to game audio where neither hooking nor OCR applies? GSM's **Speech Recognition** tab listens directly to your captured game's audio and transcribes speech live into GSM!

Everything it transcribes flows through the exact same pipeline as OCR and Text Hooking — meaning it gets cleaned by **Text Processing**, shows up in your **Home Reading Pane**, **Text Feed**, and **Overlay**, counts toward your **Stats**, and can be mined into **Anki cards** with original game audio and screenshots.

:::info[Availability & Tab Visibility]
- **Windows only** (uses Windows 10 2004+ / Windows 11 per-process audio loopback, so it listens strictly to your game's process and ignores Discord, music, or system sounds).
- Visible by default on Windows. If you don't see the **Speech Recognition** tab, enable it under **Settings → Desktop → General → Tabs & windows**.
:::

<ImageFrame
  src="/img/desktop/speech-tab-en.png"
  alt="GSM Speech Recognition tab showing Embedded speech backend, Japanese language selector, and Start Speech Recognition button"
  caption="Speech Recognition transcribes spoken audio straight from the active game process into GSM."
  badge="Windows · Experimental"
/>

---

## How to Use It

<Steps>

### Select your game

Make sure your game is running and selected in GSM (so GSM can locate its Windows process ID for isolated audio capture).

### Pick your backend and language

Open the **Speech Recognition** tab and configure:

- **Recognition backend**:
  - **Embedded speech *(Recommended)*** — Powered by Microsoft's offline Embedded Speech engine (the same local runtime used by Windows Live Captions). On first start, GSM automatically downloads the model pack (**~358 MB download, ~492 MB unpacked**) and caches it offline for future sessions.
  - **Windows SAPI** — Experimental fallback using Windows' legacy desktop dictation API. *(Note: SAPI fails or gives poor accuracy on many modern Windows 10/11 builds — stick with Embedded speech unless testing.)*
- **Recognition language**: **Japanese** (default) or **English**.

### Click Start Speech Recognition

Play your game! Interim captions appear while a character is speaking (`Listening…`), and finalized sentences stream straight into GSM's text feed.

</Steps>

---

## Good Things to Know

- **Settings are saved per game (scene)**: Changing backend or language saves for the active game without affecting your other games.
- **Stops automatically on scene switches**: When you switch to a different game/OBS scene, Speech Recognition stops cleanly so it doesn't stay attached to the wrong process. Click **Start Speech Recognition** again when you're ready for the new game.
- **Switching windows won't interrupt it**: Because it locks onto your game's process ID (not whichever window currently has focus), alt-tabbing to Anki or your browser won't redirect audio capture.
- **Advanced overrides**: Under the **Advanced** sub-view on the Speech Recognition tab, power users can point to a custom **Model path**, **Runtime path**, or **Embedded Speech license file**.
- **Accuracy expectations**: Live speech recognition works best on clear spoken dialogue with light background music. Heavy sound effects, overlapping voices, or loud BGM can cause misheard words — treat it as a super helpful listening aid and verify unfamiliar words in the dictionary before mining!
