---
title: ゲームパッド＆コントローラー操作
sidebar_label: ゲームパッド操作
slug: /features/overlay-gamepad
description: コントローラーだけで単語検索、トークン移動、Jiten 採点、Anki カード作成を完結。
---

# ゲームパッド＆コントローラー操作

**オーバーレイ・ゲームパッドナビゲーション**により、ゲームのフォーカスを保ったままコントローラーだけで単語選択・辞書閲覧・Jiten 採点・Anki マイニングを行えます。

<VideoTutorial
  title="ゲームパッドによる辞書検索＆マイニングのデモ"
  youtubeId="4fZI-2Hci8k"
  caption="修飾操作、トークンジャンプ、ブロック切替、2 段階 Anki マイニングの実演。"
/>

<ImageFrame
  src="/img/features/overlay-gamepad/thumbstick-navigation.png"
  alt="日本語のセリフ上でゲームパッドのカーソルハイライトと Yomitan 辞書ポップアップが表示されている GSM オーバーレイ"
  caption="十字キーやスティックで移動し、2 回の操作でマイニング。"
  badge="コントローラーモード"
/>

---

## 対応コントローラー

内蔵 Rust 入力サーバー（ポート **`7276`**）でネイティブ対応：

- **Xbox / XInput** *（Windows 既定）* — 追加ソフト不要（Xbox One / Series、8BitDo XInput、Steam Input / Moonlight 経由 Steam Deck）。
- **PlayStation（DualShock 4 / DualSense）・Switch Pro・汎用** — DS4Windows 不要。**オーバーレイ設定 → Controller** で **Extended Controller Support (DirectInput / SDL)** をオン。

:::warning[Extended Controller Support 切り替え後は GSM を再起動してください]
**Extended Controller Support (DirectInput / SDL)** の変更後は **GSM を完全に再起動**してください。
:::

---

## クイックセットアップ（1 分）

<Steps>

### コントローラー設定を開く

[ゲーム内オーバーレイ](/docs/features/overlay)を起動し、<KeyCombo keys="Alt+Shift+S" /> → **Controller**。

### ゲームパッドナビゲーションを有効化し、サーバー状態を確認する

**Enable Gamepad Navigation** をオン、**Server Status** の **Connected** と **Input Test** を確認。*（仮想コントローラー／HOTAS は **Ignored devices** へ。）*

### 修飾モードとトグルモードを選ぶ

| モード | 動作 | 向いている用途 |
|---|---|---|
| **修飾モード（Modifier Mode）** *（既定）* | **`LB` 長押し**＋十字キーで検索、離して復帰。 | アクション、高速 RPG、単発検索。 |
| **トグルモード（Toggle Mode）** | **`Back / Select`**（または <KeyCombo keys="Alt+G" />）でハンズフリー切替。 | ノベル、会話の多い JRPG。 |

</Steps>

:::tip[単語検索中にゲーム側が十字キーに反応しないようにするには]
十字キーや `A` にゲームが反応する場合は **ホーム → ゲームの設定 → ゲームフック（実験的）**の**フォーカスがないときはゲームパッド入力を遮断する**（Windows）を有効化するか、[ゲームの一時停止](/docs/features/game-pausing)を併用してください。
:::

---

## デフォルトのコントローラー操作

**オーバーレイ設定 → Controller** で変更可能：

| 操作 | 機能 |
|---|---|
| **`LB` 長押し** *（修飾）* / **`Back` 押下** *（トグル）* | ナビゲーション開始 / 終了 |
| **十字キー 左 / 右** *（または左スティック）* | 文字または単語トークン移動 |
| **十字キー 上 / 下** | テキストブロック / 行移動 |
| **`Y`** | **トークンモード** / **文字モード**切替 |
| **`A`** | **2 段階**：検索確定（Auto-Confirm オフ時）→ **Anki マイニング** |
| **`B`** | ポップアップ終了 / キャンセル |
| **`LT` / `RT`** | 辞書エントリ切替（または **Jiten Reader** 採点） |
| **`Start`** *（または <KeyCombo keys="Tab" />）* | **オーバーレイ・クイックアクション**（AI 翻訳、解説、ふりがな、手動スキャン、一時停止等） |
| キーボード <KeyCombo keys="Alt+G" /> | コントローラー式キーボードナビ切替 |

---

## 単語トークンモード＆トークナイザー

**`Y`**（または既定有効）で単語単位移動。**オーバーレイ設定 → Controller → Tokenizer Backend**：

- **Sudachi *（既定・内蔵）*** — オフライン解析。ゲーム別辞書でキャラ名認識、設定不要。
- **Yomitan Bridge (Overlay)** — オーバーレイリーダーの分割を使用。
- **Yomitan API** — ローカル Yomitan API（`http://127.0.0.1:19633`）。
- **JitenAPI / JPDB API** — SRS 状態と連携し**新しい単語**・**未知語**へ直接ジャンプ。

---

## その他の便利な機能

- **コントローラーでカード確認を完結**：**設定 → マイニング → ホットキー**で [Anki カード確認ウィンドウ](/docs/features/anki-enhancement)の確定・キャンセル・トリミング・再生を割り当て。
- **ナビゲーション実験機能**（**オーバーレイ設定 → Controller**）：
  - **方向キー長押し時の動作（Hold Direction behavior）**：リピート、加速、文単位、次の**未知語**、ハイライト語。
  - **開始位置（Starting Position）**：行頭、中央、カーソル最近接、前回位置、**最初の未知語**。
  - **横方向の折り返し＆縦移動**：行・ブロック折り返し、左スティック速度カーブ、移動軌跡。
- **ゲームへの入力転送（Game Input Forwarding）**：`Enter`・`Space`・`Ctrl`・`Escape`・マウスクリックをゲームへ転送。

---

## クイックトラブルシューティング

- **Server Status が「Disconnected」？** GSM 再起動、ポート **`7276`** を確認。
- **PlayStation / Switch Pro 未認識？** **Extended Controller Support (DirectInput / SDL)** 有効化後に **GSM 再起動**。
- **ポップアップが出ない？** **Auto-Confirm Selection** 有効化（または **`A`**）、**設定 → デスクトップ → 辞書**を確認。
- **移動が速すぎる／飛ぶ？** **D-Pad Repeat Delay**（既定 `400 ms`）／**Repeat Rate**（既定 `150 ms`）を増加。
