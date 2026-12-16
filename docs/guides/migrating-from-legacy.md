---
title: Migrating From Legacy GSM & Python Plugins
sidebar_label: Migrating From Legacy GSM
slug: /guides/plugins
description: What changed in the pure Rust/Tauri GameSentenceMiner desktop app — retired Python venvs and plugins.py, new port 7275, FireRedVAD, and modern replacements.
---

# Migrating From Legacy GSM & Python Plugins

If you've used GameSentenceMiner for a while — or you arrived here from an older guide about `plugins.py`, `python_venv`, `55000`, or OwOCR — welcome to the completely rebuilt desktop app!

GSM was rewritten from the ground up as a **native Rust + Tauri desktop application** (replacing Electron, Node.js, PyQt6, and the managed Python environment). Your existing `gsm.db` database, mining stats, settings, and Yomitan dictionaries carry forward cleanly, while a handful of old workarounds are now completely gone.

:::info[Still running the older Python / Electron build?]
All original guides for the older release are preserved in the **[Legacy Documentation](/docs/legacy/overview)** (you can also switch between **Current** and **Legacy** anytime using the version dropdown in the top navigation bar).
:::

---

## What Changed at a Glance

| Legacy GSM (Python / Electron) | Current GSM (Native Rust / Tauri) |
|---|---|
| Managed `python_venv` + pip/uv installs | **Zero Python required!** Old `python_venv` is retired automatically. |
| Separate PyQt6 config window | **Unified Settings tab** built right into the app with global search and scoped profiles. |
| Default port **`55000`** | Unified single port **`7275`** (auto-migrates legacy `55000` configs; no more Razer Synapse conflict!). |
| Whisper VAD + Silero VAD | **FireRedVAD** *(default)* + **Silero VAD v6.3** (legacy `WHISPER` auto-migrates to `FIRERED`). |
| External OwOCR setup & Python OCR packages (MangaOCR, EasyOCR, PaddleOCR) | **Built-in native OCR** (ScreenAI default, OneOCR, MeikiOCR, MIDA+VOCR, VOCR, Google Lens, Apple Live Text). |
| External Agent / Textractor / LunaTranslator downloads | **Built-in Texthook / Agent tab** (LunaHook, Textractor, Frida Agent + ScreenAI HookFinder), including Linux Wine/Proton! |
| OBS Studio mandatory | **OBS Studio *(default)* OR experimental built-in Native Capture** (no OBS needed; supports SteamOS Gamescope!). |
| Static WebP / GIF screenshots | Default **`avif`** static screenshots + **Animated AVIF** (no GIF) + `.webm` video field. |
| Yomitan only | **3 built-in readers**: **Yomitan**, **OwOtan**, and **Hachidori** + one-click Browser Dictionary Import. |
| Manual `plugins.py` cron scripts | **Retired** — replaced by native built-in features and local HTTP/WebSocket APIs (see below). |

---

## What Happened to `plugins.py`?

In legacy GSM, power users wrote Python scripts inside `%APPDATA%\GameSentenceMiner\plugins.py` that ran on a 15-minute timer.

**In the packaged desktop app, `plugins.py` is never executed.** GSM leaves any existing `plugins.py` file untouched on disk (and still includes it in Data Folder relocation and Selective Backups so your code is never lost), while removing the old background cron trigger automatically.

### Where Each Common `plugins.py` Task Lives Now

Nearly everything people used `plugins.py` for is now built natively into GSM — faster, safer, and with a proper UI:

| What you used `plugins.py` for | Built-in Replacement in Current GSM |
|---|---|
| Cleaning/rewriting incoming game text | **[Text Processing tab](/docs/features/text-processing)** — 14 drag-and-drop filters, regex String Replacement, Live Preview, and per-game Excluded Sentences. |
| Scheduled database deduplication & maintenance | **[Stats → Tools](/docs/features/stats-and-library#database-maintenance--game-archiving-tools)** — built-in scheduled VACUUM, game archiving, deduplication, regex cleanup, and automatic Jiten/metadata jobs. |
| Syncing stats to Kechimochi or Tadoku | **[Native Kechimochi & Tadoku Sync](/docs/stats-and-sync/sync-and-imports)** — built right into Stats → Tools with scheduling and safe reconciliation. |
| Auto-updating character name dictionaries | **[Auto-Managed Character Dictionary](/docs/guides/custom-name-dictionary)** — syncs automatically to Yomitan, OwOtan, Hachidori, and Sudachi. |
| Sending custom text from your own script | **`POST http://127.0.0.1:7275/api/text`** — feed UTF-8 text or JSON directly into GSM's intake pipeline (see [Text Hooking → HTTP API](/docs/features/text-hook#3-local-http-api-post-apitext)). |
| Listening to live GSM dialogue in an external tool | **Unified WebSockets on port `7275`**: `ws://127.0.0.1:7275/ws/plaintext` (or `/ws/texthooker`, `/ws/overlay`). |

---

## Checklist After Upgrading

1. **Update old browser bookmarks**: Change `http://localhost:55000/texthooker` (or `/overview`) to **`http://127.0.0.1:7275/textfeed`** (and update any external Yomitan profile URL rule from `55000/texthooker` to `7275/textfeed`).
2. **Try the built-in Texthook / Agent tab**: If you previously ran external Textractor or Agent, try switching to GSM's built-in **Texthook / Agent** tab for automatic hook discovery and profile saving.
3. **Check your Anki note mapping**: If you want to try **Lapis**, **Kiku**, or **Senren**, run **Settings → Mining → Anki → General → Set up recommended Anki cards** — otherwise your existing field mappings carry over automatically!
4. **Old Python folder cleanup**: GSM automatically marks any leftover `python_venv` folder as retired; once you confirm everything works smoothly, you can safely delete the old `python_venv` directory to reclaim a few gigabytes of disk space.
