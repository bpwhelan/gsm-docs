---
title: テキスト取得方法を選ぶ
sidebar_label: テキスト取得方法の選び方
slug: /getting-text/choosing-a-method
description: ゲームに合うテキストフック・OCR・音声認識・外部ツールを選ぶ判断ガイド。
---

# テキスト取得方法を選ぶ

単語検索やカード作成に向けて、ゲームのセリフを GSM に取り込む最適な方法を選びましょう。

## かんたん判断ガイド

```mermaid
flowchart TD
    A["プレイするゲームを選ぶ"] --> B{"VN・RPG ツクール・Wine/Proton・\nSwitch エミュレーター？"}
    B -- "はい (Win / Linux)" --> C["内蔵テキストフックを試す\nLunaHook · Textractor · Agent"]
    B -- "いいえ (3D・家庭用・macOS)" --> D{"画面に字幕や\nテキストがある？"}
    C --> E{"正確に取得できた？"}
    E -- "はい" --> F["完了 — 即時・100% 正確"]
    E -- "いいえ" --> D
    D -- "はい" --> G["内蔵 OCR を使う\nScreenAI · OneOCR · Meiki · Lens"]
    D -- "音声のみ" --> H["音声認識を試す\nWindows・実験的機能"]
```

## 取得方法の比較一覧

| 取得方法 | 精度 | 設定の手間 | 対応 OS | 向いているゲーム・用途 |
|---|---|---|---|---|
| **内蔵テキストフック** *（LunaHook、Textractor、Agent）* | **100% 正確**（メモリ取得） | とても簡単 — **フックを検索** から行を選択 | Windows、Linux（Wine / Proton） | VN、クラシック RPG、Agent 対応 Unity/Unreal、Switch エミュレーター（Yuzu/Ryujinx 系）。 |
| **内蔵 OCR** *（ScreenAI、OneOCR、MeikiOCR、VOCR、Lens）* | **非常に高い**（95〜99%+） | 簡単 — 緑枠で囲み **開始** | Windows、Linux、macOS、Steam Deck | 3D・アクション、キャプチャカード経由の家庭用、焼き込み字幕動画、アンチチート、macOS。 |
| **音声認識** *（実験的）* | 明瞭な音声で良好 | とても簡単 — ゲームを選び **開始** | Windows のみ | 字幕なしカットシーン、音声のみ会話、テキストなし配信・ポッドキャスト。 |
| **外部 WebSocket / クリップボード / HTTP API** | 外部ツール依存 | 簡単 | 全 OS | 外部 Agent・LunaTranslator・Textractor や `POST /api/text` スクリプト向け。 |

## 複数の方法を組み合わせられますか？

はい、可能です。定番の組み合わせは次の 2 つです。

- 会話は **テキストフック**（即時・誤字ゼロ）、アイテム画面・チュートリアル・マップは **メニュー OCR**（<KeyCombo keys="Ctrl+Shift+G" />）や **エリア選択**（<KeyCombo keys="Ctrl+Shift+O" />）。
- **自動 OCR** ＋ **ゲーム内オーバーレイ** で、Alt+Tab せずに画面上で直接辞書引き。

:::tip[重複送信の自動ガード機能]
テキストフックと OCR から数秒以内に同じセリフが届いても、GSM が自動で照合するため、履歴や読書統計は二重記録されません。
:::

## 各方法の詳しいガイドへ

<CardGrid columns={2}>
  <NavCard title="ゲームキャプチャ: OBS とネイティブキャプチャ" description="スクリーンショット・リプレイバッファ・OCR 向けの映像・音声キャプチャ。" to="/docs/getting-text/game-capture" icon="camera" />
  <NavCard title="テキストフック（LunaHook・Textractor・Agent）" description="ScreenAI HookFinder 付きの内蔵メモリフック。" to="/docs/features/text-hook" icon="terminal" />
  <NavCard title="OCR（画面からテキストを読み取る）" description="オフライン ScreenAI・OneOCR・MeikiOCR・VOCR と 5 色キャプチャ範囲。" to="/docs/features/ocr" icon="scan" />
  <NavCard title="音声認識" description="Windows ゲーム音声のリアルタイム文字起こし（実験的）。" to="/docs/features/windows-speech-recognition" icon="mic" badge="Windows" />
</CardGrid>
