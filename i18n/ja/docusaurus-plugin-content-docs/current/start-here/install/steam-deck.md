---
title: Steam Deck のセットアップ
sidebar_label: Steam Deck
slug: /getting-started/deck
description: Steam Deck でゲームからマイニングする3つの方法 — Gaming Mode でのネイティブキャプチャ、Desktop Mode での AppImage 利用、PC からのストリーミング。
---

# Steam Deck で GameSentenceMiner を使う

Steam Deck は持ち運べる最高の語学イマージョン端末です。GSM はネイティブ Linux デスクトップアプリとなり、実験的な **Gamescope ネイティブキャプチャ** にも対応したため、ゲームを動かす環境に合わせて **3つの使い方** から選べます。

| 構成 | おすすめの用途 | ゲーミング PC は必要？ |
|---|---|---|
| **1. Steam Deck 単体（Desktop Mode）** | Steam ゲームやビジュアルノベルを Deck 上で直接プレイし、Anki・OCR・オーバーレイ・Proton テキストフックをフル活用したい場合。 | 不要 |
| **2. Gaming Mode + ネイティブキャプチャ（実験的）** | OBS を使わずに **Gamescope**（SteamOS 3.8 以降 / Gamescope 3.16 以降）内で Steam ゲームを直接キャプチャしたい場合。 | 不要 |
| **3. PC ストリーミング + GSM Remote / Moonlight** | Windows PC 側で GSM・OCR・Anki を動かしつつ、負荷の高い PC ゲームをソファでくつろぎながらプレイしたい場合。 | 必要（Windows PC） |

<VideoTutorial
  placeholder
  title="Steam Deck セットアップガイド（ネイティブ実行・ストリーミング）"
  duration="約90秒"
  description="Steam Deck で GSM AppImage を起動し、Gamescope ネイティブキャプチャまたは OBS を設定し、背面グリップボタンにゲームパッド辞書操作を割り当ててソファからマイニングする流れを紹介します。"
  targetPath="static/media/tutorials/steam-deck.mp4"
  shots={[
    "SteamOS の Desktop Mode で GSM AppImage を起動し、FFmpeg を確認する。",
    "ネイティブキャプチャを有効にする（または OBS Flatpak を設定する）手順とゲームキャプチャの確認。",
    "Steam Deck のコントローラー操作だけで辞書検索と 2 段階マイニングを行うデモ。"
  ]}
/>

---

<Tabs>
<TabItem value="desktop" label="Steam Deck 単体で実行（Desktop & Gaming Mode）" default>

### 事前準備

1. **Desktop Mode** に切り替えます（電源 → デスクトップに切り替え）。
2. **`ffmpeg`** と **`ffprobe`** が利用できることを確認します。
   - 多くの SteamOS バージョンには `ffmpeg` が同梱されています。Konsole で `which ffmpeg ffprobe` を実行して確認してください。
   - 見つからない場合（または読み取り専用のルートファイルシステムを変更したくない場合）は、Linux `x64` 向けの静的ビルド `ffmpeg` と `ffprobe` のバイナリを `~/.config/GameSentenceMiner/ffmpeg/` に配置します。
3. ローカルでフラッシュカードを作成したい場合は **Anki**（Discover の Flatpak 版、または [apps.ankiweb.net](https://apps.ankiweb.net/) の公式 Linux tarball）をインストールし、**AnkiConnect**（`2055492159`）を追加します。
4. [GitHub Releases](https://github.com/bpwhelan/GameSentenceMiner/releases/latest) から **`GameSentenceMiner-<version>.AppImage`** をダウンロードし、実行権限を付与（`chmod +x GameSentenceMiner-*.AppImage`）して起動します。

### キャプチャ方式 A: ネイティブキャプチャ（Steam Deck / Gamescope 推奨）

GSM の実験的な **ネイティブキャプチャ** は **SteamOS Gamescope** にネイティブ対応しています。

1. GSM の **設定 → デスクトップ → キャプチャ/OBS** を開き、**ネイティブリプレイキャプチャを使う（実験的）** をオンにします。
2. バッテリー持ちとフレームレートを安定させるため、画質プリセットは **省電力**（10 FPS / 720p）または **バランス**（15 FPS）を選びます。
3. **Gaming Mode（SteamOS 3.8 以降 / Gamescope 3.16 以降）** では、デスクトップのウィンドウピッカーを使わずに、Gamescope の PipeWire ストリーム経由でフォーカス中の Steam アプリを GSM が自動検出します。

:::warning[Steam 標準のゲーム録画機能との競合]
SteamOS 側の **ゲーム録画（Game Recording）** 機能がオンになっていると、Gamescope のキャプチャストリームが占有され、GSM にストリームが **`busy`** と表示されます。GSM のネイティブキャプチャを使う間は Steam 標準のゲーム録画をオフにしてください（または Desktop Mode でシステムの画面ピッカーを使用します）。
:::

### キャプチャ方式 B: OBS Studio（Desktop Mode）

Desktop Mode で OBS Studio を使いたい場合は、次の手順で設定します。

1. **Discover** ストアから **OBS Studio**（Flatpak 版）をインストールします。
2. OBS で以下を設定します。
   - **ツール → WebSocket サーバー設定** → ポート **`7274`** で WebSocket サーバーを有効にし、**認証を有効にする** をオンのままにして、パスワードを GSM の OBS 設定にコピーします。
   - **設定 → 出力 → リプレイバッファ** → リプレイバッファを有効にし、**最大リプレイ時間** を **120〜300 秒** に設定します。
   - **設定 → 映像** → バッテリーと CPU 負荷を抑えるため、**FPS 共通値** を **10〜15** に設定します。
3. ゲームウィンドウ用に **ウィンドウキャプチャ（PipeWire）** ソースを追加します。

### Steam Deck コントローラー＆パフォーマンスのコツ

- **内蔵ゲームパッドナビゲーションを活用する**: **オーバーレイ → コントローラーナビゲーション**（初期設定は `LB + 十字キー`）をオンにすると、マウスなしで Steam Deck のコントローラーだけで単語にカーソルを合わせてカードを作成できます。詳しくは [ゲームパッド・コントローラー操作](/docs/features/overlay-gamepad) をご覧ください。
- **背面グリップボタンにホットキーを割り当てる**: ゲームごとの Steam 入力設定で、背面グリップボタン（`L4` や `R4` など）に手動 OCR スキャンやオーバーレイ切り替えのホットキーを割り当てておくと、ワンボタンで素早く操作できます。
- **VAD を軽量に保つ**: GSM のデフォルト **FireRedVAD** は CPU 上でネイティブ動作し、3 分間アイドル状態が続くと自動でアンロードされます。さらに軽量さを重視する場合は **Silero VAD** も試してみてください。
- **プレイ中に Anki の編集ウィンドウを開かない**: **Anki ノートを編集画面で開く** をオフにし、**セッション終了後レビュー**（**設定 → マイニング → Anki → 確認 → セッション終了後**）の利用を検討しましょう。Deck でゲームを途切れさせずにプレイし、終了後にまとめてカードを快適に確認できます。
- **Proton でのテキストフックにも対応**: Proton 経由で動作するビジュアルノベルでは、OCR に頼る前にまず内蔵の **テキストフック / Agent** タブを試してみてください。GSM は Linux の Wine/Proton フックにネイティブ対応しています。

</TabItem>

<TabItem value="streaming" label="Windows PC からストリーミング（Apollo / Moonlight）">

Windows ゲーミング PC をお持ちなら、ストリーミングを使うことで OBS やネイティブキャプチャ、負荷の高い OCR、Anki の処理をすべて PC 側に任せながら、ソファで **Gaming Mode** の Steam Deck を使って快適にプレイできます。

### 仕組み

1. **Windows PC** 側でゲーム、**GameSentenceMiner**（オーバーレイ＋ゲームパッドナビゲーション有効）、および **Anki** を起動します。
2. **Apollo**（Steam Deck の 1280×800 解像度に自動で合わせる仮想ディスプレイ機能を備えた Sunshine フォーク）で PC 画面を Steam Deck の **Moonlight** へストリーミングします。
3. GSM オーバーレイは PC 側のゲーム画面上にそのまま表示され、Moonlight 経由で転送される仮想 Xbox コントローラー入力に反応するため、Steam Deck のボタン操作だけでシームレスに辞書検索やカード作成が行えます。

### セットアップ手順

1. **Windows PC 側の準備**:
   - [Apollo](https://github.com/ClassicOldSong/Apollo) をインストールして起動します（ローカルの Web ダッシュボードが開きます）。
   - GSM で [ゲーム内オーバーレイ](/docs/features/overlay) と [ゲームパッド操作](/docs/features/overlay-gamepad) が有効になっていることを確認します。
2. **Steam Deck 側の準備**:
   - **Desktop Mode** に切り替え、Discover ストアから **Moonlight** をインストールします。**Gaming Mode** から起動できるよう、Moonlight を非 Steam ゲームとして登録しておきます。
   - Moonlight を開いて自分の PC を選択し、Apollo の Web UI（`PIN` タブ）にペアリング用 PIN を入力します。
3. **Apollo のおすすめ設定**:
   - Moonlight クライアント向けに Apollo の **Virtual Display（仮想ディスプレイ）** オプションを有効にしておくと、ストリーミング開始時に PC 側が自動的にくっきりした 1280×800（Deck 画面と一致）へ切り替わり、デスクトップのモニターもオフにできます。
4. **Gaming Mode からプレイする**:
   - Gaming Mode で Moonlight を起動し、デスクトップまたはゲームを開いたら、`LB + 十字キー`（または設定したコントローラー操作）でストリーム画面上からそのまま単語を調べてマイニングできます。

:::tip[モバイル・携帯機向けコンパニオンアプリを使いたい場合]
GSM にはローカルネットワーク経由で Android や Steam Deck の **GSM Remote** と安全にペアリングできる **リモートキャプチャ** サーバー（ポート `7279`）も内蔵されています（**設定 → デスクトップ → キャプチャ/OBS → リモートキャプチャ**）。映像配信、リアルタイムのテキストフィード閲覧、リモートマイニングに対応しています。
:::

</TabItem>
</Tabs>
