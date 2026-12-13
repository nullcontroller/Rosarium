# 調査対象の選定記録

全履歴で得た197 Markdownパスを確認し、歴史上のessays配下とkind/section=essayを中核45パスとした。中核外の152パスと、分類上重複する中核2パスの計154パスのメタデータを下表に示す。追加26パスを全文評価し、残る126パスは実務事例・技術教材・参照資料として区分した。

追加26パスは、単なる技術説明を超えて著者の業務適用・責任・教育・開発についての主張を含むため全文を確認した。残る教材・技術参照・実務事例は独立した論考として採否評価しない。これは低評価・削除推奨ではなく今回の論考調査の対象区分である。

|パス|表題|区分|
|---|---|---|
|`src/content/architecture/agents-tools-and-workflows.md`|「AIエージェントを0から作る時代」は本当に来るのか？|追加全文評価 X00|
|`src/content/architecture/change-and-reevaluation.md`|"AIシステムの運用・変更管理 ― 観測、SLO、再評価、復旧をつなぐ"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/architecture/cost-latency-routing.md`|"AIのモデルルーティング設計"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/architecture/observability-and-slo.md`|AIシステムのオブザーバビリティとSLO設計|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/architecture/prompts-as-interfaces.md`|AI間インターフェースとしてのプロンプト|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/architecture/reference-architecture.md`|AI業務システムの参照アーキテクチャ|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/architecture/requirements-to-system-method.md`|"業務要求からシステム方式を設計する"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/architecture/security-threat-modeling.md`|生成AIセキュリティと脅威モデリング|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/career/details.md`|"Career Details — 経験と実践"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/career/overview.md`|"著者について"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/career/profile.md`|"詳細職務経歴 — 立林 裕太朗"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/ai-development-management.md`|"生成AIへの開発管理の委任 ― 資産管理Webアプリのアジャイル開発"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/ai-technical-investigation.md`|"生成AIを活用した障害調査の設計 ― 複数ソフトウェアにまたがるクラッシュ・メモリリークの原因追跡"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/ai-technical-investigation/background.md`|"01. 対象システムと障害調査の背景"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/ai-technical-investigation/crash-resolution.md`|"06. クラッシュの解消と残存するメモリリーク"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/ai-technical-investigation/findings-and-evaluation.md`|"08. 障害調査の成果と評価範囲"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/ai-technical-investigation/initial-investigation.md`|"04. 潜在不具合の発見と修正後の検証"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/ai-technical-investigation/investigation-input.md`|"03. 生成AIへの情報提供と調査方法の改善"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/ai-technical-investigation/investigation-principles.md`|生成AIへの指示の考察（調査各章へ統合）|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/ai-technical-investigation/investigation-scope.md`|"02. 初期調査範囲の決定"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/ai-technical-investigation/memory-leak-investigation.md`|"07. 残存メモリリークの仮説検証と解決"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/ai-technical-investigation/reusable-method.md`|"09. 生成AIへの調査指示と判断基準"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/ai-technical-investigation/shared-library-investigation.md`|"05. 実行時情報の取得とソフトウェアCへの調査移行"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/asset-management-app-a-architecture.md`|"個人資産管理DX ― Excel管理からAI連携型システムへ"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/asset-management-app-a-architecture/access-and-pwa.md`|"08. アクセス制御とPWA設計"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/asset-management-app-a-architecture/architecture.md`|"04. ECRSによる資産管理の再設計"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/asset-management-app-a-architecture/backup-and-recovery.md`|"08. 品質保証と継続運用"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/asset-management-app-a-architecture/business-requirements.md`|"02. 要求分析と要件定義"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/asset-management-app-a-architecture/cashflow-and-input.md`|"03. システム方式の比較検討と設計判断"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/asset-management-app-a-architecture/data-model.md`|"03. データモデルと正本管理"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/asset-management-app-a-architecture/development-management.md`|"05. AI支援による開発"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/asset-management-app-a-architecture/financial-consistency.md`|"06. 金融計算と業務データの整合性"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/asset-management-app-a-architecture/market-data.md`|"04. 機能設計と品質保証"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/asset-management-app-a-architecture/operations-and-tradeoffs.md`|"08. 運用保守と設計上の評価"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/asset-management-app-a-architecture/persistence.md`|"04. 排他制御と保存の整合性設計"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/asset-management-app-a-architecture/requirements.md`|"01. 個人資産管理の概要と課題"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/asset-management-app-a-architecture/review-and-quality.md`|"06. 導入結果と考察"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/asset-management-app-a-architecture/scheduled-jobs.md`|"07. 定期処理と状態管理"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/asset-management-app-a-architecture/system-requirements.md`|"03. システム要件"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/customer-support-ai-dx.md`|生成AI / RAGによる顧客サポートDX|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/customer-support-ai-dx/continuous-improvement.md`|11. 本番適用に向けて残る課題|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/customer-support-ai-dx/customer-experience.md`|"04. QAチャットの利用場面とシステムの役割を具体化する"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/customer-support-ai-dx/design-principles.md`|"11. 文書改訂後も本文とメタデータの整合性を維持する"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/customer-support-ai-dx/executive-summary.md`|"01. 顧客サポート業務の課題とプロジェクトの始まり"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/customer-support-ai-dx/human-handoff.md`|"05. 自動回答を止め、担当者が対応を続けられるようにする"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/customer-support-ai-dx/knowledge-design.md`|"10. 回答品質を維持するRAG管理基盤を設計する"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/customer-support-ai-dx/outcomes-and-evidence.md`|09. 何が変わったのか|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/customer-support-ai-dx/poc-effect-evaluation.md`|"07. 目標未達の原因を分析し、検索方式を再設計する"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/customer-support-ai-dx/poc-evaluation.md`|"06. 生成AIによる自動回答を検証する ― 第1回PoC"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/customer-support-ai-dx/poc-metadata-improvement.md`|"09. 設計改善の効果を確認する ― 第2回PoC"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/customer-support-ai-dx/responsibility-boundary.md`|"03. 業務要件からQAチャットのシステム要件を定義する"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/customer-support-ai-dx/stopping-conditions.md`|"08. 節単位のメタデータで検索対象と回答許可を制御する"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/customer-support-ai-dx/why-ai.md`|"02. 問い合わせ業務を分析し、業務要件を決める"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/design-studies.md`|顧客サポートDXの発展設計 ― 業務分析からシステム運用まで|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/design-studies/data-migration.md`|"第3章　既存データを新しいシステムへ移行する"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/design-studies/document-lifecycle.md`|"第5章　継続的に利用できる運用・保守の仕組みを設計する"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/design-studies/inquiry-analysis.md`|"第1章　問い合わせ業務を分析し、システムの要求を定める"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/design-studies/metadata-batch.md`|RAGメタデータを大量登録するバッチ処理の設計|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/design-studies/qualification-testing.md`|"第4章　システムの品質を評価し、利用可能な条件を定める"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/design-studies/rag-security.md`|"第2章　安全に回答できるシステムを設計する"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/specification-debt-review.md`|"仕様書と実装の不整合をどう解消するか"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/system-understanding.md`|ブラックボックス化したレガシーシステムの仕様を明文化する|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/system-understanding/connecting-ui-and-internals.md`|07. ユースケースごとの処理を確認する|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/system-understanding/human-and-ai-knowledge.md`|06. 人が読む仕様とAIが使う仕様情報を分ける|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/system-understanding/project-structure.md`|03. 調査の起点を作るため、ファイルとクラスの役割を整理する|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/system-understanding/qa-case-study-revisited.md`|12. QAで暗号処理を調査し、人間の変更判断へつなぐ|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/system-understanding/qa-case-study.md`|02. 既存システムの課題と分析方針を整理する|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/system-understanding/qa-evaluation.md`|09. 正しさ・出典・回答拒否から、QAの利用可否を評価する|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/system-understanding/qa-operations.md`|11. 明文化した仕様を維持し、調査と変更判断に活用する|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/system-understanding/rag-implementation.md`|08. 復元した仕様情報を、根拠を確認できるQAへつなぐ|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/system-understanding/rag-improvement.md`|10. 評価結果を仕様情報と回答範囲の改善へ戻す|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/system-understanding/recovering-code-structure.md`|04. コードから仕様と依存関係を復元する|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/system-understanding/system-understanding-problems.md`|01. 仕様を答えられない状態から、復元すべき情報を決める|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/system-understanding/visualizing-process-flows.md`|05. 処理の流れを復元し、変更影響を追えるようにする|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/three-ai-maintenance.md`|複数AIを使い分けるレガシー保守|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/three-ai-maintenance/code-generation-and-unit-tests.md`|"第6章　全体像を共有しながら、コード生成と単体テストを進める"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/three-ai-maintenance/cryptography-and-failure-modes.md`|"第1章　暗号方式の変更によって顕在化した異常系"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/three-ai-maintenance/implementation-design.md`|"第3章　GitHub Copilotと人間で実現方法を具体化する"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/three-ai-maintenance/results-and-reflections.md`|"第7章　成果と考察"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/three-ai-maintenance/reviewable-specifications.md`|"第4章　Microsoft 365 Copilotでレビュー可能な仕様書へ変換する"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/three-ai-maintenance/sharing-current-specifications.md`|"第5章　AI間で現在の仕様を受け渡し、Excel仕様書を修正する"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/three-ai-maintenance/structuring-failure-handling.md`|"第2章　異常系の構造を整理し、設計方針を確定する"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/cases/understanding-systems-as-capability.md`|理解できないシステムは、コストである|中核に重複|
|`src/content/evaluation-hitl/code-evaluation-acceptance.md`|コード生成AIの評価と採用設計|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/evaluation-hitl/customer-support-qa-poc.md`|生成AI / RAGによる顧客サポートQAのPoC：失敗分析と方式改善|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/evaluation-hitl/customer-support-qa-qualification-test.md`|顧客サポートQAのシステム適格性確認テスト：テスト設計と合否判定|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/evaluation-hitl/datasets-and-regression.md`|AI評価データセットと回帰評価設計|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/evaluation-hitl/human-review-capability.md`|AI時代において「レビューできる人」が価値を持つ理由|追加全文評価 X01|
|`src/content/evaluation-hitl/qa-evaluation.md`|"生成AIの評価設計 ― QAを例に、評価データ・指標・回帰検証をつなぐ"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/evaluation-hitl/responsibility-and-hitl.md`|AI出力の責任境界とHITL|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/ai-business-design.md`|『生成AIを業務へ組み込む設計原則 ― AI・人間・既存システムの責任をどう分けるか』|追加全文評価 X02|
|`src/content/foundations/ai-business-design/asking-versus-delegating.md`|03. AIに聞くことと、AIに仕事を任せることは違う|追加全文評価 X03|
|`src/content/foundations/ai-business-design/delegation-and-responsibility.md`|01. AIに仕事を任せても、責任は消えない|追加全文評価 X04|
|`src/content/foundations/ai-business-design/evaluating-business-efficiency.md`|AI導入は効率化とは限らない|中核に重複|
|`src/content/foundations/ai-business-design/explainable-delegation.md`|04. AIに任せない条件を、先に決める|追加全文評価 X05|
|`src/content/foundations/ai-business-design/human-judgment-capability.md`|05. AI時代、人間には「判断する力」が求められる|追加全文評価 X06|
|`src/content/foundations/answer-scope.md`|"AIの回答範囲と回答可否の設計"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/applicability-and-delegation.md`|AI適用可否と委任レベルの設計|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/attention-efficiency.md`|"Attentionの計算効率"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/attention-information-flow.md`|"Attentionの計算原理と効率化 ― 情報の集約からメモリ転送まで"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/compute-optimal-scaling.md`|"言語モデルのスケーリング則"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/conditional-probability.md`|"生成AIの出力はどう決まるか ― 条件付き確率と生成設定の数理"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/design-system-overview.md`|AI Design Foundations — 設計体系の原点|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/diffusion-language-models.md`|"拡散言語モデルは、なぜ左から順番に生成しなくても文章を作れるのか"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/generation-and-acceptance.md`|AIは自動化できる。しかし、その出力を確定値として扱ってはいけない|追加全文評価 X07|
|`src/content/foundations/glossary.md`|用語・数式集の旧索引|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/guardrail-models.md`|"ガードレールの数理モデル"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/hallucination-mechanisms.md`|ハルシネーションの発生原理|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/in-context-learning.md`|"In-Context Learningの原理"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/language-model-loss.md`|"言語モデルは何を損失として学習するのか"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/layered-hallucination-controls.md`|ハルシネーションの多層制御設計|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/llm-as-probabilistic-model.md`|LLMを確率モデルとして設計するという立場|追加全文評価 X08|
|`src/content/foundations/mechanistic-interpretability.md`|"機構的解釈可能性（Mechanistic Interpretability）― 内部表現と介入"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/mixture-of-experts.md`|"Mixture of Expertsは、なぜ一部のネットワークだけを使って計算するのか"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/neural-symbolic-proof.md`|"神経記号推論と形式的検証"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/policy-gradient-learning.md`|"強化学習は、報酬からどのように方策を改善するのか"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/preference-learning-dpo.md`|"言語モデルは、人間の選好をどのように学習するのか ― RLHF・DPOの数理"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/speculative-decoding.md`|"投機的復号の分布保存と高速化条件"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/state-space-sequence-models.md`|"状態空間モデル（SSM）の計算原理"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/temperature-design.md`|"Temperatureの数理原理"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/test-time-compute-allocation.md`|"推論時計算の予算配分"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/transformer-computational-limits.md`|"Transformerの計算能力と理論的限界"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/verifiable-reward-reasoning.md`|"検証可能な報酬は、言語モデルの推論能力をどう変えるのか ― RLVR・GRPOの数理"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/foundations/wiki-overview.md`|AI Design Foundations — Wiki概要|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/knowledge-context/context-before-model-performance.md`|"コンテキストに基づくAIと調査経路の選択"|追加全文評価 X09|
|`src/content/knowledge-context/human-and-ai-documentation.md`|"単一の正本から設計する人向け資料とAI向け資料"|追加全文評価 X10|
|`src/content/knowledge-context/instruction-knowledge-evidence.md`|Instruction・Knowledge・Evidenceの責務分離|追加全文評価 X11|
|`src/content/knowledge-context/prompt-failure-modes.md`|プロンプト設計の失敗モード|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/knowledge-context/prompt-structure.md`|"業務プロンプトの設計 ― 指示・知識・根拠を分け、出力契約まで組み立てる"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/knowledge-context/qa-behavior-constraints.md`|"QAチャットの回答・停止・移管設計"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/knowledge-context/qa-operations.md`|"QAチャットの運用設計"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/practices/adoption-governance.md`|"AIを業務へ定着させる ― 役割・教育・評価を一つの運用にする"|追加全文評価 X12|
|`src/content/practices/ai-adoption-and-effective-use.md`|AIは使われている。でも使いこなされていない|追加全文評価 X13|
|`src/content/practices/ai-education-principles.md`|生成AI教育はなぜ難しいのか ― 変わらない原則と変わり続ける実践を分けて設計する|追加全文評価 X14|
|`src/content/practices/ai-generation-and-work-completion.md`|"AIで速く作れても、仕事は速く終わらない"|追加全文評価 X15|
|`src/content/practices/education-and-capability.md`|"AI教育を原則と実践に分ける"|追加全文評価 X16|
|`src/content/practices/transferring-ai-practices.md`|全員の業務が違うのに、AI活用事例をそのまま横展開できるのか|追加全文評価 X17|
|`src/content/practices/transferring-practices.md`|"AI活用を別の業務へ横展開する"|追加全文評価 X18|
|`src/content/project/journal/2026-09-21-initial-web-platform.md`|"Zenn / Wiki資産を統合しWebサイト化"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/project/journal/2026-09-22-information-architecture.md`|"AI Design / AI数学論 / Publicationsへ情報構造を再設計"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/reference/evaluation-metrics.md`|評価指標集|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/reference/glossary.md`|基本用語集|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/reference/mathematical-reference.md`|数式・記号集|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/reference/responsibility-state-model.md`|責任境界・状態モデル|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/software-engineering/ai-design-assistance.md`|設計支援AIは消えない。コード生成の次に残る領域|追加全文評価 X19|
|`src/content/software-engineering/ai-driven-development.md`|私が考えるAI駆動開発 ― AI・人間・成果物をどうつなぐか|追加全文評価 X20|
|`src/content/software-engineering/ai-technical-investigation-design.md`|生成AIによる技術調査の設計（Caseへ移転）|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/software-engineering/code-generation-and-work-design.md`|コード生成AIはなぜ業務を変えないのか — 設計支援として使うべき理由|追加全文評価 X21|
|`src/content/software-engineering/code-generation-boundaries.md`|コード生成を使うべき場所|追加全文評価 X22|
|`src/content/software-engineering/code-generation-models.md`|"コード生成AIの構成と動作原理"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/software-engineering/code-maintenance-context.md`|"AIによるコード保守を支える情報と検証条件"|実務事例・技術教材・参照資料（独立論考の採否対象外）|
|`src/content/software-engineering/development-workflow.md`|AIを開発工程に組み込む|追加全文評価 X23|
|`src/content/software-engineering/engineering-judgment-in-ai-code-review.md`|"AIがコードを読めても、違和感に気づくには技術力がいる"|追加全文評価 X24|
|`src/content/software-engineering/multi-ai-orchestration.md`|複数AIの役割分担と工程設計|追加全文評価 X25|
