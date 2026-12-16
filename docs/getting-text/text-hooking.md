---
title: Text Hooking (LunaHook, Textractor & Agent)
sidebar_label: Text Hooking & Agent
slug: /features/text-hook
description: Capture 100% accurate game dialogue directly from memory using GSM's built-in LunaHook, Textractor, and Agent — plus external hookers and HTTP /api/text.
---

# Text Hooking (LunaHook, Textractor & Agent)

For visual novels, RPG Maker games, many Unity/Unreal PC games, Linux **Wine / Proton** games, and Switch emulators, **Text Hooking** reads dialogue straight from the game's memory. That means **instant text, zero OCR typos, and virtually zero CPU usage.**

GSM includes **LunaHook, Textractor, and Agent (Frida) built right in** under the **Texthook / Agent** tab — no separate downloads or external apps required!

:::note[Platform availability]
Built-in Text Hooking works on **Windows** and **Linux (Wine / Proton)**. It is not available on **macOS** (the tab is hidden automatically — use [OCR](/docs/features/ocr) instead).
:::

<ImageFrame
  src="/img/desktop/texthook-tab-en.png"
  alt="GSM Texthook / Agent tab attached to game.exe showing ScreenAI-ranked Detected Hooks and Auto-attach controls"
  caption="GSM attaches directly to your captured game, ranks readable dialogue hooks automatically, and remembers your choice after 3 lines."
  badge="Texthook / Agent"
/>

<VideoTutorial
  placeholder
  title="Finding & Saving a Hook in 45 Seconds With Built-In LunaHook"
  duration="~45 sec"
  description="Shows clicking 'Search for hooks' on a visual novel, advancing two lines, picking the ScreenAI-matched dialogue hook, and seeing it auto-save for future sessions."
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

Open the **Texthook / Agent** tab and choose an engine from the **Hooking engine** dropdown:

| Engine | Best For | How It Works |
|---|---|---|
| **Luna Hook** *(Default)* | Most Japanese visual novels & classic PC engines | Broadest built-in engine compatibility; automatically downloads and verifies matched 32-bit/64-bit binaries on first use. |
| **Textractor** | Older VNs where you have a specific Textractor H-code | Classic hooker engine bundled alongside LunaHook; supports manual H-codes / R-codes. |
| **Agent** *(Built-in Frida)* | Modern games (Unity, Unreal, Switch emulators like Yuzu/Ryujinx/Citron/Eden, scripted games) | Runs official community Agent JavaScript scripts natively inside GSM — includes a built-in **Search scripts** picker (even matches Switch Title IDs automatically!). |

---

## Quick Walkthrough: Hooking a Game

### Using Luna Hook or Textractor

<Steps>

### Capture your game first

Make sure your game is running and selected on GSM's **Home** tab so GSM knows its process ID and architecture (`x86` or `x64`).

### Click Search for hooks

On the **Texthook / Agent** tab, make sure **Luna Hook** (or **Textractor**) is selected and click **Search for hooks** in the bottom-left corner.

### Advance 2–3 lines in the game

Detected hooks populate in **Detected Hooks** on the left:
- GSM automatically **ranks hooks by readability** in your learning language (`Likely language match`, `Readable text`) and hides noisy system hooks under **Show likely noise**.
- **ScreenAI HookFinder**: While you haven't picked a hook yet, GSM also peeks at your game screen with ScreenAI and badges whichever hook matches the actual on-screen dialogue (`Near exact match`, `Near match with a filter change`) — and can automatically apply suggested cleanup filters when you click it!

### Click the clean dialogue hook

Watch **Selected Hook Output** on the right to verify the text looks right. After **3 different lines** pass through your chosen hook, GSM **auto-saves the hook profile** for this game (or click **Save Hook** immediately). With **Auto-attach saved hook on next start** checked, future sessions attach with zero clicks!

</Steps>

### Using Built-In Agent (Frida Scripts)

1. Change **Hooking engine** to **Agent**.
2. Click **Search scripts** to find the community script for your game (GSM auto-downloads the managed Agent scripts repository if you don't have it yet, and detects Switch Title IDs automatically for emulator games).
3. Click **Start** — GSM downloads and verifies the Frida runtime once on first use, attaches cleanly (automatically retrying up to 20 seconds for Unity games that finish loading late), and streams dialogue immediately.
4. On Windows, **Keep Agent running when GSM closes** is enabled by default so restarting GSM reconnects smoothly without restarting your game. If a script offers its own controls, click **Show Script UI**.

---

## Useful Timing & Filter Options

Open **Output & timing** in the left sidebar of the Texthook tab if a game's text behaves strangely:

- **Manual hook code (H/R-code)**: If you found a community hook code online (like `HB4@0`), paste it at the top and click **Attach manual hook**.
- **Text Revision Window (`100 ms` default)**: Some games send dialogue one character at a time. GSM waits briefly for the line to finish before forwarding it. Keep **Automatically shorten the revision window** enabled so GSM adapts to your game's speed automatically; increase the window manually (e.g., `250–500 ms`) if lines still split in half.
- **Maximum incoming text length (`3,000` chars default)**: Protects your log if a noisy hook dumps an entire game script. *(Note: GSM also automatically drops extreme memory-dump floods over 10,000 UTF-16 units or more than 10 pairs of `「」` quotes.)*
- **Text looks garbled or has repeated letters (like `AAABBBCCC`)?** Head to the [Text Processing](/docs/features/text-processing) tab and turn on **Remove Repeated Characters** or add a quick regex filter!

---

## Linux (Wine / Proton) Text Hooking

Unlike older versions of GSM, built-in **LunaHook, Textractor, and Agent all work on Linux games running through Wine or Proton**!

- GSM automatically inspects `/proc` to identify the Windows `.exe`, Wine prefix, and 32/64-bit architecture.
- If a game isn't auto-detected, you can pick the game's `.exe` from GSM's game menu on the **Home** tab.
- **Flatpak note**: Launching Steam or Lutris inside a strict Flatpak sandbox can sometimes block host process inspection. Native Steam/Lutris/Bottles installs work most reliably for hooking.

---

## Connecting External Tools, Clipboard, or Custom Scripts

Already using an external hooker, or writing your own small script to feed text into GSM? GSM accepts text from outside in three ways:

### 1. External WebSocket Hookers

Enabled by default under **Settings → Mining → General** (`WebSocket Input`). GSM listens automatically to standard hooker ports:

| External Tool | Default WebSocket URI |
|---|---|
| **External Agent** | `localhost:9001` |
| **Textractor (`textractor_websocket`)** | `localhost:6677` |
| **LunaTranslator** | `localhost:2333` *(automatically handles `/api/ws/text/origin`)* |

You can add any custom `ws://` or `wss://` endpoint in **General → WebSocket Sources**.

### 2. Clipboard Monitoring

Turn on **Clipboard** under **Settings → Mining → General** if a game or tool copies dialogue directly to your system clipboard.

:::warning[Why did clipboard intake stop working?]
By design, GSM **automatically pauses clipboard monitoring** whenever built-in OCR, built-in Text Hooking, or an external WebSocket is active — so you don't accidentally send URLs or Discord messages you copy into your game log! If you genuinely want both active at the same time, enable **Allow Both Clipboard and WebSocket** in General settings.
:::

### 3. Local HTTP API (`POST /api/text`)

Send one line at a time from any local script or tool to GSM's unified port (default **`7275`**):

```bash
curl -H "Content-Type: application/json" \
  --data-binary '{"text":"本を読む。"}' \
  http://127.0.0.1:7275/api/text
```

- Also accepts `Content-Type: text/plain` or `{"sentence": "..."}` in JSON (up to 1 MiB).
- Loopback-only (`127.0.0.1`), and browser `Origin` headers are rejected (`403`) for security.
- Returns HTTP `200` (`accepted` or `duplicate`), `422` (`rejected`), or `503` (`backpressured`).

---

## Quick Troubleshooting

- **"Hook already attached" warning banner**: If another tool (or a previous crashed hooker) already injected `LunaHook` or `texthook.dll` into the game, attaching a second hook can crash or drop text. Save your game, restart it, and attach fresh from GSM.
- **Game runs as Administrator**: If GSM can't attach to an elevated game on Windows, click the **Restart GSM as administrator** prompt that appears in GSM.
- **Engine updates**: Under **Texthook / Agent → Tools**, GSM can keep LunaHook & Textractor updated automatically, let you pin/downgrade a version, or click **Repair / reinstall** if antivirus software ever quarantined a DLL.
