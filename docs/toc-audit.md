# 共通目次と右補助パネルの全ページ監査

`npm run build`で本文レイアウトを持つ全ページを検査。noindexのアーカイブも含め、検索エンジン向け公開と区別する。互換HTML54件は別のIA監査で検証する。

対象 89ページ。目次あり 85、なし 4。Referenceあり 0、なし 89。

共通ルール：描画済み本文のh2/h3から生成し、h2が2件以上で表示。一覧の移動単位が複数ある場合、本文1000文字以上でh3が複数ある構造、Book章構造も対象。Home、Reference本体、検索、404、互換リダイレクトは明示除外。既存IDとmetadata由来の一覧アンカーを保持。

| URL | ページ | indexable | 目次 | Reference | 項目数 | 判定 |
|---|---|---|---|---|---:|---|
| / | Rosarium | あり | なし | なし | 0 | 入口・Reference・検索・404・互換リダイレクト |
| /404.html | ページが見つかりません | なし | なし | なし | 0 | 入口・Reference・検索・404・互換リダイレクト |
| /about/ | Rosariumとは？ | あり | あり | なし | 3 | 主要見出しが複数 |
| /career/ | Career | あり | あり | なし | 6 | 主要見出しが複数 |
| /cases/ | 実践事例 | あり | あり | なし | 5 | 主要見出しが複数 |
| /cases/ai-technical-investigation/ | 生成AIを活用した障害調査の設計 ― 複数ソフトウェアにまたがるクラッシュ・メモリリークの原因追跡 | あり | あり | なし | 13 | 主要見出しが複数 |
| /cases/ai-technical-investigation/background/ | 01. 対象システムと障害調査の背景 | あり | あり | なし | 13 | 主要見出しが複数 |
| /cases/ai-technical-investigation/crash-resolution/ | 06. クラッシュの解消と残存するメモリリーク | あり | あり | なし | 17 | 主要見出しが複数 |
| /cases/ai-technical-investigation/findings-and-evaluation/ | 08. 障害調査の成果と評価範囲 | あり | あり | なし | 14 | 主要見出しが複数 |
| /cases/ai-technical-investigation/initial-investigation/ | 04. 潜在不具合の発見と修正後の検証 | あり | あり | なし | 16 | 主要見出しが複数 |
| /cases/ai-technical-investigation/investigation-input/ | 03. 生成AIへの情報提供と調査方法の改善 | あり | あり | なし | 14 | 主要見出しが複数 |
| /cases/ai-technical-investigation/investigation-scope/ | 02. 初期調査範囲の決定 | あり | あり | なし | 15 | 主要見出しが複数 |
| /cases/ai-technical-investigation/memory-leak-investigation/ | 07. 残存メモリリークの仮説検証と解決 | あり | あり | なし | 18 | 主要見出しが複数 |
| /cases/ai-technical-investigation/reusable-method/ | 09. 生成AIへの調査指示と判断基準 | あり | あり | なし | 24 | 主要見出しが複数 |
| /cases/ai-technical-investigation/shared-library-investigation/ | 05. 実行時情報の取得とソフトウェアCへの調査移行 | あり | あり | なし | 17 | 主要見出しが複数 |
| /cases/asset-management-app-a-architecture/ | 個人資産管理Webアプリの設計と開発 ― 低コスト・低保守負担を目指したシステム構築 | あり | あり | なし | 12 | 主要見出しが複数 |
| /cases/asset-management-app-a-architecture/architecture/ | 02. システム全体構成と技術選定 | あり | あり | なし | 13 | 主要見出しが複数 |
| /cases/asset-management-app-a-architecture/backup-and-recovery/ | 05. データ保全とバックアップ | あり | あり | なし | 12 | 主要見出しが複数 |
| /cases/asset-management-app-a-architecture/cashflow-and-input/ | 04. 収支管理と入力業務の設計 | あり | あり | なし | 13 | 主要見出しが複数 |
| /cases/asset-management-app-a-architecture/development-management/ | 06. 生成AIへの開発管理の委任 | あり | あり | なし | 14 | 主要見出しが複数 |
| /cases/asset-management-app-a-architecture/market-data/ | 03. 資産価格の取得方式 | あり | あり | なし | 13 | 主要見出しが複数 |
| /cases/asset-management-app-a-architecture/requirements/ | 01. システム化の背景と対象範囲の定義 | あり | あり | なし | 19 | 主要見出しが複数 |
| /cases/asset-management-app-a-architecture/review-and-quality/ | 07. レビュー方式と品質保証 | あり | あり | なし | 12 | 主要見出しが複数 |
| /cases/customer-support-ai-dx/ | 生成AI / RAGによる顧客サポートDX | あり | あり | なし | 12 | Book章構造 |
| /cases/customer-support-ai-dx/customer-experience/ | 06. 自己解決と有人対応をつなぐ顧客体験設計 | あり | あり | なし | 16 | 主要見出しが複数 |
| /cases/customer-support-ai-dx/design-principles/ | 11. 検索対象制御と回答許可の設計判断 | あり | あり | なし | 16 | 主要見出しが複数 |
| /cases/customer-support-ai-dx/executive-summary/ | 01. 顧客サポートの課題と設計範囲 | あり | あり | なし | 16 | 主要見出しが複数 |
| /cases/customer-support-ai-dx/human-handoff/ | 05. 有人対応への引継ぎと責務分担 | あり | あり | なし | 18 | 主要見出しが複数 |
| /cases/customer-support-ai-dx/knowledge-design/ | 08. RAG管理システムのアーキテクチャ | あり | あり | なし | 17 | 主要見出しが複数 |
| /cases/customer-support-ai-dx/poc-effect-evaluation/ | 07. 第1回PoCの課題分析 | あり | あり | なし | 15 | 主要見出しが複数 |
| /cases/customer-support-ai-dx/poc-evaluation/ | 04. 第1回PoC：初期方式の評価 | あり | あり | なし | 14 | 主要見出しが複数 |
| /cases/customer-support-ai-dx/poc-metadata-improvement/ | 10. 第2回PoC：改善方式の評価 | あり | あり | なし | 16 | 主要見出しが複数 |
| /cases/customer-support-ai-dx/responsibility-boundary/ | 03. 何をAIに任せ、何を人間に残したか | あり | あり | なし | 20 | 主要見出しが複数 |
| /cases/customer-support-ai-dx/stopping-conditions/ | 09. メタデータ管理方式の設計 | あり | あり | なし | 17 | 主要見出しが複数 |
| /cases/customer-support-ai-dx/why-ai/ | 02. 業務要求と方式選定 | あり | あり | なし | 19 | 主要見出しが複数 |
| /cases/specification-debt-review/ | 仕様書と実装の不整合をどう解消するか | あり | あり | なし | 18 | 主要見出しが複数 |
| /cases/system-understanding/ | 理解しにくいレガシーシステムを、変更判断できる状態へ変える | あり | あり | なし | 19 | 主要見出しが複数 |
| /cases/system-understanding/connecting-ui-and-internals/ | 07. UI操作と内部処理を結び付け、操作結果を追えるようにする | あり | あり | なし | 15 | 主要見出しが複数 |
| /cases/system-understanding/human-and-ai-knowledge/ | 06. 人が読む仕様とAIが使うKnowledgeを分ける | あり | あり | なし | 16 | 主要見出しが複数 |
| /cases/system-understanding/project-structure/ | 03. 調査の起点を作るため、ファイルとクラスの役割を整理する | あり | あり | なし | 16 | 主要見出しが複数 |
| /cases/system-understanding/qa-case-study-revisited/ | 12. QAで暗号処理を調査し、人間の変更判断へつなぐ | あり | あり | なし | 17 | 主要見出しが複数 |
| /cases/system-understanding/qa-case-study/ | 02. 対象システムの変更を妨げる構造と知識の不足を整理する | あり | あり | なし | 15 | 主要見出しが複数 |
| /cases/system-understanding/qa-evaluation/ | 09. 正しさ・出典・回答拒否から、QAの利用可否を評価する | あり | あり | なし | 16 | 主要見出しが複数 |
| /cases/system-understanding/qa-operations/ | 11. 仕様変更に追従できるKnowledge更新フローを作る | あり | あり | なし | 16 | 主要見出しが複数 |
| /cases/system-understanding/rag-implementation/ | 08. 復元したKnowledgeを、根拠を確認できるQAへつなぐ | あり | あり | なし | 17 | 主要見出しが複数 |
| /cases/system-understanding/rag-improvement/ | 10. 評価結果をKnowledgeと回答範囲の改善へ戻す | あり | あり | なし | 15 | 主要見出しが複数 |
| /cases/system-understanding/recovering-code-structure/ | 04. コードから仕様と依存関係を復元する | あり | あり | なし | 16 | 主要見出しが複数 |
| /cases/system-understanding/system-understanding-problems/ | 01. 仕様を答えられない状態から、復元すべき情報を決める | あり | あり | なし | 16 | 主要見出しが複数 |
| /cases/system-understanding/visualizing-process-flows/ | 05. 処理の流れを復元し、変更影響を追えるようにする | あり | あり | なし | 16 | 主要見出しが複数 |
| /cases/three-ai-maintenance/ | 複数AIを使い分けるレガシー保守 | あり | あり | なし | 15 | 主要見出しが複数 |
| /cases/three-ai-maintenance/code-generation-and-unit-tests/ | 06. 全体像を共有しながら、コード生成と単体テストを進める | あり | あり | なし | 11 | 主要見出しが複数 |
| /cases/three-ai-maintenance/cryptography-and-failure-modes/ | 01. 暗号方式の変更で見直すべき異常系を特定する | あり | あり | なし | 11 | 主要見出しが複数 |
| /cases/three-ai-maintenance/implementation-design/ | 03. コード探索と人間の確認で、変更箇所と実現方法を絞る | あり | あり | なし | 11 | 主要見出しが複数 |
| /cases/three-ai-maintenance/results-and-reflections/ | 07. 内製化の成果と保守手法の適用条件 | あり | あり | なし | 12 | 主要見出しが複数 |
| /cases/three-ai-maintenance/reviewable-specifications/ | 04. 分散した検討結果を、レビュー可能な仕様書へ集約する | あり | あり | なし | 11 | 主要見出しが複数 |
| /cases/three-ai-maintenance/sharing-current-specifications/ | 05. 確認した現行仕様をAI間で渡し、仕様書へ反映する | あり | あり | なし | 12 | 主要見出しが複数 |
| /cases/three-ai-maintenance/structuring-failure-handling/ | 02. 安全停止と責務範囲を定める異常系設計 | あり | あり | なし | 11 | 主要見出しが複数 |
| /essays/ | 論考 | あり | あり | なし | 8 | 主要見出しが複数 |
| /essays/ai-adoption-success-and-value/ | AI導入の成功は、何をもって定義するべきか | あり | あり | なし | 14 | 主要見出しが複数 |
| /essays/ai-capability-and-organization/ | AIの能力と、人間のAI活用能力はなぜ一致しないのか | あり | あり | なし | 17 | 主要見出しが複数 |
| /essays/ai-case-sharing-and-judgment/ | AI活用事例は、なぜノウハウにならないのか | あり | あり | なし | 14 | 主要見出しが複数 |
| /essays/ai-essence/ | AI活用の本質を問う | あり | あり | なし | 7 | Book章構造 |
| /essays/ai-intellectual-collaboration/ | AIを効率化ツールとして捉えることの限界 | あり | あり | なし | 15 | 主要見出しが複数 |
| /essays/ai-investment-strategy/ | AI時代のIT投資戦略 | あり | あり | なし | 16 | 主要見出しが複数 |
| /essays/ai-investment-strategy/business-analysis/ | 03. 現業から業務を構造的に理解する | あり | あり | なし | 16 | 主要見出しが複数 |
| /essays/ai-investment-strategy/conclusion/ | 12. 終章：企業自身が改革を続けるために | あり | あり | なし | 14 | Book章構造 |
| /essays/ai-investment-strategy/delegation-and-responsibility/ | 05. 人間・AI・システムの役割と責任 | あり | あり | なし | 14 | Book章構造 |
| /essays/ai-investment-strategy/fde-and-capabilities/ | 02. FDEへの投資と判断能力の所在 | あり | あり | なし | 18 | 主要見出しが複数 |
| /essays/ai-investment-strategy/governance-and-risks/ | 09. 現業の自律性と専門支援・統制 | あり | あり | なし | 16 | 主要見出しが複数 |
| /essays/ai-investment-strategy/investment-lifetime/ | 01. 技術の寿命とIT投資の評価 | あり | あり | なし | 17 | 長文の複数h3セクション |
| /essays/ai-investment-strategy/knowledge-and-context/ | 06. 業務知識とコンテキストを継承する | あり | あり | なし | 14 | Book章構造 |
| /essays/ai-investment-strategy/learning-and-inheritance/ | 10. 人材育成・評価・知識継承 | あり | あり | なし | 14 | Book章構造 |
| /essays/ai-investment-strategy/organization-models/ | 08. 判断能力が残る組織モデル | あり | あり | なし | 16 | 主要見出しが複数 |
| /essays/ai-investment-strategy/references/ | 13. 付録：参考資料と参照先 | あり | あり | なし | 14 | Book章構造 |
| /essays/ai-investment-strategy/resource-allocation/ | 11. システムと組織能力への資源配分 | あり | あり | なし | 14 | Book章構造 |
| /essays/ai-investment-strategy/to-be-and-requirements/ | 04. 業務を見直し、要求と要件へつなぐ | あり | あり | なし | 14 | Book章構造 |
| /essays/ai-investment-strategy/validation-and-outcomes/ | 07. 小さく検証し、業務成果を評価する | あり | あり | なし | 14 | Book章構造 |
| /essays/ai-operation-management-improvement/ | AIを使うことと、成果を生むことはなぜ違うのか | あり | あり | なし | 15 | 主要見出しが複数 |
| /essays/ai-verification-cost-and-learning/ | AIを使えば、本当に工数は削減されるのか | あり | あり | なし | 14 | 主要見出しが複数 |
| /essays/from-ai-efficiency-to-value/ | AIによる時間削減はゴールではない。生まれた時間をどう使うか | あり | あり | なし | 8 | 主要見出しが複数 |
| /essays/it-strategy-and-not-building/ | AIで作れる時代に、保守できる範囲を設計する ― 作る・使う・作らないの判断 | あり | あり | なし | 12 | 主要見出しが複数 |
| /essays/legacy-change-and-retirement/ | レガシーシステムは、変えやすくしながら終わらせる | あり | あり | なし | 7 | 主要見出しが複数 |
| /essays/rethink-work-before-ai/ | AI化する前に、業務そのものを疑う | あり | あり | なし | 10 | 主要見出しが複数 |
| /essays/trust-in-ai-generated-content/ | AI生成コンテンツは、なぜ信頼されにくいのか | あり | あり | なし | 5 | 長文の複数h3セクション |
| /foundations/ai-business-design/evaluating-business-efficiency/ | AI導入は効率化とは限らない | あり | あり | なし | 9 | 主要見出しが複数 |
| /garden-notes/ | Garden Notes | あり | あり | なし | 59 | 主要見出しが複数 |
| /projects/ | 個人開発 | あり | あり | なし | 1 | 長文の複数h3セクション |
| /sitemap/ | サイトマップ | あり | なし | なし | 0 | 短いページまたは移動見出し不足 |
| /tools/client-id/ | ブラウザ識別IDの確認 | なし | なし | なし | 0 | 入口・Reference・検索・404・互換リダイレクト |
