---
title: 旧版 GSM および Python プラグインからの移行
sidebar_label: 旧版 GSM からの移行
slug: /guides/plugins
description: Rust / Tauri 製の現行 GameSentenceMiner デスクトップアプリでの変更点（Python venv や plugins.py の廃止、ポート 7275 への統一、FireRedVAD、各種後継機能）をまとめています。
---

# 旧版 GSM および Python プラグインからの移行

以前から GameSentenceMiner をお使いの方、あるいは `plugins.py`、`python_venv`、`55000`、OwOCR といった旧版のガイドを見てこちらへ来られた方へ――生まれ変わった現行デスクトップアプリへようこそ！

現行の GSM は、従来の Electron・Node.js・PyQt6 および管理下の Python 環境を廃止し、**ネイティブの Rust + Tauri デスクトップアプリ**としてゼロから作り直されました。これまでの `gsm.db` データベース、学習統計、各種設定、Yomitan 辞書はそのままスムーズに引き継がれ、かつて必要だった煩雑な回避策の多くは不要になっています。

:::info[旧版の Python / Electron 版をお使いですか？]
旧リリース向けのガイドはすべて **[レガシードキュメント](/docs/legacy/overview)** に保存されています（上部ナビゲーションバーのバージョン切替メニューから、いつでも **Current** と **Legacy** を切り替えられます）。
:::

---

## 主な変更点一覧

| 旧版 GSM（Python / Electron） | 現行 GSM（ネイティブ Rust / Tauri） |
|---|---|
| 管理下の `python_venv` + pip / uv による導入 | **Python は一切不要！** 旧 `python_venv` は自動的に退役扱いになります。 |
| 別ウィンドウの PyQt6 設定画面 | アプリ内蔵の **統合「設定」タブ**（全体検索・スコープ付きプロファイル対応）。 |
| デフォルトポート **`55000`** | 統合シングルポート **`7275`**（旧 `55000` の設定を自動移行。Razer Synapse との競合も解消）。 |
| Whisper VAD + Silero VAD | **FireRedVAD** *（デフォルト）* + **Silero VAD v6.3**（旧設定の `WHISPER` は自動的に `FIRERED` へ移行）。 |
| 外部の OwOCR セットアップと Python OCR パッケージ（MangaOCR、EasyOCR、PaddleOCR） | **ネイティブ OCR を内蔵**（デフォルトの ScreenAI、OneOCR、MeikiOCR、MIDA+VOCR、VOCR、Google Lens、Apple Live Text）。 |
| 外部の Agent / Textractor / LunaTranslator を個別導入 | **Texthook / Agent タブを内蔵**（LunaHook、Textractor、Frida Agent + ScreenAI HookFinder）。Linux の Wine / Proton にも対応！ |
| OBS Studio が必須 | **OBS Studio *（デフォルト）* または実験的な内蔵ネイティブキャプチャ**（OBS 不要。SteamOS Gamescope にも対応！）。 |
| 静止画 WebP / GIF スクリーンショット | デフォルト **`avif`** 静止画 + **アニメーション AVIF**（GIF 廃止）+ `.webm` 動画フィールド。 |
| Yomitan のみ対応 | **3 種類の辞書リーダーを内蔵**：**Yomitan**、**OwOtan**、**Hachidori** + ワンクリックのブラウザー辞書インポート。 |
| 手動の `plugins.py` 定期実行スクリプト | **廃止** — アプリ内蔵のネイティブ機能およびローカル HTTP / WebSocket API に置き換えられました（詳細は下記）。 |

---

## `plugins.py` はどうなりましたか？

旧版 GSM では、上級ユーザー向けに `%APPDATA%\GameSentenceMiner\plugins.py` に Python スクリプトを記述し、15 分おきのタイマーで定期実行する仕組みがありました。

**現行のパッケージ版デスクトップアプリでは、`plugins.py` は一切実行されません。** 既存の `plugins.py` ファイル自体はディスク上にそのまま残され（コードが失われないよう、データフォルダーの移動や選択式バックアップの対象にも含まれます）、旧来のバックグラウンド定期実行トリガーのみが自動的に削除されます。

### `plugins.py` で行っていた主な用途の移行先

これまで `plugins.py` で実現していた処理のほとんどは、より高速かつ安全に、使いやすい UI を備えた形で GSM 本体へネイティブ統合されています。

| 旧来 `plugins.py` で行っていたこと | 現行 GSM の内蔵後継機能 |
|---|---|
| 取り込んだゲームテキストの整形・置換 | **[テキスト処理タブ](/docs/features/text-processing)** — ドラッグ＆ドロップで並べ替えられる 14 種のフィルター、正規表現対応の文字列置換、ライブプレビュー、ゲームごとの「除外する文章」機能。 |
| データベースの定期的な重複排除・メンテナンス | **[統計 → ツール](/docs/features/stats-and-library#database-maintenance--game-archiving-tools)** — 定期 VACUUM、ゲームのアーカイブ、重複排除、正規表現クリーンアップ、自動 Jiten / メタデータ取得ジョブを内蔵。 |
| Kechimochi や Tadoku への統計同期 | **[ネイティブ Kechimochi & Tadoku 同期](/docs/stats-and-sync/sync-and-imports)** — 統計 → ツール内に標準搭載（定期実行と安全な照合に対応）。 |
| キャラクター名辞書の自動更新 | **[自動管理キャラクター辞書](/docs/guides/custom-name-dictionary)** — Yomitan、OwOtan、Hachidori、Sudachi へ自動で同期。 |
| 自作スクリプトからカスタムテキストを送信 | **`POST http://127.0.0.1:7275/api/text`** — UTF-8 テキストまたは JSON を GSM のテキスト取り込みパイプラインへ直接送信できます（[テキストフック → ローカル HTTP API](/docs/features/text-hook#3-local-http-api-post-apitext) を参照）。 |
| 外部ツールで GSM のセリフをリアルタイム購読 | **ポート `7275` の統合 WebSocket**：`ws://127.0.0.1:7275/ws/plaintext`（ほか `/ws/texthooker`、`/ws/overlay`）。 |

---

## アップグレード後のチェックリスト

1. **旧ブックマークの更新**：`http://localhost:55000/texthooker`（または `/overview`）を **`http://127.0.0.1:7275/textfeed`** に変更してください（外部ブラウザー版 Yomitan のプロファイル条件 URL も `55000/texthooker` から `7275/textfeed` へ更新してください）。
2. **内蔵の Texthook / Agent タブを試す**：これまで外部の Textractor や Agent を使っていた場合は、フック自動検出とプロファイル保存に対応した GSM 内蔵の **Texthook / Agent** タブをお試しください。
3. **Anki ノート設定の確認**：**Lapis**、**Kiku**、**Senren** を試したい場合は、**設定 → マイニング → Anki → 一般 → 推奨 Anki カードを設定** を実行してください。既存のフィールド割り当てをそのまま使い続ける場合は、自動的に引き継がれます。
4. **旧 Python フォルダーの整理**：残っている旧 `python_venv` フォルダーは GSM によって自動的に退役マークが付きます。問題なく動作することを確認できたら、旧 `python_venv` フォルダーを削除して数 GB 分のディスク容量を解放できます。
