---
title: Syncing, Imports, Backups & Portable Profiles
sidebar_label: Sync, Imports & Backups
slug: /stats-and-sync/sync-and-imports
description: Sync reading history natively to Kechimochi and Tadoku, import logs from ExStatic/Mokuro/Kizuna/ッツ Reader, back up selectively, or move your GSM data folder.
---

# Syncing, Imports, Backups & Portable Profiles

Your immersion data belongs to you. GSM includes native syncing to popular immersion trackers, importers for other reading tools, selective one-click backups, and easy data folder relocation.

---

## 1. Kechimochi Sync (Native Built-In)

Use [Kechimochi](https://github.com/MighTguY/kechimochi) to track all your immersion media in one place? GSM syncs directly to Kechimochi's local desktop API (`http://127.0.0.1:3031`, verified against Kechimochi v0.3.2) with no external scripts!

1. In **Kechimochi**, enable the local HTTP API and create an API token.
   - **Important**: Choose **Full** scope if you want GSM to upload game **cover images** too (*Automation* scope syncs reading logs & metadata but skips cover uploads).
2. In GSM, open **Stats → Tools → Kechimochi Sync** (`http://127.0.0.1:7275/tools`).
3. Enter your Kechimochi URL and token, pick a sync schedule (**Every 15 minutes** default, **Hourly**, or **Daily**), and test the connection.

### How Kechimochi Sync Protects Your Data

- **One-way full reconciliation (GSM → Kechimochi)**: Syncs live lines, archived games, daily rollups, media metadata, external links, cover art, and optionally your imported external stats.
- **Respects your manual edits**: GSM tracks comparison hashes so if you edit a title, genre, or description inside Kechimochi, GSM won't stomp over your manual edits.
- **CSV adoption**: Previously imported GSM CSVs into Kechimochi? Check **Reuse exact matching activity logs** so GSM adopts those existing logs instead of duplicating them!

---

## 2. Tadoku Sync (Native Built-In)

Participate in [Tadoku](https://tadoku.app/) reading contests? GSM syncs your per-game character counts directly!

1. Open **Stats → Tools → Tadoku Sync** (`http://127.0.0.1:7275/tools`).
2. Sign in with your Tadoku **email and password** (GSM refreshes session cookies automatically).
3. Configure your language code (`jpn` default), preferred title format (`English`, `Original`, or `Romaji`), deduplication toggle, optional game whitelist, and daily sync time (`00:01` local default).
4. Use **Preview** to review or rename titles before manually uploading — GSM even rolls back cleanly if an upload fails mid-batch.

:::note[5,000-character minimum for automatic Tadoku sync]
Scheduled automatic Tadoku sync waits until a game has at least **5,000 total characters** logged before uploading it automatically (preventing tiny test launches from cluttering your Tadoku contest log).
:::

---

## 3. Importing & Exporting History

Already tracked hundreds of hours in other tools? Bring your history into GSM under **Stats → Tools**:

- **ExStatic CSV Import**: Import your full legacy ExStatic reading history cleanly into GSM.
- **External Stats Imports**: Import reading logs from **Mokuro** (JSON), **Kizuna** (CSV), **ッツ Reader**, or add manual entries for books/manga/anime so your total immersion stats stay unified.
- **CSV Exports**: Export **Kechimochi Activity CSV** or **Media Library CSV** anytime from Stats → Tools.

---

## 4. Selective Backup & Restore

Protect your database, settings, and dictionaries under **Settings → Desktop → Backup and Restore**:

- **Automatic Database Backups**: Automatically backs up `gsm.db` on a schedule with configurable retention count (`2` default, up to `1000`) and optional custom backup directory.
- **Selective Backup & Restore**: Pick exactly what to include in a clean backup archive (or restore piece-by-piece):
  - **Database** (`gsm.db`)
  - **Settings** (mining profiles, desktop preferences, overlay config, scenes, OCR areas, OBS config on Windows, texthook profiles, window layouts)
  - **Yomitan / Dictionary Data**
  - **Customizations** (Agent scripts, user scripts, legacy `plugins.py` preservation)

---

## 5. Moving Your Data Folder (Off `C:` Drive)

Want GSM's database, portable OBS, logs, and backups on a larger drive (like `D:\GSMData`)?

1. Open **Settings → Desktop → Data Folder**.
2. Click **Change Data Folder** and choose an empty or new folder.
3. GSM stops background services, safely copies all tracked files without overwriting existing files at the destination, retargets managed OBS paths, updates its pointer file (`~/.config/GameSentenceMiner/data_dir.json`), and restarts cleanly!

- You can switch back anytime with **Restore Original AppData Folder** *(note: restoring switches the pointer back to the original folder without merging newer changes from the relocated folder)*.

---

## 6. Portable Profiles (`-profile`)

Want completely separate setups (for example, one profile for **Japanese** and a completely isolated database & dictionary library for **Chinese**, or a test setup on a USB drive)?

Launch GSM with the `-profile` flag (or set the `GSM_PROFILE_DIR` environment variable):

```bash
# Windows
GameSentenceMiner.exe -profile "D:\GSM-Chinese"

# Linux / macOS
./GameSentenceMiner.AppImage -profile ~/gsm-chinese
```

- **Isolated per profile**: `config.json`, `gsm.db`, overlay & dictionary profiles, OCR areas, recordings (`<profile>/recordings`), logs, and portable OBS.
- **Shared automatically**: Heavy read-only runtimes (`ffmpeg`, LunaHook/Textractor binaries, Frida runtime, downloaded OCR/VAD models) are shared from your main GSM shared folder so you don't waste gigabytes downloading duplicates!
- **Limitations**: Data Folder relocation is disabled while in `-profile` mode, and if you ever run two profiles **at the exact same time**, change the unified/OBS ports (`7275`, `7274`/`4455`, `7279`) on the second profile so they don't collide.
