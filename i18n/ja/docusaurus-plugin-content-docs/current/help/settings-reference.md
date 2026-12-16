---
title: 設定・プロファイル・ポート・ショートカット一覧
sidebar_label: 設定とショートカット
slug: /settings
description: GSM の統合「設定」タブ、スコープ付きプロファイル階層、データフォルダーのパス、ネットワークポート、デフォルトのキーボードショートカットをわかりやすくまとめています。
---

# 設定・プロファイル・ポート・ショートカット一覧

全設定は統合 **設定** タブに集約され、左上の **`すべての設定を検索…`** から即座に検索できます。

<ImageFrame
  src="/img/desktop/settings-desktop-en.png"
  alt="「すべての設定を検索…」バー、デスクトップ設定、テーマ選択、起動オプションが表示された GSM の統合設定タブ"
  caption="「すべての設定を検索…」で全設定を横断検索。"
  badge="設定タブ"
/>

---

## 設定の構成

### 1. デスクトップ設定（アプリ全体の設定）

- **一般**：**セットアップガイド**、アイコン、言語（`en`/`ja`/`ukr`/`zh`/`ko`/`es`）、テーマ（**GSM Dark**、Light、Dracula、Nord、Catppuccin Mocha、Solarized、High Contrast）、季節演出、起動／終了、**タブとウィンドウ**（`音声認識`・`ゲーム自動化`・`統計`・`ログ`、デスクトップ／Web 統計）、**アップデート**（自動＋ベータ／プレリリース）。
- **辞書**：内蔵リーダー（**Yomitan**・**OwOtan**・**Hachidori**）、リーダー／Jiten 設定、Chromium インポート。
- **通知とサウンド**：**完了の確認**・**カードのエラー**・**一時停止・再開**・**アプリの警告**（オフ／音のみ／無音バナー／バナー＋音）、14 音、音量（既定 `15%`）。
- **キャプチャ/OBS**：**OBS Studio** / **ネイティブキャプチャ（実験的）**、ポータブル OBS 更新・戻し（Windows）、**GSM Remote** ペアリング *（未リリース）*。
- **バックアップと復元**：DB 自動バックアップ（頻度・保持数）、選択的バックアップ／復元。
- **リソース使用量** *（Windows）*：コンポーネント別 CPU・RAM、読込済み OCR / VAD / 辞書モデル、Hachidori メモリインスペクター。
- **データフォルダー**：パス確認、`C:` 外移動、既定復元。

### 2. マイニング設定（スコープ付きプロファイル階層）

Anki・VAD 音声・SS・AI・ホットキー等は **3 層のスコープ付きプロファイル階層** で管理します：

1. **グローバル / 共通**：全プロファイル共通の接続設定（Anki URL / キー、ポート `7275`、OBS / ネイティブ、AI キー、Discord / 統計、オーバーレイモニター）。
2. **ベースプロファイル**（`Default` ＋ `日本語 VN`・`アクションゲーム` 等の自作プリセット）：再利用テンプレート。
3. **シーン / ゲームプロファイル**：ベース継承＋**ゲーム単位の個別上書き**（音声オフセット、アニメーション SS 等）。複製不要。

| セクション | 内容 |
|---|---|
| **主要設定（Key Settings）** | 必須項目まとめ（Anki、音声オフセット、SS 形式、クイック切替）。 |
| **一般** | テキスト入力（WebSocket URI・クリップボード）、**ファイル・フォルダー**、**Discord** リッチプレゼンス。 |
| **機能** | **ロングプレイ録画**、**形態素解析**（Sudachi サイズ）、**ゲームの一時停止**。 |
| **Anki** | AnkiConnect、**推奨 Anki カード設定アシスタント**、フィールド割当、**確認ワークフロー**（直後 vs セッション後）、**フィールドグループ化と再登場単語の用例**、**タグ設定**。 |
| **スクリーンショット** | 静止画（既定 `avif`/`webp`/`png`/`jpeg`）、画質、タイミング、黒帯切抜、**アニメーション AVIF** サイズ・FPS。 |
| **音声** | 形式（既定 `mp3`/`opus`/`ogg`/`aac`/`m4a`）、FFmpeg プリセット、オフセット、**音声区間検出**（**FireRedVAD** / **Silero VAD** / TTS フォールバック）。 |
| **ホットキー** | グローバルマイニング／一時停止ショートカット、カード確認コントローラー割当。 |
| **AI・翻訳** | プロバイダー・キー（**Gemini、Groq、OpenAI / OpenRouter、Ollama、LM Studio、DeepL**）、予備モデル、**プロンプトプリセット**、**完全カスタムプロンプトビルダー**、**プロンプトプレビュー**。 |
| **詳細** | キャプチャ／タイミング、**ネットワーク** ポート、**統計**（読書日の開始時刻 `4 AM`、セッション区切り、連続記録最短時間）。 |

---

## ファイルの保存場所

| 項目 | Windows | Linux & macOS |
|---|---|---|
| **デフォルトのデータフォルダー** | `%APPDATA%\GameSentenceMiner` | `~/.config/GameSentenceMiner` |
| **データフォルダーの参照設定** *（固定）* | `%USERPROFILE%\.config\GameSentenceMiner\data_dir.json` | `~/.config/GameSentenceMiner/data_dir.json` |
| **データベース（`gsm.db`）** | `<データフォルダー>\gsm.db` | `<データフォルダー>/gsm.db` |
| **デフォルトの録画フォルダー** | `%USERPROFILE%\Videos\GSM` | `~/Videos/GSM` |
| **ログフォルダー** | `<データフォルダー>\logs\` | `<データフォルダー>/logs/` |
| **OCR エリア設定** | `<データフォルダー>\ocr_config\` | `<データフォルダー>/ocr_config/` |
| **オーバーレイ・辞書プロファイル** | `<データフォルダー>\Overlay\` | `<データフォルダー>/gsm_overlay/` |
| **保存したクリップ** | `<録画フォルダー>\Clips\` | `<録画フォルダー>/Clips/` |

---

## ネットワークポート早見表

LAN リモートキャプチャ接続時を除き `127.0.0.1` にバインド：

| ポート | サービス | 備考 |
|---|---|---|
| **`7275`** | **統合 HTTP & WebSocket ゲートウェイ** | テキストフィード（`7275/textfeed`）、統計（`/overview`・`/stats`・`/tools`）、`POST /api/text`、AnkiBeacon（`/anki/events`）、出力 WebSocket（`/ws/texthooker`・`/ws/plaintext`・`/ws/overlay`）。*（旧 `55000` 後継）* |
| **`7276`** | **オーバーレイ入力 & ゲームパッドサーバー** | オーバーレイ／コントローラー入力用ローカル Rust サーバー。 |
| **`7274`** *（Win / Linux）* / **`4455`** *（macOS）* | **OBS WebSocket** | GSM ↔ OBS Studio（OBS モードのみ）。 |
| **`7279`** | **GSM リモートキャプチャ** | Android / Steam Deck 向け GSM Remote 用 LAN サーバー *（未リリース）*。 |
| **`8765`** | **AnkiConnect** | ローカル Anki アドオン（`2055492159`）。 |
| `9001` / `6677` / `2333` | **外部テキストフッカー（入力）** | 任意：Agent（`9001`）・Textractor（`6677`）・LunaTranslator（`2333`）。 |

---

## デフォルトキーボードショートカット一覧

### OCR ショートカット（**OCR → ショートカット**）

| ショートカット | 動作 |
|---|---|
| <KeyCombo keys="Ctrl+Shift+M" /> | 手動 OCR（緑の枠） |
| <KeyCombo keys="Ctrl+Shift+G" /> | メニュー OCR（紫の枠） |
| <KeyCombo keys="Ctrl+Shift+O" /> | 単発エリア選択 OCR |
| <KeyCombo keys="Alt+Shift+N" /> | 新しい OCR エリアを追加 |
| <KeyCombo keys="Ctrl+Shift+W" /> | ウィンドウ全体 OCR |
| <KeyCombo keys="Ctrl+Shift+P" /> | 自動 OCR の一時停止 / 再開 |

### ゲーム内オーバーレイショートカット（**オーバーレイ設定**）

| ショートカット | 動作 |
|---|---|
| <KeyCombo keys="Alt+Shift+S" /> | オーバーレイ設定 |
| <KeyCombo keys="Alt+Shift+Y" /> | Yomitan 設定 |
| <KeyCombo keys="Alt+F" /> | 自動ふりがな / ピンイン切替 |
| <KeyCombo keys="Alt+T" /> | 画面テキスト翻訳（AI） |
| <KeyCombo keys="Alt+Shift+C" /> | クリック透過切替 |
| <KeyCombo keys="Alt+Shift+H" /> | フローティングテキストボックス切替 |
| <KeyCombo keys="Alt+Shift+J" /> | オーバーレイ表示 / 非表示 |
| <KeyCombo keys="Alt+Shift+U" /> | カスタムページオーバーレイ切替 |
| <KeyCombo keys="Alt+G" /> | キーボード / ゲームパッド操作切替 |
| <KeyCombo keys="Shift+Space" /> | プッシュ表示（Linux 既定 / トグル） |
| <KeyCombo keys="F8" /> | 手動オーバーレイ OCR スキャン |

### ホームのリーディングペイン・カードエディター

| ショートカット | 動作 |
|---|---|
| <KeyCombo keys="Shift" /> + ホバー | リーディングペイン辞書検索 |
| <KeyCombo keys="Ctrl+Z" /> / <KeyCombo keys="Ctrl+Y" /> | 元に戻す / やり直す（カード確認・エリア選択） |
| <KeyCombo keys="Shift" /> + ドラッグ *（波形）* | 中間区間（効果音・無音）をカット |
| <KeyCombo keys="Ctrl+S" /> *（エリア選択）* | 保存して終了 |
