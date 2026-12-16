---
title: GameSentenceMiner へようこそ
sidebar_label: はじめに
slug: /overview
description: GameSentenceMiner の概要をわかりやすく紹介 — 何ができるのか、仕組みの全体像、どこから始めればよいかを解説します。
---

# GameSentenceMiner へようこそ

**GameSentenceMiner（GSM）** は、あらゆるビデオゲームを快適な語学学習ツールに変えてくれるアプリです。ゲームと Anki のあいだに静かに常駐し、プレイしながらその場で単語を調べたり、キャラクターの音声とスクリーンショット付きのフラッシュカードを作成したり、日々のイマージョン学習の記録を自動で集計したりできます。頻繁にウィンドウを切り替えたり、手動でクリップを録画したりする必要はありません。

以前のバージョンの GSM を使ったことがある方にとっては、大きな進化に気づくはずです。**現在の GSM は、単体で完結するネイティブデスクトップアプリになりました。** Python 環境のインストールもターミナルでの複雑な初期設定も不要で、かつて個別に管理していたツール（OCR、テキストフッカー、ポップアップ辞書、テキスト表示欄）のほとんどがアプリ本体に内蔵されています。

<ImageFrame
  src="/img/desktop/home-ja.png"
  alt="リアルタイムのテキスト表示欄、ゲーム切替、オーバーレイ操作、接続ステータスバーを備えた GameSentenceMiner のホーム画面"
  caption="GSM のホーム画面では、リアルタイムのセリフ表示欄、ゲームランチャー、オーバーレイの切り替え、各ツールの接続状態が 1 つのウィンドウにまとまっています。"
  badge="デスクトップアプリ"
/>

## GSM の仕組み（30秒でわかる概要） \{#how-gsm-works-the-30-second-version}

GSM を使うために専門的な仕組みを暗記する必要はありません。どのゲームでも、毎回のセッションは同じシンプルな流れで進みます。

```mermaid
flowchart LR
    A["🎮 ゲームをプレイ"] --> B["📝 セリフを取得\n(テキストフック・OCR・音声認識)"]
    B --> C["🔍 単語を検索\n(ゲーム内オーバーレイ / ホーム表示欄)"]
    C --> D["🗂️ Ankiカードを作成\n(Yomitan・OwOtan・Hachidori・JL)"]
    D --> E["✨ GSMが自動強化\n(音声・スクショ・AI翻訳)"]
    B --> F["📊 学習統計を記録\n(文字数・読書速度・漢字・目標)"]
```

1. **普段どおりにゲームをプレイします。** そのあいだ、GSM がバックグラウンドで直近の映像と音声をリプレイバッファとして常時記録します（OBS Studio または GSM 内蔵の実験的なネイティブキャプチャを使用）。
2. **ゲームのセリフが自動的に GSM に流れ込みます。** 内蔵のテキストフッカーでゲームメモリから直接取得する方法、内蔵のオフライン OCR で画面から読み取る方法、さらに Windows の音声認識を使って話し声から文字起こしする方法まで選べます。
3. **わからない単語をその場で調べます。** ゲーム画面に重ねて表示される透過型の「ゲーム内オーバーレイ」（マウスやコントローラーで操作可能）、または GSM のホーム画面にあるリーディングペイン上で、そのままポップアップ辞書を使えます。
4. **単語を Anki にマイニングします。** 新しいカードの作成を GSM が自動検知し、音声区間検出（VAD）でリプレイバッファから該当するセリフの音声を正確に切り出し、スクリーンショット（またはアニメーション AVIF）を取得し、必要に応じて AI 翻訳も追加してカードを自動で仕上げます。

<VideoTutorial
  title="GameSentenceMiner の動作デモ（ゲームからのマイニング）"
  src="/img/game_example.mp4"
  autoPlay
  loop
  caption="リアルタイム OCR、ゲーム内でのポップアップ辞書検索、音声・スクリーンショット付きの Anki カード自動強化の流れ。"
/>

## GSM に標準搭載されている機能 \{#whats-built-right-into-gsm}

<CardGrid columns={2}>
  <NavCard
    title="Anki カードの自動強化"
    description="FireRedVAD や Silero による音声トリミング、静止画・アニメーション AVIF スクリーンショット、直後確認／セッション後レビュー、再登場した単語の用例追記に対応。"
    to="/docs/features/anki-enhancement"
    icon="zap"
  />
  <NavCard
    title="内蔵 OCR ＆ テキストフック"
    description="オフライン動作の ScreenAI、OneOCR、MeikiOCR、VOCR に加え、LunaHook、Textractor、Agent、自動 HookFinder をすべて標準搭載。"
    to="/docs/getting-text/choosing-a-method"
    icon="scan"
  />
  <NavCard
    title="ゲーム内オーバーレイ ＆ ゲームパッド対応"
    description="Yomitan、OwOtan、Hachidori のポップアップをゲーム上に直接表示。Jiten Reader のハイライト、自動ふりがな／ピンイン表示、フルコントローラー操作にも対応。"
    to="/docs/features/overlay"
    icon="layers"
  />
  <NavCard
    title="AI 翻訳 ＆ 文法解説"
    description="Gemini、Groq、OpenAI、OpenRouter、Ollama、LM Studio、DeepL を使って、自然な翻訳や文法・ニュアンスのオンデマンド解説を取得できます。"
    to="/docs/features/ai-features"
    icon="bot"
  />
  <NavCard
    title="統計・ライブラリ・外部同期"
    description="デスクトップ＆ Web ダッシュボード、24 種類の漢字グリッド、日次目標、Jiten・VNDB・AniList・IGDB からのゲーム情報取得、Kechimochi や Tadoku との同期に対応。"
    to="/docs/features/stats-and-library"
    icon="sparkles"
  />
  <NavCard
    title="ゼロクリック自動化"
    description="自動シーン切り替え、ゲームごとの OCR・オーバーレイ自動起動、ゲームランチャー（Steam・Yuzu・Locale Emulator）、実験的なゲーム一時停止機能を備えています。"
    to="/docs/features/autolauncher"
    icon="sliders"
  />
</CardGrid>

## 最初からすべて揃える必要はありますか？ \{#do-i-need-everything-on-day-one}

**いいえ！** Anki を使わず「ゲームの読書＋ポップアップ辞書検索」だけで始める方も多いですし、「OCR＋Anki カード作成」だけ（AI や外部統計同期なし）で使う方もたくさんいます。使いたい機能だけを後から少しずつ有効にできます。

| やりたいこと | 最低限必要なもの |
|---|---|
| **ポップアップ辞書付きでゲームを読むだけ** | GSM ＋ ゲーム（Anki や API キーは不要） |
| **音声・スクショ付きで Anki カードを作成する** | GSM ＋ Anki（AnkiConnect を導入）＋ ゲーム |
| **AI 翻訳や文の解説を追加する** | 無料または有料の API キー（Gemini、Groq、OpenAI、またはローカルの Ollama / LM Studio） |
| **読書速度・漢字・目標を記録する** | 標準で内蔵されているため、追加インストールは不要 |

## 対応プラットフォーム一覧 \{#platform-support-at-a-glance}

| プラットフォーム | 対応レベル | 主なポイント |
|---|---|---|
| **Windows (x64)** | フルサポート（推奨） | FFmpeg、OneOCR、ポータブル版 OBS を自動ダウンロード。音声認識やゲームバックグラウンドフックを含む全機能に対応。 |
| **Linux (x64)** | フルデスクトップ ＋ Wine/Proton フック | AppImage または `.deb` で導入可能（FFmpeg は別途インストール）。ネイティブキャプチャ（X11/Wayland/PipeWire）、OBS、OCR、オーバーレイ、Wine/Proton テキストフックに対応。 |
| **Steam Deck** | デスクトップモード、ゲームモード、またはリモート | デスクトップモードでのネイティブ実行、ゲームモードでのネイティブキャプチャ（Gamescope）、または GSM Remote / ストリーミングによるデスクトップ PC 連携に対応。 |
| **macOS (14.0 Sonoma 以降)** | 読書・OCR・オーバーレイ・マイニング・統計 | Apple Silicon / Intel 両対応の `.dmg`（FFmpeg は Homebrew で導入）。テキストフックおよび音声認識タブは macOS 非対応。 |

## 次に読むページ \{#where-should-i-go-next}

<CardGrid columns={2}>
  <NavCard
    title="クイックスタート＆最初のカード作成"
    description="GSM をインストールし、6 ステップのセットアップウィザードを進めて、約 10 分で最初の音声付きカードを作成しましょう。"
    to="/docs/getting-started"
    icon="download"
    badge="まずはここから"
  />
  <NavCard
    title="旧バージョンの GSM からの移行"
    description="以前の Python / Electron 版からお越しの方や、レガシー版ドキュメントをお探しの方はこちらで変更点を確認できます。"
    to="/docs/guides/plugins"
    icon="refresh"
  />
</CardGrid>

:::tip[困ったときに相談したいときは？]
[GameSentenceMiner Discord](https://discord.gg/yP8Qse6bb8) に参加すると、コミュニティメンバーへの質問や、タイトル別の設定ノウハウ、最新リリース情報などをチェックできます。よくある問題と確認済みの解決策をまとめた [トラブルシューティング & FAQ](/docs/troubleshooting) もあわせてご覧ください。
:::
