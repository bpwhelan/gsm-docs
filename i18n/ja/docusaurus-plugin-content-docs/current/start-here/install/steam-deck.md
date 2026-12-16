---
title: Steam Deck のセットアップ
sidebar_label: Steam Deck
slug: /getting-started/deck
description: Steam Deck でマイニングする 3 つの方法 — Gaming Mode ネイティブキャプチャ、Desktop Mode AppImage、PC ストリーミング。
---

# Steam Deck で GameSentenceMiner を使う

GSM は実験的な **Gamescope ネイティブキャプチャ** に対応した Linux ネイティブアプリで、**3 つの構成** から選べます。

| 構成 | おすすめの用途 | ゲーミング PC |
|---|---|---|
| **1. Steam Deck 単体（Desktop Mode）** | Deck 単体で Steam / VN ゲームをプレイし、Anki・OCR・オーバーレイ・Proton フックを利用。 | 不要 |
| **2. Gaming Mode + ネイティブキャプチャ（実験的）** | OBS なしで **Gamescope**（SteamOS 3.8 以降 / Gamescope 3.16 以降）内の Steam ゲームを直接キャプチャ。 | 不要 |
| **3. PC ストリーミング（Apollo / Moonlight）** | Windows PC 側で GSM・OCR・Anki を動かしつつ、重い PC ゲームを Deck へストリーミング。 | 必要（Windows PC） |

<VideoTutorial
  placeholder
  title="Steam Deck セットアップガイド（ネイティブ実行・ストリーミング）"
  duration="約90秒"
  description="GSM AppImage の起動、Gamescope ネイティブキャプチャ／OBS 設定、背面ボタン割当、Deck 操作でのマイニング。"
  targetPath="static/media/tutorials/steam-deck.mp4"
  shots={[
    "Desktop Mode で GSM AppImage を起動し、FFmpeg を確認。",
    "ネイティブキャプチャ有効化（または OBS Flatpak 設定）とゲームキャプチャ。",
    "Deck コントローラーでの辞書検索と 2 段階マイニング。"
  ]}
/>

---

<Tabs>
<TabItem value="desktop" label="Steam Deck 単体で実行（Desktop & Gaming Mode）" default>

### 事前準備

1. **Desktop Mode** に切替（電源 → デスクトップに切り替え）。
2. **`ffmpeg`** と **`ffprobe`** を確認：
   - Konsole で `which ffmpeg ffprobe` を実行（多くの SteamOS に同梱）。
   - 未導入（または読み取り専用ルートを変更したくない場合）は、静的 Linux `x64` バイナリを `~/.config/GameSentenceMiner/ffmpeg/` に配置。
3. ローカルでカードを作る場合：**Anki**（Discover Flatpak または [apps.ankiweb.net](https://apps.ankiweb.net/) の Linux tarball）と **AnkiConnect**（`2055492159`）を導入。
4. [GitHub Releases](https://github.com/bpwhelan/GameSentenceMiner/releases/latest) から **`GameSentenceMiner-<version>.AppImage`** を取得し、`chmod +x GameSentenceMiner-*.AppImage` で実行権限を付けて起動。

### キャプチャ方式 A: ネイティブキャプチャ（Steam Deck / Gamescope 推奨）

実験的な **ネイティブキャプチャ** は **SteamOS Gamescope** にネイティブ対応しています。

1. **設定 → デスクトップ → キャプチャ/OBS** → **ネイティブリプレイキャプチャを使う（実験的）** をオン。
2. バッテリーとフレームレート重視で **省電力**（10 FPS / 720p）または **バランス**（15 FPS）を選択。
3. **Gaming Mode（SteamOS 3.8 以降 / Gamescope 3.16 以降）** では、Gamescope の PipeWire ストリームからフォーカス中の Steam アプリを自動検出（ウィンドウピッカー不要）。

:::warning[Steam 標準のゲーム録画機能との競合]
SteamOS の **ゲーム録画（Game Recording）** がオンだと Gamescope ストリームが占有され、GSM に **`busy`** と表示されます。ネイティブキャプチャ利用時はオフにしてください（または Desktop Mode でシステムピッカーを使用）。
:::

### キャプチャ方式 B: OBS Studio（Desktop Mode）

1. **Discover** から **OBS Studio**（Flatpak 版）をインストール。
2. OBS の設定：
   - **ツール → WebSocket サーバー設定**：ポート **`7274`** で有効化、**認証を有効にする** を維持し、パスワードを GSM の OBS 設定にコピー。
   - **設定 → 出力 → リプレイバッファ**：有効化し、**最大リプレイ時間** を **120〜300 秒** に設定。
   - **設定 → 映像**：バッテリー・CPU 節約のため **FPS 共通値** を **10〜15** に設定。
3. ゲーム用に **ウィンドウキャプチャ（PipeWire）** ソースを追加。

### Steam Deck コントローラー＆パフォーマンスのコツ

- **ゲームパッドナビゲーション**：**オーバーレイ → コントローラーナビゲーション**（初期：`LB + 十字キー`）で Deck 操作のみで検索・マイニング可能（[ゲームパッド・コントローラー操作](/docs/features/overlay-gamepad)）。
- **背面グリップボタン**：Steam 入力で `L4` / `R4` に手動 OCR スキャンやオーバーレイ切替を割り当て。
- **軽量な VAD**：デフォルトの **FireRedVAD** は CPU 動作で 3 分アイドル後に自動アンロード。最軽量重視なら **Silero VAD**。
- **Anki 編集ウィンドウを開かない**：**Anki ノートを編集画面で開く** をオフにし、**セッション終了後レビュー**（**設定 → マイニング → Anki → 確認 → セッション終了後**）でプレイを中断せず後でまとめて確認。
- **Proton テキストフック**：Proton 動作のビジュアルノベルは OCR の前に **テキストフック / Agent** を試用（Linux Wine/Proton フック対応）。

</TabItem>

<TabItem value="streaming" label="Windows PC からストリーミング（Apollo / Moonlight）">

OBS／ネイティブキャプチャ・OCR・Anki を Windows ゲーミング PC に任せ、**Gaming Mode** の Steam Deck で快適にプレイできます。

### 仕組み

1. **Windows PC** 側でゲーム、**GameSentenceMiner**（オーバーレイ＋ゲームパッドナビゲーション有効）、**Anki** を実行。
2. **Apollo**（Deck の 1280×800 に自動調整する仮想ディスプレイ対応 Sunshine フォーク）で **Moonlight** へストリーミング。
3. PC ゲーム上の GSM オーバーレイが Moonlight 経由の仮想 Xbox コントローラー入力に反応し、Deck 操作でそのまま検索・マイニングできます。

### セットアップ手順

1. **Windows PC 側**：
   - [Apollo](https://github.com/ClassicOldSong/Apollo) を導入・起動（ローカル Web ダッシュボードが開きます）。
   - GSM で [ゲーム内オーバーレイ](/docs/features/overlay) と [ゲームパッド操作](/docs/features/overlay-gamepad) を有効化。
2. **Steam Deck 側**：
   - **Desktop Mode** で Discover から **Moonlight** を導入し、**Gaming Mode** 用に非 Steam ゲームへ追加。
   - Moonlight で PC を選び、Apollo の Web UI（`PIN` タブ）にペアリング PIN を入力。
3. **Apollo 仮想ディスプレイ（推奨）**：
   - Moonlight クライアントで **Virtual Display（仮想ディスプレイ）** を有効にすると、自動で 1280×800 に切替し PC モニターをオフにできます。
4. **Gaming Mode でプレイ**：
   - Moonlight からデスクトップまたはゲームを起動し、`LB + 十字キー`（またはカスタム設定）でストリーム上から直接検索・マイニング。

:::tip[今後公開予定: GSM Remote（未リリース）]
**設定 → デスクトップ → キャプチャ/OBS → リモートキャプチャ** に、今後公開予定の **GSM Remote** コンパニオンアプリ（Android / Steam Deck 向け・未リリース）用 **リモートキャプチャ** サーバー（ポート `7279`）を内蔵しています。
:::

</TabItem>
</Tabs>
