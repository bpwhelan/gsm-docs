---
title: GameSentenceMiner へようこそ
sidebar_label: はじめに
slug: /overview
description: GameSentenceMiner の概要 — できること、仕組み、始め方を簡潔に解説します。
---

# GameSentenceMiner へようこそ

**GameSentenceMiner（GSM）** は、ゲームと Anki をつなぐ語学学習ツールです。ウィンドウ切替や手動録画なしで、ゲーム中の辞書検索、音声・スクショ付きカード作成、イマージョン統計の記録ができます。

**現在の GSM は単体完結型のネイティブデスクトップアプリです。** Python 環境もターミナル設定も不要で、OCR・テキストフッカー・ポップアップ辞書・リーディングペインを内蔵しています。

<ImageFrame
  src="/img/desktop/home-ja.png"
  alt="テキスト表示欄、ゲーム切替、オーバーレイ操作、接続ステータスバーを備えた GSM ホーム画面"
  caption="ホーム画面にセリフ表示欄、ゲームランチャー、オーバーレイ切替、接続ステータスが集約されています。"
  badge="デスクトップアプリ"
/>

## GSM の仕組み（30秒でわかる概要） \{#how-gsm-works-the-30-second-version}

毎回のセッションは次の流れで進みます。

```mermaid
flowchart LR
    A["ゲームをプレイ"] --> B["セリフを取得\nフック · OCR · 音声認識"]
    B --> C["単語を検索\nオーバーレイ · ホーム欄"]
    C --> D["Anki カード作成\nYomitan · OwOtan · Hachidori"]
    D --> E["自動でカード強化\n音声 · スクショ · AI 翻訳"]
    B --> F["読書統計を記録\n速度 · 漢字 · 目標"]
```

1. **ゲームをプレイ** — GSM がバックグラウンドで映像・音声のリプレイバッファを記録します（OBS Studio または実験的な内蔵ネイティブキャプチャ）。
2. **セリフを取得** — 内蔵テキストフッカー（ゲームメモリ）、内蔵オフライン OCR（画面）、または Windows 音声認識（話し声）で取り込みます。
3. **単語を検索** — ゲーム上の透過型オーバーレイ（マウス／コントローラー操作）またはホームのリーディングペインで辞書を引けます。
4. **Anki にマイニング** — 新規カードを検知すると、音声区間検出（VAD）で該当セリフの音声を切り出し、スクショ（またはアニメーション AVIF）と任意の AI 翻訳を自動追加します。

<VideoTutorial
  title="GameSentenceMiner の動作デモ（ゲームからのマイニング）"
  src="/img/game_example.mp4"
  autoPlay
  loop
  caption="リアルタイム OCR、ゲーム内辞書検索、音声・スクショ付きカードの自動強化デモ。"
/>

## GSM に標準搭載されている機能 \{#whats-built-right-into-gsm}

<CardGrid columns={2}>
  <NavCard
    title="Anki カードの自動強化"
    description="FireRedVAD・Silero 音声トリミング、静止画／アニメーション AVIF、直後確認・セッション後レビュー、再登場用例追記。"
    to="/docs/features/anki-enhancement"
    icon="zap"
  />
  <NavCard
    title="内蔵 OCR ＆ テキストフック"
    description="オフライン ScreenAI・OneOCR・MeikiOCR・VOCR と、LunaHook・Textractor・Agent・自動 HookFinder を内蔵。"
    to="/docs/getting-text/choosing-a-method"
    icon="scan"
  />
  <NavCard
    title="ゲーム内オーバーレイ ＆ ゲームパッド対応"
    description="Yomitan・OwOtan・Hachidori ポップアップ、Jiten Reader ハイライト、自動ふりがな／ピンイン、コントローラー操作。"
    to="/docs/features/overlay"
    icon="layers"
  />
  <NavCard
    title="AI 翻訳 ＆ 文法解説"
    description="Gemini・Groq・OpenAI・OpenRouter・Ollama・LM Studio・DeepL による翻訳と文法・ニュアンス解説。"
    to="/docs/features/ai-features"
    icon="bot"
  />
  <NavCard
    title="統計・ライブラリ・外部同期"
    description="デスクトップ＆Web ダッシュボード、24 漢字グリッド、日次目標、Jiten/VNDB/AniList/IGDB 連携、Kechimochi・Tadoku 同期。"
    to="/docs/features/stats-and-library"
    icon="sparkles"
  />
  <NavCard
    title="ゼロクリック自動化"
    description="自動シーン切替、ゲーム別 OCR・オーバーレイ自動起動、ランチャー（Steam・Yuzu・Locale Emulator）、実験的ゲーム一時停止。"
    to="/docs/features/autolauncher"
    icon="sliders"
  />
</CardGrid>

## 最初からすべて揃える必要はありますか？ \{#do-i-need-everything-on-day-one}

**いいえ。** 辞書検索だけ、または OCR＋Anki だけで始めて、必要な機能だけ後から有効にできます。

| やりたいこと | 最低限必要なもの |
|---|---|
| **ポップアップ辞書で読むだけ** | GSM ＋ ゲーム（Anki・API キー不要） |
| **音声・スクショ付きカード作成** | GSM ＋ Anki（AnkiConnect）＋ ゲーム |
| **AI 翻訳・文解説を追加** | 無料／有料 API キー（Gemini、Groq、OpenAI、またはローカル Ollama / LM Studio） |
| **読書速度・漢字・目標を記録** | 標準内蔵（追加インストール不要） |

## 対応プラットフォーム一覧 \{#platform-support-at-a-glance}

| プラットフォーム | 対応レベル | 主なポイント |
|---|---|---|
| **Windows (x64)** | フルサポート（推奨） | FFmpeg・OneOCR・ポータブル OBS を自動取得。音声認識やバックグラウンドフックを含む全機能に対応。 |
| **Linux (x64)** | フルデスクトップ ＋ Wine/Proton フック | AppImage / `.deb`（FFmpeg は別途導入）。ネイティブキャプチャ（X11/Wayland/PipeWire）、OBS、OCR、オーバーレイ、Wine/Proton フック対応。 |
| **Steam Deck** | デスクトップ／ゲームモード／PC ストリーミング | デスクトップ単体実行、ゲームモードのネイティブキャプチャ（Gamescope）、PC ストリーミング対応（GSM Remote は未リリース）。 |
| **macOS (14.0 Sonoma 以降)** | 読書・OCR・オーバーレイ・マイニング・統計 | Apple Silicon / Intel `.dmg`（FFmpeg は Homebrew で導入）。テキストフックと音声認識タブは非対応。 |

## 次に読むページ \{#where-should-i-go-next}

<CardGrid columns={2}>
  <NavCard
    title="クイックスタート＆最初のカード作成"
    description="GSM を導入し、6 ステップのセットアップウィザードで約 10 分で最初の音声付きカードを作成。"
    to="/docs/getting-started"
    icon="download"
    badge="まずはここから"
  />
  <NavCard
    title="旧バージョンの GSM からの移行"
    description="旧 Python / Electron 版からの移行やレガシー版ドキュメントの変更点を確認。"
    to="/docs/guides/plugins"
    icon="refresh"
  />
</CardGrid>

:::tip[困ったときに相談したいときは？]
質問・タイトル別設定・最新情報は [GameSentenceMiner Discord](https://discord.gg/yP8Qse6bb8) へ。定番の解決策は [トラブルシューティング & FAQ](/docs/troubleshooting) にまとめています。
:::
