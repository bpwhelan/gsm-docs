---
title: ゲーム内オーバーレイ
sidebar_label: ゲーム内オーバーレイ
slug: /features/overlay
description: ゲーム上で Yomitan・OwOtan・Hachidori 検索。ふりがな、ピンイン、Jiten Reader、VN Guide HUD、Magpie 対応。
---

# ゲーム内オーバーレイ

ゲーム画面上にクリック透過の辞書レイヤーを重ね、Alt+Tab 不要でホバー／コントローラーから辞書検索・ふりがな/ピンイン表示・Anki マイニングを行えます。

<ImageFrame
  src="/img/features/overlay/overlay-demo.jpg"
  alt="日本語のゲームテキストの真上に Yomitan の辞書ポップアップを重ねて表示している透明な GSM オーバーレイ"
  caption="画面上で直接ホバー検索と Anki マイニング。"
  badge="ゲーム内オーバーレイ"
/>

<VideoTutorial
  placeholder
  title="ゲーム内オーバーレイツアー：クイック設定・ふりがな・辞書検索"
  duration="約75秒"
  description="起動、常時利用可能 vs 長押し検索、ふりがな・Jiten ハイライト、直接マイニングの実演。"
  targetPath="static/media/tutorials/overlay-tour.mp4"
  shots={[
    "ホームでオーバーレイを有効化し設定を開く。",
    "クイックセットアップモードを選ぶ。",
    "単語ホバーで検索・カード作成。",
    "ふりがな（Alt+F）・翻訳（Alt+T）を切替。"
  ]}
/>

---

## オーバーレイの起動と設定

1. **ホーム**左サイドバーで**オーバーレイ**をオン。
   - **ゲームに合わせて開く・閉じる**で自動起動、**起動時に実行**で常時待機。
2. **オーバーレイ設定**をクリック（起動中は <KeyCombo keys="Alt+Shift+S" />）。

<ImageFrame
  src="/img/desktop/overlay-overview.png"
  alt="クイックセットアップモード、プリセット、操作トグル、キャプチャソースが表示された GSM のオーバーレイ設定ホーム画面"
  caption="クイックセットアップ、プリセット、即時検索。"
  badge="オーバーレイ設定"
/>

### 操作モードの選択（クイックセットアップ）

| モード | 動作 | 向いているゲーム |
|---|---|---|
| **常時利用可能**（Always available） | カーソル表示中、常に待機。 | ノベル、ターン制 RPG、ポイント＆クリック。 |
| **長押しで検索**（Push-to-Show・Hold） | キー（Windows `Shift` 等）長押し中のみ表示・スキャン。 | アクション、3D RPG。 |
| **オンデマンド切替**（Push-to-Show・Toggle） | ショートカット（Linux／トグル既定 <KeyCombo keys="Shift+Space" />）で表示/固定・非表示。 | カットシーン、排他フルスクリーン、Wayland。 |

- **クリック透過（<KeyCombo keys="Alt+Shift+C" />）**：ホバー検索を保ちつつクリックをゲームへ通します。
- **Freeze Game Frame Behind Overlay**：操作設定で有効化すると画面を背後に固定し、排他フルスクリーンの最小化・ちらつきを防ぎます。

---

## 内蔵辞書リーダーと Jiten Reader

**ホームリーダーペイン**とリーダー・辞書を共有（**設定 → デスクトップ → 辞書**）：

- **Yomitan**（既定） — 同梱 Yomitan（設定：<KeyCombo keys="Alt+Shift+Y" />）。
- **OwOtan** — `hoshidicts` 採用 WASM 版 Yomitan フォーク。
- **Hachidori** — 軽量・高速な日本語 WASM リーダー。

### Jiten Reader 連携

[Jiten.moe](https://jiten.moe/) はオーバーレイ設定で **Jiten Reader** を有効化し **JitenAPI キー**を入力：

- **SRS 単語ハイライト**：Jiten 状態（新規・学習中・既知・ブラックリスト）別に色分け。
- **ポップアップ評価ボタン**：Yomitan / Hachidori 上部に **Blacklist / Never Forget / Again / Hard / Good / Easy**（マウス／`LT`/`RT`＋右スティック対応）。

<ImageFrame
  src="/img/features/hachidori/dictionary-lookup.png"
  alt="辞書の定義の上に Jiten Reader の評価ボタンが表示されたゲーム内辞書ポップアップ"
  caption="辞書ポップアップ上の Jiten Reader SRS 評価ボタン。"
  width="640px"
/>

---

## 自動ふりがな・中国語ピンイン

**オーバーレイ設定 → Reading & display** で**ふりがな／ピンイン表示**を有効化（<KeyCombo keys="Alt+F" />）：

- **日本語ふりがな**：既定は内蔵 **Sudachi**（ゲーム別キャラ名認識対応）。Yomitan Bridge・Yomitan API・JitenAPI・JPDB API も可。
- **中国語ピンイン**：ローカル付与、**5 声調色分け**対応。
- **スマート単語フィルタリング**：Jiten Reader・JitenAPI・JPDB API 連携時、*未知・学習中*／*新規・復習期限*／*新規のみ*／*ハイライト済み*に限定可。
- フォントサイズ・色・縁取り・縦オフセット・起動時非表示・自動非表示を調整可。

---

## オーバーレイのキャプチャと OCR 設定

**テキストフック**は**フローティングテキストボックス**（<KeyCombo keys="Alt+Shift+H" />）に表示。**画面文字への直接重ね合わせ**は **オーバーレイ設定 → Capture & OCR**：

<ImageFrame
  src="/img/desktop/overlay-capture.png"
  alt="OCR エンジンの選択、エリア設定、スキャンオプションが表示された GSM のオーバーレイ Capture & OCR 設定画面"
  caption="OCR エンジン、対象モニター、拡大率、専用エリア設定。"
  badge="キャプチャ & OCR"
/>

- **Windows GPU キャプチャ**：常駐 Windows Graphics Capture（約 4 ms/フレーム、30 秒アイドルで終了）、OBS 自動フォールバック。
- **オーバーレイ OCR エンジン**：**OneOCR**（Windows 既定）、**ScreenAI**、**Google Lens**、**MeikiOCR**（Small / Large）、**VOCR**（Small / Normal / Large）、**MIDA + VOCR**、**VOCR + Google Lens**（ローカル行検出＋Google Lens）。
- **OCR 結果の再利用 vs. 補助スキャン**：メイン OCR 結果再利用（追加負荷ゼロ）か、全画面補助スキャンを選択。
- **オーバーレイ領域セレクター**：メイン OCR 枠を変えず専用範囲（`Only Include Area`／除外）を編集。
- **適応型 OCR リトライ**（実験的）：セリフ枠を学習して高速再試行し、数秒ごとに全画面更新。

:::warning[「スキャンした行をログに追加」（`inject_scanned_lines`）はオンにしないでください]
マイニングに *Add Scanned Lines to Log* は**不要**です。有効にすると余計な OCR 結果でテキストフィードや統計があふれます。
:::

---

## その他の内蔵 HUD ウィジェット

**オーバーレイ設定 → Widgets & tools**：

- **オーバーレイ翻訳（<KeyCombo keys="Alt+T" />）**：[AI プロバイダー](/docs/features/ai-features)で画面テキストをその場翻訳。
- **読書進捗＆ポモドーロウィジェット**：画面隅のライブ統計／日別目標とポモドーロタイマー。
- **VN Guide HUD**：kanjieater 氏の VN-Guide（またはローカル攻略フォルダー）で選択肢検出・自動進行。
- **カスタムページオーバーレイ（<KeyCombo keys="Alt+Shift+U" />）**：ローカル／Web ページをピン留め。
- **オーバーレイプロファイル**：用途別レイアウト（*ビジュアルノベル*・*アクション RPG*・*ソファでコントローラー*）をプロファイル／ゲームに紐付け。

---

## デフォルトのオーバーレイホットキー

| 操作 | デフォルトショートカット |
|---|---|
| オーバーレイ設定を開く | <KeyCombo keys="Alt+Shift+S" /> |
| Yomitan 設定を開く | <KeyCombo keys="Alt+Shift+Y" /> |
| ふりがな／ピンイン表示を切り替え | <KeyCombo keys="Alt+F" /> |
| 画面上のテキストを翻訳（AI） | <KeyCombo keys="Alt+T" /> |
| クリック透過モードを切り替え | <KeyCombo keys="Alt+Shift+C" /> |
| フローティングテキストボックスを切り替え | <KeyCombo keys="Alt+Shift+H" /> |
| オーバーレイの表示／非表示 | <KeyCombo keys="Alt+Shift+J" /> |
| カスタムページオーバーレイを切り替え | <KeyCombo keys="Alt+Shift+U" /> |
| 手動オーバーレイ OCR スキャン | <KeyCombo keys="F8" /> |
| Push-to-Show を切り替え（Linux デフォルト／トグルモード） | <KeyCombo keys="Shift+Space" /> |

---

## Magpie アップスケーリング互換性（Windows）

720p / 4:3 ノベル向けの **Magpie**（**Magpie v0.12.1** 確認済み）対応：

- 拡大を自動検出し、**フォーカスを奪わず**重なり、カーソル座標を自動補正。
- 拡大映像でスクショ・リプレイを撮るには **設定 → デスクトップ → キャプチャ / OBS**の**選択したゲームを Magpie で拡大している間は拡大後の映像をキャプチャする**を有効化（[OBS vs. ネイティブキャプチャ](/docs/getting-text/game-capture#magpie-upscaling--remote-capture)）。

---

## よくあるトラブルと対処法

- **Yomitan 内をクリックできない**：Yomitan 設定（<KeyCombo keys="Alt+Shift+Y" />）で **Allow Scanning Popup Content** を **OFF**。
- **文字位置がずれる**：**ホーム → オーバーレイ → 位置調整**（Calibrate）または **Text Offset** で調整（拡大モニター／非 Windows）。
- **Wayland フルスクリーンで隠れる（Linux）**：**`libgtk-layer-shell0` / `gtk-layer-shell`** を確認（[Linux へのインストール](/docs/getting-started/linux)）。
- **排他フルスクリーンで最小化**：**ボーダーレスウィンドウ**へ切替、または **Freeze Game Frame Behind Overlay**＋**Push-to-Show** を有効化。
