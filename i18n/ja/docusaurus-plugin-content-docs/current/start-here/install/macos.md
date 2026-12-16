---
title: macOS へのインストール
sidebar_label: macOS
slug: /getting-started/macos
description: macOS 14.0 以降（Apple Silicon・Intel）に GameSentenceMiner をインストールする方法。Homebrew での FFmpeg 導入と画面収録権限の設定を解説します。
---

# macOS への GameSentenceMiner のインストール

GameSentenceMiner は **Apple Silicon（`arm64`）** と **Intel（`x64`）** の両方の Mac でネイティブ動作し、**Python の環境構築は不要** です。読書支援、OCR（ネイティブの **Apple Live Text** やオフラインの **ScreenAI** を含む）、ゲーム内オーバーレイ、Anki カードの自動強化、AI 翻訳、統計機能がすべて macOS 上で利用できます。

## 動作環境 \{#system-requirements}

- **macOS 14.0（Sonoma）以降** が必要です（ScreenCaptureKit および最新の WebKit 機能を使用するため）。
- **FFmpeg & ffprobe** を別途インストールしておく必要があります（Homebrew などを使用）。

## ステップ1：FFmpeg をインストールする \{#step-1-install-ffmpeg}

macOS では GSM に FFmpeg が同梱されていません。[Homebrew](https://brew.sh/) を使って一度だけインストールしてください。

```bash
brew install ffmpeg
```

GSM は Finder から起動した場合でも `/opt/homebrew/bin` と `/usr/local/bin` を自動的に探索するため、シェルの `PATH` を調整する必要はありません（*別の方法として、`~/Library/Application Support/` または `~/.config/GameSentenceMiner/ffmpeg/` に `ffmpeg` と `ffprobe` を配置することもできます*）。

## ステップ2：GSM をダウンロードしてインストールする \{#step-2-download--install-gsm}

1. [GameSentenceMiner リリースページ](https://github.com/bpwhelan/GameSentenceMiner/releases/latest) から、お使いの Mac に対応する **`.dmg`** ファイルをダウンロードします。
   - **Apple Silicon（M1 / M2 / M3 / M4）**：`darwin-arm64`
   - **Intel Mac**：`darwin-x64`
2. `.dmg` を開き、**GameSentenceMiner.app** を **アプリケーション** フォルダーにドラッグします。
3. アプリケーションフォルダーから **GameSentenceMiner** を起動します。

:::note[初回起動時に macOS の Gatekeeper 警告が表示された場合]
ビルドが Apple Developer ID で公証されていない場合、初回起動時に macOS にブロックされることがあります。**システム設定 → プライバシーとセキュリティ** を開き、「セキュリティ」セクションまでスクロールして GameSentenceMiner の横にある **このまま開く** をクリックしてください（またはアプリケーションフォルダーでアプリを右クリックして **開く** を選択します）。
:::

## ステップ3：画面収録の権限を許可する \{#step-3-grant-screen-recording-permission}

ネイティブキャプチャと OBS Studio のどちらも、ゲームの映像と音声を取得するために macOS の **画面収録** 権限が必要です。

1. **システム設定 → プライバシーとセキュリティ → 画面収録とシステムオーディオ録音** を開きます。
2. **GameSentenceMiner**（OBS モードを使う場合は **OBS** も）のスイッチをオンにします。
3. 権限を有効にしたら、**GSM を一度終了して再起動** してください。macOS では、アプリを再起動するまで画面収録権限の変更が反映されません。

## ステップ4：キャプチャ方式を選ぶ（ネイティブキャプチャ vs. OBS） \{#step-4-choose-capture-mode-native-capture-vs-obs}

- **ネイティブキャプチャ（実験的・macOS では最も手軽）**：**設定 → デスクトップ → キャプチャ/OBS** を開き、**ネイティブリプレイキャプチャを使う（実験的）** をオンにします。macOS 標準の **ScreenCaptureKit** を使い、映像（VideoToolbox ハードウェアエンコード対応）とシステム音声（GSM 自身の通知音は自動除外）の両方をキャプチャします。
- **OBS Studio（デフォルト）**：[OBS Studio](https://obsproject.com/) を `/Applications/OBS.app` にインストールし、**ツール → WebSocket サーバー設定** で WebSocket サーバーを有効にします（macOS の OBS ではデフォルトポートが **`4455`** です）。GSM の OBS 設定に同じポート番号とパスワードを入力し、リプレイバッファを有効化（推奨：300 秒）したうえで、ゲーム用の **macOS スクリーンキャプチャ** ソースを追加してください。

## macOS で使える機能・使えない機能 \{#what-works-and-what-doesnt-on-macos}

| 機能 | macOS の対応状況 | 備考 |
|---|---|---|
| **内蔵 OCR** | 対応 | **ScreenAI**、**Apple Live Text**、**Google Lens**、**MeikiOCR**、**MIDA+VOCR**、**VOCR** がすべて利用可能。 |
| **ゲーム内オーバーレイ＆辞書リーダー** | 対応 | Yomitan、OwOtan、Hachidori、Jiten Reader、自動ふりがなが動作。 |
| **Anki 強化・AI・統計** | 対応 | 音声・スクショ付きマイニング、直後確認・セッション後レビュー、AI、統計、Kechimochi・Tadoku 同期にフル対応。 |
| **Texthook / Agent** | 非対応 | Windows / Wine 向けメモリフックは macOS に適用できないため、タブは自動的に非表示になります。代わりに OCR をお使いください。 |
| **音声認識** | 非対応 | Windows 専用機能のため、タブは自動的に非表示になります。 |
| **ゲーム一時停止＆自動ランチャー** | 非対応 | プロセスの一時停止や Windows のフォアグラウンドフックは macOS ではサポートされていません。 |

:::tip[macOS 版 OBS のウィンドウ ID について]
macOS で OBS モードを使う場合、ゲームを終了して再起動すると macOS 側で新しいウィンドウ ID が割り当てられることがあります。次回プレイ時に以前設定した OBS のウィンドウキャプチャが真っ黒になった場合は、OBS ソースのプロパティからゲームウィンドウを選び直してください（またはネイティブキャプチャをお試しください）。
:::

## 次のステップ \{#next-step}

<CardGrid columns={2}>
  <NavCard title="クイックスタート＆最初のカード作成" description="セットアップウィザードを完了して、最初の音声付きカードを作成しましょう。" to="/docs/getting-started" icon="zap" />
  <NavCard title="OCR ガイド" description="ScreenAI や Apple Live Text を使って、Mac の画面から直接セリフを読み取る方法を解説します。" to="/docs/features/ocr" icon="scan" />
</CardGrid>
