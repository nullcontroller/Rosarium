# 未登録主要用語の追加案（未適用）

収録案1,446項目はそのまま維持。以下は追加候補であり、件数目標ではない。情報の完全性/スーパーキーは辞典の基礎項目としての提案で、45事例の分母には直接出現する場合だけ含める。CSは顧客サポート、MDはMarkdownの文脈別名の補強候補。Copilotは製品を文脈確認し、Microsoft 365とGitHubを同一視しない。

## FAQ

カテゴリ: business

検索名: FAQ / Frequently Asked Questions

よくある質問と、その回答を項目として整理した資料。検索や自己解決の入口に使う。質問応答を行うシステムそのものとは区別する。

根拠: https://www.w3.org/WAI/WCAG22/Techniques/general/G71

## Competing Consumers

カテゴリ: architecture

検索名: Competing Consumers

同じキュー等の処理要求を、複数のconsumerで分担するパターン。一つの要求の処理担当を決める方式と、再配信時の冪等性、順序、失敗時の再投入を設計する。全consumerへ同じ通知を配るPub/Subとは異なる。

根拠: https://learn.microsoft.com/en-us/azure/architecture/patterns/competing-consumers

## OSS

カテゴリ: software

検索名: OSS / Open Source Software

ソースコードの利用に加え、再配布や改変等を許可する条件を満たすライセンスの下で提供されるソフトウェア。ソースを閲覧できるだけでOSSとは限らず、具体的な利用条件はライセンスで確認する。

根拠: https://opensource.org/osd

## 識別子

カテゴリ: computer-science

検索名: 識別子 / ID / Identifier

定めた範囲で対象を識別するための名前や値。対象の版や用途と、識別子の一意性が必要な範囲を定める。全世界で永久に一意とは限らない。

根拠: https://developer.mozilla.org/en-US/docs/Glossary/Identifier

## UI

カテゴリ: web

検索名: UI / User Interface / ユーザーインターフェース

利用者が情報を受け取り、操作を入力するための接点。画面、操作要素、入力方法等を含む。利用前後を含む経験を表すUXと区別する。

根拠: https://developer.mozilla.org/en-US/docs/Glossary/UI

## Webアプリケーション

カテゴリ: web

検索名: Webアプリ / Webアプリケーション / Web Application

ブラウザー等のWeb技術を利用して機能を提供するアプリケーション。表示・操作を行うクライアントと、処理・保存の担当を区分する。すべてのWebアプリがサーバー側DBやオフライン機能を持つわけではない。

根拠: https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview

## モジュール

カテゴリ: software

検索名: モジュール / Module

関連するデータや処理をまとめ、他の部分との境界を持たせた構成単位。ファイル、名前空間、配備単位等との対応は言語・設計によって異なる。

根拠: https://docs.python.org/3/tutorial/modules.html

## ビルド

カテゴリ: software

検索名: ビルド / Build

ソースや設定から、実行・配布する成果物を生成する工程。コンパイル、結合、資産変換等のうち必要な処理を含む。ビルド成功とテスト合格、本番公開成功は別の結果である。

根拠: https://www.gnu.org/software/make/manual/html_node/Overview.html

## テストの期待結果

カテゴリ: quality

検索名: 期待結果 / 期待値 / Expected Result

指定した前提・入力・操作について、仕様等に照らして得られるべき結果。実際の結果と比較して判定する。統計的な期待値とは別の用法である。

根拠: /cases/three-ai-maintenance/code-generation-and-unit-tests/

## バッチ処理（業務処理）

カテゴリ: operations

検索名: バッチ処理 / Batch Processing

対象データや要求をまとめ、定めた契機・手順で処理する方式。逐次実行か並列実行かは別の設計事項。MLで標本をまとめて演算するBatchingとは対象と目的を区別する。

根拠: /cases/design-studies/metadata-batch/

## 処理状態

カテゴリ: operations

検索名: 処理状態 / Job State

要求やジョブが待機、実行、成功、失敗等のどの段階にあるかを示す情報。状態を付ける対象ID・版と遷移条件を定める。成果物の検証・承認状態とは別に管理する。

根拠: /cases/design-studies/metadata-batch/

## 実行時状態

カテゴリ: computer-science

検索名: 実行時状態 / Runtime State

プログラムの実行中に保持する変数、資源の所有、初期化の進捗等の情報。操作順序や終了処理を検討する際に、どの時点の状態かを明示する。強化学習のStateとは文脈が異なる。

根拠: /cases/ai-technical-investigation/background/

## 属性の継承

カテゴリ: architecture

検索名: 属性の継承 / 継承 / Metadata Inheritance

本サイトのデータ設計では、文書等にある属性を節や後続の対象へ引き継ぐこと。引継元・版・適用範囲と上書き規則を記録する。オブジェクト指向の継承とは別で、改訂版への承認の引継ぎは別途有効性を確認する。

根拠: /cases/customer-support-ai-dx/stopping-conditions/

## 操作コマンド

カテゴリ: software

検索名: コマンド / 操作命令 / Command

アプリケーション等へ操作を要求する命令。名前、引数、結果、エラーの形式は対象仕様に従う。要求をオブジェクトとして表すCommandパターンとは別の文脈である。

根拠: /cases/specification-debt-review/

## ログ

カテゴリ: operations

検索名: ログ / Log

処理中の出来事や状態、結果等を記録した情報。時刻、対象、記録水準、利用目的を定めて調査や運用に使う。操作主体を追跡する監査ログはその用途の一つである。

根拠: https://docs.python.org/3/library/logging.html

## ワーカー

カテゴリ: architecture

検索名: ワーカー / Worker

割り当てられた処理を実行する要素。プロセスやスレッド、サービス等で実現される。要求の取得、処理結果の確定、失敗時の扱いを、キューや保存側の責務と分ける。

根拠: https://learn.microsoft.com/en-us/azure/architecture/patterns/competing-consumers

## メモリアドレス

カテゴリ: computer-science

検索名: アドレス / メモリアドレス / Memory Address

プロセス等のアドレス空間で、記憶領域を指す位置の表現。値が存在するだけで、その領域を有効に読み書きできるとは限らない。IPアドレスとは対象が異なる。

根拠: https://learn.microsoft.com/en-us/cpp/cpp/raw-pointers?view=msvc-170

## 例外

カテゴリ: software

検索名: 例外 / Exception

プログラムで通常の処理から別の制御経路へ通知・移行する仕組みや、その通知。例外の送出と捕捉、資源の後始末を設計する。すべての処理エラーが例外として通知されるわけではない。

根拠: https://docs.python.org/3/tutorial/errors.html

## 処理エラー

カテゴリ: software

検索名: エラー / Processing Error

処理が正常な結果を得られなかったことを表す状態や通知。APIのエラー戻り値、例外、サービスの障害は区別して扱い、検出箇所と原因の調査を分ける。

根拠: /cases/three-ai-maintenance/cryptography-and-failure-modes/

## 場中価格

カテゴリ: business

検索名: 場中 / 場中価格 / Intraday Price

取引時間内に形成される価格。終値や投資信託の基準価額と、基準時点・公表時点が異なる。取得手段、費用、更新頻度は提供元や要求条件ごとに確認する。

根拠: /cases/asset-management-app-a-architecture/market-data/

## データ保全

カテゴリ: operations

検索名: データ保全 / Data Preservation

本Bookでは、データの損失や意図しない変更を防ぎ、必要時に確認・復旧できる状態を保つ取組みを指す。正本管理、整合性確認、バックアップ、復元検証を組み合わせて考える。

根拠: /cases/asset-management-app-a-architecture/backup-and-recovery/

## 類似度

カテゴリ: mathematics

検索名: 類似度 / Similarity

指定した表現と計算方式で、二つの対象の近さを表す量。値域や大きいほど近いかどうかは方式に依存する。コサイン類似度はその一つであり、正答の確率とは区別する。

根拠: https://nlp.stanford.edu/IR-book/html/htmledition/dot-products-1.html

## 検索スコア

カテゴリ: gen-ai

検索名: 検索スコア / スコア / Retrieval Score

検索方式が、問いと候補の関連性等を評価して与える数値。計算方式や正規化、比較範囲を揃えて読む。回答の正答率、情報の利用許可、校正された確率をそのまま表す値ではない。

根拠: https://www.postgresql.org/docs/current/textsearch-controls.html#TEXTSEARCH-RANKING

## サーバー

カテゴリ: network

検索名: サーバー / Server

クライアントからの要求に応じ、処理や資源を提供する役割、またはその役割を担うプログラム・機器。役割の呼称と物理機器は区別する。

根拠: https://developer.mozilla.org/en-US/docs/Glossary/Server

## 情報の完全性

カテゴリ: security

検索名: 情報の完全性 / Integrity

情報が不正に変更・破壊されていない性質。論理のCompletenessや、外部キーの参照整合性とは対象と確認条件が異なる。

根拠: https://csrc.nist.gov/glossary/term/integrity

## スーパーキー

カテゴリ: database

検索名: スーパーキー / Superkey

関係の各組を一意に識別する属性集合。余分な属性を含んでもよい。どの属性を除いても一意性を失う最小のスーパーキーが候補キーである。

根拠: https://www.postgresql.org/docs/current/ddl-constraints.html

## 生成AI

カテゴリ: gen-ai

検索名: 生成AI / Generative AI

学習したデータのパターン等を用い、入力条件に応じて文章・画像等の出力を作るAI。生成結果の事実性や利用目的への適合は別に確認する。生成モデルと、そのモデルを利用する業務システム全体を区別する。

根拠: https://doi.org/10.6028/NIST.AI.600-1

## 検索インデックス

検索対象の文書や語等と、その出現位置・属性を対応付け、検索を効率化する補助データ構造。転置索引は語から文書等を引く方式の一つであり、検索インデックス一般と同義にはしない。原文・メタデータの変更後は再構築や更新の整合性を保つ。

根拠: https://lucene.apache.org/core/10_3_1/core/org/apache/lucene/index/package-summary.html

転置索引は関連方式であり、同義語として無条件に統合しない。
