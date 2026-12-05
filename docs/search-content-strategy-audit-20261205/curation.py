from pathlib import Path
import json
rows=[]
def add(prefix,table):
 for line in table.strip('\r\n').splitlines():
  key,q,terms=line.split('\t');rows.append({'route':'/'+prefix+key+'/' if prefix+key else '/', 'question':q,'terms':terms.split('｜')})
add('', '''\
architecture/change-and-reevaluation	AIシステムの観測からSLO・変更の再評価・復旧をどうつなぐか。	LLMOps 変更管理｜生成AI SLO｜AIシステム ロールバック
architecture/cost-latency-routing	品質・費用・遅延・リスクからAIの処理経路をどう選ぶか。	LLM モデルルーティング｜モデル選択 コスト｜AI レイテンシ
architecture/prompts-as-interfaces	複数AIの成果物・根拠・状態を、契約としてどう受け渡すか。	マルチエージェント インターフェース｜AI ハンドオフ｜プロンプト 出力契約
architecture/reference-architecture	AI・検証・承認・実行を分けた業務システムをどう構成するか。	生成AI 参照アーキテクチャ｜AI システム設計｜AI 承認 実行
architecture/requirements-to-system-method	業務要求を機能・品質条件・技術方式へどう具体化するか。	業務要求 システム方式設計｜要件定義 アーキテクチャ｜PoC 方式選定
architecture/security-threat-modeling	生成AIの入力・権限・出力境界をどう脅威分析するか。	生成AI 脅威モデリング｜プロンプトインジェクション 対策｜RAG セキュリティ
consider-placeholder	placeholder	placeholder
''')
rows=[r for r in rows if 'placeholder' not in r['route']]
add('', '''\
essays/from-ai-efficiency-to-value	AIが削減した時間を、誰がどんな価値へ再配分するか。	AI 業務効率化 価値｜AI 削減時間 再配分｜AI 生産性 KPI
essays/it-strategy-and-not-building	AIで作れる範囲と保守できる範囲を区別し、何を内製・委任・見送るか。	AI システム 保守性｜内製 既製品 比較｜作らない 設計判断
essays/legacy-change-and-retirement	停止まで変更要求が続くレガシーを、どう変えやすくし役割を移すか。	レガシーシステム 保守｜レガシーモダナイゼーション｜システム 廃止 移行
essays/rethink-work-before-ai	AI導入前に業務の必要性・順序・責任をどう見直すか。	ECRS 業務改善｜AI 導入前 業務見直し｜業務改革 自動化
essays/trust-in-ai-generated-content	生成主体よりも理解・検証・レビューから文章の信頼をどう判断するか。	AI生成コンテンツ 信頼性｜生成AI レビュー｜AI文章 根拠確認
evaluation-hitl/code-evaluation-acceptance	コード生成候補を、検証と責任者の採否判断へどう接続するか。	コード生成AI 評価｜AIコード レビュー｜AIコード 採用基準
evaluation-hitl/qa-evaluation	QAの成功条件から評価データ・指標・回帰評価をどう設計するか。	RAG 評価 指標｜生成AI 評価データ｜LLM 回帰テスト
evaluation-hitl/responsibility-and-hitl	AIの生成・採用・承認・実行の責任と人間の介入点をどう分けるか。	Human in the Loop｜HITL 設計｜生成AI 責任分界
foundations/answer-scope	AIの回答可能範囲を定義し、拒否・移管の誤りをどう評価するか。	AI 回答範囲 設計｜RAG 回答拒否｜選択的予測
foundations/applicability-and-delegation	価値・誤りの影響・検証可能性からAIの委任範囲をどう決めるか。	生成AI 適用判断｜AI 委任範囲｜AI 自動化 リスク
foundations/attention-information-flow	Attentionの集約計算と計算量・メモリ転送の関係をどう導くか。	Attention 計算量｜Self Attention QKV｜FlashAttention 原理
foundations/compute-optimal-scaling	学習計算予算をモデル規模とデータ量へどう配分するか。	LLM スケーリング則｜Chinchilla 則｜モデル 学習トークン数
foundations/conditional-probability	自己回帰の条件付き確率と生成設定は出力分布をどう変えるか。	生成AI 条件付き確率｜Temperature 数理｜top-p top-k 違い
foundations/diffusion-language-models	拡散言語モデルのマスク復元・学習・並列生成はどう成立するか。	拡散言語モデル 原理｜Diffusion Language Model｜マスク復元 ELBO
foundations/guardrail-models	誘導・生成制約・検証・認可を数理的にどう区別するか。	生成AI ガードレール｜ガードレール 数理｜出力検証 健全性 完全性
foundations/hallucination-mechanisms	もっともらしい生成と事実性が異なる理由と失敗箇所は何か。	ハルシネーション 原因｜LLM 最尤学習 事実性｜RAG 誤答 原因
foundations/in-context-learning	重みを更新せず例示で振る舞いが変わる現象をどう説明するか。	文脈内学習｜In-Context Learning 原理｜Few-shot ベイズ
foundations/language-model-loss	負の対数尤度・交差エントロピー・KLからLLMの学習をどう導くか。	LLM 損失関数｜交差エントロピー 言語モデル｜softmax 勾配
foundations/layered-hallucination-controls	誤生成を業務影響へ流さないため、検索・検証・拒否をどう重ねるか。	ハルシネーション 対策 設計｜RAG 多層防御｜生成AI 誤答 制御
foundations/mechanistic-interpretability	内部活性化の観測・SAE・介入から何を説明できるか。	機構的解釈可能性｜Mechanistic Interpretability｜SAE 活性化パッチング
foundations/mixture-of-experts	MoEはExpert選択で何の計算を減らし、何の費用を残すか。	MoE 原理｜Mixture of Experts ルーティング｜活性パラメータ 通信
foundations/neural-symbolic-proof	LLMの証明候補生成と形式的な検査の保証をどう分けるか。	神経記号推論｜LLM 形式的検証｜証明生成 SAT
foundations/policy-gradient-learning	報酬から方策勾配・PPOによる更新をどう導くか。	方策勾配 導出｜REINFORCE PPO｜強化学習 LLM
foundations/preference-learning-dpo	回答の比較からRLHFとDPOの目的関数をどう導くか。	DPO 損失関数｜RLHF DPO 違い｜選好学習 Bradley Terry
foundations/speculative-decoding	投機的復号はどう分布を保ち、どの条件で高速化するか。	Speculative Decoding 原理｜投機的復号 分布保存｜Draft Target 受理確率
foundations/state-space-sequence-models	SSMの状態更新を再帰・畳み込み・並列走査としてどう読むか。	状態空間モデル SSM｜Mamba 原理｜S4 Attention 比較
foundations/test-time-compute-allocation	生成候補・探索・検証へ推論時の計算予算をどう配分するか。	Test Time Compute｜推論時計算 予算｜Best of N 検証
foundations/transformer-computational-limits	層数・精度・文脈窓・中間生成の仮定で計算能力はどう変わるか。	Transformer 理論的限界｜Transformer 計算能力｜文脈窓 計算可能性
foundations/verifiable-reward-reasoning	検証可能な報酬とGRPOは推論学習の何を変え、何を保証しないか。	RLVR GRPO｜検証可能な報酬｜LLM 推論 強化学習
knowledge-context/context-before-model-performance	実務の調査対象へアクセスできる情報環境からAIをどう選ぶか。	コンテキストエンジニアリング｜AI 使い分け 情報環境｜ChatGPT GitHub Copilot 比較
knowledge-context/human-and-ai-documentation	知識の正本を一つに保ち、人とAI向けの表示・取得単位をどう分けるか。	AI ナレッジ管理｜人間 AI ドキュメント｜Single Source of Truth
knowledge-context/prompt-failure-modes	プロンプトの失敗を情報不足・競合・検証不足へどう分解するか。	プロンプト設計 失敗｜コンテキスト 不足｜プロンプト アブレーション
knowledge-context/prompt-structure	指示・知識・根拠を分け、実行時プロンプトと出力契約をどう構成するか。	業務 プロンプト設計｜コンテキストエンジニアリング 設計｜プロンプト 出力契約
knowledge-context/qa-behavior-constraints	QAの回答・停止・移管規則を知識と実行制御へどう反映するか。	AIチャットボット 回答制御｜RAG 行動制約｜AI エスカレーション
knowledge-context/qa-operations	QAの検索・回答・拒否・知識更新・改善責任をどう運用するか。	RAG 運用設計｜AIチャットボット 運用｜ナレッジ 更新管理
practices/adoption-governance	役割・教育・例外対応・継続評価をAIの業務定着へどうつなぐか。	生成AI 業務定着｜AI 人材育成 役割分担｜AI 導入 ガバナンス
software-engineering/code-generation-models	コード生成をモデル・情報取得・ツール・検証へどう分解するか。	コード生成AI 仕組み｜AIコーディングエージェント｜Repository Context
software-engineering/code-maintenance-context	既存コードとテストがAI保守を支える条件と限界は何か。	AI レガシーコード 保守｜コード 影響分析 AI｜AI 保守 検証
software-engineering/development-workflow	AIの成果物を検証・承認ゲートで開発工程へどう組み込むか。	AI駆動開発 工程｜生成AI ソフトウェア工学｜AI開発 品質ゲート
software-engineering/multi-ai-orchestration	単一AIを基準に、複数AIの配置・受渡し・停止条件をどう設計するか。	マルチエージェント 設計｜AI オーケストレーション｜複数AI ワークフロー
''')
add('', '''\
	著者の専門領域・代表事例・キャリアへどの順序で到達できるか。	立林裕太朗 技術ポートフォリオ｜ソフトウェア開発 保守 AI
about	Rosariumは何を目的とし、専門領域と事例をどう結び付けるか。	Rosarium 技術ポートフォリオ｜Rosariumとは
ai	AIを支える確率・学習・計算・理論のどこから学ぶか。	生成AI 数理 原理｜LLM 数学 学習
cases	実務・個人開発・仮想設計の違いと、設計判断をどこで確認するか。	システム設計 事例｜生成AI 実務事例｜個人開発 設計
career	著者はどんな既存システムの調査・設計・検証経験を持つか。	立林裕太朗 エンジニア｜ソフトウェア 保守 要件定義｜AI 業務適用
planning	価値と保守責任から、何を・なぜ・どこまで作るか。	IT戦略 システム企画｜IT投資 内製 判断
system-design	要求を方式・構成・品質保証へどう具体化するか。	システム方式設計｜生成AI システム設計｜ソフトウェアアーキテクチャ
dx	業務・組織・教育・運用をどう変革し定着させるか。	生成AI DX 業務改革｜AI 組織設計 定着
garden-notes	どの公開内容がいつ追加・改訂されたか。	Rosarium 更新履歴
sitemap	専門領域・事例・参照資料のどこへ進めばよいか。	Rosarium サイトマップ
reference	用語・数式・指標・責任状態のどこで定義を参照するか。	IT 用語 数式｜AI 数学 用語集
reference/glossary	技術用語の意味と別名を項目単位でどう参照するか。	IT 基本用語集｜AI 用語辞典｜ソフトウェア 技術用語
reference/mathematical-reference	数式・記号の定義と成立条件は何か。	生成AI 数式 記号｜確率 数学 記号集
reference/evaluation-metrics	評価指標の算式・分母・解釈条件は何か。	AI 評価指標 定義｜Precision Recall｜RAG 評価 指標 定義
reference/responsibility-state-model	判断・承認・実行・検証の責任と状態をどう定義するか。	AI 責任境界 状態モデル｜Verification Validation｜AI 承認 状態遷移
cases/specification-debt-review	現在の実装を基準に、分散した仕様書をどう照合し修正したか。	仕様書 実装 不整合｜仕様書 更新 AI｜GitHub Copilot 仕様書 レビュー
cases/ai-technical-investigation	複数ソフトウェアにまたがる障害を、AI支援と人間の検証でどう追跡したか。	生成AI 障害調査｜メモリリーク 原因調査｜クラッシュ 複数システム
cases/asset-management-app-a-architecture	個人資産管理を低コスト・低保守負担でどうWebアプリ化したか。	個人資産管理 Webアプリ 設計｜個人開発 低コスト 保守｜生成AI 開発管理
cases/customer-support-ai-dx	顧客QAの適用条件を制御するRAG管理システムをどう設計・PoC評価したか。	RAG 顧客サポート 事例｜RAG メタデータ 設計｜生成AI PoC 品質評価
cases/three-ai-maintenance	複数AIと人間の役割を分け、既存製品の変更・仕様照合・テストをどう進めたか。	レガシー保守 生成AI 事例｜複数AI 仕様書 レビュー｜暗号方式 変更 保守
foundations/ai-business-design	AI・人間・既存システムの責任を、業務の工程と条件からどう分けるか。	AI 業務設計 責任｜生成AI 委任 設計原則｜Human in the Loop 業務
cases/design-studies/data-migration	改訂が続くRAG文書を節単位へ移す際、切替と差分取込をどう設計するか。	RAG データ移行 設計｜文書 チャンク 移行｜差分更新
cases/design-studies/document-lifecycle	文書の変更箇所だけをレビューし検索へ反映する承認工程をどう設計するか。	RAG 文書 更新承認｜ナレッジ ライフサイクル｜RAG 差分更新
cases/design-studies/inquiry-analysis	問い合わせ履歴から自動化対象と必要機能をどう決めるか。	問い合わせ分析 自動化｜業務要件 定義 事例｜AI導入 対象選定
cases/design-studies/metadata-batch	大量文書の初回登録・差分更新・失敗時の再処理をどう設計するか。	RAG メタデータ バッチ｜RAG 大量文書 登録｜冪等性 再処理
cases/design-studies/qualification-testing	RAGの回答・拒否・引継ぎ・同時利用をどう検証するか。	RAG テスト設計｜AIチャットボット 品質保証｜回答拒否 負荷試験
cases/design-studies/rag-security	顧客向けRAGへ社内情報を渡さない取得・承認の境界をどう設計するか。	RAG アクセス制御｜RAG 情報漏洩 対策｜ナレッジ 公開承認
essays/ai-essence	AIの利用と成果の違いを、業務・知的協働・組織からどう考えるか。	AI活用 成果 業務設計｜AI 導入 組織変革
''')
add('cases/asset-management-app-a-architecture/', '''\
requirements	個人資産管理の時間を減らすため、システム化範囲と制約をどう定めたか。	個人開発 要求定義｜システム化 対象範囲｜保守負担 制約
architecture	Windows実行・ローカル保管・Tailscale接続をどんな要求で選んだか。	個人開発 システム構成｜Tailscale PWA｜Windows Webアプリ
market-data	場中取得を見送り夜間の公表価格取得と失敗時保持をどう設計したか。	株価 自動取得 夜間｜基準価額 取得｜株価取得 エラー処理
cashflow-and-input	銀行APIに依存せず固定額・変動額・通知で収支をどう管理するか。	収支管理 入力設計｜固定費 変動費 月末｜入力忘れ 通知
backup-and-recovery	月末の外付けHDDバックアップと世代管理をどう組み合わせたか。	個人開発 自動バックアップ｜外付けHDD 世代管理｜バックアップ 最新3回
 development-management	人間・ChatGPT・Codexの役割を分け、5日間の開発をどう管理したか。	生成AI 開発管理 委任｜ChatGPT Codex 役割分担｜アジャイル 個人開発
review-and-quality	ZIPによるAIレビューと人間の動作確認をどう品質保証へつなぐか。	AIレビュー ZIP｜個人開発 品質保証｜ステージング 受入評価
'''.replace('\n development','\ndevelopment'))
add('cases/ai-technical-investigation/', '''\
background	対象ソフトウェアの関係・障害の発生経緯・担当範囲をどう整理したか。	障害調査 システム関係｜技術調査 担当範囲
investigation-scope	初期調査の仮説と対象をどう限定したか。	障害調査 範囲設定｜仮説検証 コード調査
investigation-input	AIへ渡す情報の欠落をどう特定し調査指示を直したか。	生成AI 技術調査 指示｜コンテキスト 情報不足
initial-investigation	潜在不具合の修正後も障害が残るとき、仮説をどう更新したか。	障害調査 仮説更新｜コード不具合 修正検証
shared-library-investigation	実行時の例外・呼出し情報から共有ライブラリへ調査をどう移したか。	クラッシュ 共有ライブラリ 調査｜スタックトレース 原因分析
crash-resolution	クラッシュ解消と残存リークをどう切り分け次の調査へ進んだか。	クラッシュ 解消 メモリリーク｜不具合 切り分け
memory-leak-investigation	関連コードと実行結果を照合し残存リークをどう検証したか。	メモリリーク 仮説検証｜生成AI デバッグ
findings-and-evaluation	確認した成果と本人の稼働工数を、未測定の削減効果からどう区別するか。	障害調査 成果評価｜AI活用 工数 評価条件
reusable-method	調査目的・範囲・証拠・判断主体をAIへの指示にどう構造化するか。	AI 技術調査 手順｜障害解析 根拠｜AI 調査指示
''')
add('cases/customer-support-ai-dx/', '''\
executive-summary	顧客サポートの課題と著者の設計・PoC担当範囲は何か。	顧客サポート RAG 課題｜RAG システムアーキテクト
why-ai	業務構造と価値から、AI・人間の機能分担をどう選んだか。	顧客サポート 業務要求｜AI 方式選定
responsibility-boundary	対話・候補提示と適用可否・採否の判断をどう分けたか。	顧客サポート AI 人間 役割分担｜HITL 事例
poc-evaluation	初期RAG方式の評価条件とPoCの回答正答率をどう確認したか。	RAG PoC 評価｜回答正答率 評価条件
human-handoff	AIから人間へ、対応履歴・環境・根拠をどう引き継ぐか。	AIチャットボット 有人引継ぎ｜エスカレーション 設計
customer-experience	専門知識を要求せず自己解決と有人支援へつなぐ対話をどう設計したか。	顧客体験 AIチャットボット｜自己解決 有人対応
poc-effect-evaluation	似ているが適用条件の違う根拠取得を、PoCの誤答原因としてどう特定したか。	RAG 検索精度 メタデータ｜RAG 誤答 原因分析
knowledge-design	既存情報とRAG管理と顧客QAの責務・データフローをどう分けたか。	RAG 管理システム アーキテクチャ｜RAG ナレッジ管理
stopping-conditions	製品・節の適用条件を生成AI候補と担当者の承認でどう管理したか。	RAG メタデータ 管理｜適用条件 フィルタリング｜生成AI 文書分類 承認
poc-metadata-improvement	検索対象制御の導入後、PoCの改善と残存する拒否ケースをどう評価したか。	RAG PoC 改善 評価｜RAG メタデータ 効果｜回答拒否
 design-principles	検索対象の適格性と回答許可をどう分けるべきか。	RAG 検索対象制御｜RAG 回答許可 設計判断
'''.replace('\n design','\ndesign'))
add('cases/three-ai-maintenance/', '''\
cryptography-and-failure-modes	既存製品の暗号方式変更で、失敗時の挙動をどう特定したか。	暗号方式 変更 異常系｜レガシー 互換性
structuring-failure-handling	利用頻度・安全性・変更範囲から、異常系の実装範囲をどう限定したか。	異常系設計 安全停止｜保守 範囲制御
implementation-design	AIのコード探索と人間の確認から、変更箇所と責任境界をどう絞ったか。	生成AI コード調査｜変更影響分析｜暗号処理 責務分担
reviewable-specifications	分散した議論・コード調査を、現行仕様と変更後仕様へどう整理したか。	AI 仕様書 作成 レビュー｜現行仕様 変更仕様
sharing-current-specifications	Excel仕様書とコードを照合し、確認した事実を複数AIへどう渡したか。	GitHub Copilot 仕様書 照合｜AI コンテキスト 共有
code-generation-and-unit-tests	全体仕様を共有し、限定したコード変更と単体テストをどう進めたか。	生成AI 単体テスト 保守｜コード生成 既存仕様
results-and-reflections	内製化で得た結果と、AI保守手法の適用条件をどう整理するか。	レガシー保守 内製化｜AI保守 成果 適用条件
''')
add('foundations/ai-business-design/', '''\
delegation-and-responsibility	AIに作業を委任した後も残る判断・承認・最終責任をどう割り当てるか。	AI 業務委任 責任｜AI 判断 承認
 evaluating-business-efficiency	AIの分析だけ速くなっても、人間の確認工程まで含めた効率はどう変わるか。	AI 業務効率 総工数｜AI レビュー ボトルネック
asking-versus-delegating	AIへ質問する行為と、実際の業務を任せる設計の違いは何か。	生成AI 業務委任｜AI 質問 業務設計
explainable-delegation	採用理由を説明できない仕事をどこで止め、人へ戻すか。	AI 委任条件 説明責任｜AI エスカレーション
human-judgment-capability	難しい判断が人間へ残るとき、何を判断能力として備えるか。	AI時代 人間 判断力｜Human in the Loop 能力
'''.replace('\n evaluating','\nevaluating'))
add('essays/', '''\
ai-operation-management-improvement	AIの操作・運用・改善を区別し、成果を生む仕事へどう組み込むか。	AI 活用 成果 運用｜AI 業務改善
ai-intellectual-collaboration	作業実行だけでなく、異論や仮説修正を伴うAIとの協働をどう扱うか。	AI 知的協働｜AI 思考支援 検証
ai-case-sharing-and-judgment	事例紹介を再利用できる判断知識へどう変えるか。	AI活用 事例共有｜AI ナレッジ 横展開
ai-verification-cost-and-learning	AIの確認・修正を含む総工数と、学習の機会費用をどう判断するか。	生成AI 検証コスト｜AI導入 総工数｜AI 学習 機会費用
ai-adoption-success-and-value	AI導入の利用実績と業務・事業の成果をどう区別し評価するか。	生成AI 導入 成功基準｜AI 効果測定 価値
ai-capability-and-organization	AIの技術性能と組織の活用成果が一致しない条件をどう考えるか。	AI 活用能力 組織設計｜AI 技術更新 運用負担
''')
Path('docs/search-content-strategy-audit-20261205/editorial-decisions.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
print('Explicit questions and keyword hypotheses:',len(rows))
