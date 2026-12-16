---
title: Gamepad & Controller Navigation
sidebar_label: Gamepad Navigation
slug: /features/overlay-gamepad
description: Look up words, jump by kanji or word tokens, grade Jiten vocabulary, and mine Anki cards entirely with a game controller — no mouse or keyboard needed.
---

# Gamepad & Controller Navigation

Play from the couch or handheld with a controller? You no longer have to drop your gamepad and reach for the mouse every time an unfamiliar kanji appears. GSM's **Overlay Gamepad Navigation** lets you highlight words, browse dictionary definitions, grade Jiten words, and create Anki cards entirely with your controller — while your game stays in focus!

<VideoTutorial
  title="Gamepad Dictionary Lookups & Mining Demo"
  youtubeId="4fZI-2Hci8k"
  caption="Live walkthrough showing modifier navigation, word-token jumping, text block switching, and two-stage Anki mining with a controller."
/>

<ImageFrame
  src="/img/features/overlay-gamepad/thumbstick-navigation.png"
  alt="GSM Overlay showing active gamepad cursor highlight and Yomitan dictionary popup over Japanese dialogue"
  caption="Navigate directly through on-screen dialogue with your D-pad or thumbstick and mine cards in two taps."
  badge="Controller Mode"
/>

---

## Supported Controllers

GSM's built-in Rust input server (running locally on port **`7276`**) handles controller input natively:

- **Xbox / XInput Controllers** *(Enabled by default on Windows)* — Works out of the box with zero extra software (Xbox One/Series, 8BitDo XInput mode, Steam Deck via Steam Input/Moonlight).
- **PlayStation (DualShock 4 / DualSense), Nintendo Switch Pro & Generic Controllers** — Supported natively on Windows without needing DS4Windows! Open **Overlay Settings → Controller** and turn on **Extended Controller Support (DirectInput / SDL)**.

:::warning[Restart GSM after toggling Extended Controller Support]
Changing the **Extended Controller Support (DirectInput / SDL)** toggle requires a **full restart of GSM** before the new controller listener takes effect.
:::

---

## Quick Setup (1 Minute)

<Steps>

### Open Controller Settings

Launch the [In-Game Overlay](/docs/features/overlay), press <KeyCombo keys="Alt+Shift+S" />, and open the **Controller** tab in the left sidebar.

### Enable Gamepad Navigation & check Server Status

Toggle **Enable Gamepad Navigation** on and confirm **Server Status** shows **Connected**. You can press buttons in the **Input Test** panel right there to verify your controller is responding. *(If you have virtual controllers or HOTAS gear plugged in, add them to **Ignored devices**.)*

### Pick Modifier vs. Toggle Activation

Choose how you want to enter navigation mode:

| Mode | How It Works | Best For |
|---|---|---|
| **Modifier Mode** *(Default)* | **Hold `LB`** + press D-pad to move the cursor and look up words. Release `LB` and the cursor disappears cleanly back to gameplay! | Action games, fast RPGs, quick single-word lookups. |
| **Toggle Mode** | Press **`Back / Select`** (or keyboard <KeyCombo keys="Alt+G" />) once to enter navigation mode, browse freely hands-free, and press again to exit. | Visual novels, dialogue-heavy JRPGs, long reading sessions. |

</Steps>

:::tip[Stop your game from reacting to D-pad presses while looking up words!]
If pressing D-pad or `A` during a lookup also scrolls menus or advances dialogue behind the overlay, enable **Block gamepad input when unfocused** (Windows) under **Home → Game options → Game hook (experimental)** — or pair gamepad navigation with [Game Pausing](/docs/features/game-pausing) so your game freezes automatically while you look up words!
:::

---

## Default Controller Controls

Every button below can be remapped inside **Overlay Settings → Controller**:

| Control | Action |
|---|---|
| Hold **`LB`** *(Modifier)* / Press **`Back`** *(Toggle)* | Activate / exit Gamepad Navigation |
| **D-Pad Left / Right** *(or Left Stick)* | Move cursor left/right by character or by whole word token |
| **D-Pad Up / Down** | Jump between text blocks / lines on screen |
| **`Y`** | Toggle between **Token Mode** (jump whole words — much faster!) and **Character Mode** |
| **`A`** | **2-Stage Action**: Tap once to confirm lookup (if Auto-Confirm is off), tap again to **Mine to Anki**! |
| **`B`** | Close popup / cancel navigation |
| **`LT` / `RT`** | Cycle next/previous dictionary entry (or navigate **Jiten Reader** grader buttons) |
| **`Start`** *(or keyboard <KeyCombo keys="Tab" />)* | Open the **Overlay Quick Actions** menu (AI Translate, Explain, Furigana toggle, Manual Scan, Pause, etc.) |
| Keyboard <KeyCombo keys="Alt+G" /> | Toggle controller-style keyboard navigation anytime |

---

## Word Token Mode & Tokenizers

Moving character-by-character through long kanji sentences can feel slow. Press **`Y`** (or enable Token Mode by default) to jump cleanly word-by-word!

Choose your tokenizer under **Overlay Settings → Controller → Tokenizer Backend**:

- **Sudachi *(Default, built-in)*** — Fast offline Japanese morphological analyzer; automatically aware of your current game's character names via GSM's per-game Sudachi dictionary! No setup needed.
- **Yomitan Bridge (Overlay)** — Uses your active overlay reader's segmentation directly.
- **Yomitan API** — Connects to a local Yomitan API server (`http://127.0.0.1:19633`).
- **JitenAPI / JPDB API** — Pairs word boundaries with your SRS known-word status so you can jump straight to **new** or **unknown** words!

---

## Extra Quality-of-Life Features

- **Card Confirmation With Controller**: You don't need to touch a mouse even when the [Anki Confirmation Window](/docs/features/anki-enhancement) pops up! Map controller buttons to confirm, cancel, adjust audio trim, or replay audio under **Settings → Mining → Hotkeys**.
- **Navigation Experiments**: Inside **Overlay Settings → Controller**, try power-user navigation tweaks:
  - **Hold Direction behavior**: Repeat, Accelerate, Jump by Sentence, Jump to Next **New** Word, or Jump to Highlighted Word!
  - **Starting Position**: Start at the beginning of the line, middle, nearest to cursor, remember last spot, or jump straight to the **first unknown word**!
  - **Horizontal Wrap & Vertical Movement**: Wrap across lines/blocks and tune left-stick speed curves or block-jump trails.
- **Game Input Forwarding**: Map buttons to forward `Enter`, `Space`, `Ctrl`, `Escape`, or a mouse click directly to the game so you can advance visual novels from the couch without touching a keyboard.

---

## Quick Troubleshooting

- **Server Status says "Disconnected"?** Restart GSM and verify no other app is blocking local port **`7276`**.
- **PlayStation or Switch Pro controller not detected?** Enable **Extended Controller Support (DirectInput / SDL)** in Overlay Controller settings, then **restart GSM completely**.
- **Dictionary popup doesn't open as I move the cursor?** Enable **Auto-Confirm Selection** (or press **`A`** once on a highlighted word), and make sure you have at least one dictionary installed in **Settings → Desktop → Dictionary**.
- **Cursor moves too fast or skips characters?** Increase **D-Pad Repeat Delay** (default `400 ms`) or **Repeat Rate** (default `150 ms`) in Controller settings.
