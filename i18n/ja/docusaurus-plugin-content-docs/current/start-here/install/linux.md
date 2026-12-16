---
title: Linux へのインストール
sidebar_label: Linux
slug: /getting-started/linux
description: Linux（AppImage / .deb）への GSM 導入、FFmpeg、ネイティブキャプチャ／OBS、Wayland 注意点、Wine/Proton フック。
---

# Linux への GameSentenceMiner のインストール

GameSentenceMiner は **Linux（`x64`）** でネイティブ動作します。**Python 仮想環境・`uv`・手動 OwOCR 設定は不要。** 内蔵 OCR（ScreenAI・MeikiOCR・VOCR・Google Lens）、**Wine / Proton** テキストフック、オーバーレイ、ネイティブキャプチャ、ゲーム一時停止に対応します。

## ステップ1：必要なシステムパッケージをインストールする \{#step-1-install-required-system-packages}

Linux では FFmpeg・OBS を同梱／自動ダウンロード**しません**。

### 必須：`ffmpeg` と `ffprobe` \{#required-ffmpeg-and-ffprobe}

**`ffmpeg`** と **`ffprobe`** を `PATH` 上（または `~/.config/GameSentenceMiner/ffmpeg/`）に用意してください。

<Tabs>
<TabItem value="debian" label="Ubuntu / Debian" default>

```bash
sudo apt update
sudo apt install ffmpeg libwebkit2gtk-4.1-0 libayatana-appindicator3-1 libxdo3 libpipewire-0.3-0 libxtst6 libudev1
```

任意（Wayland フルスクリーン上のオーバーレイ表示に推奨）：

```bash
sudo apt install libgtk-layer-shell0
```

</TabItem>
<TabItem value="fedora" label="Fedora">

```bash
# フル版 ffmpeg が未導入の場合は、先に RPM Fusion Free を有効にしてください
sudo dnf install ffmpeg webkit2gtk4.1 libappindicator-gtk3 xdotool pipewire-libs libXtst
```

任意（Wayland 推奨）：

```bash
sudo dnf install gtk-layer-shell
```

</TabItem>
<TabItem value="arch" label="Arch / CachyOS / EndeavourOS">

```bash
sudo pacman -S ffmpeg webkit2gtk-4.1 libappindicator-gtk3 xdotool pipewire libxtst
```

任意（Wayland 推奨）：

```bash
sudo pacman -S gtk-layer-shell
```

</TabItem>
</Tabs>

## ステップ2：GSM をダウンロードしてインストールする \{#step-2-download--install-gsm}

[GitHub リリース](https://github.com/bpwhelan/GameSentenceMiner/releases/latest)から最新の Linux ビルドを入手します。

<Tabs>
<TabItem value="appimage" label="AppImage（全ディストリビューション対応・自動更新）" default>

1. **`GameSentenceMiner-<version>.AppImage`** をダウンロード。
2. 実行権限を付与して起動：

```bash
chmod +x GameSentenceMiner-*.AppImage
./GameSentenceMiner-*.AppImage
```

:::tip[新しい Ubuntu やイミュータブル系ディストリビューションで FUSE がない場合]
FUSE エラー時は `libfuse2` / `fuse2` を導入するか、FUSE なしで実行してください：
```bash
APPIMAGE_EXTRACT_AND_RUN=1 ./GameSentenceMiner-*.AppImage
```
:::

</TabItem>
<TabItem value="deb" label=".deb パッケージ（Ubuntu / Debian）">

1. **`GameSentenceMiner-<version>.deb`** をダウンロード。
2. 依存関係解決のため `apt` で導入：

```bash
sudo apt install ./GameSentenceMiner-*.deb
```

</TabItem>
</Tabs>

## ステップ3：キャプチャ方式を選ぶ（OBS vs. ネイティブキャプチャ） \{#step-3-choose-capture-mode-obs-vs-native-capture}

### 選択肢A：システム版 OBS Studio（デフォルト） \{#option-a-system-obs-studio-default}

1. リポジトリまたは Flathub から **OBS Studio** を導入（`/usr/bin/obs` / Flatpak）。
2. **ツール → WebSocket サーバー設定**：
   - **WebSocket サーバーを有効にする**（ポート **`7274`**）。
   - **認証を有効にする** を維持し、**接続情報を表示** からパスワードを GSM の **設定 → マイニング → 一般 / OBS** にコピー。
3. **設定 → 出力 → リプレイバッファ**：有効化し、**最大リプレイ時間** を **300 秒**（5 分）に設定。
4. ゲームシーンを追加（X11：**ウィンドウキャプチャ (XComposite)**、Wayland：**画面・ウィンドウキャプチャ (PipeWire)**）。

### 選択肢B：内蔵ネイティブキャプチャ（実験的・OBS 不要） \{#option-b-built-in-native-capture-experimental--no-obs-required}

**設定 → デスクトップ → キャプチャ/OBS → ネイティブリプレイキャプチャを使う（実験的）** を有効化：
- **X11**：ウィンドウ一覧から直接キャプチャ。
- **Wayland**：XDG Desktop Portal の ScreenCast ピッカーを使用。
- **音声**：**PipeWire**（`libpipewire`）でデフォルト出力全体を録音（Linux では単一ウィンドウ分離不可）。**PulseAudio のみ**は非対応。

## Linux と Wayland で知っておきたい注意点 \{#linux--wayland-notes-worth-knowing}

- **Wayland オーバーレイ最前面表示**：**`gtk-layer-shell`**（`libgtk-layer-shell0`）導入でフルスクリーン上にも安定表示。
- **Wayland グローバルショートカット**：修飾キー単体（`Shift`）や拡張マウスボタン（`Mouse4`）は登録不可。Linux の長押し表示（Push-to-Show）初期値は **`Shift+Space`**。
- **Wayland デスクトップポータル**：各環境の `xdg-desktop-portal` バックエンド（`xdg-desktop-portal-kde`、`xdg-desktop-portal-gnome`、`xdg-desktop-portal-hyprland` 等）を起動しておいてください。AppImage は補助 `.desktop` エントリを自動作成します。
- **Wine / Proton テキストフック**：内蔵 **LunaHook**・**Textractor**・**Agent** が `/proc` から Wine プレフィックスとアーキテクチャを自動判別します（*Flatpak サンドボックスではプロセス情報が隠れる場合があるため、ネイティブ Steam / Lutris / Bottles 推奨*）。
- **Linux での OneOCR**：Microsoft の Windows Snipping Tool 独自モデルのため配布不可。**ScreenAI（デフォルト）**・**MeikiOCR**・**MIDA+VOCR**・**Google Lens** を使うか、Windows のモデルを `~/.config/oneocr/models/` に配置してください。
- **Wayland 上での Anki**：ぼやけや不具合時は `ANKI_WAYLAND=1 anki` で起動。
- **Linux 非対応機能**：**音声認識** タブは Windows 専用。**GSM Remote（未リリース）** 向けリモートキャプチャは現在 Linux では OBS モードが必要です。

## 次のステップ \{#next-step}

<CardGrid columns={2}>
  <NavCard title="クイックスタート＆最初のカード作成" description="セットアップウィザードを完了して最初の音声付きカードを作成。" to="/docs/getting-started" icon="zap" />
  <NavCard title="Anki と辞書の設定" description="AnkiConnect を接続し、Yomitan・OwOtan・Hachidori を設定。" to="/docs/getting-started/yomitan-anki" icon="book" />
</CardGrid>
