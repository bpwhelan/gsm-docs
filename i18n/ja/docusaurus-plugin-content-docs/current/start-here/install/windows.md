---
title: Windows へのインストール
sidebar_label: Windows
slug: /getting-started/windows
description: ターミナル操作や Python の環境構築なしで、Windows 10 / Windows 11 に GameSentenceMiner をインストールする方法を解説します。
---

# Windows への GameSentenceMiner のインストール

Windows は GSM のメインプラットフォームであり、すべての機能に完全対応しています。FFmpeg・OneOCR・ポータブル版 OBS Studio の初回自動ダウンロード、内蔵テキストフック、ゲーム単位で音声を分離できるネイティブキャプチャ、音声認識、ゲームバックグラウンドフックまで、余すところなく利用できます。

## 動作環境 \{#system-requirements}

- **OS**：Windows 10（ゲーム単位のプロセス音声キャプチャを使う場合はバージョン 2004 以降を推奨）または Windows 11、**64 ビット（`x64`）**
- **WebView2 ランタイム**：Windows 11 および大半の Windows 10 環境には標準搭載されています。入っていない場合も、GSM のインストーラーが自動でダウンロードします。
- **Python、Node.js、FFmpeg の手動セットアップは不要です。**

## ダウンロードとインストール \{#download--install}

[GameSentenceMiner リリースページ](https://github.com/bpwhelan/GameSentenceMiner/releases/latest) から最新版をダウンロードしてください。

<Tabs>
<TabItem value="installer" label="インストーラー（推奨）" default>

1. **`GameSentenceMiner-Setup-<version>.exe`**（署名済み Windows インストーラー）をダウンロードします。
2. インストーラーを起動し、お好みのインストーラー言語（English、日本語、または Українська）を選びます。
3. 現在のユーザーアカウント向けにクリーンインストールされ（インストールに管理者権限は不要）、スタートメニューやデスクトップにショートカットが作成されます。
4. **GameSentenceMiner** を起動します。

</TabItem>
<TabItem value="portable" label="ポータブル ZIP">

1. **`GameSentenceMiner-<version>-win-unpacked.zip`** をダウンロードします。
2. 書き込み権限のある任意のフォルダーに展開します（更新時に管理者権限が必要になるため、`C:\Program Files` 配下は避けてください）。
3. **`GameSentenceMiner.exe`** を実行します（完全に独立したポータブルプロファイルフォルダーを使いたい場合は、起動引数に `-profile <path>` を指定できます）。

</TabItem>
</Tabs>

:::info[旧バージョンの Electron / Python 版 GSM からアップグレードする場合]
旧 Electron 版からアップグレードする際は、移行前にインストーラーが確認画面を表示し、`gsm.db` データベースと設定ファイルを `backup/electron-handoff/<timestamp>` にバックアップしたうえで、旧インストールと古い `python_venv` フォルダーを自動で整理します。マイニング履歴や統計、辞書データはそのまま安全に引き継がれます。
:::

## 初回起動時に行われること \{#what-happens-on-first-launch}

Windows で GSM を初めて起動すると、次の 2 つが自動的に進みます。

1. **初回ダウンロード** がバックグラウンドで実行され、Windows 向けの補助ツールが取得・検証されます。
   - **FFmpeg & ffprobe**（セリフ音声のトリミングや、スクリーンショット／アニメーション AVIF の生成に使用）
   - **OneOCR** ランタイム（高速なローカル・オフライン OCR）
   - **ポータブル版 OBS Studio**（デフォルトの OBS キャプチャ方式を使用する場合。GSM のデータフォルダー内で独立管理されるため、配信用などに既存の OBS を入れていても設定が干渉しません）
2. **6 ステップのセットアップウィザード** が開き、言語設定、辞書導入、最初のゲームの追加、Anki 連携まで順番に案内してくれます。

:::tip[OBS を一切使わずに済ませたい場合]
**設定 → デスクトップ → キャプチャ/OBS → ネイティブリプレイキャプチャを使う（実験的）** をオンにすると、GSM 内蔵の **ネイティブキャプチャ** モードを試せます。Windows では Windows Graphics Capture とゲーム単位の WASAPI 音声分離を組み合わせるため、OBS なしで Discord やブラウザーの音を混ぜずにゲーム音声だけをきれいに録音できます。詳しくは [OBS とネイティブキャプチャの比較](/docs/getting-text/game-capture) をご覧ください。
:::

## Windows で知っておくと便利なヒント \{#useful-windows-tips}

- **管理者権限で動作するゲーム**：一部のアンチチート付きランチャーや古いビジュアルノベルなど、管理者権限で起動するゲームに対しては、通常権限のアプリからのキャプチャやフックが Windows 側でブロックされます。GSM はこれを自動検知し、必要なときにワンクリックの **GSM を管理者として再起動** バナーを表示します。GSM を管理者として実行している場合でも、GSM の **ゲームを起動** ボタンから起動するゲームは安全に通常ユーザー権限で起動されます。
- **GSM のデータ保存先を変更する**：録画ファイルやデータベースを `C:` ドライブに置きたくない場合は、**設定 → デスクトップ → データフォルダー → データフォルダーを変更** からまとめて別の場所へ移動できます。録画ファイルの保存先も **設定 → マイニング → 一般 → ファイル・フォルダー** で変更可能です。
- **キャプチャカード（Nintendo Switch、PS5、Steam Deck など）**：OBS モードで自動対応しています（**`+ ゲームを追加`** → **キャプチャカード/カメラを検索** にチェック）。GSM がキャプチャカードの映像デバイスと音声デバイスを自動でペアリングします。

## 次のステップ \{#next-step}

<CardGrid columns={2}>
  <NavCard title="クイックスタート＆最初のカード作成" description="セットアップウィザードを完了して、最初の音声付きカードを作成しましょう。" to="/docs/getting-started" icon="zap" />
  <NavCard title="Anki と辞書の設定" description="AnkiConnect を接続し、Lapis・Kiku・Senren を数分でセットアップします。" to="/docs/getting-started/yomitan-anki" icon="book" />
</CardGrid>
