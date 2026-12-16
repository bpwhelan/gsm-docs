---
title: Steam DeckにGSMをインストールする
sidebar_label: Steam Deck
sidebar_position: 5
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Steam DeckでのGameSentenceMiner

GameSentenceMinerはSteam Deckでネイティブに動作します！Steam Deckは本質的にLinux PCであるため、ハンドヘルドで直接完全なGSM体験を実行できます。あるいは、バッテリー寿命とパフォーマンスを向上させるために、デスクトップPCをDeckにストリーミングすることもできます。

:::tip[推奨]
Steam Deckで最高の体験とGSMの全機能を利用するには、ストリーミングを使用するのがおすすめです。特に、Windows専用ツールが必要なハイエンドゲームやビジュアルノベルをプレイする場合に最適です。
:::

<Tabs>
  <TabItem value="native" label="Steam Deckネイティブ" default>

    ## ネイティブセットアップ

    GSMをネイティブで実行すると、インターネット接続がなくてもどこでも文章をマイニングできます。このガイドでは、Steam Deckのデスクトップモードを使用してすべてをセットアップすることに焦点を当てています。

    ### 1. 前提条件

    #### デスクトップモードへの切り替え
    1. **Steam**ボタンを押します。
    2. **電源** > **デスクトップに切り替え**に移動します。

    #### OBS Studioをインストール
    GSMは、OCR用にゲーム画面をキャプチャするためにOBS Studioを必要とします。
    1. **Discover**ストア（タスクバーのショッピングバッグアイコン）を開きます。
    2. "OBS Studio"を検索します。
    3. Flatpakバージョンをインストールします。
    
    ![OBS Flatpak Installation](/img/deck/obs_flatpak.png)
    
    4. **重要**: **OBS WebSocket**プラグインが有効になっていることを確認してください（最近のバージョンではデフォルトで含まれています）。
    5. OBSで、**ツール** > **WebSocketサーバー設定**に移動します。
    6. **WebSocketサーバーを有効にする**をチェックします。
    7. **認証を有効にする**のチェックを外します（Deckでは認証なしの方がGSMは最適に動作します）。
       - または、生成されたパスワードをコピーし、後でGSMのOBS設定に貼り付けます。
    9. **サーバーポート**を`7274`に設定します。
    
    ![OBS WebSocket Settings](/img/deck/websocket_setting.png)
    
    10. **リプレイバッファの設定**:
       - **設定** > **出力** > **リプレイバッファ**に移動します。
       - **リプレイバッファを有効にする**をチェックします。
       - **最大リプレイ時間**を`120`（またはそれ以上）秒に設定します。
    
    ![OBS Replay Buffer Settings](/img/deck/obs_replay_buffer.png)
    
    11. リソースを節約するために、**設定** > **映像**でFPSを`10`に設定します。
    
    ![OBS FPS Settings](/img/deck/obs_fps.png) 

    #### Ankiをインストール
    DiscoverストアのAnkiのFlatpakバージョンは、アドオンや権限に問題がある場合があります。公式のLinuxビルドをお勧めします。

    1. [Anki公式サイト](https://apps.ankiweb.net/)にアクセスします。
    2. Linuxバージョンをダウンロードします（Download Anki for Linux -> Download .tar.zst）。
    3. ファイルマネージャー（Dolphin）を開き、ダウンロードしたファイルを見つけ、右クリックして**Extract** > **Extract archive here**（ここでアーカイブを展開）を選択します。
    4. 展開されたフォルダを開きます。
    5. "Anki.sh"をダブルクリックしてAnkiをインストールして実行します。

    #### Ankiの設定
    1. Ankiを開きます。
    2. **ツール** > **アドオン** > **アドオンを取得...**に移動します。
    3. コード`2055492159`を入力して**AnkiConnect**をインストールします。
    4. Ankiを再起動します。

    ### 2. GameSentenceMinerのインストール

    Steam DeckにはAppImageバージョンを使用します。

    1. [最新のGSMリリース](https://github.com/bpwhelan/GameSentenceMiner/releases/latest)にアクセスします。
    2. `.AppImage`ファイルをダウンロードします。
    3. ダウンロードしたファイルをダブルクリックして実行します。実行されない場合：
       - ファイルを右クリックし、**プロパティ** > **既定のアクセス権**（Permissions）タブに移動します。
       - **実行可能にする**（Is executable）をチェックします。
       - 閉じて、ファイルを再度ダブルクリックします。

    :::info 初回起動
    初回起動時、GSMは内部環境をセットアップします。これには数分かかる場合があります。インターネット速度に依存しますが、これは将来のリリースでおそらく改善されるでしょう。
    :::

    ### 3. OCRのセットアップ

    OBSシーンとアクティブなキャプチャ設定があれば、OCRは他のプラットフォームと同じくらい簡単です。エリアを設定し、自動OCRを開始するだけで準備完了です。

    エリアを保存するには、エリア選択ボックスの右クリックメニューに「エリアを保存」オプションがあります。他のタイプのエリア（除外、メニュー）はまだ設定できません（愚かな間違いです）が、将来のリリースで修正される予定です。

    ### 4. コントローラー設定

    デスクトップモードでのマイニングを快適にするために、必要なキーをSteam Deckのボタンにマッピングする必要があります。

    **推奨バインディング:**
    -   **背面ボタン (L4/L5/R4/R5):** 1つを`右Alt`（**右Altであることが非常に重要です**）に、もう1つを`Tab`にマッピングします。これにより、ゲームとTexthookerをすばやく切り替えることができます。
    -   **トラックパッド:** 片方のトラックパッドをマウスとして設定し、GSMオーバーレイ（機能する場合）またはウィンドウと対話できるようにします。

    ゲーム実行中に**Steam**ボタン > **コントローラー設定**を押すことで、**デスクトップモード**でこれらを設定できます。

    ### 4. 推奨設定

    GSMで**設定**に移動し、Deckでのパフォーマンスを向上させるために以下を調整します。GSM設定を開くには、`ホーム`タブにボタンがあります。
    - VAD設定:
      - `Whisper Model`: `tiny` 
      - または `VADモデルを選択`: `Silero`。
    - 一般設定:
      - `クリップボード 有効`: `OFF` - リソースを節約します。Linuxのクリップボード互換性はWindowsに比べて良くないため、とにかくWebSocketを使用することをお勧めします。
    - 機能設定:
        - `Anki編集を開く`: `OFF` - Deckではかなり気が散ります。

    <details>
      <summary>📸 完全なインストールスクリーンショット（クリックして展開）</summary>

      以下は、インストールプロセスの各ステップの詳細なスクリーンショットです：

      ![Screenshot 1](/img/deck/dump/Screenshot_20260106_094724.png)
      ![Screenshot 2](/img/deck/dump/Screenshot_20260106_094806.png)
      ![Screenshot 3](/img/deck/dump/Screenshot_20260106_094808.png)
      ![Screenshot 4](/img/deck/dump/Screenshot_20260106_094815.png)
      ![Screenshot 5](/img/deck/dump/Screenshot_20260106_094916.png)
      ![Screenshot 6](/img/deck/dump/Screenshot_20260106_094933.png)
      ![Screenshot 7](/img/deck/dump/Screenshot_20260106_095010.png)
      ![Screenshot 8](/img/deck/dump/Screenshot_20260106_095217.png)
      ![Screenshot 9](/img/deck/dump/Screenshot_20260106_095325.png)
      ![Screenshot 10](/img/deck/dump/Screenshot_20260106_095342.png)
      ![Screenshot 11](/img/deck/dump/Screenshot_20260106_095349.png)
      ![Screenshot 12](/img/deck/dump/Screenshot_20260106_095449.png)
      ![Screenshot 13](/img/deck/dump/Screenshot_20260106_095509.png)
      ![Screenshot 14](/img/deck/dump/Screenshot_20260106_095512.png)
      ![Screenshot 15](/img/deck/dump/Screenshot_20260106_095639.png)
      ![Screenshot 16](/img/deck/dump/Screenshot_20260106_095938.png)
      ![Screenshot 17](/img/deck/dump/Screenshot_20260106_095950.png)
      ![Screenshot 18](/img/deck/dump/Screenshot_20260106_100429.png)
      ![Screenshot 19](/img/deck/dump/Screenshot_20260106_100435.png)
      ![Screenshot 20](/img/deck/dump/Screenshot_20260106_100913.png)
      ![Screenshot 21](/img/deck/dump/Screenshot_20260106_101107.png)
      ![Screenshot 22](/img/deck/dump/Screenshot_20260106_101127.png)
      ![Screenshot 23](/img/deck/dump/Screenshot_20260106_101206.png)
      ![Screenshot 24](/img/deck/dump/Screenshot_20260106_101238.png)
      ![Screenshot 25](/img/deck/dump/Screenshot_20260106_101241.png)
      ![Screenshot 26](/img/deck/dump/Screenshot_20260106_101253.png)
      ![Screenshot 27](/img/deck/dump/Screenshot_20260106_101319.png)
      ![Screenshot 28](/img/deck/dump/Screenshot_20260106_101326.png)
      ![Screenshot 29](/img/deck/dump/Screenshot_20260106_101331.png)
      ![Screenshot 30](/img/deck/dump/Screenshot_20260106_101521.png)
      ![Screenshot 31](/img/deck/dump/Screenshot_20260106_101554.png)
      ![Screenshot 32](/img/deck/dump/Screenshot_20260106_101609.png)
      ![Screenshot 33](/img/deck/dump/Screenshot_20260106_101708.png)
      ![Screenshot 34](/img/deck/dump/Screenshot_20260106_101955.png)
      ![Screenshot 35](/img/deck/dump/Screenshot_20260106_102044.png)
      ![Screenshot 36](/img/deck/dump/Screenshot_20260106_102104.png)
      ![Screenshot 37](/img/deck/dump/Screenshot_20260106_102120.png)
      ![Screenshot 38](/img/deck/dump/Screenshot_20260106_103050.png)
      ![Screenshot 39](/img/deck/dump/Screenshot_20260106_103114.png)
      ![Screenshot 40](/img/deck/dump/Screenshot_20260106_103551.png)
      ![Screenshot 41](/img/deck/dump/Screenshot_20260106_103559.png)
      ![Screenshot 42](/img/deck/dump/Screenshot_20260106_104315.png)
      ![Screenshot 43](/img/deck/dump/Screenshot_20260106_104504.png)
      ![Screenshot 44](/img/deck/dump/Screenshot_20260106_104511.png)
      ![Screenshot 45](/img/deck/dump/Screenshot_20260106_104516.png)
      ![Screenshot 46](/img/deck/dump/Screenshot_20260106_104720.png)
      ![Screenshot 47](/img/deck/dump/Screenshot_20260106_112227.png)

    </details>

  </TabItem>
  <TabItem value="streaming" label="PCからのストリーミング">

    ## ストリーミングセットアップ

    強力なデスクトップPCをお持ちの場合は、**Apollo**（仮想ディスプレイ機能のためにSunshineよりも推奨）-> **Moonlight**を介してSteam Deckにゲームをストリーミングするのが、多くの場合最高のエクスペリエンスです。これにより、Deckのバッテリー寿命が節約され、OCRにPCの優れた処理能力を使用できます。

    ### 仕組み
    1. Deckではなく、**PCでGSMとゲームを実行**します。
    2. **デスクトップをDeckにストリーミング**します。
    3. Steam Deckをコントローラー/画面として使用します。

    ### セットアップ手順
    1. **PC側**: GSMをインストールし、通常どおり設定します（[Windowsガイド](windows.md)を参照）。
       - [Apollo](https://github.com/ClassicOldSong/Apollo/releases)をインストールしてセットアップします。
    3. **Steam Deck側**:
       - "デスクトップモード"に入ります（Steamボタン > 電源 > デスクトップに切り替え）。
       - 最高のパフォーマンスを得るために**Moonlight**（Discoverストアから）をインストールします（PCにApolloが必要です）。
       - Steamで、Moonlightを非Steamゲームとして追加します。
       - **ゲーミングモード**に戻ります（Steamボタン > 電源 > ゲーミングモードに切り替え）。
       - ライブラリ -> 非Steamから**Moonlight**を起動します。
       - Apolloを実行しているPCを選択し、表示されたPINをメモします。
    4. **PCに戻る**:
       - PCでPINを入力してデバイスをペアリングします。
       - 選択したデバイスがアプリを起動し、コントローラー/マウスで制御できるように権限を許可します（私はすべて許可しています）。

       
    ### **操作**:
    使いやすくするために、いくつかのコントロールを調整する必要があるかもしれません。私はかなり前に設定したので詳細をすべて覚えているわけではありませんが、いくつかのヒントを紹介します：
    - 背面ボタン（L4/L5/R4/R5）の1つを`右Alt`にマッピングして、Texthookerにすばやくアクセスできるようにします。
    - 別の背面ボタンを`Tab`にマッピングして、ウィンドウを切り替えます。
    - 私は右のトラックパッドをマウスとして、左のトラックパッドをスクロールに使用するのが好きです。そして、左トラックパッドのクリックを左マウスボタン、右トラックパッドのクリックを右マウスボタンにマッピングします。
      - これらの設定により、ゲーム中にGSMオーバーレイやAnkiと簡単に対話できます。

  </TabItem>
</Tabs>
