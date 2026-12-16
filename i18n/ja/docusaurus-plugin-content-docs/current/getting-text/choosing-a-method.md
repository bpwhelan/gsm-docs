---
title: テキスト取得方法を選ぶ
sidebar_label: テキスト取得方法の選び方
slug: /getting-text/choosing-a-method
description: プレイするゲームに合わせて、テキストフック・OCR・音声認識・外部ツールのどれを選ぶべきかをわかりやすくまとめた判断ガイド。
---

# テキスト取得方法を選ぶ

単語を調べたりカードを作成したりするには、まず画面に表示されているセリフを GSM に取り込む必要があります。ゲームの種類によって最適な取得方法は異なるため、合わないツールで遠回りしないよう、ここで選び方の目安を押さえておきましょう。

## かんたん判断ガイド

```mermaid
flowchart TD
    A["どんなゲームをプレイしますか？"] --> B{"PC 版ビジュアルノベル、RPG ツクール、\nWine/Proton、または Switch エミュレーター？"}
    B -- "はい（Windows または Linux）" --> C["まずは内蔵テキストフックを試す\n（LunaHook / Textractor / Agent）"]
    B -- "いいえ（家庭用ゲーム機、アクション/3D、\nアンチチート搭載、または macOS）" --> D{"画面に字幕やテキストが\n表示されますか？"}
    C --> E{"きれいなセリフを取得できた？"}
    E -- "はい！" --> F["🎉 完了！即時かつ 100% 正確なテキストを取得"]
    E -- "いいえ / 未対応エンジン" --> D
    D -- "はい" --> G["内蔵 OCR を使う\n（ScreenAI / OneOCR / MeikiOCR / Lens）"]
    D -- "いいえ（音声のみ / 字幕なし）" --> H["音声認識を試す\n（Windows・実験的機能）"]
```

## 取得方法の比較一覧

| 取得方法 | 精度 | 設定の手間 | 対応 OS | 向いているゲーム・用途 |
|---|---|---|---|---|
| **内蔵テキストフック** *（LunaHook、Textractor、Agent）* | **100% 正確**（ゲームメモリから直接取得） | とても簡単 — **フックを検索** を押してセリフ行を選ぶだけ | Windows、Linux（Wine / Proton） | ビジュアルノベル、クラシック RPG、Agent スクリプトがある Unity/Unreal 製ゲーム、Switch エミュレーター（Yuzu/Ryujinx 系フォーク）。 |
| **内蔵 OCR** *（ScreenAI、OneOCR、MeikiOCR、VOCR、Lens）* | **非常に高い**（95〜99%+） | 簡単 — セリフ欄を緑の枠で囲んで **開始** を押すだけ | Windows、Linux、macOS、Steam Deck | 最新の 3D・アクションゲーム、キャプチャカード経由の家庭用ゲーム、焼き込み字幕付き動画、アンチチート搭載ゲーム、macOS ゲーム。 |
| **音声認識** *（実験的）* | 明瞭な音声なら良好 | とても簡単 — ゲームを選んで **開始** を押すだけ | Windows のみ | 字幕のないカットシーン、音声のみの会話、テキスト表示のない配信やポッドキャスト。 |
| **外部 WebSocket / クリップボード / HTTP API** | 外部ツールに依存 | 簡単 | 全 OS 対応 | 外部の Agent・LunaTranslator・Textractor や、`POST /api/text` を使う独自スクリプトを連携させたい上級者向け。 |

## 複数の方法を組み合わせられますか？

はい、もちろん可能です！最近の日本語ゲームでは、次のような組み合わせがとても人気です。

- メインストーリーの会話は **テキストフック**（即時・誤字ゼロ）で取得し、アイテム画面・チュートリアル表示・ワールドマップを開いたときだけ **手動メニュー OCR ホットキー**（<KeyCombo keys="Ctrl+Shift+G" />）や **エリア選択 OCR**（<KeyCombo keys="Ctrl+Shift+O" />）を使う。
- あるいは、通常の会話は **自動 OCR** ＋ **ゲーム内オーバーレイ** にして、ウィンドウを切り替え（Alt+Tab）せずにゲーム画面上のあらゆるテキストにカーソルを合わせて辞書を引く。

:::tip[重複送信の自動ガード機能]
テキストフックと OCR の両方から数秒以内にまったく同じセリフが送られてしまっても、GSM のテキスト取り込みパイプラインが自動で照合・統合するため、履歴や読書統計が二重に記録される心配はありません。
:::

## 各方法の詳しいガイドへ

<CardGrid columns={2}>
  <NavCard title="ゲームキャプチャ: OBS とネイティブキャプチャ" description="スクリーンショット・リプレイバッファ・OCR 用に GSM が映像と音声を録画する仕組みを解説します。" to="/docs/getting-text/game-capture" icon="camera" />
  <NavCard title="テキストフック（LunaHook・Textractor・Agent）" description="ScreenAI 支援の HookFinder を備えた、事前設定不要の内蔵メモリフック機能。" to="/docs/features/text-hook" icon="terminal" />
  <NavCard title="OCR（画面からテキストを読み取る）" description="オフライン対応の ScreenAI・OneOCR・MeikiOCR・VOCR と 5 色のキャプチャ範囲設定。" to="/docs/features/ocr" icon="scan" />
  <NavCard title="音声認識" description="Windows のゲーム音声からリアルタイムに文字起こしを行う実験的機能。" to="/docs/features/windows-speech-recognition" icon="mic" badge="Windows" />
</CardGrid>
