# 本文上部の目次・章一覧の全ページ監査

本文レイアウトを持つ全ページについて、上部目次・章一覧とアンカーを検査。右補助パネルと開閉UIの不在も検証する。

対象 68ページ。上部目次・章一覧あり 56、なし 12。

| URL | ページ | indexable | 上部目次・章一覧 | 項目数 | 判定 |
|---|---|---|---|---:|---|
| / | 業務価値から、企業の仕組みを設計する。 | あり | なし | 0 | 入口・検索・404・診断ページ・互換リダイレクト |
| /404.html | ページが見つかりません | なし | なし | 0 | 入口・検索・404・診断ページ・互換リダイレクト |
| /about/ | Rosariumとは？ | あり | なし | 0 | 入口・検索・404・診断ページ・互換リダイレクト |
| /career/ | 著者について | あり | あり | 14 | 主要見出しが複数 |
| /cases/ | 開発事例 | あり | なし | 0 | 入口・検索・404・診断ページ・互換リダイレクト |
| /cases/ai-technical-investigation/ | 生成AIを活用した障害調査の設計 ― 複数ソフトウェアにまたがるクラッシュ・メモリリークの原因追跡 | あり | あり | 0 | アーカイブ個別項目 |
| /cases/ai-technical-investigation/background/ | 01. 対象システムと障害調査の背景 | あり | あり | 3 | 主要見出しが複数 |
| /cases/ai-technical-investigation/crash-resolution/ | 06. クラッシュの解消と残存するメモリリーク | あり | あり | 7 | 主要見出しが複数 |
| /cases/ai-technical-investigation/findings-and-evaluation/ | 08. 障害調査の成果と評価範囲 | あり | あり | 3 | 主要見出しが複数 |
| /cases/ai-technical-investigation/initial-investigation/ | 04. 潜在不具合の発見と修正後の検証 | あり | あり | 6 | 主要見出しが複数 |
| /cases/ai-technical-investigation/investigation-input/ | 03. 生成AIへの情報提供と調査方法の改善 | あり | あり | 4 | 主要見出しが複数 |
| /cases/ai-technical-investigation/investigation-scope/ | 02. 初期調査範囲の決定 | あり | あり | 5 | 主要見出しが複数 |
| /cases/ai-technical-investigation/memory-leak-investigation/ | 07. 残存メモリリークの仮説検証と解決 | あり | あり | 8 | 主要見出しが複数 |
| /cases/ai-technical-investigation/reusable-method/ | 09. 生成AIへの調査指示と判断基準 | あり | あり | 14 | 主要見出しが複数 |
| /cases/ai-technical-investigation/shared-library-investigation/ | 05. 実行時情報の取得とソフトウェアCへの調査移行 | あり | あり | 7 | 主要見出しが複数 |
| /cases/customer-support-ai-dx/ | 生成AI / RAGによる顧客サポートDX | あり | あり | 0 | アーカイブ個別項目 |
| /cases/customer-support-ai-dx/customer-experience/ | 04. QAチャットの利用場面とシステムの役割を具体化する | あり | あり | 9 | 主要見出しが複数 |
| /cases/customer-support-ai-dx/design-principles/ | 11. 文書改訂後も本文とメタデータの整合性を維持する | あり | あり | 4 | 主要見出しが複数 |
| /cases/customer-support-ai-dx/executive-summary/ | 01. 顧客サポート業務の課題とプロジェクトの始まり | あり | あり | 4 | 主要見出しが複数 |
| /cases/customer-support-ai-dx/human-handoff/ | 05. 自動回答を止め、担当者が対応を続けられるようにする | あり | あり | 7 | 主要見出しが複数 |
| /cases/customer-support-ai-dx/knowledge-design/ | 10. 回答品質を維持するRAG管理基盤を設計する | あり | あり | 5 | 主要見出しが複数 |
| /cases/customer-support-ai-dx/poc-effect-evaluation/ | 07. 目標未達の原因を分析し、検索方式を再設計する | あり | あり | 4 | 主要見出しが複数 |
| /cases/customer-support-ai-dx/poc-evaluation/ | 06. 生成AIによる自動回答を検証する ― 第1回PoC | あり | あり | 3 | 主要見出しが複数 |
| /cases/customer-support-ai-dx/poc-metadata-improvement/ | 09. 設計改善の効果を確認する ― 第2回PoC | あり | あり | 4 | 主要見出しが複数 |
| /cases/customer-support-ai-dx/responsibility-boundary/ | 03. 業務要件からQAチャットのシステム要件を定義する | あり | あり | 8 | 主要見出しが複数 |
| /cases/customer-support-ai-dx/stopping-conditions/ | 08. 節単位のメタデータで検索対象と回答許可を制御する | あり | あり | 4 | 主要見出しが複数 |
| /cases/customer-support-ai-dx/why-ai/ | 02. 問い合わせ業務を分析し、業務要件を決める | あり | あり | 4 | 主要見出しが複数 |
| /cases/specification-debt-review/ | 仕様書と実装の不整合をどう解消するか | あり | あり | 0 | アーカイブ個別項目 |
| /cases/system-understanding/ | ブラックボックス化したレガシーシステムの仕様を明文化する | あり | あり | 0 | アーカイブ個別項目 |
| /cases/system-understanding/connecting-ui-and-internals/ | 07. ユースケースごとの処理を確認する | あり | あり | 3 | 主要見出しが複数 |
| /cases/system-understanding/human-and-ai-knowledge/ | 06. 人が読む仕様とAIが使う仕様情報を分ける | あり | あり | 4 | 主要見出しが複数 |
| /cases/system-understanding/project-structure/ | 03. 調査の起点を作るため、ファイルとクラスの役割を整理する | あり | あり | 4 | 主要見出しが複数 |
| /cases/system-understanding/qa-case-study/ | 02. 既存システムの課題と分析方針を整理する | あり | あり | 3 | 主要見出しが複数 |
| /cases/system-understanding/qa-evaluation/ | 09. 正しさ・出典・回答拒否から、QAの利用可否を評価する | あり | あり | 4 | 主要見出しが複数 |
| /cases/system-understanding/qa-operations/ | 11. 明文化した仕様を維持し、調査と変更判断に活用する | あり | あり | 9 | 主要見出しが複数 |
| /cases/system-understanding/rag-implementation/ | 08. 復元した仕様情報を、根拠を確認できるQAへつなぐ | あり | あり | 5 | 主要見出しが複数 |
| /cases/system-understanding/rag-improvement/ | 10. 評価結果を仕様情報と回答範囲の改善へ戻す | あり | あり | 3 | 主要見出しが複数 |
| /cases/system-understanding/recovering-code-structure/ | 04. コードから仕様と依存関係を復元する | あり | あり | 4 | 主要見出しが複数 |
| /cases/system-understanding/system-understanding-problems/ | 01. 仕様を答えられない状態から、復元すべき情報を決める | あり | あり | 4 | 主要見出しが複数 |
| /cases/system-understanding/visualizing-process-flows/ | 05. 処理の流れを復元し、変更影響を追えるようにする | あり | あり | 4 | 主要見出しが複数 |
| /cases/three-ai-maintenance/ | 複数AIを使い分けるレガシー保守 | あり | あり | 0 | アーカイブ個別項目 |
| /cases/three-ai-maintenance/code-generation-and-unit-tests/ | 第6章　全体像を共有しながら、コード生成と単体テストを進める | あり | あり | 8 | 長文の複数h3セクション |
| /cases/three-ai-maintenance/cryptography-and-failure-modes/ | 第1章　暗号方式の変更によって顕在化した異常系 | あり | なし | 0 | 短いページまたは移動見出し不足 |
| /cases/three-ai-maintenance/implementation-design/ | 第3章　GitHub Copilotと人間で実現方法を具体化する | あり | あり | 5 | 長文の複数h3セクション |
| /cases/three-ai-maintenance/results-and-reflections/ | 第7章　成果と考察 | あり | あり | 9 | 長文の複数h3セクション |
| /cases/three-ai-maintenance/reviewable-specifications/ | 第4章　Microsoft 365 Copilotでレビュー可能な仕様書へ変換する | あり | あり | 5 | 長文の複数h3セクション |
| /cases/three-ai-maintenance/sharing-current-specifications/ | 第5章　AI間で現在の仕様を受け渡し、Excel仕様書を修正する | あり | あり | 7 | 主要見出しが複数 |
| /cases/three-ai-maintenance/structuring-failure-handling/ | 第2章　異常系の構造を整理し、設計方針を確定する | あり | あり | 6 | 長文の複数h3セクション |
| /essays/ | 論考 | あり | なし | 0 | 入口・検索・404・診断ページ・互換リダイレクト |
| /essays/ai-capability-and-organization/ | AIの進化を、組織の業務能力へつなげる | あり | あり | 9 | 主要見出しが複数 |
| /essays/ai-case-sharing-and-judgment/ | AI活用事例は、なぜノウハウにならないのか | あり | あり | 9 | 主要見出しが複数 |
| /essays/ai-investment-and-organizational-judgment/ | AI時代のIT投資戦略 ― 判断力を企業の資産にする | あり | あり | 18 | 主要見出しが複数 |
| /essays/ai-roles-beyond-fde/ | AIの業務適用を、職種名ではなく責任から設計する | あり | あり | 7 | 主要見出しが複数 |
| /essays/ai-technical-debt-and-maintenance/ | 技術的負債を、何を根拠に返すのか | あり | あり | 8 | 主要見出しが複数 |
| /essays/ai-verification-cost-and-learning/ | AI時代の技術検証戦略 ― 何を試し、何を学び、いつ撤退するか | あり | あり | 7 | 主要見出しが複数 |
| /essays/business-value-and-business-architecture/ | AI時代のビジネスアーキテクチャ ― 業務価値から企業の仕組みを再設計する | あり | あり | 19 | 主要見出しが複数 |
| /essays/from-ai-efficiency-to-value/ | AIで生まれた時間を、何へ配分するか | あり | あり | 8 | 主要見出しが複数 |
| /essays/human-ai-collaborative-review/ | 人間とAIのレビューを、受入条件から設計する | あり | あり | 5 | 主要見出しが複数 |
| /essays/it-strategy-and-not-building/ | AIで作れる時代に、保守できる範囲を設計する ― 作る・使う・作らないの判断 | あり | あり | 9 | 主要見出しが複数 |
| /essays/legacy-change-and-retirement/ | レガシーシステムは、変えやすくしながら終わらせる | あり | あり | 10 | 主要見出しが複数 |
| /essays/organization-design/ | AI時代の組織設計 | あり | なし | 0 | 入口・検索・404・診断ページ・互換リダイレクト |
| /essays/strategy-and-design/ | AI時代のIT戦略 | あり | なし | 0 | 入口・検索・404・診断ページ・互換リダイレクト |
| /essays/system-design/ | AI時代のシステム設計 | あり | なし | 0 | 入口・検索・404・診断ページ・互換リダイレクト |
| /essays/work-and-ai/ | AI時代の業務設計・業務改革 | あり | なし | 0 | 入口・検索・404・診断ページ・互換リダイレクト |
| /foundations/ai-business-design/evaluating-business-efficiency/ | AIで速く作れても、仕事は速く終わらない | あり | あり | 9 | 主要見出しが複数 |
| /garden-notes/ | Garden Notes | あり | あり | 4 | 主要見出しが複数 |
| /sitemap/ | サイトマップ | あり | なし | 0 | 入口・検索・404・診断ページ・互換リダイレクト |
| /tools/client-id/ | ブラウザ識別IDの確認 | なし | なし | 0 | 入口・検索・404・診断ページ・互換リダイレクト |
