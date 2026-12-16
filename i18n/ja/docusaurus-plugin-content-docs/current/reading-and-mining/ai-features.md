---
title: AI 翻訳＆文章解説
sidebar_label: AI 機能
slug: /features/ai-features
description: Gemini・Groq・OpenAI・OpenRouter・Ollama・LM Studio・DeepL で文脈翻訳・文法解説・カスタムプロンプトを設定。
---

# AI 翻訳＆文章解説

クラウド／ローカル AI で、直近 10 行＋キャラ情報を踏まえた**文脈翻訳**と **AI ヘルプ / 文章解説**をホーム読書ペイン・テキストフィード・オーバーレイ・Anki で利用できます。

<ImageFrame
  src="/img/desktop/ai-ja.png"
  alt="プロバイダー選択、モデル選択、予備モデルが表示されている GSM マイニング設定の AI・翻訳パネル"
  caption="設定 → マイニング → AI・翻訳で AI プロバイダーを構成。"
  badge="AI・翻訳"
/>

:::info[「翻訳を Anki に追加」と手動翻訳・AI ヘルプの違い]
**設定 → マイニング → AI・翻訳**の**翻訳を Anki に追加**（`ai.enabled`）は新規 Anki カードへの自動書き込み**のみ**を制御します。

**OFF** でも、**翻訳**（オーバーレイ <KeyCombo keys="Alt+T" />／テキストフィード）と **AI ヘルプ / 解説**を都度利用できます。
:::

---

## 対応プロバイダー

**設定 → マイニング → AI・翻訳 → 一般**：

| プロバイダー | 料金 / 枠 | デフォルトモデル | AI ヘルプ | 用途 |
|---|---|---|---|---|
| **Gemini** *（既定）* | 無料枠（地域制限）／従量 API | `gemini-3.5-flash-lite` *（予備：`gemma-4-31b-it`）* | はい | 高速・手頃。ゲーム向けセーフティ緩和内蔵。 |
| **Groq** | 無料枠＋高速有料 | `openai/gpt-oss-120b` *（予備：`openai/gpt-oss-20b`、`llama-3.3-70b-versatile`・`llama-4-scout` 可）* | はい | 超低遅延。 |
| **OpenAI / OpenRouter / カスタム** | 従量 API *（ChatGPT Plus 別）* | カスタム / GPT | はい | OpenAI（`https://api.openai.com/v1`）、**OpenRouter**（`https://openrouter.ai/api/v1` で Claude・DeepSeek 等）、互換 API。**Reasoning Effort**（`none`〜`max`）。 |
| **Ollama** *（ローカル）* | **無料＆プライベート** | `llama3`（任意） | はい | GPU オフライン（`http://localhost:11434`、キー不要）。 |
| **LM Studio** *（ローカル）* | **無料＆プライベート** | 読込済み任意モデル | はい | GGUF / MLX の GUI（`http://localhost:1234/v1`）。 |
| **DeepL** | 無料 API（月 50 万字）／Pro API | DeepL Translator API | **いいえ** *（翻訳専用）* | 直訳寄り機械翻訳。**DeepL API** キー必須（通常サブスク不可）。 |

### 自動予備モデル（レート制限のストレスゼロ）

全 LLM に**予備モデル**を設定でき、レート制限・障害時に自動で再試行します。

---

## クイックセットアップガイド

<Tabs>
<TabItem value="gemini" label="Gemini（推奨）" default>

1. [Google AI Studio](https://aistudio.google.com/apikey) でキー作成。
2. **設定 → マイニング → AI・翻訳 → 一般**で **Gemini** を選び貼り付け。
3. `gemini-3.5-flash-lite`＋予備 `gemma-4-31b-it`、または**モデルを更新**（*Show other API models* で全一覧）。

</TabItem>

<TabItem value="groq" label="Groq">

1. [console.groq.com/keys](https://console.groq.com/keys) で無料キー作成。
2. **プロバイダー**を **Groq** にして貼り付け。
3. `openai/gpt-oss-120b`、`llama-3.3-70b-versatile`、`meta-llama/llama-4-scout-17b-16e-instruct` 等（予備：`openai/gpt-oss-20b`）。

</TabItem>

<TabItem value="openai" label="OpenAI / OpenRouter">

1. [platform.openai.com](https://platform.openai.com/) *（ChatGPT サブスク別課金）* または [openrouter.ai/keys](https://openrouter.ai/keys) でキー作成。
2. **OpenAI** を選び**ベース URL** を設定：
   - OpenAI：`https://api.openai.com/v1`
   - OpenRouter：`https://openrouter.ai/api/v1`
3. キーとモデル ID を入力、**Reasoning Effort** 調整（低いほど高速）。

</TabItem>

<TabItem value="local" label="Ollama / LM Studio（オフライン）">

- **Ollama**：[Ollama](https://ollama.com/) で取得（`ollama pull qwen3:8b`、`gemma3:12b`）、**Ollama**・`http://localhost:11434` で選択。*（3D ゲームとの VRAM 競合に注意。）*
- **LM Studio**：[LM Studio](https://lmstudio.ai/) で読込後ローカルサーバー（`http://localhost:1234`）起動、**LM Studio**（`http://localhost:1234/v1`）を設定。

</TabItem>

<TabItem value="deepl" label="DeepL（翻訳専用）">

1. [deepl.com/pro-api](https://www.deepl.com/pro-api) で **DeepL API Free** / **API Pro** 登録 *（Web 版 Pro 不可）*。
2. **DeepL** を選びキーと**翻訳先言語（Target Language）**（`EN-US`・`EN-GB`）を設定。
3. 翻訳専用。**AI ヘルプ / 解説**には LLM が必要。

</TabItem>
</Tabs>

---

## AI ヘルプ（解説）＆画面上翻訳

- **AI ヘルプ / 解説** *（テキストフィード、ホーム読書ペイン、オーバーレイ / コントローラー）* — 6 モード：
  - **Sentence（文章）** — 文全体の分解
  - **Grammar（文法）** — 文法・活用
  - **Vocabulary（語彙）** — 重要語句・表現
  - **Nuance（ニュアンス）** — 口調・丁寧さ・含意
  - **Context（文脈）** — シーン要約
  - **Ask a question（自由質問）** — 自由入力
- **ゲーム内オーバーレイ翻訳（<KeyCombo keys="Alt+T" />）**：画面上のセリフをその場翻訳。

---

## プロンプトプリセット＆カスタムプロンプトビルダー

**設定 → マイニング → AI・翻訳 → プロンプト**：

- **内蔵プリセット**：`Translation`、`Sentence breakdown`、`Grammar`、`Vocabulary`、`Nuance`、`Scene summary`。
- **選択中のプリセットをカスタムプロンプトにコピー**：複製して編集。
- **プロンプトをプレビュー**：サンプル文脈付きで **API 通信なし**確認。
- **会話の文脈（Dialogue Context、既定 `10` 行）**：話者・代名詞把握用の直近行数（`0`＝オフ、トークン節約のため `-1` 非推奨）。
- **キャラクター情報（Character Context）**：Jiten / VNDB / AniList リンク時、**キャラクター概要を自動生成する**で名前・性別・関係性を渡し人称誤訳を防止。

### 完全なカスタムプロンプトのプレースホルダー

**プロンプトテンプレートビルダー**で利用可（**`{sentence}` 必須**）：

| プレースホルダー | 置換内容 |
|---|---|
| `{sentence}` *（必須）* | 対象セリフ |
| `{dialogue_context}` | 直前ログ |
| `{game_title}` | ゲームタイトル |
| `{character_context}` | キャラクター一覧 / 概要 |
| `{prompt_to_use}` | 選択中タスクプロンプト |
| `{native_language}` | 母語設定 |

---

## クイックトラブルシューティング

- **回答が途切れる？** **最大出力トークン数**（Max Output Tokens）を増加（Gemini は低遅延のため翻訳時短め）。
- **DeepL で「requires an LLM provider」？** 翻訳専用のため、**AI ヘルプ / 解説**は Gemini・Groq・OpenAI / OpenRouter・Ollama・LM Studio を使用。
- **保存できない？** `完全なカスタムプロンプト`に `{sentence}` を含める。
- **2 回目が瞬時に返る？** 最大 10,000 件キャッシュでトークン消費ゼロ（AI ヘルプはキャッシュ不使用）。
