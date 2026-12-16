---
title: Syncing, Imports, Backups & Portable Profiles
sidebar_label: Sync, Imports & Backups
slug: /stats-and-sync/sync-and-imports
description: Sync reading history natively to Kechimochi and Tadoku, import logs from ExStatic/Mokuro/Kizuna/ッツ Reader, back up selectively, or move your GSM data folder.
---

# Syncing, Imports, Backups & Portable Profiles

Your immersion data stays yours — with native tracker sync, history importers, selective backups, and one-click folder relocation.

---

## 1. Kechimochi Sync (Native Built-In)

Sync directly to [Kechimochi](https://github.com/MighTguY/kechimochi)'s local API (`http://127.0.0.1:3031`, verified on v0.3.2) — no scripts needed:

1. Enable Kechimochi's local HTTP API and create a token.
   - **Important**: Use **Full** scope to upload **cover images** (*Automation* skips covers).
2. Open **Stats → Tools → Kechimochi Sync** (`http://127.0.0.1:7275/tools`).
3. Enter the URL and token, pick a schedule (**Every 15 minutes** default, **Hourly**, or **Daily**), and test.

### How Kechimochi Sync Protects Your Data

- **One-way full reconciliation (GSM → Kechimochi)**: Syncs live lines, archived games, daily rollups, metadata, external links, cover art, and optional external stats.
- **Respects manual edits**: Comparison hashes stop GSM overwriting titles, genres, or descriptions edited in Kechimochi.
- **CSV adoption**: Check **Reuse exact matching activity logs** to adopt prior GSM CSV imports without duplicates.

---

## 2. Tadoku Sync (Native Built-In)

Sync per-game character counts directly to [Tadoku](https://tadoku.app/):

1. Open **Stats → Tools → Tadoku Sync** (`http://127.0.0.1:7275/tools`).
2. Sign in with your Tadoku **email and password** (session cookies auto-refresh).
3. Configure language (`jpn` default), title format (`English`, `Original`, `Romaji`), deduplication, optional game whitelist, and daily sync time (`00:01` local default).
4. **Preview** or rename titles before manual upload — mid-batch failures roll back cleanly.

:::note[5,000-character minimum for automatic Tadoku sync]
Scheduled sync waits until a game hits **5,000 total characters** so quick test launches don't clutter your contest log.
:::

---

## 3. Importing & Exporting History

Under **Stats → Tools**:

- **ExStatic CSV Import**: Import full legacy ExStatic history.
- **External Stats Imports**: Import **Mokuro** (JSON), **Kizuna** (CSV), **ッツ Reader**, or add manual book/manga/anime entries.
- **CSV Exports**: Export **Kechimochi Activity CSV** or **Media Library CSV**.

---

## 4. Selective Backup & Restore

Under **Settings → Desktop → Backup and Restore**:

- **Automatic Database Backups**: Scheduled `gsm.db` backups with configurable retention (`2` default, max `1000`) and optional custom directory.
- **Selective Backup & Restore**: Pick items to back up or restore individually:
  - **Database** (`gsm.db`)
  - **Settings** (mining profiles, desktop preferences, overlay, scenes, OCR areas, Windows OBS config, texthook profiles, window layouts)
  - **Yomitan / Dictionary Data**
  - **Customizations** (Agent scripts, user scripts, legacy `plugins.py`)

---

## 5. Moving Your Data Folder (Off `C:` Drive)

Move your database, portable OBS, logs, and backups (e.g., to `D:\GSMData`):

1. Open **Settings → Desktop → Data Folder**.
2. Click **Change Data Folder** and choose an empty or new folder.
3. GSM stops background services, copies tracked files without overwriting destination files, retargets managed OBS paths, updates `~/.config/GameSentenceMiner/data_dir.json`, and restarts.

- Revert anytime via **Restore Original AppData Folder** *(restores the pointer without merging newer relocated changes)*.

---

## 6. Portable Profiles (`-profile`)

Isolate setups (e.g., separate **Japanese** and **Chinese** profiles, or a USB setup) with `-profile` or `GSM_PROFILE_DIR`:

```bash
# Windows
GameSentenceMiner.exe -profile "D:\GSM-Chinese"

# Linux / macOS
./GameSentenceMiner.AppImage -profile ~/gsm-chinese
```

- **Isolated**: `config.json`, `gsm.db`, overlay & dictionary profiles, OCR areas, recordings (`<profile>/recordings`), logs, portable OBS.
- **Shared**: Large read-only runtimes (`ffmpeg`, LunaHook/Textractor binaries, Frida runtime, OCR/VAD models) share from your main GSM folder.
- **Limitations**: Data Folder relocation is disabled in `-profile` mode. Running two profiles **simultaneously** requires different unified/OBS ports (`7275`, `7274`/`4455`, `7279`) on the second profile.
