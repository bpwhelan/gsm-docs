---
title: クイックスタート＆最初のカード作成
sidebar_label: クイックスタート
slug: /getting-started
description: GSM の導入からセットアップウィザード完了、音声付き Anki カード作成までを約 10 分で完了するガイド。
---

# クイックスタート＆最初のカード作成

GameSentenceMiner を導入し、内蔵のセットアップウィザードを完了して、約 10 分で最初の Anki カードを作成しましょう。

<VideoTutorial
  placeholder
  title="2分でわかるクイックスタート：セットアップウィザードから最初のカード作成まで"
  duration="約2分"
  description="新規インストール、6 ステップのセットアップウィザード、キャプチャウィザード、音声・スクショ付きカード作成の流れ。"
  targetPath="static/media/tutorials/quick-start.mp4"
  shots={[
    "セットアップウィザードのステップ 1〜2（言語設定・Yomitan への Jitendex 導入）を完了。",
    "ホーム右上の「+ ゲームを追加」から起動中のゲームウィンドウを選択。",
    "4 ステップのテキストキャプチャウィザードを完了（プレビュー確認 → テキストフックまたは OCR）。",
    "オーバーレイまたはホームのリーディングペインで単語にカーソルを合わせ、「+」でカード作成し、音声・スクショを確認。"
  ]}
/>

## はじめる前に \{#before-you-start}

まずお使いの OS 向けに GSM をインストールしてください。

<CardGrid columns={2}>
  <NavCard title="Windows" description="署名済みインストーラー／ポータブル ZIP。FFmpeg・OneOCR・ポータブル OBS を自動取得。" to="/docs/getting-started/windows" icon="monitor" badge="推奨" />
  <NavCard title="Linux" description="AppImage / .deb、FFmpeg 導入、Wayland・X11 のコツ、Wine / Proton テキストフック。" to="/docs/getting-started/linux" icon="terminal" />
  <NavCard title="macOS" description="Apple Silicon / Intel 向け .dmg（macOS 14.0 Sonoma 以降）、Homebrew FFmpeg、画面収録権限。" to="/docs/getting-started/macos" icon="cpu" />
  <NavCard title="Steam Deck" description="デスクトップモード、ゲームモードのネイティブキャプチャ（Gamescope）、PC ストリーミング。" to="/docs/getting-started/deck" icon="gamepad" />
</CardGrid>

カード作成には **Anki** と **AnkiConnect**（コード `2055492159`）が必要です。辞書検索と読書統計だけ使う場合は後から連携できます。

---

## 内蔵セットアップウィザードを進める \{#walk-through-the-built-in-setup-wizard}

初回起動時に **6 ステップのセットアップウィザード** が自動で開きます（再表示：**設定 → 一般 → セットアップガイドを開く**）。

<ImageFrame
  src="/img/desktop/setup-wizard-en.png"
  alt="セットアップウィザード（ステップ 1：言語）"
  caption="ステップ 1：表示言語と学習言語を選択。"
  badge="セットアップウィザード"
/>

<Steps>

### 言語を選ぶ \{#choose-your-languages}

**表示言語**（English、日本語、Українська、中文、한국어、Español）と **学習言語**（デフォルト：日本語）を選びます。OCR の初期設定と入門用辞書が自動で最適化されます。

### 辞書リーダーを選んで入門用辞書をインストールする \{#pick-a-dictionary-reader-and-install-a-starter-dictionary}

GSM には 3 種類のポップアップ辞書リーダー（**Yomitan**・**OwOtan**・**Hachidori**）が内蔵されており、ブラウザー拡張は不要です。

<ImageFrame
  src="/img/desktop/setup-dictionary-en.png"
  alt="セットアップウィザード ステップ 2：Yomitan・OwOtan・Hachidori 選択と Jitendex 導入"
  caption="Yomitan・OwOtan・Hachidori から選び、Jitendex などの入門辞書をワンクリック導入。"
  badge="セットアップウィザード"
/>

- **初めての方**：**Yomitan** のまま **Jitendex を導入・有効化** をクリック。
- **Chrome・Edge・Brave 等の Chromium 既存ユーザー**：後から **設定 → 辞書** で Yomitan / Hachidori 辞書をワンクリック取り込み可能（[Anki と辞書の設定](/docs/getting-started/yomitan-anki)）。

### 最初のゲームを追加する \{#add-your-first-game}

ゲームをウィンドウまたはボーダーレスフルスクリーンで起動し、**ホーム** 右上の **`+ ゲームを追加`** からウィンドウを選びます。

<ImageFrame
  src="/img/desktop/home-capture-en.png"
  alt="起動中ウィンドウのサムネイル一覧からゲームを選ぶ画面"
  caption="ライブサムネイルから対象ゲームをワンクリック選択。"
  badge="ゲームを追加"
/>

続いて **テキストキャプチャウィザード** が開き、プレビュー確認とテキスト取得方法の選択を行います。

<ImageFrame
  src="/img/guides/capture-wizard.png"
  alt="テキストキャプチャウィザードのプレビュー確認画面"
  caption="4 ステップのウィザードで画面キャプチャを確認してからテキストフック／OCR を設定。"
  badge="キャプチャウィザード"
/>

### テキストの取得を開始する \{#start-capturing-text}

取得方法を選びます（[テキスト取得方法の選び方](/docs/getting-text/choosing-a-method)）。

- **ビジュアルノベル・フック対応 PC / Wine ゲーム**：**Texthook / Agent** → **フックを検索** を押し、1〜2 行進めて正常なフックを選択（3 行受信で自動保存）。
- **その他のゲーム（RPG、キャプチャカード、フック非対応、macOS）**：**OCR** タブでセリフ欄を緑枠で囲み、**自動OCRを開始** をクリック。

取り込まれたセリフは **ホーム** のリーディングペインに表示されます。

### Anki を接続する（任意・約2分） \{#connect-anki-optional-2-minutes}

AnkiConnect 導入済みの Anki を起動し、ウィザードの **Ankiを設定**（または **設定 → マイニング → Anki → 一般 → 推奨 Anki カードを設定**）をクリックします。

**推奨カードセットアップアシスタント** が定番ノートタイプ（**Lapis**・**Kiku**・**Senren**）の取得・インポート、フィールド割り当て、GSM 内 Yomitan プロファイル作成を自動実行します（JSON や Handlebars の手動コピー不要）。

独自ノートタイプは [Anki と辞書の設定](/docs/getting-started/yomitan-anki) を参照してください。

### 単語を調べて最初のカードを作成する \{#look-up-a-word-and-mine-your-first-card}

- **ホーム画面**：<KeyCombo keys="Shift" /> を押しながらリーディングペインの単語にホバー。
- **ゲーム画面上**：ホーム左サイドバーで **オーバーレイ** をオンにし、テキストにホバー（ゲームパッド操作も可）。

ポップアップの **`+`** をクリックすると、GSM が音声とスクショを自動付与し、保存前に確認・トリミングできるカード確認ウィンドウを開きます。

<ImageFrame
  src="/img/desktop/card-ja.png"
  alt="単語・例文・スクショ選択・音声トリミングを備えたカード確認ウィンドウ"
  caption="スクショと音声を確認・微調整して「確定」をクリック。"
  badge="カード確認"
/>

</Steps>

## 次にチェックしたいガイド \{#what-to-explore-next}

<CardGrid columns={2}>
  <NavCard title="Anki と辞書の設定" description="Lapis・Kiku・Senren ノートタイプ、ブラウザー辞書インポート、AnkiConnect のコツ。" to="/docs/getting-started/yomitan-anki" icon="book" />
  <NavCard title="ゲーム内オーバーレイ" description="長押し表示（Push-to-Show）、自動ふりがな、Jiten Reader ハイライト、Magpie 併用。" to="/docs/features/overlay" icon="layers" />
  <NavCard title="OCR ガイド" description="5 種類の範囲枠、高速オフライン OCR の選び方、メニュー読み取りホットキー。" to="/docs/features/ocr" icon="scan" />
  <NavCard title="トラブルシューティング & FAQ" description="画面が真っ黒・音声途切れなど、定番トラブルの確認済み解決策。" to="/docs/troubleshooting" icon="help" />
</CardGrid>
