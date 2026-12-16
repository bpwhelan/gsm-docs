---
title: AI 翻訳＆文章解説
sidebar_label: AI 機能
slug: /features/ai-features
description: Gemini、Groq、OpenAI、OpenRouter、Ollama、LM Studio、DeepL を設定し、文脈を踏まえた翻訳や文法解説、カスタムプロンプトを活用できます。
---

# AI 翻訳＆文章解説

スラングの多いセリフや難しい文法表現、文脈が分かりにくい一文に詰まってしまったことはありませんか？GSM はクラウドやローカルの AI モデルと直接連携し、直近 10 行の会話ログとキャラクター情報を踏まえた**文脈対応の翻訳**や、インタラクティブな **AI ヘルプ / 文章解説**を、ホームの読書ペイン、テキストフィード、オーバーレイ、Anki カード上でそのまま提供します。

<ImageFrame
  src="/img/desktop/ai-ja.png"
  alt="プロバイダー選択、モデル選択、予備モデルが表示されている GSM マイニング設定の AI・翻訳パネル"
  caption="設定 → マイニング → AI・翻訳で、好みのクラウドまたはローカル AI プロバイダーを構成できます。"
  badge="AI・翻訳"
/>

:::info[「翻訳を Anki に追加」と手動翻訳・AI ヘルプの違い]
**設定 → マイニング → AI・翻訳**にある**翻訳を Anki に追加**（`ai.enabled`）の切り替えは、新しい Anki カードを作成するたびに AI 翻訳を自動生成して書き込むかどうか**だけ**を制御します。

**翻訳を Anki に追加**を **OFF** にしたままでも、必要なときだけいつでも**翻訳**（オーバーレイでは <KeyCombo keys="Alt+T" />、テキストフィードでは翻訳ボタン）や **AI ヘルプ / 解説**を利用できます。
:::

---

## 対応プロバイダー

予算・プライバシー・PC スペックに合わせて、**設定 → マイニング → AI・翻訳 → 一般**からプロバイダーを選択できます。

| プロバイダー | 料金 / 枠 | デフォルトモデル | AI ヘルプ / 解説対応？ | おすすめの用途 |
|---|---|---|---|---|
| **Gemini** *（既定）* | 無料枠あり（地域制限あり）または従量課金 API | `gemini-3.5-flash-lite` *（予備：`gemma-4-31b-it`）* | はい | 高速で手頃な日常翻訳＆解説。ゲーム作品向けのセーフティ緩和設定も内蔵。 |
| **Groq** | 無料枠あり＋高速な有料枠 | `openai/gpt-oss-120b` *（予備：`openai/gpt-oss-20b`。`llama-3.3-70b-versatile` や `llama-4-scout` も利用可）* | はい | 超低遅延での高速レスポンス。 |
| **OpenAI / OpenRouter / カスタム** | 従量課金 API *（ChatGPT Plus とは別契約）* | カスタム / GPT モデル | はい | OpenAI 公式（`https://api.openai.com/v1`）、**OpenRouter**（`https://openrouter.ai/api/v1` で Claude や DeepSeek などを使用）、任意の OpenAI 互換エンドポイントに対応。**Reasoning Effort**（`none`〜`max`）の調整機能付き。 |
| **Ollama** *（ローカル）* | **完全無料＆プライベート**（自分の PC 上で実行） | `llama3`（pull 済みの任意モデル） | はい | 性能の良い GPU をお持ちのオフライン派向け（`http://localhost:11434`、API キー不要）。 |
| **LM Studio** *（ローカル）* | **完全無料＆プライベート** | LM Studio で読み込み済みの任意モデル | はい | ローカルの GGUF / MLX モデルを手軽に GUI 管理したい方向け（`http://localhost:1234/v1`）。 |
| **DeepL** | 無料 API 枠（月 50 万文字）または Pro API | DeepL Translator API | **いいえ** *（翻訳専用）* | LLM の前置きがない、すっきりした直訳寄りの機械翻訳。**DeepL API** キーが必要（通常の DeepL 翻訳サブスクリプションとは別物です）。 |

### 自動予備モデル（レート制限のストレスゼロ）

すべての LLM プロバイダーに**予備モデル**（Backup Model）欄があります。メインモデルがレート制限や一時的な障害に遭遇しても、GSM が自動的に予備モデルで再試行するため、ゲームプレイを邪魔しません。

---

## クイックセットアップガイド

<Tabs>
<TabItem value="gemini" label="Gemini（推奨）" default>

1. [Google AI Studio](https://aistudio.google.com/apikey) を開き、API キーを作成します。
2. GSM で **設定 → マイニング → AI・翻訳 → 一般**を開きます。
3. **プロバイダー**を **Gemini** に設定し、API キーを貼り付けます。
4. デフォルトモデル（`gemini-3.5-flash-lite`）と予備モデル（`gemma-4-31b-it`）をそのまま使うか、**モデルを更新**（Refresh models）をクリックして別のモデルを選びます（全カタログを表示したい場合は *Show other API models* をオンにします）。

</TabItem>

<TabItem value="groq" label="Groq">

1. [console.groq.com/keys](https://console.groq.com/keys) で無料 API キーを作成します。
2. **プロバイダー**を **Groq** に設定し、キーを貼り付けます。
3. `openai/gpt-oss-120b`、`llama-3.3-70b-versatile`、または `meta-llama/llama-4-scout-17b-16e-instruct` を選びます（予備モデルには軽快な `openai/gpt-oss-20b` がおすすめです）。

</TabItem>

<TabItem value="openai" label="OpenAI / OpenRouter">

1. [platform.openai.com](https://platform.openai.com/) *（注意：API の課金は ChatGPT サブスクリプションとは別です）* または [openrouter.ai/keys](https://openrouter.ai/keys) で API キーを作成します。
2. **プロバイダー**を **OpenAI** に設定します。
3. **ベース URL** を設定します。
   - OpenAI：`https://api.openai.com/v1`
   - OpenRouter：`https://openrouter.ai/api/v1`
4. API キーを入力し、使用するモデル ID を選択または入力します。推論モデルを使う場合は **Reasoning Effort** を調整してください（ゲーム中の翻訳では低い設定ほど高速です）。

</TabItem>

<TabItem value="local" label="Ollama / LM Studio（オフライン）">

- **Ollama**：[Ollama](https://ollama.com/) をインストールしてモデルを取得し（例：`ollama pull qwen3:8b` や `gemma3:12b`）、GSM のプロバイダーを **Ollama**、URL を `http://localhost:11434` のままにしてモデルを選びます。*（ヒント：3D ゲームと VRAM を奪い合わないよう、モデルサイズは無理のない大きさに抑えましょう。）*
- **LM Studio**：[LM Studio](https://lmstudio.ai/) をインストールしてモデルを読み込み、ローカルサーバー（`http://localhost:1234`）を起動してから、GSM のプロバイダーを **LM Studio**（既定 URL `http://localhost:1234/v1`）に設定します。

</TabItem>

<TabItem value="deepl" label="DeepL（翻訳専用）">

1. [deepl.com/pro-api](https://www.deepl.com/pro-api) で **DeepL API Free** または **API Pro** アカウントに登録します *（通常の Web 版 DeepL Pro サブスクリプションでは動作しません）*。
2. **プロバイダー**を **DeepL** に設定して API キーを貼り付け、**翻訳先言語（Target Language）**（例：`EN-US` や `EN-GB`）を指定します。
3. DeepL は翻訳専用のため、**AI ヘルプ / 解説**を使うには LLM プロバイダーを選ぶ必要があります。

</TabItem>
</Tabs>

---

## AI ヘルプ（解説）＆画面上翻訳

Anki カードに翻訳を書き込むだけでなく、ゲームを読みながらその場で AI に助けを求めることができます。

- **AI ヘルプ / 解説** *（テキストフィード、ホームの読書ペイン、オーバーレイ解説 / コントローラーのクイックアクション）*：任意の行の AI ヘルプボタンから、6 種類のモードで的確な解説を取得できます。
  - **Sentence（文章）** — 文全体の意味を詳しく分解・解説
  - **Grammar（文法）** — 文法パターンや活用を説明
  - **Vocabulary（語彙）** — 重要な単語や表現をピックアップして解説
  - **Nuance（ニュアンス）** — 口調・丁寧さ・言外の意味を説明
  - **Context（文脈）** — そのシーンで何が起きているかを要約
  - **Ask a question（自由質問）** — そのセリフについて好きな質問を直接入力可能
- **ゲーム内オーバーレイ翻訳（<KeyCombo keys="Alt+T" />）**：画面に表示されているセリフブロックを、ゲーム画面上のその場でスッキリ翻訳表示します。

---

## プロンプトプリセット＆カスタムプロンプトビルダー

**設定 → マイニング → AI・翻訳 → プロンプト**で、GSM が AI に送る指示を自由に調整できます。

- **内蔵プロンプトプリセット**：`Translation`（翻訳）、`Sentence breakdown`（文の分解）、`Grammar`（文法）、`Vocabulary`（語彙）、`Nuance`（ニュアンス）、`Scene summary`（シーン要約）から選ぶだけ。プロンプト作成の知識は不要です。
- **選択中のプリセットをカスタムプロンプトにコピー**：任意のプリセットをベースにして、自分好みに表現を微調整できます。
- **プロンプトをプレビュー**：サンプルの会話文脈を使って、GSM が実際に送信するプロンプト全文を **API 通信なし**でローカル確認できます。
- **会話の文脈（Dialogue Context、既定 `10` 行）**：誰が話しているか、代名詞が何を指すかを AI が把握できるよう、直近のセリフを何行渡すかを指定します（`0` でオフ。トークン消費を抑えるため、長時間のセッションでは `-1` の使用は避けてください）。
- **キャラクター情報（Character Context）**：ゲームライブラリで Jiten / VNDB / AniList にゲームをリンクしている場合、**キャラクター概要を自動生成する**を有効にすると、名前・性別・関係性をまとめたコンパクトなキャラクター表が AI に渡され、人称代名詞の誤訳が大幅に減ります。

### 完全なカスタムプロンプトのプレースホルダー

対話型の**プロンプトテンプレートビルダー**で**完全なカスタムプロンプト**を書く場合、以下のプレースホルダーを挿入できます（**`{sentence}` は必須**です）。

| プレースホルダー | GSM が置き換える内容 |
|---|---|
| `{sentence}` *（必須）* | 翻訳または解説の対象となる現在のセリフ |
| `{dialogue_context}` | 直前の会話ログ |
| `{game_title}` | プレイ中のゲームタイトル |
| `{character_context}` | リンクされたゲームのキャラクター一覧 / 概要（利用可能な場合） |
| `{prompt_to_use}` | 選択中の指示 / タスクプロンプト |
| `{native_language}` | 設定されている母語 |

---

## クイックトラブルシューティング

- **回答が文の途中で途切れる？** AI 設定の**最大出力トークン数**（Max Output Tokens）を増やしてください（低遅延化のため、Gemini は翻訳時の出力上限が短めに設定されています）。
- **DeepL で「requires an LLM provider（LLM プロバイダーが必要）」と表示される？** DeepL は直接翻訳のみ対応しています。**AI ヘルプ / 解説**を使うには、Gemini、Groq、OpenAI / OpenRouter、Ollama、または LM Studio に切り替えてください。
- **プロンプトを保存できない？** `完全なカスタムプロンプト`を使用している場合は、テンプレート内のどこかに `{sentence}` が含まれているか確認してください。
- **同じセリフの 2 回目の翻訳が一瞬で返ってくるのはなぜ？** GSM は最大 10,000 件の翻訳結果をメモリにキャッシュしているため、同じ行を再確認しても API トークンを消費しません（AI ヘルプはキャッシュを使わず常に新しい回答を生成します）。
