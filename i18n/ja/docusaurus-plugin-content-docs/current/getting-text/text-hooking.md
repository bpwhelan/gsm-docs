---
title: テキストフック（LunaHook・Textractor・Agent）
sidebar_label: テキストフック & Agent
slug: /features/text-hook
description: 内蔵 LunaHook・Textractor・Agent でメモリから 100% 正確にセリフを取得する方法と、外部フッカー・HTTP /api/text 連携を解説。
---

# テキストフック（LunaHook・Textractor・Agent）

ビジュアルノベル、RPG ツクール、多くの Unity / Unreal PC ゲーム、Linux **Wine / Proton**、Switch エミュレーターでは、**テキストフック** がメモリからセリフを直接取得します。**即時取得・誤認識ゼロ・CPU 負荷ほぼゼロ** です。

**LunaHook・Textractor・Agent（Frida）** は **Texthook / Agent** タブに内蔵済みで、外部アプリ不要です。

:::note[プラットフォーム対応状況]
**Windows** と **Linux（Wine / Proton）** に対応。**macOS** 非対応（タブ自動非表示 — [OCR](/docs/features/ocr) を使用）。
:::

<ImageFrame
  src="/img/desktop/texthook-tab-en.png"
  alt="game.exe にアタッチされ、ScreenAI による順位付け付きの「検出されたフック」と自動アタッチ設定が表示されている GSM の Texthook / Agent タブ"
  caption="ゲームに直接アタッチしてフックを自動順位付けし、3 行受信で自動保存。"
  badge="Texthook / Agent"
/>

<VideoTutorial
  placeholder
  title="内蔵 LunaHook で 45 秒でフックを見つけて保存する"
  duration="約45秒"
  description="VN で「フックを検索」を押し、2 行進めて ScreenAI 一致フックを選び、自動保存する流れを紹介。"
  targetPath="static/media/tutorials/text-hooking.mp4"
  shots={[
    "ビジュアルノベルを起動してキャプチャした状態で「Texthook / Agent」タブを開く。",
    "「フックを検索」をクリックし、ゲーム内でセリフを 2 行進める。",
    "上位の「学習言語に近い文字種」／ScreenAI 一致フックを選び、「選択中フックの出力」にきれいな日本語が表示されることを確認する。",
    "保存されたフックプロファイルが次回起動時に自動アタッチされる様子を確認する。"
  ]}
/>

---

## 内蔵フックエンジンの選び方

**Texthook / Agent → フックエンジン** から選択します。

| エンジン | 向いているゲーム | 仕組み |
|---|---|---|
| **Luna Hook**（デフォルト） | 大半の日本語 VN・定番 PC エンジン | 最も幅広い互換性。初回に 32/64 ビットバイナリを自動 DL・検証。 |
| **Textractor** | 既知の Textractor H コードがある旧作 VN | 定番の同梱フッカー。手動 H/R コード対応。 |
| **Agent**（内蔵 Frida） | 新しめのゲーム（Unity、Unreal、Switch エミュレーター Yuzu/Ryujinx/Citron/Eden、スクリプト対応作） | コミュニティ Agent JS スクリプトを内蔵実行。**スクリプトを検索** は Switch タイトル ID も自動照合。 |

---

## クイック手順：ゲームをフックする

### Luna Hook または Textractor を使う場合

<Steps>

### まずはゲームをキャプチャする

ゲームを起動して **ホーム** で選択し、PID とアーキテクチャ（`x86` / `x64`）を認識させます。

### 「フックを検索」をクリックする

**Texthook / Agent** で **Luna Hook**（または **Textractor**）を選び、左下の **フックを検索** をクリックします。

### ゲーム内でセリフを 2〜3 行進める

左側の **検出されたフック** に候補が並びます。
- 読みやすさで自動順位付け（`学習言語に近い文字種`、`読みやすいテキスト`）し、ノイズは **ノイズ候補を表示** に折りたたみます。
- **ScreenAI HookFinder**：未選択時は画面も照合し一致フックにバッジ（`ほぼ完全一致`、`フィルター変更でほぼ一致`）を付与。クリック時に推奨フィルターも自動適用できます。

### きれいに表示されるセリフのフックをクリックする

右側の **選択中フックの出力** で確認します。**異なるセリフが 3 行** 流れると **自動保存**（即保存は **フックを保存**）。**次回起動時にフックを自動アタッチ** で次回から操作不要です。

</Steps>

### 内蔵 Agent（Frida スクリプト）を使う場合

1. **フックエンジン** を **Agent** に変更。
2. **スクリプトを検索** で対象スクリプトを選択（管理リポジトリを自動 DL、Switch タイトル ID も自動検出）。
3. **開始** をクリック — 初回のみ Frida を DL・検証してアタッチ（読み込みが遅い Unity は最大 20 秒自動リトライ）し、即時配信。
4. Windows は **GSMを閉じてもAgentを実行し続ける** がデフォルトオンで、GSM 再起動時もゲーム再起動なしで再接続できます。独自画面がある場合は **スクリプトUIを表示**。

---

## 便利なタイミング・フィルター設定

左サイドバーの **出力とタイミング** で調整できます。

- **手動フックコード（H/R コード）**：コミュニティコード（例：`HB4@0`）を上部へ貼り付け **手動フックをアタッチ**。
- **テキスト更新ウィンドウ**（デフォルト `100 ms`）：1 文字ずつ送るゲームで完了を待機します。**テキスト更新の待ち時間を自動で短縮する** をオンで自動適応、分割されるなら手動で `250〜500 ms` に延長。
- **受信テキストの最大長**（デフォルト `3,000` 文字）：スクリプト全体の暴走ダンプを防止。（※10,000 UTF-16 単位超や `「」` 10 組超の異常ダンプも自動破棄。）
- **文字化け・重複文字（`AAABBBCCC`）**：[テキスト処理](/docs/features/text-processing) で **繰り返し文字を削除** や正規表現フィルターを有効化。

---

## Linux（Wine / Proton）でのテキストフック

内蔵 **LunaHook・Textractor・Agent** は Linux の Wine / Proton ゲームでも動作します。

- `/proc` から Windows `.exe`、Wine プレフィックス、32/64 ビット構成を自動特定。
- 未検出時は **ホーム** のゲームメニューから `.exe` を手動選択。
- **Flatpak 注意**：厳格な Flatpak サンドボックス（Steam / Lutris）はプロセス参照を阻害する場合があるため、ネイティブ版 Steam / Lutris / Bottles を推奨。

---

## 外部ツール・クリップボード・カスタムスクリプトとの連携

外部からの取り込み方法は 3 つです。

### 1. 外部 WebSocket フッカー

**設定 → マイニング → 一般** の `WebSocket 入力` がデフォルトオンで、標準ポートを自動待ち受けします。

| 外部ツール | デフォルトの WebSocket URI |
|---|---|
| **外部 Agent** | `localhost:9001` |
| **Textractor（`textractor_websocket`）** | `localhost:6677` |
| **LunaTranslator** | `localhost:2333`（`/api/ws/text/origin` を自動処理） |

**一般 → 入力 WebSocket 接続** からカスタム `ws://` / `wss://` も追加可能です。

### 2. クリップボード監視

セリフをクリップボードへ送るゲーム・ツール用に、**設定 → マイニング → 一般** で **クリップボード** を有効化します。

:::warning[クリップボードからの取り込みが止まったときは？]
内蔵 OCR、内蔵テキストフック、または外部 WebSocket の稼働中は、コピーした URL やチャットの混入を防ぐため **クリップボード監視が自動一時停止** します。併用したい場合は一般設定で **クリップボードと WebSocket を同時に許可**（Allow Both Clipboard and WebSocket）をオンにしてください。
:::

### 3. ローカル HTTP API（`POST /api/text`） \{#3-local-http-api-post-apitext}

ローカルスクリプトやツールから共通ポート（デフォルト **`7275`**）へ 1 行ずつ送信できます。

```bash
curl -H "Content-Type: application/json" \
  --data-binary '{"text":"本を読む。"}' \
  http://127.0.0.1:7275/api/text
```

- `Content-Type: text/plain` や JSON `{"sentence": "..."}` も対応（最大 1 MiB）。
- ループバック（`127.0.0.1`）限定。ブラウザー `Origin` ヘッダー付きは `403` で拒否。
- 応答：`200`（`accepted` / `duplicate`）、`422`（`rejected`）、`503`（`backpressured`）。

---

## よくあるトラブルと対処法

- **「すでにフックがアタッチされている」警告バナー**：別ツールやクラッシュ済みフッカーが `LunaHook` / `texthook.dll` を注入済み。ゲームをセーブ・再起動して GSM から再アタッチしてください。
- **管理者権限のゲーム**：Windows で GSM 内の **GSM を管理者として再起動** プロンプトをクリック。
- **エンジン更新・修復**：**Texthook / Agent → ツール** で LunaHook / Textractor の自動更新、バージョン固定・ダウングレード、DLL 隔離時の **修復／再インストール** が行えます。
