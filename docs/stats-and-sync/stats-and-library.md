---
title: Stats Dashboard & Game Library
sidebar_label: Stats & Game Library
slug: /features/stats-and-library
description: Track reading speed, daily streaks, 24 Kanji Grids, Anki reading impact, game metadata from Jiten/VNDB/AniList/IGDB, and database maintenance.
---

# Stats Dashboard & Game Library

Every line of dialogue you read with GSM builds a rich, private history of your language-learning journey — characters read, reading speed over time, Kanji coverage, daily streaks, and how your reading translates into Anki card retention.

GSM offers **two ways to view your stats** under the **Stats** tab (switchable anytime with the **Desktop / Web** toggle at the top, or open in any browser at `http://127.0.0.1:7275/overview`):

1. **Desktop Native Stats *(Default)*** — Fast, crisp React view built right into the **Stats** tab: current game card, Today card, interactive Activity Heatmap, date-range selector, reading speed & time charts, time-of-day breakdown, and per-game summary table.
2. **Full Web Dashboard** — Deep analytics across **Overview**, **Reading Statistics**, **Goals**, **Anki Statistics**, **Search**, **Games Library**, and **Tools**.

<ImageFrame
  src="/img/overview2.png"
  alt="GSM Stats Overview showing daily sessions, activity heatmap, reading progress, and all-time totals"
  caption="The Overview page shows today's sessions, current game completion progress, and your immersion heatmap."
  badge="Stats Dashboard"
/>

---

## What Each Dashboard Page Gives You

### Overview (`/overview`)
- **Today's Sessions**: Inspect or clean up individual reading sessions from today.
- **Current Game Progress**: If your game is linked to Jiten.moe or VNDB, see your live completion bar against the game's total character count!
- **Activity Heatmap & Learning History**: Visualize your daily reading streak and (when Tokenization is enabled) watch your **Mature Words** and **Unique Kanji** climb over time.

### Reading Statistics (`/stats`) & 24 Built-In Kanji Grids
- Period totals, peak days, averages, daily/cumulative charts with moving averages, hourly & day-of-week reading habits, and **Top 5** breakdowns by Game, Difficulty, Media Type, Genre, and Tag.
- **Vocabulary Snapshot** *(requires Tokenization)*: Unique words seen, new words encountered, and **New Words per 10k characters** by game!
- **Kanji Grid**: Color-coded heat grid of every Kanji you've encountered — click any Kanji to jump straight to real sentences where you saw it! Ships with **24 built-in reference lists** including **JLPT, WaniKani, School Grade, Kanji Kentei, RTK, Kodansha (KLC), JPDB Frequency** (Japanese) and **HSK, Jun Da Frequency, Hong Kong Primary, Traditional & Simplified standards** (Chinese).

<ImageFrame
  src="/img/kanji_grid2.png"
  alt="Color-coded Kanji Grid showing encounter frequency across reference lists"
  caption="Track your Kanji coverage across 24 built-in Japanese and Chinese reference lists — click any character to inspect source sentences."
/>

### Goals & Trophy Cabinet (`/goals`)
- Set daily habits (**Dailies** + Streak tracking) and custom long-term goals for **Hours**, **Characters**, **Games Completed**, **Cards Mined**, **Finish a Game by Date**, or custom daily checklists — filterable by media type (VN, Game, Anime, Manga, LN) or specific game!
- **Pace Projections**: Automatically estimates your stats by your target date based on your last 30 days of reading.

<ImageFrame
  src="/img/goals2.png"
  alt="GSM Goals dashboard displaying daily progress bars, streak counters, and projections"
  caption="Stay motivated with daily targets, streak tracking, finish-by-date goals, and 30-day pace projections."
/>

### Anki Statistics (`/anki_stats`)
Requires Anki running with AnkiConnect (click **Sync now** to refresh):
- **Reading Impact**: Connects weekly tokenized reading directly to Anki outcomes (cards mined & mature cards on a realistic 3-week maturity window).
- **Per-Game Anki Stats**: Cards mined per game, average review time, and retention rate.
- **Missing High-Frequency Kanji** & **Words Not In Anki**: Discover the highest-frequency words and Kanji you keep encountering in games that aren't in your Anki deck yet — filter by part of speech, script, or frequency rank and export to CSV!

<ImageFrame
  src="/img/anki2.png"
  alt="GSM Anki Statistics comparing encountered kanji and vocabulary against your Anki collection"
  caption="Spot high-frequency words and kanji you encounter repeatedly in games that aren't in Anki yet."
/>

### Sentence Search (`/search`)
- Instant full-text search across every line you've ever read, plus **Regex Search**, **Word Search** (when tokenized), and **Duplicate Detection** across a time window or an entire game. Bulk-reassign lines to another game or delete noisy lines in one click.

<ImageFrame
  src="/img/search2.png"
  alt="GSM Sentence Search page displaying matched Japanese dialogue lines and source timestamps"
  caption="Search your entire immersion history by text, regex, or dictionary word."
/>

---

## Game Library & Automatic Metadata (`/games`)

Link your games to rich external metadata so GSM populates box art, release dates, difficulty ratings, genres, total character counts, and [Custom Character Dictionaries](/docs/guides/custom-name-dictionary) automatically!

1. Click **Link game metadata** on the **Home** tab (or open **Stats → Games** and click any game).
2. Search across four integrated databases:
   - **Jiten.moe *(Primary)*** — Difficulty ratings, character counts, full stats, and character names.
   - **VNDB** — Visual novel metadata and character lists.
   - **AniList** — Anime and manga metadata and characters.
   - **IGDB** — General video game covers, release dates, genres, and links *(note: IGDB does not provide character lists or total script character counts)*.
3. Organize games by status (**In Progress**, **Completed**, **Planned**, **On Hold**, **Dropped**) or use **Bulk Mode** to mark complete, merge duplicate scene names, archive, or delete.
4. Built-in background jobs automatically sync Jiten updates daily and upgrade VNDB/AniList links to Jiten when matches become available — while preserving any fields you edited manually!

---

## Enabling Vocabulary Tokenization

Want **Learning History**, **Vocabulary Snapshot**, **New Words per 10k chars**, **Word Search**, **Words Not In Anki**, and the **Personal Frequency Dictionary**?

1. Open **Settings → Mining → Features → Tokenization**.
2. Turn on **Enable Tokenization** (uses GSM's native offline **Sudachi** analyzer; pick `small` for fastest speed/low RAM, or `core`/`full` for wider coverage; enable *Low Performance Mode* on older CPUs).
3. GSM indexes new lines automatically as you play and runs a background backfill for past games.

---

## Database Maintenance & Game Archiving (`/tools`)

Open **Stats → Tools** (`http://127.0.0.1:7275/tools`) to keep your database lean and accurate over years of gaming:

- **Game Archiving**: Finished a huge 100-hour visual novel and don't need its 80,000 raw lines slowing down text search? **Archive** it (manually, in bulk, or automatically after a set number of days post-completion)!
  - GSM exports the raw lines into a verified `.gsm-archive.zip` under `archives/games/` and removes them from the active SQLite table while **keeping 100% of your stats, daily rollups, Kanji counts, and vocabulary counts intact!**
  - You can **Restore** any archived game back into search anytime in one click.
- **Database VACUUM**: Run **Vacuum now** (or schedule every 7 / 30 / 90 days) to reclaim disk space after deleting or archiving games.
- **Cleanup Tools**: Remove duplicate lines, strip unwanted recurring text patterns with regex, merge two scene names into one game, or migrate lines between games.

:::tip[Midnight Owl? Check Your Day Rollover Hour!]
By default, GSM's **Day Rollover Hour** is **4:00 AM** (**Settings → Mining → Advanced → Statistics**) — meaning late-night reading between midnight and 4 AM still counts toward "today's" streak and goals! You can change this hour, your **Session Gap** (default 1 hour), and your **Streak Requirement** (default 1 hour) anytime.
:::
