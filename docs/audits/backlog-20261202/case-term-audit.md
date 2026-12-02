# 事例用語監査・追加案（未公開）

## 対象と確認範囲

現行の事例原稿45件（Book目次・章・仮想設計を含む）の本文を確認した。生成図の文字情報も抽出した。case-diagram-text.jsonは事例一覧ページを含むため46経路であり、45原稿との差1は一覧ページである。旧記事は必須監査から除外した。

case-term-candidates.jsonに強調・英語・コード等372候補、reference-content-decisions.jsonに全FAQと公開原稿/図ラベルの使用証跡を保存した。自動候補は文章、数値、仮想IDも含み、専門語の全数ではない。文字列一致を独立定義の存在や必要性の最終判定に代用しない。

## 追加・補強

基本用語集への独立定義追加89件（12+61+16）。全4資料1,357→1,446、基本用語集1,287→1,376。他3資料70。辞書の二重管理や事例本文の変更はない。追加理由・分類・根拠はadditional-term-decisions.json/final-term-decisions.jsonと原稿を参照。

- 個人資産管理: Python/ThreadingHTTPServer/Tailscale/Serve、Windows/Android、終値/基準価額/為替/資産評価/配分/リバランス、固定額と変動額、長期予測、バックアップ世代。
- 複数AI保守: CNG/DPAPI/MD5/CRA、レジストリ/プロファイル、暗号の復号、資格情報、各AI製品、正常系/異常系/安全停止。
- 障害調査: クラッシュ/ダンプ/シンボル/逆アセンブル、ポインタ/寿命/メモリ解放/ロック、再現条件/切り分け/仮説検証、工数/人日/工期。
- 顧客サポート/仮想設計: 顧客サポート/一次対応/引継ぎ/自己解決率、質問応答QA、機種/複合機/版数/適用条件、検索対象制御/回答許可、USB/無線LAN/SSID/ファームウェア、差分移行/再試行。

既存のアウトソーシングに外部委託、スタック領域にコールスタック、ストレス試験にストレステスト、ロールバックに切戻し/切り戻しを追加。既存見出しの旧アンカーを明示して保全した。金融のストレステストとソフトウェアの高負荷試験の違いも補足した。

## 事例別の照合表

|原稿|参照候補の独立FAQ数|未完了|
|---|---:|---|
|cases/ai-technical-investigation/background|15|図・表・局所概念の意味単位分母の確定|
|cases/ai-technical-investigation/crash-resolution|11|図・表・局所概念の意味単位分母の確定|
|cases/ai-technical-investigation/findings-and-evaluation|12|図・表・局所概念の意味単位分母の確定|
|cases/ai-technical-investigation/initial-investigation|23|図・表・局所概念の意味単位分母の確定|
|cases/ai-technical-investigation/investigation-input|18|図・表・局所概念の意味単位分母の確定|
|cases/ai-technical-investigation/investigation-scope|12|図・表・局所概念の意味単位分母の確定|
|cases/ai-technical-investigation/memory-leak-investigation|22|図・表・局所概念の意味単位分母の確定|
|cases/ai-technical-investigation/reusable-method|19|図・表・局所概念の意味単位分母の確定|
|cases/ai-technical-investigation/shared-library-investigation|24|図・表・局所概念の意味単位分母の確定|
|cases/ai-technical-investigation|12|図・表・局所概念の意味単位分母の確定|
|cases/asset-management-app-a-architecture/architecture|19|図・表・局所概念の意味単位分母の確定|
|cases/asset-management-app-a-architecture/backup-and-recovery|7|図・表・局所概念の意味単位分母の確定|
|cases/asset-management-app-a-architecture/cashflow-and-input|6|図・表・局所概念の意味単位分母の確定|
|cases/asset-management-app-a-architecture/development-management|15|図・表・局所概念の意味単位分母の確定|
|cases/asset-management-app-a-architecture/market-data|6|図・表・局所概念の意味単位分母の確定|
|cases/asset-management-app-a-architecture/requirements|26|図・表・局所概念の意味単位分母の確定|
|cases/asset-management-app-a-architecture/review-and-quality|12|図・表・局所概念の意味単位分母の確定|
|cases/asset-management-app-a-architecture|13|図・表・局所概念の意味単位分母の確定|
|cases/customer-support-ai-dx/customer-experience|12|図・表・局所概念の意味単位分母の確定|
|cases/customer-support-ai-dx/design-principles|26|図・表・局所概念の意味単位分母の確定|
|cases/customer-support-ai-dx/executive-summary|19|図・表・局所概念の意味単位分母の確定|
|cases/customer-support-ai-dx/human-handoff|13|図・表・局所概念の意味単位分母の確定|
|cases/customer-support-ai-dx/knowledge-design|24|図・表・局所概念の意味単位分母の確定|
|cases/customer-support-ai-dx/poc-effect-evaluation|19|図・表・局所概念の意味単位分母の確定|
|cases/customer-support-ai-dx/poc-evaluation|14|図・表・局所概念の意味単位分母の確定|
|cases/customer-support-ai-dx/poc-metadata-improvement|23|図・表・局所概念の意味単位分母の確定|
|cases/customer-support-ai-dx/responsibility-boundary|22|図・表・局所概念の意味単位分母の確定|
|cases/customer-support-ai-dx/stopping-conditions|23|図・表・局所概念の意味単位分母の確定|
|cases/customer-support-ai-dx/why-ai|18|図・表・局所概念の意味単位分母の確定|
|cases/customer-support-ai-dx|22|図・表・局所概念の意味単位分母の確定|
|cases/design-studies/data-migration|22|図・表・局所概念の意味単位分母の確定|
|cases/design-studies/document-lifecycle|19|図・表・局所概念の意味単位分母の確定|
|cases/design-studies/inquiry-analysis|7|図・表・局所概念の意味単位分母の確定|
|cases/design-studies/metadata-batch|29|図・表・局所概念の意味単位分母の確定|
|cases/design-studies/qualification-testing|33|図・表・局所概念の意味単位分母の確定|
|cases/design-studies/rag-security|23|図・表・局所概念の意味単位分母の確定|
|cases/specification-debt-review|28|図・表・局所概念の意味単位分母の確定|
|cases/three-ai-maintenance/code-generation-and-unit-tests|16|図・表・局所概念の意味単位分母の確定|
|cases/three-ai-maintenance/cryptography-and-failure-modes|10|図・表・局所概念の意味単位分母の確定|
|cases/three-ai-maintenance/implementation-design|15|図・表・局所概念の意味単位分母の確定|
|cases/three-ai-maintenance/results-and-reflections|19|図・表・局所概念の意味単位分母の確定|
|cases/three-ai-maintenance/reviewable-specifications|13|図・表・局所概念の意味単位分母の確定|
|cases/three-ai-maintenance/sharing-current-specifications|19|図・表・局所概念の意味単位分母の確定|
|cases/three-ai-maintenance/structuring-failure-handling|16|図・表・局所概念の意味単位分母の確定|
|cases/three-ai-maintenance|28|図・表・局所概念の意味単位分母の確定|

## 未登録・未収録の扱い

- FAQ（Frequently Asked Questions）とCompeting Consumersは独立定義が未登録。追加候補として残した。後者はMicrosoftの公式設計パターン（https://learn.microsoft.com/en-us/azure/architecture/patterns/competing-consumers）を確認済み。定義案は、共通キューの処理を複数consumerで分担する方式。Pub/Subとの違い、再配信/順序/冪等性を説明する。
- Windows PC、Web UI等は既存の構成用語を組み合わせて説明できるため、製品の組合せごとには水増ししない。Officeは必要なWord/Excel等の製品定義と本文の用法を区別する。
- Printer-A、ソフトウェアA/B/C、T0、Q01等の仮想識別子・局所時点、実績数値、文全体の強調は一般辞典の独立項目にしない。出典本文の意味を維持する。
- 事例中のGPTという利用表現はモデル系列と対話サービスを区別する必要がある。原稿を無断改訂せず、本定義ではChatGPTと区別した。

## 検証・保留

作業案の型検査成功、全240テスト成功。生成索引は1,446独立項目/19カテゴリ/160原数式/旧アンカーを既存検証で確認。localhost限定のEdge/Chrome各4表示条件で追加・別名・全カテゴリ検索・誤字候補のキー選択・カテゴリ復元・読み込み済み索引のオフライン検索を検証した。実機/Firefox/WebKitは未検証。

通常ビルドはHTML gzip容量で不合格。このため追加案はステージング/本番へ配信していない。定義短縮や削除で通過させず、収録適正化と描画/配信方式の改善案を別に提出する。全事例の網羅率の確定は未完了。追加89件だけで受入条件を満たしたとの完了報告にはしない。
