---
title: クイックスタート＆最初のカード作成
sidebar_label: クイックスタート
slug: /getting-started
description: 新規ダウンロードから辞書検索、音声付き Anki カードの最初の 1 枚を作成するまでを約 10 分で完了するガイドです。
---

# クイックスタート＆最初のカード作成

ゲームを始める前に、このドキュメントをすべて読み切る必要はありません。以下の短い手順に沿って GameSentenceMiner をインストールし、内蔵のセットアップウィザードを完了して、さっそく最初の Anki カードを 1 枚作ってみましょう。

<VideoTutorial
  placeholder
  title="2分でわかるクイックスタート：セットアップウィザードから最初のカード作成まで"
  duration="約2分"
  description="GSM の新規インストールから 6 ステップのセットアップウィザードの完了、ゲームウィンドウの選択、キャプチャウィザードの実行、音声・スクリーンショット付きカードの 1 枚作成までをまとめた短い画面録画ガイドです。"
  targetPath="static/media/tutorials/quick-start.mp4"
  shots={[
    "GSM を初回起動し、セットアップウィザードのステップ 1〜2（言語設定と Yomitan への Jitendex 導入）を完了する。",
    "ホーム画面の「+ ゲームを追加」をクリックし、起動中のゲームウィンドウを選択する。",
    "4 ステップのテキストキャプチャウィザードを完了する（プレビュー確認 → テキストフックまたは OCR を選択）。",
    "オーバーレイまたはホームのリーディングペインで単語にカーソルを合わせ、「+」をクリックして Anki カードを作成し、切り出された音声とスクリーンショットが表示される確認ウィンドウを見せる。"
  ]}
/>

## はじめる前に \{#before-you-start}

まずはお使いの OS に合わせて GSM をインストールしてください。各ガイドは短くまとまっており、OS ごとに必要な前提環境をわかりやすく案内しています。

<CardGrid columns={2}>
  <NavCard title="Windows" description="署名済みインストーラーまたはポータブル ZIP。FFmpeg、OneOCR、ポータブル版 OBS を自動ダウンロード。" to="/docs/getting-started/windows" icon="monitor" badge="推奨" />
  <NavCard title="Linux" description="AppImage または .deb パッケージ、FFmpeg の導入、Wayland / X11 のコツ、Wine / Proton テキストフック。" to="/docs/getting-started/linux" icon="terminal" />
  <NavCard title="macOS" description="Apple Silicon / Intel 向け .dmg（macOS 14.0 Sonoma 以降）、Homebrew での FFmpeg 導入、画面収録権限。" to="/docs/getting-started/macos" icon="cpu" />
  <NavCard title="Steam Deck" description="デスクトップモードでのネイティブ実行、ゲームモードのネイティブキャプチャ（Gamescope）、PC ストリーミング。" to="/docs/getting-started/deck" icon="gamepad" />
</CardGrid>

フラッシュカードを作成したい場合は、**Anki** をインストールし、**AnkiConnect** アドオン（コード `2055492159`）を導入しておいてください。まずは辞書検索と読書統計だけ使いたい場合は、Anki の設定をスキップして後から連携することもできます。

---

## 内蔵セットアップウィザードを進める \{#walk-through-the-built-in-setup-wizard}

GSM を初めて起動すると、**6 ステップのセットアップウィザード** が自動的に開きます（あとからいつでも **設定 → 一般 → セットアップガイドを開く** で開き直せます）。

<ImageFrame
  src="/img/desktop/setup-wizard-en.png"
  alt="GameSentenceMiner の初回起動時セットアップウィザード（ステップ 1：言語）"
  caption="セットアップウィザードのステップ 1：アプリの表示言語と学習する言語を選びます。"
  badge="セットアップウィザード"
/>

<Steps>

### 言語を選ぶ \{#choose-your-languages}

**表示言語**（English、日本語、Українська、中文、한국어、Español）と **学習言語**（デフォルト：日本語）を選びます。学習言語を選ぶと、OCR の初期設定が最適化され、おすすめの入門用辞書が提案されます。

### 辞書リーダーを選んで入門用辞書をインストールする \{#pick-a-dictionary-reader-and-install-a-starter-dictionary}

GSM には 3 種類のポップアップ辞書リーダー（**Yomitan**、**OwOtan**、**Hachidori**）が内蔵されているため、ゲーム中に単語を調べるためにブラウザー拡張機能と格闘する必要はありません。

<ImageFrame
  src="/img/desktop/setup-dictionary-en.png"
  alt="Yomitan、OwOtan、Hachidori の選択とワンクリックでの Jitendex インストールが表示されたセットアップウィザードのステップ 2"
  caption="定番の Yomitan、または OwOtan・Hachidori を選び、ワンクリックで Jitendex などの入門用辞書を導入できます。"
  badge="セットアップウィザード"
/>

- 初めての方は **Yomitan** のままにして、**Jitendex を導入・有効化** をクリックするのがおすすめです。
- Chrome、Edge、Brave などの Chromium 系ブラウザーですでに Yomitan や Hachidori を設定済みの方は、あとから **設定 → 辞書** で既存の辞書をワンクリックでインポートできます（詳しくは [Anki と辞書の設定](/docs/getting-started/yomitan-anki) をご覧ください）。

### 最初のゲームを追加する \{#add-your-first-game}

ゲームをウィンドウモードまたはボーダーレスフルスクリーンで起動します。GSM の **ホーム** タブ右上にある **`+ ゲームを追加`** をクリックし、サムネイル一覧からゲームウィンドウを選びます。

<ImageFrame
  src="/img/desktop/home-capture-en.png"
  alt="最近フォーカスしたウィンドウのリアルタイムサムネイルが表示されるゲーム追加のキャプチャ選択画面"
  caption="開いているウィンドウのリアルタイムサムネイルが表示されるため、対象のゲームをワンクリックで選べます。"
  badge="ゲームを追加"
/>

ゲームを追加するとすぐに **テキストキャプチャウィザード** が開き、ゲームのプレビュー表示を確認したうえで、そのゲームからセリフを取得する方法を選べます。

<ImageFrame
  src="/img/guides/capture-wizard.png"
  alt="テキストフックまたは OCR を選ぶ前にゲームのライブキャプチャプレビューを確認するテキストキャプチャウィザード"
  caption="4 ステップのテキストキャプチャウィザードでゲーム画面が正しく映っていることを確認してから、テキストフックまたは OCR を設定します。"
  badge="キャプチャウィザード"
/>

### テキストの取得を開始する \{#start-capturing-text}

ゲームから GSM へセリフを取り込む方法は大きく 2 通りあります（どちらを選ぶべきか迷う場合は [テキスト取得方法の選び方](/docs/getting-text/choosing-a-method) を参考にしてください）。

- **ビジュアルノベルやフック対応の PC / Wine ゲーム**：**Texthook / Agent** タブを開き、**フックを検索** をクリックします。ゲーム内でセリフを 1〜2 行進め、きれいな文章が表示されているフックをクリックすると、3 行受信した時点で GSM がそのフックを自動保存します。
- **その他のゲーム（RPG、家庭用ゲーム機のキャプチャカード、フック非対応ゲーム、macOS など）**：**OCR** タブを開き、セリフ欄を囲むように緑色の枠を描いて **自動OCRを開始** をクリックします。

テキストの取得が始まると、**ホーム** タブのリーディングペイン（テキスト表示欄）にセリフがリアルタイムで表示されます。

### Anki を接続する（任意・約2分） \{#connect-anki-optional-2-minutes}

AnkiConnect を導入した Anki が起動している状態で、セットアップウィザード内の **Ankiを設定** をクリックします（または **設定 → マイニング → Anki → 一般 → 推奨 Anki カードを設定** を開きます）。

GSM 内蔵の **推奨カードセットアップアシスタント** を使えば、定番のコミュニティ製ノートタイプ（**Lapis**、**Kiku**、**Senren**）のダウンロードとインポート、すべてのフィールドの自動マッピング、GSM 内の Yomitan プロファイル作成までを自動で行えます。JSON や Handlebars テンプレートを手動でコピーする必要はありません。

詳細な設定や独自のノートタイプを使いたい場合は、[Anki と辞書の設定](/docs/getting-started/yomitan-anki) をご覧ください。

### 単語を調べて最初のカードを作成する \{#look-up-a-word-and-mine-your-first-card}

単語の検索は次の 2 か所で行えます。

- **GSM のホーム画面上**：<KeyCombo keys="Shift" /> キーを押しながら、リーディングペイン内の単語にマウスカーソルを合わせます。
- **ゲーム画面の真上**：ホーム画面の左サイドバーから **オーバーレイ** をオンにし、ゲーム上のテキストにマウスカーソルを合わせます（ゲームパッドでの操作も可能です）。

辞書のポップアップに表示される **`+`** ボタンをクリックすると、その単語が Anki に追加されます。1〜2 秒ほどで GSM がセリフの音声とゲームのスクリーンショットを自動取得してカードに反映し、保存前に内容を確認・微調整できる「カード確認ウィンドウ」が開きます。

<ImageFrame
  src="/img/desktop/card-ja.png"
  alt="マイニングした単語、例文、スクリーンショット選択、音声トリミング操作を表示する GSM のカード確認ウィンドウ"
  caption="スクリーンショットを確認し、必要に応じて音声をトリミングして「確定」をクリックすれば Anki カードの完成です。"
  badge="カード確認"
/>

</Steps>

## 次にチェックしたいガイド \{#what-to-explore-next}

最初の 1 枚が Anki に登録できたら、もう準備はバッチリです！さらに快適に使いたくなったら、次のガイドもぜひチェックしてみてください。

<CardGrid columns={2}>
  <NavCard title="Anki と辞書の設定" description="推奨ノートタイプ（Lapis、Kiku、Senren）、ブラウザーからの辞書インポート、AnkiConnect の活用Tips。" to="/docs/getting-started/yomitan-anki" icon="book" />
  <NavCard title="ゲーム内オーバーレイ" description="長押し表示（Push-to-Show）、自動ふりがな、Jiten Reader のハイライト、Magpie との併用設定。" to="/docs/features/overlay" icon="layers" />
  <NavCard title="OCR ガイド" description="5 種類の範囲枠の使い分け、高速なオフライン OCR エンジンの選び方、メニュー読み取りホットキーの設定。" to="/docs/features/ocr" icon="scan" />
  <NavCard title="トラブルシューティング & FAQ" description="画面が真っ黒になる、音声が途中で切れるなどのトラブルに対する確認済みの解決策はこちら。" to="/docs/troubleshooting" icon="help" />
</CardGrid>
