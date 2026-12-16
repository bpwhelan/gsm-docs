---
title: Anki と辞書のセットアップ
sidebar_label: Anki と辞書
slug: /getting-started/yomitan-anki
description: AnkiConnect の接続、Lapis・Kiku・Senren の自動構成、Yomitan・OwOtan・Hachidori の選択手順。
---

# Anki と辞書のセットアップ

カード作成には GSM に加えて次の 2 つが必要です。

1. **Anki + AnkiConnect** — カードの保存先。
2. **ポップアップ辞書リーダー** — 内蔵の **Yomitan**・**OwOtan**・**Hachidori**（または外部ブラウザー拡張機能 / JL）。

**推奨 Anki カード設定アシスタント** とワンクリックの **ブラウザー辞書インポート** により、フィールドや Handlebars テンプレートの手動コピーは不要です。

---

## ステップ 1: Anki と AnkiConnect をインストールする

1. [Anki](https://apps.ankiweb.net/) をインストールします *（**Kiku** を使う場合は **Anki 25.09 以降** が必須）*。
2. **ツール → アドオン → アドオンを取得…** を開きます。
3. **AnkiConnect** コード **`2055492159`** を入力し **OK**。
4. **Anki を再起動** し、マイニング中は起動したままにします。

:::tip[接続を確認する]
AnkiConnect が有効だと、ホーム下部ステータスバーに緑色の **Anki に接続しました**（Anki Connected）が表示されます（デフォルト：`http://127.0.0.1:8765`）。
:::

---

## ステップ 2: 辞書リーダーを選んで辞書をインポートする

**ホームのリーディングペイン** と **ゲーム内オーバーレイ** で共通の **3 種類の内蔵リーダー** を **設定 → デスクトップ → 辞書** から選べます。

| 内蔵リーダー | おすすめの対象 | 主な特徴 |
|---|---|---|
| **Yomitan** *（デフォルト）* | 大半の学習者・多言語 | 定番拡張をネイティブ同梱。日・中・韓・欧州言語、ピッチアクセント、頻度リスト、カスタムプロファイル対応。 |
| **OwOtan** | 軽快な Yomitan 操作感 | `hoshidicts`（WASM）採用フォーク。Yomitan コレクション取込、GSM キャラクター辞書即時更新。 |
| **Hachidori** | 日本語向け・高速省メモリ | ネイティブ WASM リーダー。標準 Yomitan `.zip` 対応、ゲームパッド操作、Jiten 評価、キャラクター辞書即時更新。 |

<ImageFrame
  src="/img/features/hachidori/dictionary-lookup.png"
  alt="ゲーム画面上で語義・ピッチアクセント・Jiten 評価ボタンを表示する Hachidori ポップアップ"
  caption="ゲーム内ポップアップ検索の例（Hachidori + Jiten Reader 評価ボタン）。"
  badge="ゲーム内辞書検索"
/>

### Chrome・Edge・Brave にすでに辞書が入っている場合

1. **ブラウザーを完全終了**（起動中は拡張 DB がロックされます）。
2. GSM の **設定 → デスクトップ → 辞書 → ブラウザーからインポート** を開きます。
3. プロファイル（**Chrome、Edge、Brave、Vivaldi、Chromium、Opera、Opera GX**、または手動選択）を選びます。
4. 元のプロファイルを変更せず Yomitan / Hachidori 辞書を複製します（元に戻すことも可能）。

:::note[Firefox をお使いの場合]
保存形式が異なるため直接インポート不可。Firefox の Yomitan 設定（**バックアップ → 設定をエクスポート**）と `.zip` 辞書を用意し、GSM の **設定 → デスクトップ → 辞書 → リーダー設定を開く** から取り込んでください。
:::

### これから初めて辞書を入れる場合

**セットアップガイド**（ステップ 2）で現代和英辞書 **Jitendex** をワンクリック導入できます。追加辞書（ピッチアクセント、国語辞典、頻度リスト、中・韓など）は [Yomitan Dictionaries Guide](https://yomitan.wiki/dictionaries/) から `.zip` を入手し、各リーダー設定でインポートしてください。

<ImageFrame
  src="/img/features/hachidori/dictionary-import.png"
  alt="Hachidori で標準 Yomitan 辞書 ZIP をインポートする画面"
  caption="3 種類とも標準 Yomitan 辞書 ZIP をそのまま読み込めます。"
  width="760px"
/>

---

## ステップ 3: Anki ノートタイプを設定する（かんたん手順）

約 60 秒で自動構成できます。

<Steps>

### 推奨 Anki カード設定アシスタントを開く

**設定 → マイニング → Anki → 一般** → **推奨 Anki カードを設定** をクリック。

### コミュニティ定番のノートタイプを選ぶ

いずれも音声・スクショ・ふりがな・AI 翻訳に対応しています。

| ノートタイプ | 強み | 動作要件 |
|---|---|---|
| **Lapis** | シンプルな定番設計、コミュニティサポート豊富。 | 最新の Anki |
| **Kiku** | **フィールドのグループ化**（複数例文・画像・音声を 1 枚に集約）と多彩なテーマ。 | **Anki 25.09 以降** |
| **Senren** | グループ化語義、ピッチアクセント、高カスタマイズ性。 | 最新の Anki |

### ダウンロード・インポート・フィールド設定を自動実行する

続行すると、検証済み `.apkg` を取得して Anki のインポート画面を開き、各フィールド（単語、文、文の音声、スクリーンショット、文のふりがな、Misc Info、AI 翻訳）を自動割り当て。辞書を保持したままオーバーレイ Yomitan 用の **`GSM - Lapis` / `GSM - Kiku` / `GSM - Senren`** プロファイルも作成できます。

</Steps>

:::info[すでにお気に入りのノートタイプを使っている場合]
**設定 → マイニング → Anki** でノートタイプを選び、各フィールド（文、音声、画像など）を合わせるだけで利用可能です。`sentence` と `Sentence` 程度の大小文字差も自動補正します。
:::

---

## カードテンプレートのプレビューと手動フィールド対応表

見た目確認や外部ブラウザー版 Yomitan の手動設定用リファレンスです。

<Tabs>
<TabItem value="kiku" label="Kiku" default>

<VideoTutorial
  title="Kiku ノートタイプ プレビュー"
  src="/img/kiku.webm"
  autoPlay
  loop
  caption="例文・音声・スクショ・グループ化語義を備えた Kiku レイアウト。"
/>

- **ノートタイプ**: [Kiku（GitHub）](https://github.com/youyoumu/kiku)（**Anki 25.09 以降** 必須、任意アドオン **Kiku Note Manager**: `408592650`）。
- **GSM マッピング**: `Expression`、`Sentence`、`SentenceAudio`、`Picture`、`SentenceFurigana`、`MiscInfo`、AI → `SentenceTranslation`（フィールドグループ化自動有効）。

<details>
<summary>Kiku 用 Yomitan 手動フィールド設定表</summary>

| Anki フィールド | Yomitan の値 |
|---|---|
| `Expression` | `{expression}` |
| `ExpressionFurigana` | `{furigana-plain}` |
| `ExpressionReading` | `{reading}` |
| `ExpressionAudio` | `{audio}` |
| `SelectionText` | `{popup-selection-text}` |
| `MainDefinition` | `{single-glossary-jitendexorg-2025-11-16}` *（または任意の辞書）* |
| `Sentence` | `{cloze-prefix}<b>{cloze-body}</b>{cloze-suffix}` |
| `SentenceFurigana` | *（空欄 — 太字を崩さず GSM が生成）* |
| `SentenceAudio` | *（GSM が自動入力）* |
| `Picture` | *（GSM が自動入力）* |
| `Glossary` | `{glossary}` |
| `PitchPosition` | `{pitch-accent-positions}` |
| `PitchCategories` | `{pitch-accent-categories}` |
| `Frequency` | `{frequencies}` |
| `FreqSort` | `{frequency-harmonic-rank}` |
| `MiscInfo` | `{document-title}` *（または GSM でゲーム名）* |

</details>

</TabItem>

<TabItem value="lapis" label="Lapis">

<ImageFrame
  src="/img/Lapis.gif"
  alt="Lapis Anki ノートタイプのプレビュー"
  caption="Lapis — シンプルで日本語イマージョン定番のテンプレート。"
  width="520px"
  zoomable={false}
/>

- **ノートタイプ**: [Lapis（GitHub）](https://github.com/donkuri/lapis)。
- **GSM マッピング**: `Expression`、`Sentence`、`SentenceAudio`、`Picture`、`SentenceFurigana`、`MiscInfo`、AI → `SentenceTranslation`。

:::warning[Yomitan の `SentenceFurigana` フィールドは空欄のままにしてください]
`{sentence-furigana}` を使うと対象単語の太字が消えることがあります。空欄にして GSM に `SentenceFurigana` を生成させてください。
:::

<details>
<summary>Lapis 用 Yomitan 手動フィールド設定表</summary>

| Anki フィールド | Yomitan の値 |
|---|---|
| `Expression` | `{expression}` |
| `ExpressionFurigana` | `{furigana-plain}` |
| `ExpressionReading` | `{reading}` |
| `ExpressionAudio` | `{audio}` |
| `SelectionText` | `{popup-selection-text}` |
| `MainDefinition` | `{single-glossary-jitendexorg-2025-11-16}` *（または任意の辞書）* |
| `Sentence` | `{cloze-prefix}<b>{cloze-body}</b>{cloze-suffix}` |
| `SentenceFurigana` | *（空欄 — GSM）* |
| `SentenceAudio` | *（GSM が自動入力）* |
| `Picture` | *（GSM が自動入力）* |
| `Glossary` | `{glossary}` |
| `PitchPosition` | `{pitch-accent-positions}` |
| `PitchCategories` | `{pitch-accent-categories}` |
| `Frequency` | `{frequencies}` |
| `FreqSort` | `{frequency-harmonic-rank}` |
| `MiscInfo` | `{document-title}` |

</details>

</TabItem>

<TabItem value="senren" label="Senren">

<VideoTutorial
  title="Senren ノートタイプ プレビュー"
  src="/img/senren.mp4"
  autoPlay
  loop
  caption="Senren — 柔軟なスタイリング、辞書グループ表示、見やすい音声・画像レイアウト。"
/>

- **ノートタイプ**: [Senren（GitHub）](https://github.com/BrenoAqua/Senren)。
- **GSM マッピング**: `word`、`sentence`、`sentenceAudio`、`picture`、`sentenceFurigana`、`miscInfo`、AI → `sentenceTranslation` *（旧 Senren v4 は `sentenceEng`）*。

:::tip[Senren で必要な Yomitan のグループ化設定]
複数辞書の `glossary` 表示には、Yomitan で **設定 → 外観 → 結果の表示 → 単語と読みのペアをグループ化（Group term-reading pairs）**（または **関連語をグループ化（Group related terms）**）を有効にしてください。
:::

<details>
<summary>Senren 用 Yomitan 手動フィールド設定表</summary>

| Anki フィールド | Yomitan の値 |
|---|---|
| `word` | `{expression}` |
| `reading` | `{reading}` |
| `wordAudio` | `{audio}` |
| `sentence` | `{cloze-prefix}<b>{cloze-body}</b>{cloze-suffix}` |
| `sentenceFurigana` | *（空欄 — GSM）* |
| `sentenceAudio` | *（GSM が自動入力）* |
| `picture` | *（GSM が自動入力）* |
| `definition` | `{popup-selection-text}` |
| `glossary` | `{glossary}` |
| `pitch` | `{pitch-accents}` |
| `pitchPosition` | `{pitch-accent-positions}` |
| `frequency` | `{frequencies}` |
| `freqSort` | `{frequency-harmonic-rank}` |
| `miscInfo` | `{document-title}` |

*（Senren 専用 Handlebars テンプレートは [Senren GitHub リポジトリ](https://github.com/BrenoAqua/Senren) から対応バージョンを取得してください。）*

</details>

</TabItem>
</Tabs>

---

## 外部ブラウザーの拡張機能を使いたい場合

Chrome / Firefox で GSM テキストフィード（`http://127.0.0.1:7275/textfeed`）からマイニングすることも可能です。

- `^http://(localhost|127\.0\.0\.1):7275/textfeed(?:[/?#]|$)`（または `http://127.0.0.1:7275/*`）限定の **Yomitan プロファイル** を作ると、マイニング用タグ（`GSM` 等）や **改行のみ（Newlines only）** 設定が通常閲覧に干渉しません。
- 2 分の設定手順：[Yomitan で文が途中で切れる場合の修正方法](/docs/guides/incomplete-sentences)。

## 次のステップ

<CardGrid columns={2}>
  <NavCard title="テキスト取得方法を選ぶ" description="テキストフック・OCR・音声認識からゲームに合う方法を選択。" to="/docs/getting-text/choosing-a-method" icon="scan" />
  <NavCard title="Anki カードの自動強化とレビュー" description="VAD 音声トリミング、アニメーション AVIF、セッション後レビュー、再遭遇機能を設定。" to="/docs/features/anki-enhancement" icon="zap" />
</CardGrid>
