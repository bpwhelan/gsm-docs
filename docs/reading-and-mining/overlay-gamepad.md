---
title: Gamepad & Controller Navigation
sidebar_label: Gamepad Navigation
slug: /features/overlay-gamepad
description: Look up words, jump by word tokens, grade Jiten vocabulary, and mine Anki cards entirely with a game controller.
---

# Gamepad & Controller Navigation

**Overlay Gamepad Navigation** lets you select words, read definitions, grade Jiten vocabulary, and mine Anki cards with a controller while your game stays in focus.

<VideoTutorial
  title="Gamepad Dictionary Lookups & Mining Demo"
  youtubeId="4fZI-2Hci8k"
  caption="Modifier navigation, word-token jumping, block switching, and two-stage Anki mining."
/>

<ImageFrame
  src="/img/features/overlay-gamepad/thumbstick-navigation.png"
  alt="GSM Overlay showing active gamepad cursor highlight and Yomitan dictionary popup over Japanese dialogue"
  caption="Navigate dialogue with D-pad or thumbstick and mine in two taps."
  badge="Controller Mode"
/>

---

## Supported Controllers

GSM's Rust input server (local port **`7276`**) handles controllers natively:

- **Xbox / XInput** *(Windows default)* — Plug-and-play (Xbox One/Series, 8BitDo XInput, Steam Deck via Steam Input/Moonlight).
- **PlayStation (DualShock 4 / DualSense), Switch Pro & Generic** — Native on Windows without DS4Windows; enable **Extended Controller Support (DirectInput / SDL)** in **Overlay Settings → Controller**.

:::warning[Restart GSM after toggling Extended Controller Support]
Changing **Extended Controller Support (DirectInput / SDL)** requires a **full GSM restart**.
:::

---

## Quick Setup (1 Minute)

<Steps>

### Open Controller Settings

Launch [In-Game Overlay](/docs/features/overlay), press <KeyCombo keys="Alt+Shift+S" />, and open **Controller**.

### Enable Gamepad Navigation & check Server Status

Turn on **Enable Gamepad Navigation**, verify **Server Status** is **Connected**, and check buttons in **Input Test**. *(Add virtual controllers/HOTAS to **Ignored devices**.)*

### Pick Modifier vs. Toggle Activation

| Mode | Behavior | Best For |
|---|---|---|
| **Modifier Mode** *(Default)* | **Hold `LB`** + D-pad to look up; release `LB` to resume. | Action games, fast RPGs, quick lookups. |
| **Toggle Mode** | Press **`Back / Select`** (or <KeyCombo keys="Alt+G" />) to toggle hands-free navigation. | Visual novels, dialogue-heavy JRPGs. |

</Steps>

:::tip[Stop your game from reacting to D-pad presses while looking up words!]
If D-pad or `A` affects the game behind the overlay, enable **Block gamepad input when unfocused** (Windows) in **Home → Game options → Game hook (experimental)**, or pair with [Game Pausing](/docs/features/game-pausing).
:::

---

## Default Controller Controls

Remappable in **Overlay Settings → Controller**:

| Control | Action |
|---|---|
| Hold **`LB`** *(Modifier)* / Press **`Back`** *(Toggle)* | Activate / exit Gamepad Navigation |
| **D-Pad Left / Right** *(or Left Stick)* | Move cursor by character or word token |
| **D-Pad Up / Down** | Jump between text blocks / lines |
| **`Y`** | Toggle **Token Mode** (words) / **Character Mode** |
| **`A`** | **2-Stage**: Confirm lookup (if Auto-Confirm is off), then **Mine to Anki** |
| **`B`** | Close popup / cancel navigation |
| **`LT` / `RT`** | Cycle dictionary entries (or **Jiten Reader** grader buttons) |
| **`Start`** *(or <KeyCombo keys="Tab" />)* | Open **Overlay Quick Actions** (AI Translate, Explain, Furigana, Manual Scan, Pause, etc.) |
| Keyboard <KeyCombo keys="Alt+G" /> | Toggle controller-style keyboard navigation |

---

## Word Token Mode & Tokenizers

Press **`Y`** (or enable Token Mode by default) to jump word-by-word. Pick a backend under **Overlay Settings → Controller → Tokenizer Backend**:

- **Sudachi *(Default, built-in)*** — Offline Japanese analyzer with per-game character name awareness; zero setup.
- **Yomitan Bridge (Overlay)** — Uses active overlay reader segmentation.
- **Yomitan API** — Local server (`http://127.0.0.1:19633`).
- **JitenAPI / JPDB API** — Pairs boundaries with SRS status to jump to **new** or **unknown** words.

---

## Extra Quality-of-Life Features

- **Card Confirmation With Controller**: Bind buttons in **Settings → Mining → Hotkeys** to confirm, cancel, trim, or replay audio in [Anki Confirmation Window](/docs/features/anki-enhancement).
- **Navigation Experiments** (**Overlay Settings → Controller**):
  - **Hold Direction behavior**: Repeat, Accelerate, Jump by Sentence, Jump to Next **New** Word, or Highlighted Word.
  - **Starting Position**: Line start, middle, nearest to cursor, remember last spot, or **first unknown word**.
  - **Horizontal Wrap & Vertical Movement**: Wrap across lines/blocks; tune left-stick speed curves and block-jump trails.
- **Game Input Forwarding**: Forward `Enter`, `Space`, `Ctrl`, `Escape`, or mouse clicks directly to the game.

---

## Quick Troubleshooting

- **Server Status says "Disconnected"?** Restart GSM and ensure port **`7276`** isn't blocked.
- **PlayStation or Switch Pro not detected?** Enable **Extended Controller Support (DirectInput / SDL)**, then **restart GSM**.
- **Dictionary popup doesn't open?** Enable **Auto-Confirm Selection** (or press **`A`**), and check **Settings → Desktop → Dictionary**.
- **Cursor too fast or skips characters?** Raise **D-Pad Repeat Delay** (default `400 ms`) or **Repeat Rate** (default `150 ms`).
