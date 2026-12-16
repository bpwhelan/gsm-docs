---
title: Text Hooking (LunaHook, Textractor & Agent)
sidebar_label: Text Hooking & Agent
slug: /features/text-hook
description: Capture 100% accurate dialogue from memory with built-in LunaHook, Textractor, and Agent — plus external hookers and HTTP /api/text.
---

# Text Hooking (LunaHook, Textractor & Agent)

For visual novels, RPG Maker, many Unity/Unreal PC games, Linux **Wine / Proton**, and Switch emulators, **Text Hooking** reads dialogue directly from memory — **instant text, zero OCR typos, near-zero CPU.**

**LunaHook, Textractor, and Agent (Frida)** are built into **Texthook / Agent** — no external apps required.

:::note[Platform availability]
Works on **Windows** and **Linux (Wine / Proton)**. Unavailable on **macOS** (tab auto-hidden — use [OCR](/docs/features/ocr)).
:::

<ImageFrame
  src="/img/desktop/texthook-tab-en.png"
  alt="GSM Texthook / Agent tab attached to game.exe showing ScreenAI-ranked Detected Hooks and Auto-attach controls"
  caption="GSM attaches to your game, ranks dialogue hooks automatically, and auto-saves after 3 lines."
  badge="Texthook / Agent"
/>

<VideoTutorial
  placeholder
  title="Finding & Saving a Hook in 45 Seconds With Built-In LunaHook"
  duration="~45 sec"
  description="Clicking 'Search for hooks' on a VN, advancing two lines, picking the ScreenAI-matched hook, and auto-saving."
  targetPath="static/media/tutorials/text-hooking.mp4"
  shots={[
    "Open the Texthook / Agent tab while a visual novel is running and captured.",
    "Click 'Search for hooks' and advance two lines in-game.",
    "Select the top 'Likely language match' / ScreenAI-matched hook and show clean Japanese text in Selected Hook Output.",
    "Show the saved hook profile auto-attaching on next start."
  ]}
/>

---

## Choosing a Built-In Hooking Engine

Pick an engine in **Texthook / Agent → Hooking engine**:

| Engine | Best For | How It Works |
|---|---|---|
| **Luna Hook** *(Default)* | Most Japanese VNs & classic PC engines | Broadest compatibility; auto-downloads and verifies 32/64-bit binaries on first use. |
| **Textractor** | Older VNs with a known Textractor H-code | Classic bundled hooker; supports manual H-codes / R-codes. |
| **Agent** *(Built-in Frida)* | Modern games (Unity, Unreal, Switch emulators: Yuzu/Ryujinx/Citron/Eden, scripted games) | Runs community Agent JS scripts natively; **Search scripts** auto-matches Switch Title IDs. |

---

## Quick Walkthrough: Hooking a Game

### Using Luna Hook or Textractor

<Steps>

### Capture your game first

Run and select your game on **Home** so GSM knows its PID and architecture (`x86` / `x64`).

### Click Search for hooks

With **Luna Hook** (or **Textractor**) selected in **Texthook / Agent**, click **Search for hooks** (bottom-left).

### Advance 2–3 lines in the game

Hooks appear in **Detected Hooks**:
- Auto-ranked by readability (`Likely language match`, `Readable text`); noisy hooks collapse under **Show likely noise**.
- **ScreenAI HookFinder**: Checks your screen before you pick a hook, badges matches (`Near exact match`, `Near match with a filter change`), and can auto-apply cleanup filters on click.

### Click the clean dialogue hook

Check **Selected Hook Output**. After **3 different lines**, GSM **auto-saves the hook profile** (or click **Save Hook** now). Enable **Auto-attach saved hook on next start** for zero-click reattachment.

</Steps>

### Using Built-In Agent (Frida Scripts)

1. Set **Hooking engine** to **Agent**.
2. Click **Search scripts** to pick your game's script (auto-downloads the Agent repo and detects Switch Title IDs).
3. Click **Start** — downloads/verifies Frida once, attaches (retrying up to 20s for slow-loading Unity games), and streams dialogue.
4. On Windows, **Keep Agent running when GSM closes** (default on) lets GSM reconnect after restart without restarting the game. Click **Show Script UI** if the script adds controls.

---

## Useful Timing & Filter Options

Adjust under **Output & timing** (left sidebar):

- **Manual hook code (H/R-code)**: Paste a code (e.g. `HB4@0`) at the top and click **Attach manual hook**.
- **Text Revision Window (`100 ms` default)**: Waits briefly for character-by-character output. Keep **Automatically shorten the revision window** on to auto-adapt, or raise manually (`250–500 ms`) if lines split.
- **Maximum incoming text length (`3,000` chars default)**: Blocks noisy script dumps. *(GSM also auto-drops memory dumps over 10,000 UTF-16 units or >10 pairs of `「」`.)*
- **Garbled text or repeated letters (`AAABBBCCC`)**: Enable **Remove Repeated Characters** or add a regex filter in [Text Processing](/docs/features/text-processing).

---

## Linux (Wine / Proton) Text Hooking

Built-in **LunaHook, Textractor, and Agent** work on Linux Wine/Proton games:

- Inspects `/proc` for the Windows `.exe`, Wine prefix, and 32/64-bit architecture.
- If undetected, pick the `.exe` from **Home**'s game menu.
- **Flatpak note**: Strict Flatpak sandboxes (Steam/Lutris) can block process inspection; native Steam/Lutris/Bottles works best.

---

## Connecting External Tools, Clipboard, or Custom Scripts

Three external text intake options:

### 1. External WebSocket Hookers

Enabled by default in **Settings → Mining → General** (`WebSocket Input`). Standard ports listened automatically:

| External Tool | Default WebSocket URI |
|---|---|
| **External Agent** | `localhost:9001` |
| **Textractor (`textractor_websocket`)** | `localhost:6677` |
| **LunaTranslator** | `localhost:2333` *(auto-handles `/api/ws/text/origin`)* |

Add custom `ws://` / `wss://` endpoints in **General → WebSocket Sources**.

### 2. Clipboard Monitoring

Enable **Clipboard** in **Settings → Mining → General** if a game or tool copies dialogue to the clipboard.

:::warning[Why did clipboard intake stop working?]
GSM **auto-pauses clipboard monitoring** whenever built-in OCR, Text Hooking, or an external WebSocket is active so copied URLs/chats don't pollute your log. To run both, enable **Allow Both Clipboard and WebSocket** in General settings.
:::

### 3. Local HTTP API (`POST /api/text`)

Send one line per request to GSM's unified port (default **`7275`**):

```bash
curl -H "Content-Type: application/json" \
  --data-binary '{"text":"本を読む。"}' \
  http://127.0.0.1:7275/api/text
```

- Accepts `Content-Type: text/plain` or JSON `{"sentence": "..."}` (max 1 MiB).
- Loopback-only (`127.0.0.1`); browser `Origin` headers return `403`.
- Returns `200` (`accepted` / `duplicate`), `422` (`rejected`), or `503` (`backpressured`).

---

## Quick Troubleshooting

- **"Hook already attached" banner**: Another tool or crashed hooker injected `LunaHook` or `texthook.dll`. Save, restart the game, and reattach from GSM.
- **Game runs as Administrator**: Click GSM's **Restart GSM as administrator** prompt on Windows.
- **Engine updates**: Under **Texthook / Agent → Tools**, auto-update LunaHook & Textractor, pin/downgrade versions, or click **Repair / reinstall** if antivirus quarantined a DLL.
