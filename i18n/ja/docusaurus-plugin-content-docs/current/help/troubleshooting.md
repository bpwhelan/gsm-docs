---
title: トラブルシューティングと FAQ
sidebar_label: トラブルシューティングと FAQ
slug: /troubleshooting
description: Windows、Linux、Wayland、macOS、Steam Deck におけるキャプチャ、OCR、テキストフック、オーバーレイ、Anki など、現行 GameSentenceMiner の実例に基づく最新の対処法をまとめています。
---

# トラブルシューティングと FAQ

全項目は現行 Rust / Tauri 版 GameSentenceMiner で検証済みです。まず **ホーム下部の緑色ステータスドット**（GSM、OBS / ネイティブリプレイ、Anki、OCR / テキストフック）で未接続箇所を確認してください。

---

## 気にしなくてよい古い情報・誤解

古い Reddit・YouTube・Discord の情報には現行 GSM に **非該当** なものがあります：

| 古い情報・誤解 | 現在の仕様 |
|---|---|
| *「Razer Synapse が GSM のポート `55000` と競合する」* | **解消済み。** **`7275`** へ移行（旧 `55000` 設定も自動移行）。 |
| *「Python 環境を修復 / `psutil`・`PIL`・`owocr` を再導入」* | **廃止済み。** Python・venv 不使用。`Install/Update OWOCR Dependencies` もなし。 |
| *「Whisper VAD が BGM を人の声と誤認する」* | **廃止済み。** **FireRedVAD** *（既定）*・**Silero VAD v6.3** に置換。 |
| *「GSM は `C:` ドライブから移動できない」* | **誤り。** **設定 → デスクトップ → データフォルダー → データフォルダーを変更…** で移動可。 |
| *「OCR のふりがなフィルターのピクセルスライダー調整」* | **廃止済み。** 日本語ふりがな除去は自動。 |
| *「Steam Deck Gaming Mode は OBS 不可で無理」* | **古い情報。** 実験的 **ネイティブキャプチャ** が **SteamOS Gamescope** 対応。 |

---

## 起動・インストール・権限

### Windows：管理者権限のゲームをキャプチャ・フックできずホットキーも効かない
通常権限アプリは昇格ゲームの画面取得・フック注入・ホットキー検知ができません（一部ランチャーや旧 VN で発生）。
- **対処法**：自動表示の **GSM を管理者として再起動** をクリック。*（**ゲームを起動** からの起動は非管理者のまま。）*

### Linux：AppImage が起動しない（「FUSE」エラー）
新しい Ubuntu / Fedora やイミュータブル系では `libfuse2` 不在の場合があります。
- **対処法**：`libfuse2` / `fuse2` を導入、または FUSE なしで起動：
  ```bash
  APPIMAGE_EXTRACT_AND_RUN=1 ./GameSentenceMiner-*.AppImage
  ```

### Linux & macOS：メディア切出・音声・SS が失敗（"ffmpeg / ffprobe not found"）
Windows（自動取得）と異なり別途導入が必要です：
- **Linux**：パッケージマネージャーで `ffmpeg` を導入（例：`sudo apt install ffmpeg`）。
- **macOS**：`brew install ffmpeg`（Finder 起動でも `/opt/homebrew/bin`・`/usr/local/bin` を参照）。
- **代替（両 OS）**：`ffmpeg`・`ffprobe` を `~/.config/GameSentenceMiner/ffmpeg/` へ配置。

### macOS：Gatekeeper に「開けない」「壊れている」と表示される
Apple Developer ID 公証なしビルドのため初回警告が出ます。
- **対処法**：**システム設定 → プライバシーとセキュリティ** → セキュリティ欄で **このまま開く**。

### macOS：「画面収録」を許可しても真っ白・真っ暗
- **対処法**：**画面収録とシステムオーディオ録音** の反映には完全終了（`Cmd+Q`）と再起動が必要（OBS 使用時は OBS も）。**macOS 14.0（Sonoma）以降**を確認。

---

## キャプチャ・音声・スクリーンショット

### ゲームやブラウザーが真っ暗になる
- **ブラウザー / DRM（Netflix、Crunchyroll 等）**：**ハードウェアアクセラレーション（グラフィックアクセラレーション）** をオフにして再起動。
- **OBS（Windows）**：**ウィンドウキャプチャ**（`Windows 10（1903 以降）`）と **ゲームキャプチャ** を切替、または **ボーダーレスウィンドウ** を使用。
- **ネイティブキャプチャ（Windows）**：非最小化の **ウィンドウ** を選択。**Magpie** 使用時は開始 **前** に *選択したゲームを Magpie で拡大している間は拡大後の映像をキャプチャする* をオン。
- **macOS OBS**：再起動でウィンドウ ID が変わる場合あり。OBS で選び直すかネイティブキャプチャへ。

### Windows ネイティブキャプチャで映像はあるが音声がない
プロセス単位 WASAPI ループバック方式です（デスクトップ全体音声は非録音）。
- **対処法**：画面全体ではなく **ウィンドウ** を選択し **Windows 10 2004 以降**を確認。

### Linux ネイティブキャプチャで音声が `unavailable`
- **対処法**：**PipeWire**（`libpipewire`）必須。PulseAudio のみは非対応のため PipeWire か OBS モードを使用。

### Steam Deck Gaming Mode でネイティブキャプチャが `busy`
- **対処法**：Gamescope の PipeWire を占有する SteamOS **ゲーム録画（Game Recording）** をオフ。

### 音声クリップが二重 / エコーになる（OBS モード）
OBS がアプリケーション音声とデスクトップ音声を同時録音しています。
- **対処法**：OBS **音声ミキサー** で **デスクトップ音声** をミュート（または重複ソース削除）。

### 音声の冒頭または末尾が切れる
- **対処法**：**設定 → マイニング → 音声** で調整：
  - **開始オフセット**（既定 `-0.5s`：声先行なら `-0.75s` / `-1.0s`）。
  - **終了オフセット**（既定 `+0.5s`：語尾切れ時に増加）。
  - カード確認の波形両端を外側へドラッグでも調整可能。

### 「えっ！」「うん」など極短セリフの音声が未検出
ノイズ除去のため `max(0.5s, 文字数 × 0.05s)` 未満は除外されます。
- **対処法**：波形エディターで手動調整、**設定 → マイニング → 音声 → 音声区間検出** の **音声未検出時でも音声を追加** をオン、または **Silero VAD** を試用。

### Opus 音声が AnkiMobile（iOS）で再生されない
iOS / AnkiMobile は `.opus` 非対応。
- **対処法**：**設定 → マイニング → 音声** の **音声出力拡張子** を **`mp3`**（既定）か `m4a` / `aac` に設定。

### 一部カードでアニメーション SS が動かない
- **設定 → マイニング → スクリーンショット → 音声がある行のみアニメーションを使用** オン時は無音声／TTS 行が静止画になります。
- 出力は GIF でなく **AVIF**（`libsvtav1` / `libaom-av1`）。Anki を最新化してください。

---

## OCR に関する問題

### OCR が冒頭数文字しか読まない
ゲームの文字送りが遅い（タイプライター演出）ためです。
- **対処法**：ゲーム側で **テキスト表示速度：一瞬 / 即時** に設定。GSM **OCR** で **テキストが即時表示**（詳細モード）を **オフ**、**スキャン速度** を `標準 (0.5s)` → `遅い (0.8s)` / `とても遅い (1.0s)` へ。

### 縦書き日本語が文字化け・空になる
- **対処法**：**MIDA + VOCR**・**VOCR** は **横書き** 専用。**Screen AI（デフォルト）**・**MeikiOCR**・**OneOCR**・**Google Lens**・**Apple Live Text** へ切替。

### OCR ホットキーが反応しない
- 対象ウィンドウが **表示中・非最小化** である必要あり（フォーカス不要）。
- Windows でゲームが管理者権限なら GSM も管理者起動。
- Linux Wayland は `xdg-desktop-portal` 稼働を確認し修飾キー単体・マウスボタンのみを避ける。

### クリップボード画像 OCR が止まった
- **既知の仕様**：**クリップボード画像の OCR** は **詳細モード（Advanced Mode）**（または手動 / スクリーンショットのみモード）中のみ動作し、基本の自動 OCR では無効。

### Linux / macOS で OneOCR が失敗する
- Windows Snipping Tool 向けモデルのため再配布不可。**Screen AI（デフォルト）**・**MeikiOCR**・**Google Lens** を使用（自前抽出モデルを `~/.config/oneocr/models` へ配置も可）。

---

## テキストフックと音声認識

### Texthook / Agent に「別のフックがすでにアタッチされています」
他ツールやクラッシュ残骸が `LunaHook` / `texthook.dll` を注入済み。
- **対処法**：セーブ後ゲームを完全再起動し **Texthook / Agent** から再アタッチ。

### OCR やフック開始でクリップボード監視が止まった
- **仕様です。** コピペ混入防止のため内蔵 OCR・テキストフック・外部 WebSocket 稼働中は自動停止。併用は **設定 → マイニング → 一般 → クリップボードと WebSocket の併用を許可**。

### ゲーム切替で音声認識が止まった
- **仕様です。** 1 つの Windows PID に紐づくためシーン切替で停止。新ゲームで **音声認識を開始** をクリック。

### 自作スクリプトの `POST /api/text` が HTTP `403 Forbidden`
- CSRF 対策で `Origin` ヘッダー付きを拒否し、ポート **`7275`** へのループバック（`127.0.0.1`）のみ許可。`Origin` なしで送信。

---

## オーバーレイ・辞書・ゲームパッド

### 辞書ポップアップ内にカーソル移動・クリックできない
- **対処法**：Yomitan 設定（<KeyCombo keys="Alt+Shift+Y" />）で **ポップアップ内のスキャンを許可（Allow Scanning Popup Content）** を **オフ**。

### Chrome / Edge / Brave から Yomitan / Hachidori 辞書を取り込めない
- **対処法**：**ブラウザーを完全終了**（タスクトレイの LevelDB ロック解除）後に **設定 → デスクトップ → 辞書 → ブラウザーからインポート** を再試行。
- **Firefox**：直接非対応。Firefox の Yomitan からバックアップ出力し GSM リーダー設定でインポート。

### 新ゲームのキャラクター辞書が Yomitan に未反映
- **仕様です。** 処理落ち防止のため **セリフ無操作 3 分間（180 秒）後** に Yomitan へ自動反映（OwOtan・Hachidori は即時）。

### PlayStation / Switch Pro コントローラーが未認識
- **対処法**：**オーバーレイ設定 → コントローラー** で **拡張コントローラーサポート（DirectInput / SDL）** をオンにし **GSM を完全再起動**。

### Wayland（Linux）：フルスクリーン下に隠れる / `Shift` 長押しを割当不可
- **前面表示**：**`libgtk-layer-shell0` / `gtk-layer-shell`** を導入。
- **ホットキー**：`GlobalShortcuts` は修飾キー単体（`Shift`）・マウスボタン（`Mouse4`）不可。**`Shift+Space`**（Linux 既定）等を使用。

### オーバーレイ操作中のゲームパッド入力が裏ゲームに漏れる
- **対処法（Windows）**：**ホーム → ゲームの設定 → ゲームフック（実験的）→ フォーカスがないときはゲームパッド入力を遮断する** *（Special K・アンチチートなしのオフライン単体向け）*、または [ゲーム一時停止](/docs/features/game-pausing)。

---

## Anki・AI・統計

### Yomitan が文の一部しかカードに入れない
- **対処法**：[Yomitan で文が途中で切れる場合の対処法](/docs/guides/incomplete-sentences)（**文の終端文字** → **`改行のみ（Newlines only）`**）。

### Migaku がテキストフィード上の Yomitan スキャンを妨げる
- **対処法**：Yomitan 設定 → **スキャン（Scanning）** で **レイアウト認識スキャンを有効化（Enable layout-aware scanning）** を **オフ**、または `127.0.0.1:7275` で Migaku 無効化。

### Repeat Encounters で「Anki did not retain the repeat encounter」
- **対処法**：Anki の **編集 / ブラウザ** でそのカードを閉じる（開いたノートへの API 更新は無視されます）。

### DeepL で AI ヘルプ / 解説が失敗
- **仕様です。** DeepL は翻訳専用。**Gemini、Groq、OpenAI / OpenRouter、Ollama、LM Studio** を使用。

### 深夜プレイが「昨日」扱いになる
- **仕様です。** **読書日の開始時刻** の既定は **午前 4:00**（**設定 → マイニング → 詳細 → 統計** で変更可）。

---

## それでも解決しないときは：安全なデバッグパッケージを出力

[GameSentenceMiner Discord](https://discord.gg/yP8Qse6bb8) での質問前に安全なログ一式を作成できます：

1. 右上メニュー（**`☰`**）→ **デバッグパッケージを出力**（または **ログ → ログフォルダを開く**）。
2. `desktop.log`・`ocr.log`・`anki-timing.log`・設定を ZIP 化し、ユーザー名・ホームパス・メール・IP・パスワード・API キー・トークンを **自動マスキング**。
3. 中身を確認（ゲームセリフは対象外）し、簡単な状況説明と合わせて Discord サポートへ共有してください。
