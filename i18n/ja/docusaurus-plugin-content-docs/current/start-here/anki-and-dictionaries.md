---
title: Anki と辞書のセットアップ
sidebar_label: Anki と辞書
slug: /getting-started/yomitan-anki
description: AnkiConnect を接続し、GSM のセットアップアシスタントで Lapis・Kiku・Senren カードを自動構成して、Yomitan・OwOtan・Hachidori から辞書リーダーを選ぶ手順。
---

# Anki と辞書のセットアップ

調べた単語を充実したフラッシュカードにするため、GSM は次の 2 つと連携して動作します。

1. **Anki + AnkiConnect** — 作成したフラッシュカードを保存する場所です。
2. **ポップアップ辞書リーダー** — GSM に直接内蔵されている **Yomitan**・**OwOtan**・**Hachidori** のいずれか（またはお好みの外部ブラウザー拡張機能 / JL）。

うれしいことに、**もう大量のフィールドや Handlebars テンプレートを手作業でコピーする必要はありません。** GSM には **推奨 Anki カード設定アシスタント** とワンクリックの **ブラウザー辞書インポート機能** が組み込まれています。

---

## ステップ 1: Anki と AnkiConnect をインストールする

1. [Anki](https://apps.ankiweb.net/) をダウンロードしてインストールします。*（**Kiku** を使う予定がある場合は、**Anki 25.09 以降** を使用してください。）*
2. Anki を開き、**ツール → アドオン → アドオンを取得…** を選択します。
3. **AnkiConnect** のコード **`2055492159`** を入力し、**OK** をクリックします。
4. **Anki を再起動します。** GSM でカードを自動強化したいときは、常に Anki を起動したままにしておきます。

:::tip[接続を確認する]
GSM の **ホーム** タブ下部にあるステータスバーを確認してください。AnkiConnect が有効な状態で Anki が起動していれば、緑色の **Anki に接続しました**（Anki Connected）インジケーターが表示されます（GSM はデフォルトで `http://127.0.0.1:8765` に接続します）。
:::

---

## ステップ 2: 辞書リーダーを選んで辞書をインポートする

GSM には、**ホームのリーディングペイン** と **ゲーム内オーバーレイ** で共通利用できる **3 種類の内蔵ポップアップ辞書リーダー** が用意されています。**設定 → デスクトップ → 辞書** から使いやすいものを選んでください。

| 内蔵リーダー | おすすめの対象 | 主な特徴 |
|---|---|---|
| **Yomitan** *（デフォルト）* | ほとんどの学習者・多言語ユーザー | おなじみのブラウザー拡張機能をネイティブ同梱。日本語・中国語・韓国語・欧州言語、ピッチアクセント、頻度リスト、カスタムプロファイルに対応。 |
| **OwOtan** | Yomitan の使用感のまま軽快に動かしたい方 | `hoshidicts`（WASM）を搭載した Yomitan フォーク。Yomitan コレクションのインポートや GSM キャラクター辞書の即時更新に対応。 |
| **Hachidori** | 日本語学習で速度と省メモリを重視する方 | 軽量なネイティブ WASM 辞書リーダー。標準の Yomitan `.zip` 辞書をそのままインポートでき、ゲームパッド操作、Jiten 評価、キャラクター辞書の即時更新に対応。 |

<ImageFrame
  src="/img/features/hachidori/dictionary-lookup.png"
  alt="日本語ゲーム画面上で語義、ピッチアクセント、Jiten 評価ボタンを表示している Hachidori ポップアップ辞書"
  caption="ゲーム内ポップアップ辞書検索の例（画像は Hachidori + Jiten Reader の評価ボタン）。"
  badge="ゲーム内辞書検索"
/>

### Chrome・Edge・Brave にすでに辞書が入っている場合

`.zip` 辞書を 1 つずつインポートし直す必要はありません。

1. まず **Web ブラウザーを完全に終了** します（Chromium 系ブラウザーは起動中に拡張機能データベースをロックします）。
2. GSM で **設定 → デスクトップ → 辞書 → ブラウザーからインポート** を開きます。
3. 使用しているブラウザープロファイル（**Chrome、Edge、Brave、Vivaldi、Chromium、Opera、Opera GX** — または手動でフォルダーを選択）を選びます。
4. GSM は元のブラウザープロファイルを変更せずに、Yomitan または Hachidori の辞書ライブラリを安全に複製します（いつでも元に戻せます）。

:::note[Firefox をお使いの場合]
Firefox は拡張機能データの保存形式が異なるため、直接インポートできません。Firefox 側の Yomitan 設定で **バックアップ → 設定をエクスポート** を行い（辞書の `.zip` ファイルも手元に用意しておきます）、GSM 内蔵の Yomitan 設定（**設定 → デスクトップ → 辞書 → リーダー設定を開く**）からインポートしてください。
:::

### これから初めて辞書を入れる場合

**セットアップガイド**（ステップ 2）を実行すると、定番の現代和英辞書 **Jitendex** をワンクリックで導入できます。追加の辞書（ピッチアクセント辞書、国語辞典、頻度リスト、中国語・韓国語辞書など）が必要な場合は、[Yomitan Dictionaries Guide](https://yomitan.wiki/dictionaries/) からパックを入手し、選んだリーダーの設定画面で `.zip` ファイルをインポートしてください。

<ImageFrame
  src="/img/features/hachidori/dictionary-import.png"
  alt="Hachidori 内で標準の Yomitan 辞書 ZIP ファイルをインポートしている画面"
  caption="3 種類の内蔵リーダーはすべて、標準の Yomitan 辞書 ZIP アーカイブをそのまま読み込めます。"
  width="760px"
/>

---

## ステップ 3: Anki ノートタイプを設定する（かんたん手順）

まだお気に入りの Anki カードテンプレートがない場合は、GSM におまかせすれば約 60 秒でセットアップが完了します。

<Steps>

### 推奨 Anki カード設定アシスタントを開く

**設定 → マイニング → Anki → 一般** へ進み、**推奨 Anki カードを設定** をクリックします。

### コミュニティ定番のノートタイプを選ぶ

日本語マイニングで広く愛用されている 3 種類のテンプレートから選べます。いずれも GSM の音声・スクリーンショット・ふりがな・AI 翻訳と相性抜群です。

| ノートタイプ | デザインと強み | 動作要件 |
|---|---|---|
| **Lapis** | すっきりした定番のシンプル設計で、コミュニティのサポートも豊富。 | 最新の Anki |
| **Kiku** | **フィールドのグループ化**（複数の例文・画像・音声を 1 枚のカードにきれいにまとめる機能）と多彩なテーマに対応した最新カード。 | **Anki 25.09 以降** |
| **Senren** | グループ化された辞書定義、ピッチアクセント、豊富な文脈表示に対応する洗練された高カスタマイズ性レイアウト。 | 最新の Anki |

### ダウンロード・インポート・フィールド設定を自動実行する

続行をクリックすると、GSM が検証済みの `.apkg` リリースをダウンロードして Anki の標準インポート画面を自動で開き、GSM の各フィールド（単語、文、文の音声、スクリーンショット、文のふりがな、Misc Info、AI 翻訳）をすべて割り当てます。さらに、今ある辞書を維持したまま、オーバーレイ内の Yomitan に事前設定済みの **`GSM - Lapis` / `GSM - Kiku` / `GSM - Senren`** プロファイルを作成する機能も利用できます。

</Steps>

:::info[すでにお気に入りのノートタイプを使っている場合]
既存の Anki カードテンプレートをそのまま使いたい場合は、**設定 → マイニング → Anki** で対象のノートタイプを選び、GSM の各フィールド（文、音声、画像など）を自分のノートタイプのフィールド名に合わせるだけで完了します。`sentence` と `Sentence` のような大文字・小文字の軽微な違いも GSM が自動で補正します。
:::

---

## カードテンプレートのプレビューと手動フィールド対応表

各推奨テンプレートの見た目を確認したい場合や、外部ブラウザーの Yomitan を手動で設定したい場合は、以下のタブをご覧ください。

<Tabs>
<TabItem value="kiku" label="Kiku" default>

<VideoTutorial
  title="Kiku ノートタイプ プレビュー"
  src="/img/kiku.webm"
  autoPlay
  loop
  caption="例文、キャラクター音声、スクリーンショット、グループ化された語義を備えた Kiku のカードレイアウト。"
/>

- **ノートタイプ**: [Kiku（GitHub）](https://github.com/youyoumu/kiku)（**Anki 25.09 以降** が必要。任意の補助アドオン **Kiku Note Manager**: `408592650`）。
- **GSM フィールドマッピング**: `Expression`、`Sentence`、`SentenceAudio`、`Picture`、`SentenceFurigana`、`MiscInfo`、AI → `SentenceTranslation`（フィールドのグループ化が自動で有効になります）。

<details>
<summary>Kiku 用 Yomitan 手動フィールド設定表</summary>

| Anki フィールド | Yomitan の値 |
|---|---|
| `Expression` | `{expression}` |
| `ExpressionFurigana` | `{furigana-plain}` |
| `ExpressionReading` | `{reading}` |
| `ExpressionAudio` | `{audio}` |
| `SelectionText` | `{popup-selection-text}` |
| `MainDefinition` | `{single-glossary-jitendexorg-2025-11-16}` *（またはお好みの辞書）* |
| `Sentence` | `{cloze-prefix}<b>{cloze-body}</b>{cloze-suffix}` |
| `SentenceFurigana` | *（空のまま — 太字を崩さずに GSM がきれいなふりがなを生成します）* |
| `SentenceAudio` | *（GSM が自動入力）* |
| `Picture` | *（GSM が自動入力）* |
| `Glossary` | `{glossary}` |
| `PitchPosition` | `{pitch-accent-positions}` |
| `PitchCategories` | `{pitch-accent-categories}` |
| `Frequency` | `{frequencies}` |
| `FreqSort` | `{frequency-harmonic-rank}` |
| `MiscInfo` | `{document-title}` *（または GSM がゲーム名を自動入力）* |

</details>

</TabItem>

<TabItem value="lapis" label="Lapis">

<ImageFrame
  src="/img/Lapis.gif"
  alt="Lapis Anki ノートタイプのアニメーションプレビュー"
  caption="Lapis ノートタイプ — すっきりと無駄がなく、日本語イマージョンコミュニティで広く使われている定番テンプレート。"
  width="520px"
  zoomable={false}
/>

- **ノートタイプ**: [Lapis（GitHub）](https://github.com/donkuri/lapis)。
- **GSM フィールドマッピング**: `Expression`、`Sentence`、`SentenceAudio`、`Picture`、`SentenceFurigana`、`MiscInfo`、AI → `SentenceTranslation`。

:::warning[Yomitan の `SentenceFurigana` フィールドは空欄のままにしてください]
Yomitan 側で `SentenceFurigana` に `{sentence-furigana}` を入れず、空欄のままにしてください。Yomitan 内蔵のハンドルバーを使うと、対象単語の太字書式が消えてしまうことがあります。代わりに GSM にきれいな `SentenceFurigana` を生成させましょう。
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
| `MainDefinition` | `{single-glossary-jitendexorg-2025-11-16}` *（またはお好みの辞書）* |
| `Sentence` | `{cloze-prefix}<b>{cloze-body}</b>{cloze-suffix}` |
| `SentenceFurigana` | *（空のまま — GSM が自動入力）* |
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
  caption="Senren ノートタイプ — 柔軟なスタイリングと充実した辞書グループ表示、見やすい音声・画像レイアウトを備えています。"
/>

- **ノートタイプ**: [Senren（GitHub）](https://github.com/BrenoAqua/Senren)。
- **GSM フィールドマッピング**: `word`、`sentence`、`sentenceAudio`、`picture`、`sentenceFurigana`、`miscInfo`、AI → `sentenceTranslation` *（古い Senren v4 デッキでは `sentenceEng`）*。

:::tip[Senren で必要な Yomitan のグループ化設定]
Senren の `glossary` フィールドで複数の辞書をきれいに表示するには、Yomitan でグループ化を有効にしてください：**設定 → 外観 → 結果の表示 → 単語と読みのペアをグループ化（Group term-reading pairs）**（または **関連語をグループ化（Group related terms）**）。
:::

<details>
<summary>Senren 用 Yomitan 手動フィールド設定表</summary>

| Anki フィールド | Yomitan の値 |
|---|---|
| `word` | `{expression}` |
| `reading` | `{reading}` |
| `wordAudio` | `{audio}` |
| `sentence` | `{cloze-prefix}<b>{cloze-body}</b>{cloze-suffix}` |
| `sentenceFurigana` | *（空のまま — GSM が自動入力）* |
| `sentenceAudio` | *（GSM が自動入力）* |
| `picture` | *（GSM が自動入力）* |
| `definition` | `{popup-selection-text}` |
| `glossary` | `{glossary}` |
| `pitch` | `{pitch-accents}` |
| `pitchPosition` | `{pitch-accent-positions}` |
| `frequency` | `{frequencies}` |
| `freqSort` | `{frequency-harmonic-rank}` |
| `miscInfo` | `{document-title}` |

*（Senren 専用のカスタム Handlebars テンプレート一式が必要な場合は、カードバージョンと常に一致するよう [Senren GitHub リポジトリ](https://github.com/BrenoAqua/Senren) から最新の公式リリースを直接取得してください。）*

</details>

</TabItem>
</Tabs>

---

## 外部ブラウザーの拡張機能を使いたい場合

Chrome や Firefox で GSM のブラウザー版テキストフィード（`http://127.0.0.1:7275/texthooker`）からマイニングする従来のスタイルもそのまま快適に利用できます。

- `^http://localhost:7275/texthooker(?:[/?#]|$)`（または `http://127.0.0.1:7275/*`）を対象にした専用の **Yomitan プロファイル** を作成しておくと、ゲームマイニング用タグ（`GSM` など）や **改行のみ（Newlines only）** の文区切り設定が通常の Web 閲覧に影響しません。
- 2 分でできる設定手順は [Yomitan で文が途中で切れる場合の修正方法](/docs/guides/incomplete-sentences) をご覧ください。

## 次のステップ

<CardGrid columns={2}>
  <NavCard title="テキスト取得方法を選ぶ" description="プレイするゲームに合わせてテキストフック、OCR、音声認識のどれを使うか選びましょう。" to="/docs/getting-text/choosing-a-method" icon="scan" />
  <NavCard title="Anki カードの自動強化とレビュー" description="VAD による音声トリミング、アニメーション AVIF スクリーンショット、セッション終了後レビュー、再遭遇機能をカスタマイズします。" to="/docs/features/anki-enhancement" icon="zap" />
</CardGrid>
