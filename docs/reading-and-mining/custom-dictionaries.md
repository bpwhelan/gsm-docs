---
title: Custom Character & Frequency Dictionaries
sidebar_label: Character & Frequency Dicts
slug: /guides/custom-name-dictionary
description: Automatically recognize character names (with portraits & roles!) in your dictionary popups and furigana, plus generate a personal frequency dictionary from games you play.
---

# Custom Character & Frequency Dictionaries

One of the biggest headaches when reading Japanese games is unusual character names — regular dictionaries don't have them, furigana guesses the wrong reading, and you forget who someone is 20 hours later.

GSM solves this **automatically** using game metadata from **Jiten.moe**, **VNDB**, and **AniList** — and also lets you generate a **Personal Frequency Dictionary** ranked by the words *you* actually encounter in your games!

---

## 1. Auto-Managed GSM Character Dictionary (Built-In Readers)

Whenever you link a game to **Jiten**, **VNDB**, or **AniList** (click **Link game metadata** at the top of the **Home** tab, or link games in **Stats → Games**), GSM automatically builds and maintains a **`GSM Character Dictionary`** right inside your active built-in reader (**Yomitan**, **OwOtan**, or **Hachidori**)!

Hover over a character's first name, last name, nickname, or honorific variant (like `〜さん` / `〜くん`) in the Home Reading Pane or Overlay to see:
- Correct kanji **reading**
- Character **role** (main, side, etc.) and short description
- Character **portrait** (when available!)
- **Spoiler protection** (configurable spoiler level so plot twists stay hidden!)

:::info[Why doesn't Yomitan update immediately mid-sentence?]
- **OwOtan & Hachidori**: Update immediately whenever you switch or link a game.
- **Yomitan**: To avoid ever causing a split-second stutter while you're actively reading, GSM waits for **3 minutes (180 seconds) of dialogue inactivity** before syncing the updated Character Dictionary into Yomitan automatically.
:::

---

## 2. Automatic Per-Game Sudachi Dictionary (Smarter Furigana!)

Even better: GSM also syncs the active game's character names straight into its built-in **Sudachi** tokenizer automatically!

That means:
- **Overlay Auto-Furigana** stops misreading character names!
- **Gamepad Token Mode** stops splitting a character's name into random single kanji!
- **Stats Vocabulary Tokenization** recognizes character names cleanly!

This works automatically out of the box with zero extra steps once a game is linked.

---

## 3. Downloadable & Auto-Updatable Dictionaries (External Browsers, JL & Migaku)

Using Yomitan in an **external web browser** (Chrome/Firefox), or using **JL** / **Migaku**? You can still get both of GSM's custom dictionaries — and Yomitan can even **auto-update them in one click**!

Open **Stats → Tools** (or visit `http://127.0.0.1:7275/tools` in your browser) and find **Download Special GSM Yomitan Dictionary**:

### A. Character Dictionary (`.zip`)

1. Choose how many recent games to include (default: last **3 games**, up to 999) and your **Spoiler Level**:
   - **No Spoilers** (default)
   - **Minor Spoilers**
   - **All Spoilers**
2. Click **Download Character Dictionary** and import the `.zip` into Yomitan, JL, or Migaku.
3. **One-Click Future Updates in Yomitan**: Because the archive includes GSM's local update index (`http://127.0.0.1:7275/api/yomitan-index`), whenever you start a new game, simply open Yomitan **Settings → Dictionaries → Check for updates → Update all** while GSM is running — no need to delete and re-import manually!

### B. Personal GSM Frequency Dictionary (`.zip`)

Want your dictionary popup to show how often a word appears **across the actual games you've played**?

1. Make sure **Tokenization** is enabled under **Settings → Mining → Features → Tokenization** so GSM indexes your encountered vocabulary.
2. In **Stats → Tools**, download the **Personal GSM Frequency Dictionary** (`.zip`) and import it into Yomitan.
3. Just like the Character Dictionary, it supports one-click **Check for updates → Update all** inside Yomitan (`http://127.0.0.1:7275/api/yomitan-freq-index`) so your personal frequency rankings grow automatically as you play more games!

:::note[Which metadata sources include character names?]
**Jiten.moe**, **VNDB**, and **AniList** provide character data. **IGDB** provides great box art, release dates, and genres, but does **not** include character lists.
:::
