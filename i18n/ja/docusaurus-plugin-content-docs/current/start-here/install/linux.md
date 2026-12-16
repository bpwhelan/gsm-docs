---
title: Linux へのインストール
sidebar_label: Linux
slug: /getting-started/linux
description: Linux（AppImage または .deb）に GameSentenceMiner をインストールする方法。FFmpeg の導入、ネイティブキャプチャまたは OBS の設定、Wayland の注意点、Wine/Proton テキストフックを解説します。
---

# Linux への GameSentenceMiner のインストール

GameSentenceMiner は **Linux（`x64`）** 上で単体完結型のデスクトップアプリとしてネイティブ動作します。**Python の仮想環境も、`uv` による回避策も、手動での OwOCR セットアップも不要です。** 内蔵 OCR（ScreenAI、MeikiOCR、VOCR、Google Lens）、**Wine / Proton** 向けの内蔵テキストフック、ゲーム内オーバーレイ、ネイティブキャプチャ、ゲーム一時停止機能がすべて Linux 上で動作します。

## ステップ1：必要なシステムパッケージをインストールする \{#step-1-install-required-system-packages}

Windows とは異なり、Linux では GSM が FFmpeg や OBS を同梱・自動ダウンロードすることは **ありません**。

### 必須：`ffmpeg` と `ffprobe` \{#required-ffmpeg-and-ffprobe}

音声トリミングとスクリーンショット生成のため、GSM は `PATH` 上に **`ffmpeg`** と **`ffprobe`** の両方があることを必要とします（あるいは、GSM データディレクトリの `ffmpeg/` サブフォルダーである `~/.config/GameSentenceMiner/ffmpeg/` に両バイナリを配置しても構いません）。

<Tabs>
<TabItem value="debian" label="Ubuntu / Debian" default>

```bash
sudo apt update
sudo apt install ffmpeg libwebkit2gtk-4.1-0 libayatana-appindicator3-1 libxdo3 libpipewire-0.3-0 libxtst6 libudev1
```

任意（Wayland 環境でフルスクリーンゲームの上にオーバーレイを安定表示するため推奨）：

```bash
sudo apt install libgtk-layer-shell0
```

</TabItem>
<TabItem value="fedora" label="Fedora">

```bash
# フル版 ffmpeg が未導入の場合は、先に RPM Fusion Free を有効にしてください
sudo dnf install ffmpeg webkit2gtk4.1 libappindicator-gtk3 xdotool pipewire-libs libXtst
```

任意（Wayland 環境で推奨）：

```bash
sudo dnf install gtk-layer-shell
```

</TabItem>
<TabItem value="arch" label="Arch / CachyOS / EndeavourOS">

```bash
sudo pacman -S ffmpeg webkit2gtk-4.1 libappindicator-gtk3 xdotool pipewire libxtst
```

任意（Wayland 環境で推奨）：

```bash
sudo pacman -S gtk-layer-shell
```

</TabItem>
</Tabs>

## ステップ2：GSM をダウンロードしてインストールする \{#step-2-download--install-gsm}

[GameSentenceMiner リリースページ](https://github.com/bpwhelan/GameSentenceMiner/releases/latest) から最新の Linux ビルドをダウンロードします。

<Tabs>
<TabItem value="appimage" label="AppImage（全ディストリビューション対応・自動更新）" default>

1. **`GameSentenceMiner-<version>.AppImage`** をダウンロードします。
2. 実行権限を付与して起動します。

```bash
chmod +x GameSentenceMiner-*.AppImage
./GameSentenceMiner-*.AppImage
```

:::tip[新しい Ubuntu やイミュータブル系ディストリビューションで FUSE がない場合]
FUSE のエラーで AppImage が起動できない場合は、`libfuse2` / `fuse2` をインストールするか、次のように FUSE なしで実行してください。
```bash
APPIMAGE_EXTRACT_AND_RUN=1 ./GameSentenceMiner-*.AppImage
```
:::

</TabItem>
<TabItem value="deb" label=".deb パッケージ（Ubuntu / Debian）">

1. **`GameSentenceMiner-<version>.deb`** をダウンロードします。
2. 依存関係が自動で解決されるように `apt` でインストールします。

```bash
sudo apt install ./GameSentenceMiner-*.deb
```

</TabItem>
</Tabs>

## ステップ3：キャプチャ方式を選ぶ（OBS vs. ネイティブキャプチャ） \{#step-3-choose-capture-mode-obs-vs-native-capture}

Linux では次の 2 通りの方法でゲームをキャプチャできます。

### 選択肢A：システム版 OBS Studio（デフォルト） \{#option-a-system-obs-studio-default}

1. ディストリビューションの公式リポジトリまたは Flathub から **OBS Studio** をインストールします（`/usr/bin/obs` または Flatpak 版）。
2. OBS で **ツール → WebSocket サーバー設定** を開き、以下を設定します。
   - **WebSocket サーバーを有効にする** にチェック
   - **サーバーポート** を **`7274`** に設定
   - **認証を有効にする** にチェックを入れたまま（推奨）**接続情報を表示** をクリックし、表示されたパスワードを GSM の **設定 → マイニング → 一般 / OBS** にコピーします。
3. OBS の **設定 → 出力 → リプレイバッファ** を有効にし、**最大リプレイ時間** を **300 秒**（5 分）に設定します。
4. OBS でゲームのシーンを追加します（X11 では **ウィンドウキャプチャ (XComposite)**、Wayland では **画面・ウィンドウキャプチャ (PipeWire)** を使用）。

### 選択肢B：内蔵ネイティブキャプチャ（実験的・OBS 不要） \{#option-b-built-in-native-capture-experimental--no-obs-required}

**設定 → デスクトップ → キャプチャ/OBS → ネイティブリプレイキャプチャを使う（実験的）** を有効にします。
- **X11**：ウィンドウ一覧を直接取得してキャプチャします。
- **Wayland**：XDG Desktop Portal の ScreenCast 選択画面（システムピッカー）を使用します。
- **音声**：**PipeWire**（`libpipewire`）を使用します。なお、Linux の PipeWire キャプチャはシステムのデフォルト音声出力全体を録音する仕様であり（単一のゲームウィンドウだけの音声分離はできません）、**PulseAudio のみ** の環境ではネイティブキャプチャの音声録音はサポートされません。

## Linux と Wayland で知っておきたい注意点 \{#linux--wayland-notes-worth-knowing}

- **Wayland でのオーバーレイ最前面表示**：**`gtk-layer-shell`**（`libgtk-layer-shell0`）をインストールすると、Wayland のフルスクリーンゲーム上でも GSM のオーバーレイをきれいに表示できます。
- **Wayland のグローバルショートカット**：Wayland ポータルの仕様上、修飾キー単体（`Shift` キーのみの長押しなど）やマウスの拡張ボタン（`Mouse4` など）はグローバル登録できません。そのため Linux 版 GSM では、長押し表示（Push-to-Show）のデフォルトショートカットとして **`Shift+Space`** が割り当てられています。
- **Wayland デスクトップポータル**：お使いのデスクトップ環境に対応する `xdg-desktop-portal` バックエンド（`xdg-desktop-portal-kde`、`xdg-desktop-portal-gnome`、`xdg-desktop-portal-hyprland` など）が動作していることを確認してください。AppImage 版はポータルが GSM を正しく認識できるよう、補助用の `.desktop` エントリを自動作成します。
- **Wine / Proton でのテキストフック**：内蔵の **LunaHook**、**Textractor**、**Agent** は、Linux 上で Wine や Proton 経由で起動したゲームでも動作します。GSM が `/proc` を自動で参照し、Wine プレフィックスやアーキテクチャを判別します（*注：Flatpak でサンドボックス化されたランチャーではプロセス情報が隠れてしまうことがあるため、ネイティブ版の Steam / Lutris / Bottles の利用が最も安定します*）。
- **Linux での OneOCR**：OneOCR は Microsoft の Windows Snipping Tool 向けプロプライエタリモデルを使用しているため、GSM から配布することができません。初期状態のまま使える **ScreenAI（デフォルト）**、**MeikiOCR**、**MIDA+VOCR**、**Google Lens** をご利用いただくか、Windows をお持ちであればご自身の OneOCR モデルファイルを `~/.config/oneocr/models/` に配置して使用してください。
- **Wayland 上での Anki**：Wayland 環境で Anki の表示がぼやけたり挙動が不安定な場合は、`ANKI_WAYLAND=1 anki` で起動してみてください。
- **Linux 非対応の機能**：**音声認識** タブは Windows 専用です。また、Linux でのリモートキャプチャは現在 OBS モードが必要です（ネイティブキャプチャによるリモートストリーミングは Windows 専用です）。

## 次のステップ \{#next-step}

<CardGrid columns={2}>
  <NavCard title="クイックスタート＆最初のカード作成" description="セットアップウィザードを完了して、最初の音声付きカードを作成しましょう。" to="/docs/getting-started" icon="zap" />
  <NavCard title="Anki と辞書の設定" description="AnkiConnect を接続し、Yomitan・OwOtan・Hachidori を設定します。" to="/docs/getting-started/yomitan-anki" icon="book" />
</CardGrid>
