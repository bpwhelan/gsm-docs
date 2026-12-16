---
title: Stats Dashboard & Game Library
sidebar_label: Stats & Game Library
slug: /features/stats-and-library
description: Track reading speed, daily streaks, 24 Kanji Grids, Anki reading impact, game metadata from Jiten/VNDB/AniList/IGDB, and database maintenance.
---

# Stats Dashboard & Game Library

Every line you read builds a private history of characters, reading speed, Kanji coverage, streaks, and Anki retention.

Switch between **two views** in **Stats** (**Desktop / Web** toggle, or `http://127.0.0.1:7275/overview`):

1. **Desktop Native Stats *(Default)*** — Fast built-in React view: current game & Today cards, Activity Heatmap, date range, speed/time charts, time-of-day breakdown, and per-game table.
2. **Full Web Dashboard** — Deep analytics: **Overview**, **Reading Statistics**, **Goals**, **Anki Statistics**, **Search**, **Games Library**, and **Tools**.

<ImageFrame
  src="/img/overview2.png"
  alt="GSM Stats Overview showing daily sessions, activity heatmap, reading progress, and totals"
  caption="Today's sessions, current game progress, and immersion heatmap."
  badge="Stats Dashboard"
/>

---

## What Each Dashboard Page Gives You

### Overview (`/overview`)
- **Today's Sessions**: Inspect or clean up today's sessions.
- **Current Game Progress**: Live completion bar against total characters for Jiten.moe / VNDB games.
- **Activity Heatmap & Learning History**: Daily streak plus **Mature Words** and **Unique Kanji** growth (with Tokenization).

### Reading Statistics (`/stats`) & 24 Built-In Kanji Grids
- Period totals, peaks, averages, daily/cumulative charts with moving averages, hourly/day-of-week habits, and **Top 5** by Game, Difficulty, Media Type, Genre, and Tag.
- **Vocabulary Snapshot** *(Tokenization)*: Unique words, new words, and **New Words per 10k characters** by game.
- **Kanji Grid**: Frequency heat grid — click any Kanji for source sentences. Includes **24 built-in lists**: **JLPT, WaniKani, School Grade, Kanji Kentei, RTK, Kodansha (KLC), JPDB Frequency** (Japanese) and **HSK, Jun Da Frequency, Hong Kong Primary, Traditional & Simplified standards** (Chinese).

<ImageFrame
  src="/img/kanji_grid2.png"
  alt="Color-coded Kanji Grid showing encounter frequency across reference lists"
  caption="24 Japanese and Chinese lists — click any Kanji for source sentences."
/>

### Goals & Trophy Cabinet (`/goals`)
- Daily habits (**Dailies** + streaks) and goals for **Hours**, **Characters**, **Games Completed**, **Cards Mined**, **Finish a Game by Date**, or custom checklists — filterable by media type (VN, Game, Anime, Manga, LN) or game.
- **Pace Projections**: Forecasts target-date progress from the last 30 days.

<ImageFrame
  src="/img/goals2.png"
  alt="GSM Goals dashboard with daily progress bars, streak counters, and projections"
  caption="Daily targets, streaks, finish-by-date goals, and 30-day projections."
/>

### Anki Statistics (`/anki_stats`)
Requires Anki + AnkiConnect (**Sync now**):
- **Reading Impact**: Ties weekly tokenized reading to cards mined & mature cards (3-week maturity window).
- **Per-Game Anki Stats**: Cards mined, average review time, and retention per game.
- **Missing High-Frequency Kanji** & **Words Not In Anki**: Frequent unseen-in-Anki words/Kanji — filter by POS, script, or frequency rank and export CSV.

<ImageFrame
  src="/img/anki2.png"
  alt="GSM Anki Statistics comparing encountered kanji and vocabulary against Anki"
  caption="Spot frequent words and kanji seen in games that aren't in Anki yet."
/>

### Sentence Search (`/search`)
- Full-text, **Regex Search**, **Word Search** (tokenized), and **Duplicate Detection** (time window or whole game). Bulk-reassign or delete noise in one click.

<ImageFrame
  src="/img/search2.png"
  alt="GSM Sentence Search showing matched Japanese dialogue lines and timestamps"
  caption="Search your immersion history by text, regex, or dictionary word."
/>

---

## Game Library & Automatic Metadata (`/games`)

Auto-populate covers, release dates, difficulty, genres, character counts, and [Custom Character Dictionaries](/docs/guides/custom-name-dictionary):

1. Click **Link game metadata** on **Home** (or **Stats → Games**).
2. Search four databases:
   - **Jiten.moe *(Primary)*** — Difficulty, character counts, stats, character names.
   - **VNDB** — Visual novel metadata and characters.
   - **AniList** — Anime/manga metadata and characters.
   - **IGDB** — Game covers, release dates, genres, links *(no character lists or script counts)*.
3. Set status (**In Progress**, **Completed**, **Planned**, **On Hold**, **Dropped**) or use **Bulk Mode** to complete, merge duplicate scenes, archive, or delete.
4. Daily background jobs sync Jiten updates and upgrade VNDB/AniList links to Jiten while keeping manual edits.

---

## Enabling Vocabulary Tokenization

Unlocks **Learning History**, **Vocabulary Snapshot**, **New Words per 10k chars**, **Word Search**, **Words Not In Anki**, and **Personal Frequency Dictionary**:

1. Open **Settings → Mining → Features → Tokenization**.
2. Turn on **Enable Tokenization** (offline **Sudachi**; `small` for speed/low RAM, `core`/`full` for wider coverage; *Low Performance Mode* for older CPUs).
3. New lines index live; past games backfill in the background.

---

## Database Maintenance & Game Archiving (`/tools`)

Keep your database fast at **Stats → Tools** (`http://127.0.0.1:7275/tools`):

- **Game Archiving**: Archive finished games (manually, bulk, or auto after X days) so huge scripts (e.g., 80,000 lines from a 100-hour VN) stay out of search:
  - Exports raw lines to verified `.gsm-archive.zip` in `archives/games/` and removes them from SQLite while **keeping 100% of stats, daily rollups, Kanji counts, and vocabulary counts**.
  - One-click **Restore** anytime.
- **Database VACUUM**: Run **Vacuum now** (or schedule every 7 / 30 / 90 days) to reclaim disk space.
- **Cleanup Tools**: Remove duplicates, regex-strip recurring text, merge scenes, or migrate lines between games.

:::tip[Midnight Owl? Check Your Day Rollover Hour!]
Default **Day Rollover Hour** is **4:00 AM** (**Settings → Mining → Advanced → Statistics**), so midnight–4 AM reading counts toward "today." Also configurable: **Session Gap** (1 hour) and **Streak Requirement** (1 hour).
:::
