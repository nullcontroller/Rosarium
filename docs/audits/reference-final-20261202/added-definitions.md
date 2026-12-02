# 追加32定義

## FAQ（Frequently Asked Questions）

よくある質問と、その回答を項目として整理した資料。検索や自己解決の入口に使う。質問応答を行うシステムそのものとは区別する。 根拠資料。

分類: business

検索名: FAQ（Frequently Asked Questions） / FAQ / Frequently Asked Questions

出典: https://www.w3.org/WAI/WCAG22/Techniques/general/G71

## Competing Consumers

同じキュー等の処理要求を、複数のconsumerで分担するパターン。一つの要求の処理担当を決める方式と、再配信時の冪等性、順序、失敗時の再投入を設計する。全consumerへ同じ通知を配るPub/Subとは異なる。 根拠資料。

分類: architecture

検索名: Competing Consumers

出典: https://learn.microsoft.com/en-us/azure/architecture/patterns/competing-consumers

## OSS（Open Source Software）

ソースコードの利用に加え、再配布や改変等を許可する条件を満たすライセンスの下で提供されるソフトウェア。ソースを閲覧できるだけでOSSとは限らず、具体的な利用条件はライセンスで確認する。 根拠資料。

分類: software

検索名: OSS（Open Source Software） / OSS / Open Source Software

出典: https://opensource.org/osd

## 識別子（ID; Identifier）

定めた範囲で対象を識別するための名前や値。対象の版や用途と、識別子の一意性が必要な範囲を定める。全世界で永久に一意とは限らない。 根拠資料。

分類: computer-science

検索名: 識別子（ID; Identifier） / ID / Identifier / 識別子（ / 識別子

出典: https://developer.mozilla.org/en-US/docs/Glossary/Identifier

## UI（User Interface; ユーザーインターフェース）

利用者が情報を受け取り、操作を入力するための接点。画面、操作要素、入力方法等を含む。利用前後を含む経験を表すUXと区別する。 根拠資料。

分類: web

検索名: UI（User Interface; ユーザーインターフェース） / UI / User Interface / ユーザーインターフェース

出典: https://developer.mozilla.org/en-US/docs/Glossary/UI

## Webアプリケーション（Webアプリ; Web Application）

ブラウザー等のWeb技術を利用して機能を提供するアプリケーション。表示・操作を行うクライアントと、処理・保存の担当を区分する。すべてのWebアプリがサーバー側DBやオフライン機能を持つわけではない。 根拠資料。

分類: web

検索名: Webアプリケーション（Webアプリ; Web Application） / Web / Web Application / Webアプリケーション / Webアプリ

出典: https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview

## モジュール（Module）

関連するデータや処理をまとめ、他の部分との境界を持たせた構成単位。ファイル、名前空間、配備単位等との対応は言語・設計によって異なる。 根拠資料。

分類: software

検索名: モジュール（Module） / Module / モジュール（ / モジュール

出典: https://docs.python.org/3/tutorial/modules.html

## ビルド（Build）

ソースや設定から、実行・配布する成果物を生成する工程。コンパイル、結合、資産変換等のうち必要な処理を含む。ビルド成功とテスト合格、本番公開成功は別の結果である。 根拠資料。

分類: software

検索名: ビルド（Build） / Build / ビルド（ / ビルド

出典: https://cmake.org/cmake/help/latest/manual/cmake-buildsystem.7.html

## テストの期待結果（期待結果; 期待値; Expected Result）

指定した前提・入力・操作について、仕様等に照らして得られるべき結果。実際の結果と比較して判定する。統計的な期待値とは別の用法である。 根拠資料。

分類: quality

検索名: テストの期待結果（期待結果; 期待値; Expected Result） / Expected Result / テストの期待結果（期待結果; 期待値; / テストの期待結果 / 期待結果 / 期待値

出典: /cases/three-ai-maintenance/code-generation-and-unit-tests/

## 業務バッチ処理（Batch Processing; バッチ処理）

対象データや要求をまとめ、定めた契機・手順で処理する方式。逐次実行か並列実行かは別の設計事項。MLで標本をまとめて演算するBatchingとは対象と目的を区別する。 根拠資料。

分類: operations

検索名: 業務バッチ処理（Batch Processing; バッチ処理） / Batch Processing / 業務バッチ処理（ / 業務バッチ処理 / バッチ処理

出典: /cases/design-studies/metadata-batch/

## 処理状態（Job State）

要求やジョブが待機、実行、成功、失敗等のどの段階にあるかを示す情報。状態を付ける対象ID・版と遷移条件を定める。成果物の検証・承認状態とは別に管理する。 根拠資料。

分類: operations

検索名: 処理状態（Job State） / Job State / 処理状態（ / 処理状態

出典: /cases/design-studies/metadata-batch/

## 実行時状態（Runtime State）

プログラムの実行中に保持する変数、資源の所有、初期化の進捗等の情報。操作順序や終了処理を検討する際に、どの時点の状態かを明示する。強化学習のStateとは文脈が異なる。 根拠資料。

分類: computer-science

検索名: 実行時状態（Runtime State） / Runtime State / 実行時状態（ / 実行時状態

出典: /cases/ai-technical-investigation/background/

## 属性の継承（継承; Metadata Inheritance）

本サイトのデータ設計では、文書等にある属性を節や後続の対象へ引き継ぐこと。引継元・版・適用範囲と上書き規則を記録する。オブジェクト指向の継承とは別で、改訂版への承認の引継ぎは別途有効性を確認する。 根拠資料。

分類: architecture

検索名: 属性の継承（継承; Metadata Inheritance） / Metadata Inheritance / 属性の継承（継承; / 属性の継承 / 継承

出典: /cases/customer-support-ai-dx/stopping-conditions/

## 操作コマンド（コマンド; 操作命令; Command）

アプリケーション等へ操作を要求する命令。名前、引数、結果、エラーの形式は対象仕様に従う。要求をオブジェクトとして表すCommandパターンとは別の文脈である。 根拠資料。

分類: software

検索名: 操作コマンド（コマンド; 操作命令; Command） / Command / 操作コマンド（コマンド; 操作命令; / 操作コマンド / コマンド / 操作命令

出典: /cases/specification-debt-review/

## ログ（Log）

処理中の出来事や状態、結果等を記録した情報。時刻、対象、記録水準、利用目的を定めて調査や運用に使う。操作主体を追跡する監査ログはその用途の一つである。 根拠資料。

分類: operations

検索名: ログ（Log） / Log / ログ（ / ログ

出典: https://docs.python.org/3/library/logging.html

## ワーカー（Worker）

割り当てられた処理を実行する要素。プロセスやスレッド、サービス等で実現される。要求の取得、処理結果の確定、失敗時の扱いを、キューや保存側の責務と分ける。 根拠資料。

分類: architecture

検索名: ワーカー（Worker） / Worker / ワーカー（ / ワーカー

出典: https://learn.microsoft.com/en-us/azure/architecture/patterns/competing-consumers

## メモリアドレス（アドレス; Memory Address）

プロセス等のアドレス空間で、記憶領域を指す位置の表現。値が存在するだけで、その領域を有効に読み書きできるとは限らない。IPアドレスとは対象が異なる。 根拠資料。

分類: computer-science

検索名: メモリアドレス（アドレス; Memory Address） / Memory Address / メモリアドレス（アドレス; / メモリアドレス / アドレス

出典: https://learn.microsoft.com/en-us/cpp/cpp/raw-pointers?view=msvc-170

## 例外（Exception）

プログラムで通常の処理から別の制御経路へ通知・移行する仕組みや、その通知。例外の送出と捕捉、資源の後始末を設計する。すべての処理エラーが例外として通知されるわけではない。 根拠資料。

分類: software

検索名: 例外（Exception） / Exception / 例外（ / 例外

出典: https://docs.python.org/3/tutorial/errors.html

## 処理エラー（エラー; Processing Error）

処理が正常な結果を得られなかったことを表す状態や通知。APIのエラー戻り値、例外、サービスの障害は区別して扱い、検出箇所と原因の調査を分ける。 根拠資料。

分類: software

検索名: 処理エラー（エラー; Processing Error） / Processing Error / 処理エラー（エラー; / 処理エラー / エラー

出典: /cases/three-ai-maintenance/cryptography-and-failure-modes/

## 場中価格（場中; Intraday Price）

取引時間内に形成される価格。終値や投資信託の基準価額と、基準時点・公表時点が異なる。取得手段、費用、更新頻度は提供元や要求条件ごとに確認する。 根拠資料。

分類: business

検索名: 場中価格（場中; Intraday Price） / Intraday Price / 場中価格（場中; / 場中価格 / 場中

出典: /cases/asset-management-app-a-architecture/market-data/

## データ保全（Data Preservation）

データの損失や意図しない変更を防ぎ、必要時に確認・復旧できる状態を保つ取組み。正本管理、整合性確認、バックアップ、復元検証を組み合わせて考える。 根拠資料。

分類: operations

検索名: データ保全（Data Preservation） / Data Preservation / データ保全（ / データ保全

出典: /cases/asset-management-app-a-architecture/backup-and-recovery/

## 類似度（Similarity）

指定した表現と計算方式で、二つの対象の近さを表す量。値域や大きいほど近いかどうかは方式に依存する。コサイン類似度はその一つであり、正答の確率とは区別する。 根拠資料。

分類: mathematics

検索名: 類似度（Similarity） / Similarity / 類似度（ / 類似度

出典: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.cosine_similarity.html

## 検索スコア（スコア; Retrieval Score）

検索方式が、問いと候補の関連性等を評価して与える数値。計算方式や正規化、比較範囲を揃えて読む。回答の正答率、情報の利用許可、校正された確率をそのまま表す値ではない。 根拠資料。

分類: gen-ai

検索名: 検索スコア（スコア; Retrieval Score） / Retrieval Score / 検索スコア（スコア; / 検索スコア / スコア

出典: https://www.postgresql.org/docs/current/textsearch-controls.html#TEXTSEARCH-RANKING

## サーバー（Server）

クライアントからの要求に応じ、処理や資源を提供する役割、またはその役割を担うプログラム・機器。役割の呼称と物理機器は区別する。 根拠資料。

分類: network

検索名: サーバー（Server） / Server / サーバー（ / サーバー

出典: https://developer.mozilla.org/en-US/docs/Glossary/Server

## 情報の完全性（Integrity）

情報が不正に変更・破壊されていない性質。論理のCompletenessや、外部キーの参照整合性とは対象と確認条件が異なる。 根拠資料。

分類: security

検索名: 情報の完全性（Integrity） / Integrity / 情報の完全性（ / 情報の完全性

出典: https://csrc.nist.gov/glossary/term/integrity

## スーパーキー（Superkey）

関係の各組を一意に識別する属性集合。余分な属性を含んでもよい。どの属性を除いても一意性を失う、包含関係で極小のスーパーキーが候補キーである。一意性は、スキーマの制約が許す各インスタンスで成り立つことが必要となる。 根拠資料。

分類: database

検索名: スーパーキー（Superkey） / Superkey / スーパーキー（ / スーパーキー

出典: https://codex.cs.yale.edu/avi/db-book/slides-dir/PDF-dir/ch2.pdf

## 生成AI（Generative AI）

学習したデータのパターン等を用い、入力条件に応じて文章・画像等の出力を作るAI。生成結果の事実性や利用目的への適合は別に確認する。生成モデルと、そのモデルを利用する業務システム全体を区別する。 根拠資料。

分類: gen-ai

検索名: 生成AI（Generative AI） / AI / Generative AI / 生成 / 生成AI

出典: https://doi.org/10.6028/NIST.AI.600-1

## 検索インデックス（Search Index）

検索対象の文書や語等と、その出現位置・属性を対応付け、検索を効率化する補助データ構造。転置索引は語から文書等を引く方式の一つであり、検索インデックス一般と同義にはしない。原文・メタデータの変更後は再構築や更新の整合性を保つ。 根拠資料。

分類: web

検索名: 検索インデックス（Search Index） / Search Index / 検索インデックス（ / 検索インデックス

出典: https://lucene.apache.org/core/10_3_1/core/org/apache/lucene/index/package-summary.html

## 技術選定（Technology Selection）

要求と制約に対し、候補技術の適合性、導入・継続費用、保守負担、依存関係などを比較し、採用する技術を決める活動。方式比較はその判断材料となるが、比較表の作成と採用判断は区別する。 事例での適用。

分類: architecture

検索名: 技術選定（Technology Selection） / Technology Selection / 技術選定（ / 技術選定

出典: /cases/asset-management-app-a-architecture/architecture/

## システム方式設計（System Architecture Design）

機能・非機能要求と制約を基に、システム全体の構成、機能の配置、構成要素の責務や接続、データ・処理の分担を定める設計活動。個別の実装手順に先立ち、採用方式と代替案の適用条件を判断する。 事例での適用。

分類: architecture

検索名: システム方式設計（System Architecture Design） / System Architecture Design / システム方式設計（ / システム方式設計

出典: /cases/asset-management-app-a-architecture/requirements/

## 承認状態（Approval Status）

対象の内容や版について、必要な承認が未了か、有効か、失効したか等を示す状態。承認者、対象版、条件、期限を対応付けて扱う。内容の変更時は承認の有効性を再確認し、検査への合格と区別する。 事例での適用。

分類: governance

検索名: 承認状態（Approval Status） / Approval Status / 承認状態（ / 承認状態

出典: /cases/design-studies/document-lifecycle/

## 変数状態（Variable State）

ある時点における変数の値や初期化の状況。参照を扱う場合は参照先の有効性も確認し、どの実行位置・操作履歴で観測したかを対応付ける。実行時状態のうち変数に関する部分であり、資源の所有や処理の進捗等を含む実行時状態全体とは区別する。 事例での用法。

分類: software

検索名: 変数状態（Variable State） / Variable State / 変数状態（ / 変数状態

出典: /cases/ai-technical-investigation/shared-library-investigation/