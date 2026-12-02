---
title: 基本用語集
summary: "IT・情報科学・経営戦略・AI・数理の基本用語を、定義と適用条件から確認する参照資料。日本語名・英語名・略語を使って、必要な概念を検索できる。"
layer: reference
kind: principle
section: foundations
status: stable
last_updated: "2026-12-02"
order: 10
tags: [用語, AI Design]
updated_at: "2026-09-22"
published_at: "2026-09-23"
publication_date_basis: fallback
---

<!-- reference-category: computer-science -->

<!-- reference-structure: introduction -->

## 基本用語集

このページは、IT・情報科学・経営戦略・AI・数理を学び、専門記事を読む際の前提となる用語を確認するための参照資料である。各項目では定義を簡潔に示し、詳しい理論や設計方法は専門記事で扱う。英語名・略称も併記し、同じ語が複数の分野で使われる場合は文脈を区別する。数式と記号の一覧は[数式・記号集](/reference/mathematical-reference/)を参照。

<!-- reference-category: gen-ai -->

### モデルと実行構造

|用語|意味|
|---|---|
|<!-- reference-category: ai-ml; tags: gen-ai -->AI（人工知能）|分類・予測・生成・推薦などを行うモデルや機能の総称。対象となる機能を指定して用いる|
|<!-- reference-category: gen-ai -->大規模言語モデル（LLM）|多数のパラメータを持つ言語モデル。自己回帰型では文脈を条件にトークン系列の分布を扱うが、全方式が同じ確率分解や生成順序を使うわけではない|
|<!-- reference-category: ai-ml; tags: gen-ai -->AIシステム|モデルに加え、入力、知識、検索、ツール、検証、承認、実行、監視を含む仕組み|
|<!-- reference-category: gen-ai -->エージェント（Agent）|目標と状態に応じて、モデルの出力をツール実行や次の処理へ結び付ける構成。自律性と権限の範囲は個別に定める|
|<!-- reference-category: software -->ワークフロー（Workflow）|タスク、担当、入出力、状態遷移、停止・例外処理を定義した工程|
|<!-- reference-category: gen-ai -->オーケストレーター（Orchestrator）|タスクの割当て、受け渡し、再試行、停止、結果の統合を制御する要素|
|<!-- reference-category: gen-ai -->ツール（Tool）|検索・計算・更新など、モデル外部の機能へ接続するインターフェース|
|<!-- reference-category: project -->成果物（Artifact）|人間・AI・既存システムが工程間で受け渡す出力や資料|
|<!-- reference-category: governance; tags: gen-ai -->来歴（Provenance）|入力、根拠、作成主体、版、時刻、処理履歴など、成果物の由来を追跡する情報|

<!-- reference-category: gen-ai -->

<!-- reference-structure: note; into: 根拠（Evidence） -->

### 情報と根拠

|用語|意味|
|---|---|
|<!-- reference-category: gen-ai -->入力（Input）|処理へ渡すデータや要求。利用者の指示、対象データ、観測値等が含まれる。どの処理の入力か、形式・範囲・由来を定める。|
|<!-- reference-category: gen-ai -->指示（Instruction）|タスク、役割、制約、要求する出力を伝える情報|
|<!-- reference-category: governance; tags: gen-ai -->知識（Knowledge）|判断や実行に利用する事実・概念・規則・経験・技能などのまとまり。本サイトの業務設計では、再利用可能な知識資産として記録・管理した情報と、個人の理解や技能を区別する。|
|<!-- reference-category: quality; tags: governance -->根拠（Evidence）|判断や主張を確かめるために関連付けた資料・観測・結果|
|<!-- reference-category: governance; tags: gen-ai -->正本（Canonical Knowledge）|内容、版、責任主体を管理し、参照の基準とする情報|
|<!-- reference-category: algorithms; tags: gen-ai -->検索（Retrieval）|問い等に関連する資料を探す処理。取得した資料をモデルの入力へ組み込む処理とは区別する|
|<!-- reference-category: gen-ai -->検索拡張生成（RAG）|検索した資料を生成の条件へ加える構成。検索結果の妥当性と、生成が根拠に従うかは別に確認する|

知識資産が存在することと、今回の入力として参照できることは異なる。検索された資料も、取得しただけで正しい根拠と確定するわけではない。

<!-- reference-category: quality -->

<!-- reference-structure: note; into: 検証（Verification） -->

### 検証と制御

|用語|意味|
|---|---|
|<!-- reference-category: quality; tags: governance -->検証（Verification）|指定した仕様・規則・期待結果への適合を確かめること|
|<!-- reference-category: quality -->妥当性確認（Validation）|想定した利用目的や用途を満たすかを確かめること|
|<!-- reference-category: governance -->承認（Approval）|権限者が指定した対象・版・条件で採用や実行を許可する行為|
|<!-- reference-category: quality -->ガードレール（Guardrail）|入力・生成・検査・実行などの段階に設ける制約や制御|
|<!-- reference-category: quality -->人間参加型の制御（Human in the Loop; HITL）|条件に応じて人間へ判断・承認・例外処理を戻す構成|
|<!-- reference-category: operations; tags: quality -->ロールバック（Rollback; 切戻し; 切り戻し）|実行後の変更を以前の状態へ戻す処理。戻せる範囲と残る影響を定める|

VerificationとValidationは[NASA Systems Engineering Handbookの定義](https://www.nasa.gov/reference/2-0-fundamentals-of-systems-engineering/)に沿ったシステム工学の意味を基本とする。一方、JSON Schema等の「validation」は形式への適合検査を指す用法であり、業務目的への妥当性確認まで含まない。記事を読む際は、何を対象に何を確認したかを併せて読む。役割と状態の定義は[責任境界・状態モデル](/reference/responsibility-state-model/)にまとめる。

<span id="ai-math-terms"></span>

<!-- reference-category: gen-ai -->

<!-- reference-structure: navigation -->

## AI・数理の共通用語

- <a href="#math-probability" data-reference-page>数学・確率・統計</a>
- <a href="#math-information" data-reference-page>情報理論</a>
- <a href="#math-learning" data-reference-page>機械学習</a>
- <a href="#math-language" data-reference-page>言語モデル</a>
- <a href="#math-reinforcement" data-reference-page>強化学習・選好学習</a>
- <a href="#math-inference" data-reference-page>推論・探索</a>
- <a href="#math-structure" data-reference-page>モデル構造</a>
- <a href="#math-resources" data-reference-page>計算資源・最適化</a>

<span id="math-probability"></span>

<!-- reference-category: statistics -->

### 数学・確率・統計

<span id="scalar-vector-matrix"></span>

<!-- reference-category: mathematics; tags: statistics -->

#### スカラー・ベクトル・行列（Scalar, Vector, Matrix）

スカラーは一つの数、ベクトルは成分を並べた量、行列は二つの添字で成分を指定する量。実数の$d$次元ベクトルは$\boldsymbol{x}\in\mathbb R^d$、$m$行$d$列の行列は$A\in\mathbb R^{m\times d}$と表す。このとき$A\boldsymbol{x}\in\mathbb R^m$である。

<span id="domain-codomain"></span>

<!-- reference-category: mathematics; tags: statistics -->

#### 定義域と終域（Domain, Codomain）

関数$f:\mathcal X\to\mathcal Y$で、入力を取る集合$\mathcal X$が定義域、出力が属すると指定した集合$\mathcal Y$が終域。実際に得られる値の集合$f(\mathcal X)$は像であり、終域全体と一致するとは限らない。

<span id="empirical-frequency"></span>

<!-- reference-category: statistics -->

#### 観測比率（Empirical Frequency）

指定した評価集合で、事象に該当した件数を対象件数で割った値。分母0では未定義。確率モデルの理論値とは区別し、母集団への推定では抽出方法と標本の依存関係を確認する。

<span id="likelihood"></span>

<!-- reference-category: statistics -->

#### 尤度（Likelihood）

観測データを固定し、そのデータにモデルが与える確率または密度をパラメータの関数として見たもの。パラメータ自身の確率分布とは異なる。対数尤度では、対数を取る値が正であることを確認する。

<span id="random-variable"></span>

<!-- reference-category: statistics -->

#### 確率変数（Random Variable）

結果を値へ対応させる関数。AIの生成結果や採点値を、確率の対象として表す。実際に一度観測した値と、変数そのものを区別する。

<span id="distribution"></span>

<!-- reference-category: statistics -->

#### 確率分布（Probability Distribution）

結果へ確率を割り当てる規則。有限語彙では非負の値の総和が1で、次トークンの選ばれやすさを表す。一回の出力は分布から得る結果であり、分布そのものではない。

<span id="conditional-probability"></span>

<!-- reference-category: statistics -->

#### 条件付き確率（Conditional Probability）

情報を与えた下での確率。事象では$P(A\mid B)=P(A\cap B)/P(B)$（$P(B)>0$）と定める。確率0の事象への条件付けは、この比では定義できない。連続変数の条件付き密度などとは定義を区別する。

<span id="joint-probability"></span>

<!-- reference-category: statistics -->

#### 同時確率（Joint Probability）

複数の事象が同時に起きる確率。二トークン列の確率は、最初の確率と、その後の条件付き確率の積で表せる。独立でなければ周辺確率同士の積にはならない。

<span id="expectation"></span>

<!-- reference-category: statistics -->

#### 期待値（Expectation）

確率で重み付けした平均。有限離散分布では$\mathbb E[f(X)]=\sum_x p(x)f(x)$。生成回答の平均報酬などを表す。標本から計算する平均と区別し、無限集合では絶対可積分性などを確認する。

<span id="variance"></span>

<!-- reference-category: statistics -->

#### 分散（Variance）

平均からのずれの二乗の期待値。方策勾配の推定が回答を生成し直すとどれだけ揺れるかを表す。値自体の大きさやモデルの正確さとは異なる。有限の二次モーメントを必要とする。

<span id="independence"></span>

<!-- reference-category: statistics -->

#### 独立性（Independence）

一方を知っても他方の分布が変わらない関係。二変数では同時分布が周辺分布の積へ分かれる。AIの候補や検証器が同じ根拠を共有する場合、独立と決め付けない。

<span id="iid"></span>

<!-- reference-category: statistics -->

#### 独立同分布（Independent and Identically Distributed; IID）

標本が互いに独立で、同じ分布に従う条件。複数候補の成功確率を積で扱う人工モデルなどに使う。似た候補を複製しても独立な試行にはならない。

<span id="support"></span>

<!-- reference-category: statistics -->

#### 支持集合（Support）

本サイトの有限離散モデルでは、確率が正である値の集合。確率比や対数を使う前に分母と支持集合を確かめる。連続分布の位相的な支持の定義とは区別する。

<span id="maximum-likelihood"></span>

<!-- reference-category: statistics -->

#### 最尤推定（Maximum Likelihood Estimation; MLE）

観測データを生じやすくするパラメータを選ぶ推定。言語モデルでは訓練トークンの対数確率を高くする。データの事実性や未見データへの最適性は、それだけでは保証しない。

基礎資料：[確率の定義](https://d2l.ai/chapter_preliminaries/probability.html)。著者公開教材 Probability and Statistics。有限離散モデルの定義を確認。

<span id="bayesian-inference"></span>

<!-- reference-category: statistics -->

#### ベイズ推論（Bayesian Inference）

観測の尤度と事前分布から事後分布を求める方法。観測の周辺確率が正であることが必要。ICLのベイズ的な説明モデルと、モデル内部で明示的なベイズ推論を実行する実装は区別する。

<span id="latent-variable"></span>

<!-- reference-category: statistics -->

#### 潜在変数（Latent Variable）

直接観測せず、推定または周辺化する変数。ICLの潜在タスクや拡散の中間系列など、対象ごとに定義域を明示する。内部に同名の実装変数があるとは限らない。

<span id="markov-chain"></span>

<!-- reference-category: statistics -->

#### マルコフ連鎖（Markov Chain）

次の状態の分布が、現在の状態を条件にすると、それ以前の履歴に依存しない確率過程。離散拡散の遷移を記述する。系列の全トークンが無条件に独立という意味ではない。

<span id="transition-probability"></span>

<!-- reference-category: statistics -->

#### 遷移確率（Transition Probability）

ある状態から次の状態へ移る条件付き確率。有限状態の遷移行列は非負で、行を出発状態とする規約なら各行和を1にする。行列の向きを明記する。

<span id="convolution"></span>

<!-- reference-category: mathematics; tags: statistics -->

#### 畳み込み（Convolution）

位置差に応じた核を各入力へ掛けて足す演算。LTIのゼロ初期状態SSMは因果畳み込みに展開できるが、入力依存の状態更新は一般に同じ固定核を持たない。

関連資料：[原著論文](https://arxiv.org/html/2107.03006v3)。

<span id="math-information"></span>

<!-- reference-category: statistics -->

### 情報理論

<span id="entropy"></span>

<!-- reference-category: statistics -->

#### エントロピー（Entropy）

分布自身の不確実性。有限分布では$H(p)=-\sum_{i:p_i>0}p_i\log p_i$で、$0\log0=0$とする。自然対数なら単位はナット、底2ならビット。文章の事実性の尺度とは異なる。

<span id="cross-entropy"></span>

<!-- reference-category: statistics -->

#### 交差エントロピー（Cross-Entropy）

目標分布$p$に従った結果へ、予測分布$q$が与える負の対数確率の平均。$H(p,q)=-\sum_{i:p_i>0}p_i\log q_i$。$p_i>0,q_i=0$なら$+\infty$となる。目標自身のエントロピーとは異なる。

<span id="kl-divergence"></span>

<!-- reference-category: statistics -->

#### KLダイバージェンス（Kullback–Leibler Divergence; KL）

同じ集合上の二分布の向き付きの差。$D_{\rm KL}(p\Vert q)=\sum_{i:p_i>0}p_i\log(p_i/q_i)$。非負だが対称な距離ではない。$p_i>0,q_i=0$なら$+\infty$となる。

基礎資料：[情報量と学習損失](https://d2l.ai/chapter_linear-classification/softmax-regression.html)。著者公開教材。対数の底と支持集合の条件は、上の定義に従う。

<span id="math-learning"></span>

<!-- reference-category: ai-ml -->

### 機械学習

<span id="parameter"></span>

<!-- reference-category: ai-ml -->

#### パラメータ（Parameter）

モデルを定める数値。学習で更新する重みやバイアスなどがある。学習率や層数のように学習設定として与えるハイパーパラメータと区別する。

<span id="weight"></span>

<!-- reference-category: ai-ml -->

#### 重み（Weight）

入力や内部表現へ掛ける学習対象の係数。Attentionの一時的な参照重みと、モデルに保存する重みは別の文脈である。パラメータ数を、そのまま知識の件数とはみなさない。

<span id="loss"></span>

<!-- reference-category: ai-ml -->

#### 損失関数（Loss Function）

予測と目標のずれを数値化し、小さくする学習目的を作る関数。トークンの負の対数尤度などがある。大きくしたい報酬とは向きが異なり、損失の低下が実用能力の改善を保証するとは限らない。

<span id="gradient"></span>

<!-- reference-category: mathematics; tags: statistics -->

#### 勾配（Gradient）

各パラメータに対する微分を並べたベクトル。損失や期待報酬の局所的な変化率を表す。微分可能性を確認し、有限標本の推定値と真の勾配を区別する。

<span id="gradient-descent"></span>

<!-- reference-category: ai-ml -->

#### 勾配降下法（Gradient Descent）

損失の勾配と逆の方向へ小さく更新する最適化法。学習率が更新幅を決める。非凸なニューラルモデルの大域最適到達は一般には保証しない。

<span id="backpropagation"></span>

<!-- reference-category: ai-ml -->

#### 逆伝播（Backpropagation）

計算グラフの出力から入力側へ連鎖律を適用して微分を計算する手順。重みを更新する最適化器とは別で、勾配を求める計算である。

<span id="supervised-learning"></span>

<!-- reference-category: ai-ml -->

#### 教師あり学習（Supervised Learning）

入力と教師情報の組から予測を学ぶ枠組み。回答例や比較ラベルなどが教師となる。教師あり微調整SFTと、教師情報のある学習全般は同一の範囲ではない。

<span id="pretraining"></span>

<!-- reference-category: ai-ml -->

#### 事前学習（Pretraining）

大量のデータで基礎となる表現や予測能力を学ぶ工程。自己回帰型では次トークン予測が代表例である。全方式が同じ目的を使うとは限らない。

<span id="post-training"></span>

<!-- reference-category: ai-ml -->

#### 事後学習（Post-training）

事前学習後に、指示回答例、選好、報酬などでモデルを調整する工程の総称。生成時に重みを固定して回答する推論とは別の処理である。

<span id="regularization"></span>

<!-- reference-category: ai-ml -->

#### 正則化（Regularization）

望ましい性質へ学習を誘導する罰則や制約。KL正則化では基準からの分布のずれを罰する。ソフトな罰則を、必ず守られる厳密な上限制約と同一視しない。

<span id="generalization"></span>

<!-- reference-category: ai-ml -->

#### 汎化（Generalization）

学習に使わなかった標本や条件でも学習結果が役立つこと。同じ分布の評価と分布外への評価を分ける。訓練報酬の改善だけでは汎化を確認したことにならない。

基礎資料：[学習の基礎](https://d2l.ai/chapter_multilayer-perceptrons/backprop.html)。著者公開教材。逆伝播と更新を区別。

<span id="task-distribution"></span>

<!-- reference-category: ai-ml -->

#### タスク分布（Task Distribution）

訓練または評価でどの課題がどれだけ生じるかを表す分布。ICLの適応範囲やメタ学習の外側の期待値を定義する。自然言語の全課題を被覆する保証ではない。

<span id="meta-learning"></span>

<!-- reference-category: ai-ml -->

#### メタ学習（Meta-learning）

複数のタスクから、新しい課題に適応しやすい規則・表現・初期値などを得る枠組み。外側のパラメータ学習と、利用時の文脈適応を区別する。

<span id="inductive-bias"></span>

<!-- reference-category: ai-ml -->

#### 帰納バイアス（Inductive Bias）

有限の観測に適合する複数の規則の中で、構造・学習分布・アルゴリズムによって特定の規則が選ばれやすい傾向。単なる偏見という意味ではなく、一般化の前提に関わる。

関連資料：[原著論文](https://arxiv.org/html/2208.01066v3)。

<span id="math-language"></span>

<!-- reference-category: gen-ai; tags: ai-ml -->

### 言語モデル

<span id="token"></span>

<!-- reference-category: gen-ai -->

#### トークン（Token）

モデルが入出力を扱う離散的な処理単位。単語、部分語、文字やバイト列などに対応し得る。トークン数と日本語の文字数は一致しない。

<span id="tokenization"></span>

<!-- reference-category: gen-ai; tags: ai-ml -->

#### トークン化（Tokenization）

文字列を語彙内のトークンIDの列へ変換する工程。言語モデルの入力形式と系列長を決める。具体的な分割は採用方式と語彙に依存する。

<span id="embedding"></span>

<!-- reference-category: gen-ai -->

#### 埋め込み（Embedding）

離散的なトークンなどを数値ベクトルへ対応させる表現。モデル内部の計算の出発点となる。文脈で変わった中間表現と、入力の埋め込み表だけを同一視しない。

<span id="logit"></span>

<!-- reference-category: gen-ai -->

#### ロジット（Logit）

本サイトの多クラス生成では、Softmax前の実数スコア。確率と違って負でもよい。二値統計でいう対数オッズlog(p/(1−p))と、モデル出力スコアという用法を区別する。

<span id="softmax"></span>

<!-- reference-category: gen-ai -->

#### ソフトマックス（Softmax）

有限の実数スコア$z_i$を$\exp(z_i)/\sum_j\exp(z_j)$へ変換する正規化関数。次トークン分布やAttentionの集約重みを作る。候補集合は空でなく、マスク後も少なくとも一つ有効な候補が必要である。

<span id="temperature"></span>

<!-- reference-category: gen-ai -->

#### 温度（Temperature）

ロジットを正の温度$\tau$で割り、候補間の確率比を調整する設定。既存記事では$T$を使う場合もある。学習済みパラメータは変えない。温度0はこの式では未定義で、製品の0設定とは区別する。

<span id="autoregression"></span>

<!-- reference-category: gen-ai -->

#### 自己回帰（Autoregression）

既に得たトークンを条件に次のトークンを予測する方式。系列確率を条件付き確率の積で表す。確率の分解そのものと、どのアルゴリズムで生成するかは区別する。

基礎資料：[Transformerの構造](https://arxiv.org/html/1706.03762v7)。Vaswani et al., NeurIPS 2017, §3.2–3.5。用語は本サイトの説明へ一般化した。

<span id="context"></span>

<!-- reference-category: gen-ai -->

#### コンテキスト（Context）

一回の処理でモデルが実際に参照する入力情報。指示・例・生成済み文字列などを含む。保存された全履歴や全学習データと同一ではない。

<span id="in-context-learning"></span>

<!-- reference-category: gen-ai -->

#### 文脈内学習（In-Context Learning, ICL）

推論時の例などに応じ、重みを更新せずに課題への振る舞いが変わる現象。条件付けとしての記述、ベイズ的解釈、特定回路の仮説を区別する。

<span id="zero-shot"></span>

<!-- reference-category: gen-ai -->

#### 例なし設定（Zero-shot）

入力に解答例を含めないタスク設定。指示や事前学習の知識がないという意味ではない。

<span id="one-shot"></span>

<!-- reference-category: gen-ai -->

#### 一例設定（One-shot）

入力に一つの例示を含む設定。重み更新を一回行うという意味ではない。

<span id="few-shot"></span>

<!-- reference-category: gen-ai -->

#### 少数例設定（Few-shot）

少数の例示を含む入力でタスクへ適応させる設定。例数を増やすだけで正答が保証されるわけではない。

<span id="demonstration"></span>

<!-- reference-category: gen-ai -->

#### 例示（Demonstration）

入力と望ましい出力の組など、解き方や形式を示す情報。評価対象そのものの正解を漏らすこととは区別する。

<span id="non-autoregressive"></span>

<!-- reference-category: gen-ai -->

#### 非自己回帰（Non-Autoregressive）

左から一つずつ確定する生成依存に限定しない方式。複数位置の反復更新を含み得る。全出力位置の無条件独立や高速化を保証する名称ではない。

<span id="diffusion-model"></span>

<!-- reference-category: gen-ai; tags: ai-ml -->

#### 拡散モデル（Diffusion Model）

データを壊す順方向過程を定め、そこから復元する逆過程を学ぶ生成モデルの枠組み。連続ガウス型と離散トークン型を区別する。

<span id="forward-process"></span>

<!-- reference-category: gen-ai -->

#### 順方向過程（Forward Process）

データへノイズを加えて潜在状態へ移す過程。マスク拡散ではトークンをマスク状態へ移す。生成時のニューラルネットの順伝播とは別の用語である。

<span id="reverse-process"></span>

<!-- reference-category: gen-ai -->

#### 逆方向過程（Reverse Process）

ノイズ状態からデータへ戻す確率遷移。順方向行列の逆行列ではなく、未知の内容をモデルなどで推定する。

<span id="denoising"></span>

<!-- reference-category: gen-ai -->

#### ノイズ除去・復元（Denoising）

壊した入力から内容を推定する処理。拡散言語モデルではマスクされたトークンなどを予測する。

<span id="discrete-diffusion"></span>

<!-- reference-category: gen-ai -->

#### 離散拡散（Discrete Diffusion）

有限状態間の確率遷移でデータを壊し復元する方式。語彙番号へ画像用ガウスノイズをそのまま加える意味ではない。

<span id="masked-diffusion"></span>

<!-- reference-category: gen-ai -->

#### マスク拡散（Masked Diffusion）

内容を特別なマスクへ移す離散拡散。吸収型なら一度マスクになると順方向では戻らない。逆側の再マスクアルゴリズムとは区別する。

<span id="noise-schedule"></span>

<!-- reference-category: gen-ai -->

#### ノイズスケジュール（Noise Schedule）

各時点でどの程度ノイズを加えるかの規則。離散マスクでは一段のマスク率と累積生存率を区別する。

<span id="elbo"></span>

<!-- reference-category: gen-ai -->

#### 変分下界（Evidence Lower Bound, ELBO）

補助分布を用いて期待値として表す、対数周辺尤度の下界。支持集合と有限性の条件を要する。生成品質の保証や、潜在経路の全列挙と同義ではない。

<span id="sampling-step"></span>

<!-- reference-category: gen-ai -->

#### 生成更新ステップ（Sampling Step）

拡散などで推論中に状態を一段更新する回数の単位。訓練のパラメータ更新回数とは別である。

<span id="remasking"></span>

<!-- reference-category: gen-ai -->

#### 再マスク（Remasking）

一度提案した位置を未確定へ戻して再検討する生成上の操作。未マスクを固定する逆過程の定理が、そのまま成り立つとは限らない。

関連資料：[原著論文](https://arxiv.org/html/2406.07524v2)。

<span id="math-reinforcement"></span>

<!-- reference-category: ai-ml -->

### 強化学習・選好学習

<span id="mdp"></span>

<!-- reference-category: ai-ml -->

#### マルコフ決定過程（Markov Decision Process; MDP）

状態・行動・遷移・報酬などで逐次意思決定を表すモデル。言語生成では入力と接頭辞を状態にできる。現在の状態と行動で次状態の条件付き分布が定まるという仮定が必要である。

<span id="state"></span>

<!-- reference-category: ai-ml -->

#### 状態（State）

意思決定に必要な現在の情報を表す量。言語モデルのMDPでは入力と生成済みトークンを含める。見えている観測だけでマルコフ性があるとは限らない。

<span id="action"></span>

<!-- reference-category: ai-ml -->

#### 行動（Action）

方策が選ぶ選択肢。トークン単位の言語生成では次トークンで、回答全体を一行動にする人工モデルとは粒度が違う。

<span id="policy"></span>

<!-- reference-category: ai-ml -->

#### 方策（Policy）

状態$s$での行動$a$の条件付き分布$\pi(a\mid s)$。言語モデルは次トークンを行動とする方策を実装できる。方策という規則と、それを計算するモデル全体は異なる。

<span id="trajectory"></span>

<!-- reference-category: ai-ml -->

#### 軌跡（Trajectory）

開始から終了までの状態と行動の列。回答生成全体が一つの軌跡になり、その確率を微分して報酬と更新を結び付ける。

<span id="reward"></span>

<!-- reference-category: ai-ml -->

#### 報酬（Reward）

行動や生成結果への数値評価。正解なら1などと定義する。評価器が誤れば信号も誤り、実用上の価値を自動的に表すものではない。

<span id="return"></span>

<!-- reference-category: ai-ml -->

#### 累積報酬・収益（Return）

将来の報酬の割引和。有限長$H$では$G_t=\sum_{k=t}^{H-1}\gamma^{k-t}R_{k+1}$（$0\le t<H$）。一時点の報酬と区別する。無限時間では収束条件が必要となる。

<span id="discount"></span>

<!-- reference-category: ai-ml -->

#### 割引率（Discount Factor）

先の報酬をどれだけ重く数えるかを決めるγ。有限長なら0≤γ≤1を使い、無限時間の収益の有限性には追加条件が要る。学習される重みではなく目的の設定である。

<span id="value"></span>

<!-- reference-category: ai-ml -->

#### 価値関数（Value Function）

状態sから方策に従ったときの期待累積報酬Vπ(s)。接頭辞からどれだけよい終端評価を見込めるかに対応する。有限時間では残り時間への依存もある。

<span id="action-value"></span>

<!-- reference-category: ai-ml -->

#### 行動価値関数（Action-Value Function）

最初の行動も固定した期待累積報酬Qπ(s,a)。次トークンを指定した後の見込みを表す。行動を平均したVとは条件が異なる。

<span id="advantage"></span>

<!-- reference-category: ai-ml -->

#### 優位性（Advantage）

行動価値と状態価値の差$A^\pi(s,a)=Q^\pi(s,a)-V^\pi(s)$。同じ状態での平均に比べた行動の良さを表す。標本群で正規化した報酬を、この真の差と同一視しない。

<span id="baseline"></span>

<!-- reference-category: ai-ml -->

#### ベースライン（Baseline）

勾配の揺れを抑えるため収益から引く比較基準。状態だけの基準なら期待勾配を変えない条件を示せるが、任意の基準が分散を下げるわけではない。

<span id="policy-gradient"></span>

<!-- reference-category: ai-ml -->

#### 方策勾配（Policy Gradient）

方策パラメータに関する期待報酬の微分。対数確率の勾配と収益を結ぶ。支持集合や微分の交換条件を確認し、報酬を直接微分する処理と区別する。

<span id="importance-sampling"></span>

<!-- reference-category: ai-ml -->

#### 重要度サンプリング（Importance Sampling; IS）

別の分布から得た標本を、目的の分布との確率比で重み付けする方法。旧方策の回答の再利用に使う。被覆条件が必要で、比が大きいと分散が増え得る。

<span id="reinforce"></span>

<!-- reference-category: ai-ml -->

#### REINFORCE（REINFORCE）

生成した軌跡の累積報酬と対数確率の勾配から更新を推定する方法の原著名。報酬しかない場合を扱えるが、有限標本では推定のばらつきがある。

<span id="ppo"></span>

<!-- reference-category: ai-ml -->

#### 近接方策最適化（Proximal Policy Optimization; PPO）

旧方策の標本で代理目的を最適化する方策更新方式。クリップ項は改善方向の利得を飽和させる。全行動の確率比やKLへ厳密な上限を保証する操作ではない。

<span id="grpo"></span>

<!-- reference-category: ai-ml -->

#### グループ相対方策最適化（Group Relative Policy Optimization; GRPO）

同じ入力の回答群を相対評価して更新する方式。DeepSeekMathの基本形にはクリップとKL項がある。全報酬が同じ場合のゼロ分散処理など、原式と実装規約を区別する。

<span id="preference"></span>

<!-- reference-category: ai-ml -->

#### 選好（Preference）

同じ問いへの回答を比較して、どちらを好むかという関係。簡潔さなどを学習信号にできるが、事実性や安全性の真値とは限らない。評価者による違いもある。

<span id="reward-model"></span>

<!-- reference-category: ai-ml -->

#### 報酬モデル（Reward Model）

入力と回答から報酬を予測するモデル。人の比較ラベルなどから学ぶ。予測の誤差や学習範囲外での挙動を、方策自体の生成能力と分ける。

<span id="reference-policy"></span>

<!-- reference-category: ai-ml -->

#### 参照方策（Reference Policy）

更新の基準として固定する分布。KL正則化で離れ方を測る。古い標本を生成した旧方策と、参照方策は同じとは限らない。

<span id="rlhf"></span>

<!-- reference-category: ai-ml -->

#### 人間のフィードバックによる強化学習（Reinforcement Learning from Human Feedback; RLHF）

人の評価を利用して方策を改善する方法群。代表形では比較から報酬モデルを学び、生成を採点して更新する。全方式が同じ工程や報酬を持つとは限らない。

<span id="dpo"></span>

<!-- reference-category: ai-ml -->

#### 直接選好最適化（Direct Preference Optimization; DPO）

参照方策との対数確率比を使って回答対の選好損失を直接作る方法。KL正則化目的と比較モデルの仮定から導く。任意のRLHFとの無条件な等価性を意味しない。

<span id="rlvr"></span>

<!-- reference-category: ai-ml -->

#### 検証可能な報酬による強化学習（Reinforcement Learning with Verifiable Rewards; RLVR）

正解照合やテストなどで得る報酬による強化学習。採点規則を実行できることと、すべての正しさを判定できることは別である。

<span id="reward-hacking"></span>

<!-- reference-category: ai-ml -->

#### 報酬ハッキング（Reward Hacking）

本来の目的を満たさず、代理報酬の抜け穴で高得点になる問題。テストの盲点を使う回答など。報酬改善と独立評価を分けて調べる。

<span id="outcome-reward"></span>

<!-- reference-category: ai-ml -->

#### 結果報酬（Outcome Reward）

最終回答や実行結果を評価する報酬。採点を自動化しやすい場合があるが、途中の推論が正しかったかは最終解だけで保証しない。

<span id="process-reward"></span>

<!-- reference-category: ai-ml -->

#### 過程報酬（Process Reward）

解答の途中段階を評価する報酬。段階の区切り、採点の正しさ、終端目的への集約方法を必要とする。過程採点モデルも万能な証明器ではない。

選好と更新方式の原著：[DPO](https://arxiv.org/html/2305.18290v2)、[PPO](https://arxiv.org/abs/1707.06347)、[GRPO](https://arxiv.org/html/2402.03300v3)。原著の目的と、本用語集の短い説明を区別する。

基礎資料：[報酬と方策の定義](https://www2.imm.dtu.dk/courses/02465/pensum/sutton2018.pdf)。Sutton and Barto, Chapters 3, 5, 13。方策更新の導出は[強化学習と方策更新](/foundations/policy-gradient-learning/)を参照。

<span id="math-inference"></span>

<!-- reference-category: gen-ai -->

### 推論・探索

<span id="inference"></span>

<!-- reference-category: gen-ai -->

#### 推論（Inference）

学習したモデルを用いて予測や生成を計算すること。論理的推論Reasoningと区別する。利用時にも学習する方式を論じるなら、その更新を別に明示する。

<span id="reasoning"></span>

<!-- reference-category: gen-ai -->

#### 論理的推論（Reasoning）

複数段階で関係や条件をたどって問題を解く処理・能力。文章に推論過程が書かれたことだけで、内部計算や結論の正しさは確定しない。

<span id="sampling"></span>

<!-- reference-category: gen-ai -->

#### サンプリング（Sampling）

指定した分布から値を取り出す操作。言語生成では次トークンを選ぶ。独立性や同分布性は標本化の設計による条件であり、語の意味から自動的には付かない。

<span id="verifier"></span>

<!-- reference-category: gen-ai -->

#### 検証器（Verifier）

候補を採点・検査する規則やモデル。テストを実行するものも、比較スコアを予測するものもある。生成候補に正解があることと、検証器が正解を選べることを区別する。

<span id="test-time-scaling"></span>

<!-- reference-category: gen-ai -->

#### 推論時スケーリング（Test-Time Scaling）

利用時の生成・探索・検証へ使う計算を増減する考え方。学習時に重みを改善することと区別する。計算増加だけで正答率改善を保証しない。

<span id="speculative-decoding"></span>

<!-- reference-category: gen-ai; tags: ai-ml -->

#### 投機的復号（Speculative Decoding）

軽いモデルの提案を重いモデルでまとめて検証する生成方式。厳密型では受理と補正で目標分布を保つ。分布保存と実時間の高速化は別の条件である。

<span id="draft-model"></span>

<!-- reference-category: gen-ai -->

#### 下書きモデル（Draft Model）

先読み候補を生成するモデル。目標モデルより安価に提案できることが高速化の動機である。小さいだけで常に全体が速くなるわけではない。

<span id="target-model"></span>

<!-- reference-category: gen-ai -->

#### 目標モデル（Target Model）

本来使いたい生成分布を与えるモデル。投機的復号では提案接頭辞も評価する。真偽の正解を与える採点器とは限らない。

<span id="proposal-distribution"></span>

<!-- reference-category: gen-ai -->

#### 提案分布（Proposal Distribution）

候補の標本化に使う分布q。投機的復号では下書きモデルが条件付きで与える。生成した提案だけで比p/qを評価し、q=0の位置で割らない。

<span id="target-distribution"></span>

<!-- reference-category: gen-ai -->

#### 目標分布（Target Distribution）

最終的に保ちたい分布p。Targetの変換後の生成分布を対象とする。どの出力が一回現れるかとは別の確率法則である。

<span id="acceptance-probability"></span>

<!-- reference-category: gen-ai -->

#### 受理確率（Acceptance Probability）

提案したxを採用する条件付き確率。基本の投機的復号ではmin(1,p(x)/q(x))。正解率の保証とは別で、接頭辞と実際の分布を揃える必要がある。

<span id="correction-distribution"></span>

<!-- reference-category: gen-ai -->

#### 補正分布（Correction Distribution）

棄却後に不足質量の正部分(p−q)へ比例して引き直す分布。受理経路と足して目標分布を復元する。棄却確率0なら定義せず、その経路を使わない。

基礎資料：[提案・受理・補正](https://proceedings.mlr.press/v202/leviathan23a.html)。Leviathan et al., ICML 2023, Algorithm 1。ここでは分布保存のアルゴリズムを参照する。

<span id="math-structure"></span>

<!-- reference-category: gen-ai -->

### モデル構造

<span id="query-key-value"></span>

<!-- reference-category: gen-ai -->

#### Query・Key・Value（Query, Key, Value; Q/K/V）

QueryとKeyで位置間の参照スコアを計算し、Valueを重み付きで集約する三つの表現。学習された射影で作る。照会や鍵という名前を、人の意図が直接格納される場所とはみなさない。

<span id="attention"></span>

<!-- reference-category: gen-ai -->

#### 注意機構（Attention）

入力に応じた重みで情報を集約する計算。Transformerのscaled dot-product型では内積をSoftmaxへ通してValueを混ぜる。参照重みは生成確率や因果説明と同じではない。

<span id="mask"></span>

<!-- reference-category: gen-ai -->

#### マスク（Mask）

参照や選択を許さない位置を計算上で除外する規則。因果マスクは未来のトークンを参照させない。全候補を無効にする行の扱いなど、正規化の成立条件を要する。

<span id="kv-cache"></span>

<!-- reference-category: gen-ai; tags: ai-ml -->

#### KVキャッシュ（Key–Value Cache）

過去位置のKey・Valueを保存し、逐次生成で再利用する仕組み。再計算は減らせるが、保持容量と毎ステップの読出しは増える。学習済みの重みとは別の実行時データである。

基礎資料：[Transformerの構造](https://arxiv.org/html/1706.03762v7)。Vaswani et al., NeurIPS 2017, §3.2–3.5。用語は本サイトの説明へ一般化した。

<span id="induction-head"></span>

<!-- reference-category: gen-ai -->

#### 反復パターン参照ヘッド（Induction Head）

以前のAの後のBを、再びAが来たときの予測へ利用するようなAttentionヘッド。特定モデルの回路研究の対象であり、ICL全般の唯一の原因ではない。

<span id="implicit-gradient-descent"></span>

<!-- reference-category: gen-ai -->

#### 暗黙的勾配降下（Implicit Gradient Descent）

固定ネットワークの順伝播が、別の推定問題の勾配更新に対応するという説明。回帰係数の更新とTransformer自体の重み更新を混同しない。

<span id="dense-model"></span>

<!-- reference-category: gen-ai -->

#### 密なモデル（Dense Model）

ここでは各トークンが対象層の共通ネットワークを使用する構成。モデル全体の各要素が常に非零であるという意味ではない。

<span id="sparse-model"></span>

<!-- reference-category: gen-ai -->

#### 疎なモデル（Sparse Model）

ここでは入力ごとに一部の計算経路を選ぶモデル。重み行列の零要素による疎性とは区別する。

<span id="mixture-of-experts"></span>

<!-- reference-category: gen-ai -->

#### 混合Expertモデル（Mixture of Experts, MoE）

複数の学習可能な関数をゲートにより選択・合成する構成。疎なMoEは一部のみを実行する。総パラメータ数は知識量ではない。

<span id="expert"></span>

<!-- reference-category: gen-ai -->

#### Expert（専門家関数）

MoE内で入力表現を変換する学習可能な部分ネットワーク。人間の専門家や独立人格ではなく、人間の分野への分化も保証されない。

<span id="router"></span>

<!-- reference-category: gen-ai -->

#### Router・ゲート（Gating Network）

入力からExpertの選択スコア・合成重みを計算するネットワーク。外部のAIサービスを振り分ける業務ルーターとは文脈が異なる。

<span id="top-k-routing"></span>

<!-- reference-category: gen-ai -->

#### 上位k経路選択（Top-k Routing）

Routerスコアの上位k個のExpertへ送る処理。選択後の再正規化、同点処理、容量超過の規約を別に定める。

<span id="conditional-computation"></span>

<!-- reference-category: gen-ai -->

#### 条件付き計算（Conditional Computation）

入力に応じて実行する部分を変える構成。MoEではExpertの選択により全重み数と一回の活性数を分ける。全費用の減少は別条件である。

<span id="feed-forward-network"></span>

<!-- reference-category: gen-ai -->

#### 順伝播ネットワーク（Feed-Forward Network, FFN）

Transformerでは主に各位置へ適用する非線形変換部分を指す。位置間を読むAttentionとは別の役割であり、MoEが置き換える対象の一例。

<span id="state-space-model"></span>

<!-- reference-category: ai-ml -->

#### 状態空間モデル（State Space Model, SSM）

入力・内部状態・出力の方程式で系列を記述する枠組み。ニューラルSSMは構造を学習する層として利用する。制御対象とモデル全体は同じではない。

<span id="state-variable"></span>

<!-- reference-category: mathematics; tags: gen-ai -->

#### 状態変数（State Variable）

次の計算へ引き継ぐ情報のベクトル。SSMでは前状態と現在入力から更新する。強化学習の環境状態と同じ定義だと決め付けない。

<span id="state-transition"></span>

<!-- reference-category: mathematics; tags: gen-ai -->

#### 状態遷移（State Transition）

状態を次の時点へ更新する規則。連続SSMのAと離散SSMのAバーの関係は離散化に依存する。

<span id="continuous-time"></span>

<!-- reference-category: mathematics; tags: gen-ai -->

#### 連続時間モデル（Continuous-Time Model）

実数時刻で状態を定義し、微分方程式などで変化を表すモデル。系列層では物理時間の実測とは限らない。

<span id="discrete-time"></span>

<!-- reference-category: mathematics; tags: gen-ai -->

#### 離散時間モデル（Discrete-Time Model）

刻みごとの状態を定義するモデル。SSMではトークン位置などの更新に用い、離散トークンという状態の種類とは別軸である。

<span id="discretization"></span>

<!-- reference-category: mathematics; tags: gen-ai -->

#### 離散化（Discretization）

連続系を有限刻みの規則へ変換する操作。ZOHは区間内の入力一定を仮定する。一次近似と厳密な区間解を区別する。

<span id="matrix-exponential"></span>

<!-- reference-category: mathematics; tags: gen-ai -->

#### 行列指数関数（Matrix Exponential）

正方行列$A$に対し$e^A=\sum_{k=0}^\infty A^k/k!$で定義する行列関数。$A^0=I$で、有限次元では級数が収束する。各成分へ指数関数を適用する演算とは異なる。

<span id="recurrence"></span>

<!-- reference-category: algorithms; tags: gen-ai -->

#### 再帰計算（Recurrence）

前の状態や以前に求めた値から次を計算する漸化式。SSMの状態更新が一例。プログラミングで関数が自分自身を呼ぶ実装だけを指すわけではない。

<span id="parallel-scan"></span>

<!-- reference-category: algorithms; tags: gen-ai -->

#### 並列走査（Parallel Scan）

結合的な演算の累積値を木状に計算する方法。既知のアフィン状態更新の合成に利用できるが、一般の非線形状態依存更新を自動的に並列化しない。

<span id="selective-ssm"></span>

<!-- reference-category: gen-ai -->

#### 選択的状態空間モデル（Selective SSM）

入力によって書き込み・保持・読み出しの係数などを変えるSSM。一般に固定核のLTI畳み込みとは異なる。

<span id="s4"></span>

<!-- reference-category: gen-ai -->

#### 構造化状態空間系列モデル（Structured State Space Sequence Model, S4）

構造化した状態行列を使い、長系列の核を効率よく計算するモデル系列。任意の密行列SSMが同じ費用になるわけではない。

<span id="mamba-model"></span>

<!-- reference-category: gen-ai -->

#### Mamba

入力依存の選択的SSMとハードウェアを考慮したアルゴリズムを組み合わせる系列モデル。スカラーゲートだけで完全に再現されるものではない。

<span id="state-capacity"></span>

<!-- reference-category: gen-ai -->

#### 状態容量（State Capacity）

状態次元・表現精度などに制約される保持能力。有限精度の固定状態から任意の長さの全履歴を完全に復元できるとは限らない。

関連資料：[原著論文](https://arxiv.org/html/2312.00752v2)。

<span id="math-resources"></span>

<!-- reference-category: ai-ml -->

### 計算資源・最適化

<span id="scaling-law"></span>

<!-- reference-category: ai-ml -->

#### スケーリング則（Scaling Law）

モデル規模やデータ量の変化と、損失などの関係を表す経験的な近似則。係数・適用範囲は訓練条件と測定に依存する。パラメータ数を知識の件数や能力の保証へ読み替えない。

<span id="power-law"></span>

<!-- reference-category: mathematics; tags: ai-ml -->

#### べき乗則（Power Law）

変数の一定のべきで変化を表す関係。損失の項AN^(−α)などに使う。係数と指数はデータなどから推定し、外挿を無条件には正当化しない。

<span id="irreducible-loss"></span>

<!-- reference-category: ai-ml -->

#### 不可約損失（Irreducible Loss）

近似損失モデルの規模を増やしても残る床Eとして扱う量。有限範囲の当てはめ値を、自然言語の真の不確実性と断定しない。

<span id="constrained-optimization"></span>

<!-- reference-category: mathematics; tags: ai-ml -->

#### 制約付き最適化（Constrained Optimization）

予算などの条件を満たす変数から最良の目的値を選ぶ問題。LLMでは計算上限の下でモデル規模とデータ量を配る。連続緩和の解を、実装可能な離散構成と区別する。

<span id="flops-count"></span>

<!-- reference-category: computer-science; tags: ai-ml -->

#### 浮動小数点演算回数（Floating-point Operations; FLOPs）

処理に必要な演算回数。学習や生成の仕事量を近似する。積和の数え方などを揃える必要があり、秒単位の時間を直接表さない。

<span id="flops-rate"></span>

<!-- reference-category: computer-science; tags: ai-ml -->

#### 毎秒の浮動小数点演算数（Floating-point Operations per Second; FLOPS）

単位時間当たりの演算速度。理論ピークと実効値は違い、演算回数FLOPsと区別する。転送律速なら演算速度だけで時間は決まらない。

<span id="complexity"></span>

<!-- reference-category: algorithms; tags: ai-ml -->

#### 計算量（Computational Complexity）

入力の大きさに対して、アルゴリズムが必要とする時間や記憶領域などの資源量。計算モデルと対象資源、最悪・平均などの評価条件を指定する。[計算複雑性](#computational-complexity)は問題を解くための資源や計算の限界を調べる分野であり、個別のアルゴリズムの資源量とは役割を区別する。

<span id="memory-bandwidth"></span>

<!-- reference-category: computer-science; tags: ai-ml -->

#### メモリ帯域幅（Memory Bandwidth）

毎秒に転送できるデータ量。Attentionの中間行列やKVを読む費用へ関係する。容量（保存できる量）と区別する。

<span id="latency"></span>

<!-- reference-category: operations; tags: ai-ml -->

#### レイテンシ（Latency）

一要求の応答までの時間。最初のトークンまでか、回答完了までかを定義する。複数要求の総処理量であるスループットと同一ではない。

<span id="throughput"></span>

<!-- reference-category: operations; tags: ai-ml -->

#### スループット（Throughput）

単位時間当たりに処理する量。トークン/秒や要求/秒など単位を揃える。高い総処理量が、一要求の短い待ち時間を保証するとは限らない。

<span id="batching"></span>

<!-- reference-category: ai-ml -->

#### バッチ処理（Batching）

複数の標本や系列をまとめて計算する方法。演算器を効率よく使える場合があるが、待ち時間・メモリ・形状で効果が変わる。

基礎資料：[学習計算予算](https://arxiv.org/abs/2203.15556)。Hoffmann et al., NeurIPS 2022, §3。演算回数と実行時間は区別する。

<span id="activated-parameters"></span>

<!-- reference-category: ai-ml -->

#### 活性パラメータ（Activated Parameters）

一トークンの処理で使う重み。MoEでは選択Expertだけでなく共通部分・Routerも含めて定義する。全重みの保存量とは異なる。

<span id="load-balancing"></span>

<!-- reference-category: ai-ml -->

#### 負荷分散（Load Balancing）

複数の処理先へ仕事や要求を配分し、特定の処理先への負荷集中を抑える設計。MoEではExpertへの割当集中を抑えるために用いる。補助損失を小さくすることだけで完全均等を保証しない。

<span id="expert-capacity"></span>

<!-- reference-category: ai-ml -->

#### Expert受入容量（Expert Capacity）

一バッチなどでExpertが受け付ける割当の上限。超過時のドロップ・迂回などの規約で結果と費用が変わる。

<span id="expert-collapse"></span>

<!-- reference-category: ai-ml -->

#### Expert集中・崩壊（Expert Collapse）

一部だけが選択され、他のExpertが十分に利用・学習されない状態。出力品質の低下と常に同義ではない。

<span id="all-to-all"></span>

<!-- reference-category: ai-ml -->

#### 全相互通信（All-to-All Communication）

分散MoEなどで、各装置の表現を担当Expertの装置へ送って結果を戻す通信。全装置の全データを同じ量ずつ送るとは限らない。

関連資料：[原著論文](https://www.jmlr.org/papers/v23/21-0998.html)。

<!-- reference-category: ai-ml -->

### 内部表現と介入

<span id="norm-sparsity"></span>

<!-- reference-category: mathematics; tags: ai-ml -->

#### ノルムと疎性（Norm, Sparsity）

ノルムはベクトルの大きさを測る関数。L1ノルムは成分の絶対値の和、L2ノルムは二乗和の平方根である。非ゼロ成分数を表す慣用的なL0表記はノルムではない。L1正則化と非ゼロ成分数の直接最小化を区別する。

<span id="mechanistic-interpretability"></span>

<!-- reference-category: ai-ml -->

#### 機構的解釈可能性（Mechanistic Interpretability）

モデルの内部計算要素が挙動をどう作るかを調べる研究。可視化や読みやすいラベルだけで判断理由を完全に説明できるとは限らず、再構成・介入・対照条件を分けて評価する。

<span id="activation"></span>

<!-- reference-category: ai-ml -->

#### 活性化（Activation）

ある入力を処理した際に、ニューロンや層から得られる値・ベクトル。学習によって保存された重みとは異なり、入力や位置によって変わる。

<span id="feature-representation"></span>

<!-- reference-category: ai-ml -->

#### 特徴表現（Feature Representation）

入力の性質や計算中の情報に対応付けて調べる内部表現。特徴が単一ニューロンと一対一に対応するとは限らず、人間の概念名を付けたこと自体は因果的な証明ではない。

<span id="superposition"></span>

<!-- reference-category: ai-ml -->

#### 重ね合わせ（Superposition）

複数の特徴を、それらの数より少ない次元の方向へ重ねて表す考え方。特徴の疎性などの条件で復元しやすさが変わる。量子状態の重ね合わせと同じ理論を意味しない。

<span id="sparse-autoencoder"></span>

<!-- reference-category: ai-ml -->

#### 疎な自己符号化器（Sparse Autoencoder, SAE）

入力表現を少数の活動する成分で符号化し、その成分から元の表現を近似的に復元するモデル。再構成誤差と疎性の両方を調べる。L1罰則やTop-kなど複数の学習方式がある。

<span id="dictionary-decoder"></span>

<!-- reference-category: ai-ml -->

#### 復号辞書（Decoder Dictionary）

符号の各成分を元の表現空間のベクトルへ対応付ける行列。列の尺度と符号の尺度には自由度があり、疎性罰則を比較する際は列の正規化などの条件が必要となる。

<span id="activation-patching"></span>

<!-- reference-category: ai-ml -->

#### 活性化置換（Activation Patching）

指定した入力での内部値を、対照入力から得た値へ置換し、下流の出力変化を測る介入。何を置換するか、対照、評価指標に依存する証拠であり、全状況の原因を一意に確定する手段ではない。

<span id="circuit-analysis"></span>

<!-- reference-category: ai-ml -->

#### 回路解析（Circuit Analysis）

ある挙動に関係する内部要素と接続の計算を調べる。相関した要素の一覧とは異なり、除去・置換などの介入と対照を通じて仮説を評価する。

<!-- reference-category: computer-science -->

### 計算モデルと資源

<span id="formal-language"></span>

<!-- reference-category: computer-science -->

#### 形式言語（Formal Language）

有限の記号集合から作る有限列の集合の一部。対象列がその集合に属するかという判定問題を、入力長一般について定義できる。自然言語の意味理解と同義ではない。

<span id="finite-automaton"></span>

<!-- reference-category: computer-science -->

#### 有限オートマトン（Finite Automaton）

有限個の状態、入力記号ごとの遷移、初期状態などを持つ計算モデル。入力を読みながら状態を更新する。無制限に増やせる記憶領域を備えるチューリング機械とは区別する。

<span id="computational-complexity"></span>

<!-- reference-category: computer-science -->

#### 計算複雑性（Computational Complexity）

問題を解くのに必要な時間、空間、回路の深さなどを入力長との関係で調べる分野。特定ハードウェアで測った実行時間やモデルの正答率とは異なる。

<span id="turing-completeness"></span>

<!-- reference-category: computer-science -->

#### チューリング完全性（Turing Completeness）

指定した資源の拡張を許した計算モデルで、チューリング機械を模擬できる性質。有限の実機で任意の問題を短時間で解けることや、学習できることを保証しない。

<span id="threshold-circuit"></span>

<!-- reference-category: computer-science -->

#### しきい値回路（Threshold Circuit）

しきい値判定を行うゲートなどを接続した計算モデル。深さ、ゲート数、一様性の条件を指定して計算能力を比較する。定数深さのしきい値回路と、AND・ORだけの回路は同じではない。

<span id="numerical-precision"></span>

<!-- reference-category: computer-science -->

#### 数値精度（Numerical Precision）

数をどの形式とビット数で区別して表すかという計算条件。任意精度の理論、固定精度の実装、入力長とともに増える精度は区別する。丸め規則も結果に影響する。

<!-- reference-category: mathematics -->

### 記号推論と形式的検証

<span id="neural-symbolic"></span>

<!-- reference-category: mathematics -->

#### 神経記号推論（Neural-Symbolic Reasoning）

ニューラルネットワークによる候補生成や探索の誘導と、記号で定めた表現・規則による推論を組み合わせる考え方。構成は一つではなく、生成と検査の責務を明示する必要がある。

<span id="propositional-logic"></span>

<!-- reference-category: mathematics -->

#### 命題論理（Propositional Logic）

真または偽を取る命題と、否定・論理積・含意などの演算を扱う論理。古典論理では含意P→Qは¬P∨Qとして評価し、因果関係を直接表すわけではない。

<span id="predicate-logic"></span>

<!-- reference-category: mathematics -->

#### 述語論理（Predicate Logic）

対象領域、対象についての述語、すべて・存在するなどの量化を扱う論理。真偽を評価するには対象領域と各記号の解釈を指定する。

<span id="formal-system"></span>

<!-- reference-category: mathematics -->

#### 形式体系（Formal System）

使用できる式の構文、公理、推論規則を定めた体系。形式的に証明できることと、現実についての前提が正しいことは異なる。

<span id="inference-rule"></span>

<!-- reference-category: mathematics -->

#### 推論規則（Inference Rule）

既に得られた式から、どの式を導いてよいかを指定する規則。モーダスポネンスはAとA→BからBを導く。自然な文章の続きの予測とは別の適合条件である。

<span id="proof-search"></span>

<!-- reference-category: mathematics -->

#### 証明探索（Proof Search）

目標を導くために、規則、補題、中間目標などの組合せを探す作業。候補が与えられた後の検査と費用や責務が異なる。

<span id="sat"></span>

<!-- reference-category: mathematics -->

#### 充足可能性判定（Boolean Satisfiability, SAT）

命題論理式を真にする割当てが存在するかを調べる問題。前提と結論の否定を合わせた式の充足不能性を調べれば、命題論理での帰結を確認できる。

<span id="smt"></span>

<!-- reference-category: mathematics -->

#### 背景理論付き充足可能性判定（Satisfiability Modulo Theories, SMT）

算術・配列などの指定した背景理論を加えた充足可能性判定。扱う理論や断片によって決定可能性と費用が異なり、手続きがunknownを返す場合もある。

<span id="proof-assistant"></span>

<!-- reference-category: mathematics -->

#### 定理証明支援系（Proof Assistant）

形式的な命題と証明を構築・検査するシステム。自動探索やAIの候補生成を利用しても、検査カーネル、公理、形式化の妥当性を保証の条件として確認する。

<span id="soundness"></span>

<!-- reference-category: mathematics -->

#### 健全性（Soundness）

指定した体系で導ける式が、その意味論でも前提からの帰結となる性質。証明規則、意味論、実装の範囲を特定して使う。

<span id="completeness"></span>

<!-- reference-category: mathematics -->

#### 完全性（Completeness）

指定した意味論での帰結を、採用した証明体系で導ける性質。一般の入力に必ず停止する判定手続きがあることとは異なる。チューリング完全性とも別の概念である。

<span id="decidability"></span>

<!-- reference-category: computer-science -->

#### 決定可能性（Decidability）

対象とする問題のすべての入力に対し、有限時間で正否を返すアルゴリズムが存在する性質。証明がある場合だけ探索が停止する半決定可能性とは区別する。

<span id="counterexample"></span>

<!-- reference-category: mathematics -->

#### 反例（Counterexample）

一般的な主張や帰結を成立させない具体的な例。論理的帰結なら、前提を真、結論を偽にする解釈である。有限テストで反例が見つからないことは一般の証明ではない。

追加語の基礎資料：[疎な自己符号化器](https://arxiv.org/html/2406.04093v1)、[Transformerの計算モデル](https://aclanthology.org/2023.tacl-1.31/)、[Lean公式の命題と証明](https://lean-lang.org/theorem_proving_in_lean4/Propositions-and-Proofs/)、[Z3公式資料](https://microsoft.github.io/z3guide/docs/logic/basiccommands/)。各方式の仮定と適用範囲は対応する専門記事で扱う。

<!-- reference-category: gen-ai -->

### 似ている用語を読み分ける

|組|区別する点|
|---|---|
|<!-- reference-category: ai-ml; tags: gen-ai -->報酬／累積報酬|一時点の評価／将来分の割引和|
|<!-- reference-category: ai-ml; tags: gen-ai -->報酬／損失|大きくしたい評価／小さくしたい誤差。目的を変換する場合は符号・尺度を明示|
|<!-- reference-category: ai-ml; tags: gen-ai -->方策／モデル|行動の選択分布／その分布などを計算する実装|
|<!-- reference-category: ai-ml; tags: gen-ai -->価値／行動価値|状態からの期待収益／最初の行動も固定した期待収益|
|<!-- reference-category: statistics; tags: gen-ai -->確率／logit|正規化済みの選ばれやすさ／変換前の実数スコア|
|<!-- reference-category: statistics; tags: gen-ai -->エントロピー／交差エントロピー|分布自身の不確実性／目標を別の予測で表す負の対数確率の平均|
|<!-- reference-category: ai-ml; tags: gen-ai -->パラメータ／ハイパーパラメータ|モデルを定める学習対象／学習率など更新や構造を決める設定|
|<!-- reference-category: ai-ml; tags: gen-ai -->学習／推論|パラメータを更新／学習済みモデルを利用。利用時学習なら別に明示|
|<!-- reference-category: gen-ai -->Inference／Reasoning|予測・生成の実行全般／段階的に問題を解く処理・能力|
|<!-- reference-category: computer-science; tags: gen-ai -->FLOPs／FLOPS|演算回数／毎秒の演算数|
|<!-- reference-category: operations; tags: gen-ai -->レイテンシ／スループット|一要求の時間／単位時間の総処理量|
|<!-- reference-category: gen-ai -->出力分布／生成結果|候補に与える確率の規則／一回得られた具体的な出力|

<!-- reference-category: gen-ai -->

<!-- reference-structure: references -->

### 詳細な導出へ進む

- [条件付き確率](/foundations/conditional-probability/) → [学習損失](/foundations/language-model-loss/) → [Temperature](/foundations/temperature-design/)
- [Attentionの計算](/foundations/attention-information-flow/) → [Attentionの効率](/foundations/attention-efficiency/)
- [候補生成と検証](/foundations/test-time-compute-allocation/)では、学習済みモデルを使う計算を扱う。

各方式の目的関数・成立条件・具体例は、対応する専門記事で確認する。用語集は定義の参照に用いる。

<!-- reference-category: gen-ai -->

## 分野別の基本概念


<!-- reference-category: strategy -->

## 経営戦略・IT戦略


<!-- reference-category: strategy -->

### 経営戦略（Business Strategy）

組織の目標と競争環境に照らし、資源配分と行動の方向を定める方針。


<!-- reference-category: strategy -->

### IT戦略（IT Strategy）

経営目標に向けて情報技術への投資、活用、維持を方向付ける方針。


<!-- reference-category: strategy -->

### 事業価値（Business Value）

事業の目的に対する便益。収益だけでなく顧客、リスク、継続性も評価対象となる。


<!-- reference-category: strategy -->

### ビジネスモデル（Business Model）

顧客に価値を提供し、その対価や資源を得て事業を持続させる仕組み。


<!-- reference-category: strategy -->

### 価値提案（Value Proposition）

特定の顧客の課題に対して提供する便益と、選ばれる理由。


<!-- reference-category: strategy -->

### 競争優位（Competitive Advantage）

競合と比べて顧客価値や費用などで有利な事業上の状態。


<!-- reference-category: strategy -->

### コアコンピタンス（Core Competence）

複数の事業や製品の競争力を支える、組織に蓄積された中核能力。


<!-- reference-category: strategy -->

### ケイパビリティ（Capability）

目的に向けて人、知識、仕組み、資源を組み合わせて遂行する能力。


<!-- reference-category: strategy -->

### バリューチェーン（Value Chain）

価値を生む活動と支援活動の連なりとして事業を分析する枠組み。


<!-- reference-category: strategy -->

### SWOT分析（SWOT Analysis）

内部の強み・弱みと外部の機会・脅威を対応付ける分析。


<!-- reference-category: strategy -->

### PEST分析（PEST Analysis）

政治、経済、社会、技術の観点から外部環境を整理する分析。


<!-- reference-category: strategy -->

### ファイブフォース分析（Five Forces Analysis）

競争、参入、代替、買い手、売り手の圧力から業界構造を捉える分析。


<!-- reference-category: strategy -->

### PPM（Product Portfolio Management）

複数の事業・製品を組み合わせとして評価し、投資配分を検討する管理。


<!-- reference-category: strategy -->

### アンゾフの成長マトリクス（Ansoff Matrix）

既存・新規の市場と製品の組合せで成長の方向を整理する枠組み。


<!-- reference-category: strategy -->

### ブルーオーシャン戦略（Blue Ocean Strategy）

競争の激しい既存市場とは異なる価値の組合せで需要を開く戦略。


<!-- reference-category: strategy -->

### 事業ポートフォリオ（Business Portfolio）

組織が保有する事業群。収益性やリスク、相乗効果から配分を判断する。


<!-- reference-category: strategy -->

### シナジー（Synergy）

活動を組み合わせることで、個別に行う場合を上回って生じる相乗効果。


<!-- reference-category: strategy -->

<span id="アウトソーシングoutsourcing"></span>

### アウトソーシング（Outsourcing; 外部委託）

業務の実施を外部組織へ委託すること。委託側に残る管理責任も定める。


<!-- reference-category: strategy -->

### 内製化（Insourcing）

従来外部へ委ねていた機能や作業を、自組織が担う形へ移すこと。


<!-- reference-category: strategy -->

### 全体最適（Global Optimization in Management）

個別部門の成果だけでなく、組織全体の目的に対して配分や工程を改善すること。


<!-- reference-category: strategy -->

### 部分最適（Local Optimization in Management）

限定した部門・工程の目的に対する改善。全体の成果と一致するとは限らない。


<!-- reference-category: strategy -->

### 機会費用（Opportunity Cost）

ある選択によって断念した代替案から得られたはずの価値。


<!-- reference-category: strategy -->

### 埋没費用（Sunk Cost）

すでに支出され、今後の選択によって回収の可否が変わらない費用。


<!-- reference-category: strategy -->

### 固定費（Fixed Cost）

一定の活動範囲・期間で、処理量などに直接連動しない費用。


<!-- reference-category: strategy -->

### 変動費（Variable Cost）

処理量や販売量など、活動量に応じて変化する費用。


<!-- reference-category: strategy -->

### 総保有費用（Total Cost of Ownership／TCO）

取得から運用、保守、廃止まで、保有に伴う費用を対象期間で合計したもの。


<!-- reference-category: strategy -->

### 投資利益率（Return on Investment／ROI）

投資額に対する利益の割合。利益の定義と対象期間を併せて示す。


<!-- reference-category: strategy -->

### 正味現在価値（Net Present Value／NPV）

将来の正味キャッシュフローを割り引いた現在価値から初期投資を差し引いた値。


<!-- reference-category: strategy -->

### 内部収益率（Internal Rate of Return／IRR）

正味現在価値をゼロにする割引率。収支の形によって複数存在する場合がある。


<!-- reference-category: strategy -->

### 投資回収期間（Payback Period）

累積した収入や便益によって初期投資を回収するまでの期間。


<!-- reference-category: strategy -->

### 費用便益分析（Cost Benefit Analysis／CBA）

費用と便益を比較して、施策の経済的な採否を検討する方法。


<!-- reference-category: strategy -->

### 重要成功要因（Critical Success Factor／CSF）

目標の達成に特に重要となる条件や活動。


<!-- reference-category: strategy -->

### 重要目標達成指標（Key Goal Indicator／KGI）

最終的に達成したい成果の度合いを測る指標。


<!-- reference-category: strategy -->

### 重要業績評価指標（Key Performance Indicator／KPI）

目標へ向かう活動や成果の状況を継続的に把握するための指標。


<!-- reference-category: strategy -->

### バランストスコアカード（Balanced Scorecard／BSC）

財務、顧客、内部プロセス、学習と成長などを結び付けて戦略を測る枠組み。


<!-- reference-category: strategy -->

### OKR（Objectives and Key Results）

定性的な目標と、その達成を確かめる主要な結果を対応付ける目標管理。


<!-- reference-category: strategy -->

### ベンチマーキング（Benchmarking）

比較対象の活動や成果を調べ、自組織の改善に役立つ差を把握すること。


<!-- reference-category: business -->

## DX・業務改革


<!-- reference-category: business -->

### デジタルトランスフォーメーション（Digital Transformation／DX）

データとデジタル技術を活用し、事業や業務、組織の在り方を変革すること。


<!-- reference-category: business -->

### デジタイゼーション（Digitization）

紙やアナログ信号などの情報をデジタル表現へ変換すること。


<!-- reference-category: business -->

### デジタライゼーション（Digitalization）

デジタル技術を用いて業務やサービスの仕組みを変えること。


<!-- reference-category: business -->

### 業務プロセス（Business Process）

業務上の成果を得るために、入力を処理して出力へ変える一連の活動。


<!-- reference-category: business -->

### 業務改革（Business Process Reengineering／BPR）

業務の目的に照らして、工程や役割を抜本的に見直すこと。


<!-- reference-category: business -->

### 業務プロセス管理（Business Process Management／BPM）

業務プロセスを可視化、実行、測定、改善する継続的な管理。


<!-- reference-category: business -->

### BPMN（Business Process Model and Notation）

業務の活動、分岐、イベント、参加者を表す標準化された図式記法。


<!-- reference-category: business -->

### 現状分析（As Is Analysis）

現行業務の手順、情報、責任、問題を調べて整理すること。


<!-- reference-category: business -->

### 将来像（To Be Model）

改善後に実現したい業務やシステムの状態を示したモデル。


<!-- reference-category: business -->

### ギャップ分析（Gap Analysis）

現状と目標状態の差を明らかにし、対応すべき課題を整理する分析。


<!-- reference-category: business -->

### ボトルネック（Bottleneck）

工程全体の処理能力や流れを制約している箇所。


<!-- reference-category: business -->

### 制約理論（Theory of Constraints／TOC）

全体の成果を制約する箇所に注目して改善を進める考え方。


<!-- reference-category: business -->

### リードタイム（Lead Time）

依頼や着手などの起点から完了までの経過時間。待ち時間も含めて範囲を定める。


<!-- reference-category: business -->

### サイクルタイム（Cycle Time）

一つの作業や製品の処理周期を表す時間。測定する工程を明示する。


<!-- reference-category: business -->

### タクトタイム（Takt Time）

利用可能な稼働時間を必要な処理数量で割った、需要に応えるための周期。


<!-- reference-category: business -->

### 仕掛品（Work in Progress／WIP）

着手済みで、まだ完了していない仕事や処理対象。


<!-- reference-category: business -->

### 標準作業手順（Standard Operating Procedure／SOP）

反復する作業について、実施方法と確認事項を定めた手順。


<!-- reference-category: business -->

### 属人化（Person Dependency）

知識や判断、作業の遂行が特定の個人に集中している状態。


<!-- reference-category: business -->

### 暗黙知（Tacit Knowledge）

経験や技能として保持され、文章や規則だけでは伝えにくい知識。


<!-- reference-category: business -->

### 形式知（Explicit Knowledge）

文書、図、データなどの形で明示的に共有できる知識。


<!-- reference-category: business -->

### ナレッジマネジメント（Knowledge Management／KM）

知識の獲得、共有、利用、更新を組織的に行う活動。


<!-- reference-category: business -->

### SECIモデル（SECI Model）

共同化、表出化、連結化、内面化を通じた知識創造を捉えるモデル。


<!-- reference-category: business -->

### カスタマージャーニー（Customer Journey）

顧客が目的を達成するまでの接点、行動、経験を時間の流れで捉えたもの。


<!-- reference-category: business -->

### 顧客体験（Customer Experience／CX）

製品やサービスとの接点を通じて顧客が得る経験や認識。


<!-- reference-category: business -->

### ユーザー体験（User Experience／UX）

製品やシステムの利用前後を含めて生じる利用者の認識や反応。


<!-- reference-category: business -->

### ペルソナ（Persona）

調査に基づき、対象利用者の目標や特性を具体化した代表的な人物像。


<!-- reference-category: business -->

### サービスブループリント（Service Blueprint）

顧客の行動と、接点の表側・裏側の活動を対応付けるサービス設計図。


<!-- reference-category: business -->

### RPA（Robotic Process Automation）

定型的な画面操作やシステム操作をソフトウェアで自動化する仕組み。


<!-- reference-category: business -->

### プロセスマイニング（Process Mining）

イベントログから業務の実行経路や滞留、規則とのずれを分析する技術。


<!-- reference-category: governance -->

### チェンジマネジメント（Organizational Change Management）

組織の変化を受け入れ、定着させるための働きかけと管理。


<!-- reference-category: business -->

### データ駆動型意思決定（Data Driven Decision Making／DDDM）

データによる観測や分析を判断の根拠として活用する意思決定。


<!-- reference-category: business -->

### サイロ化（Siloing）

部門やシステムごとに情報・責任が分断され、連携が難しくなる状態。


<!-- reference-category: business -->

### 顧客生涯価値（Customer Lifetime Value／LTV／CLV）

顧客との関係が続く期間に期待される経済価値。費用や割引の扱いを定める。


<!-- reference-category: business -->

### チャーン（Churn／顧客離反）

契約や利用を終了すること。率で扱う場合は対象と観測期間を示す。


<!-- reference-category: strategy -->

## システム企画


<!-- reference-category: strategy -->

### システム化構想（System Concept）

事業目的に対し、システムで担う役割と実現の方向をまとめた構想。


<!-- reference-category: strategy -->

### システム化計画（System Planning）

対象範囲、実現方法、資源、時期、評価方法を具体化した計画。


<!-- reference-category: strategy -->

### ビジネスケース（Business Case）

投資や施策の採否を判断するために、便益、費用、リスク、代替案を整理した根拠。


<!-- reference-category: strategy -->

### フィージビリティスタディ（Feasibility Study／FS）

技術、費用、期間、運用などの面から実現可能性を調べる活動。


<!-- reference-category: strategy -->

### 概念実証（Proof of Concept／PoC）

主要な仮説や方式の成立を、限定した範囲で確かめる試行。


<!-- reference-category: strategy -->

### 実用最小限の製品（Minimum Viable Product／MVP）

利用者の反応から学ぶために必要な価値と機能に絞った製品。


<!-- reference-category: strategy -->

### 試作品（Prototype）

要求や方式、操作性を検討するために作る、目的を限定した実物やモデル。


<!-- reference-category: requirements; tags: strategy -->

### 対象範囲（Scope／スコープ）

扱う業務、成果物、機能、責任の境界。


<!-- reference-category: requirements; tags: strategy -->

### 対象外（Out of Scope）

今回の計画やシステムの責務に含めない領域。


<!-- reference-category: strategy -->

### ロードマップ（Roadmap）

目標へ向けた段階、成果、主要な時期を示す見通し。


<!-- reference-category: strategy -->

### 利害関係者（Stakeholder／ステークホルダー）

対象システムや活動に影響を与える、または影響を受ける人や組織。


<!-- reference-category: strategy -->

### スポンサー（Project Sponsor）

活動の目的や資源確保を支え、主要な意思決定を担う責任者。


<!-- reference-category: requirements; tags: strategy -->

### 利用者調査（User Research）

利用者の目的、行動、利用環境を調べる活動。


<!-- reference-category: requirements; tags: strategy -->

### ヒアリング（Interview）

関係者への質問と対話を通じて、要求や業務上の事実を収集する方法。


<!-- reference-category: business; tags: strategy -->

### 業務フロー（Business Flow）

作業、担当、情報の受渡しや分岐を順序に沿って示したもの。


<!-- reference-category: business; tags: strategy -->

### 業務機能分析（Business Function Analysis）

業務を機能とその関係に分解して、責務や重複を把握する分析。


<!-- reference-category: strategy -->

### CRUD分析（Create Read Update Delete Analysis）

データを作成、参照、更新、削除する機能の対応から責務を確認する分析。


<!-- reference-category: strategy -->

### 機能分解（Functional Decomposition）

大きな機能を、役割の明確な下位機能へ段階的に分けること。


<!-- reference-category: strategy -->

### 投資ポートフォリオ（Investment Portfolio）

複数の投資案件を、便益やリスク、制約から組み合わせとして管理するもの。


<!-- reference-category: strategy -->

### リスク分析（Risk Analysis）

不確実な事象の発生可能性と影響を分析すること。


<!-- reference-category: strategy -->

### 感度分析（Sensitivity Analysis）

前提や入力を変えたときに、結果がどれほど変わるかを調べる分析。


<!-- reference-category: strategy -->

### シナリオ分析（Scenario Analysis）

条件の組合せを複数設定し、起こり得る結果を比較する分析。


<!-- reference-category: strategy -->

### RFI（Request for Information）

方式や供給者の選択肢を把握するために情報提供を求める文書。


<!-- reference-category: strategy -->

### RFP（Request for Proposal）

要求と評価条件を提示し、具体的な実現提案を求める文書。


<!-- reference-category: strategy -->

### RFQ（Request for Quotation）

指定した条件に対する価格や納期などの見積りを求める文書。


<!-- reference-category: strategy -->

### 調達（Procurement）

必要な製品やサービスを、供給者の選定や契約を通じて確保する活動。


<!-- reference-category: strategy -->

### 供給者評価（Supplier Evaluation）

品質、費用、能力、継続性などの基準から供給者を評価すること。


<!-- reference-category: requirements; tags: strategy -->

### 受入条件（Acceptance Criteria）

成果物を受け入れるために満たすべき、確認可能な条件。


<!-- reference-category: strategy -->

### 実現方式比較（Alternative Analysis）

要求への適合、費用、リスク、運用負担などから複数の方式を比較する分析。


<!-- reference-category: strategy -->

### 廃止計画（Decommissioning Plan）

移行、データ保全、契約終了などを含めてシステムを終了させる計画。


<!-- reference-category: requirements -->

## 要求定義・要件定義


<!-- reference-category: requirements -->

### 要求（Need／Requirement）

関係者が必要とすること。本集では業務上の必要とシステム仕様への具体化を文脈で区別する。


<!-- reference-category: requirements -->

### 要求定義（Needs Definition）

目的、利用状況、関係者の必要と対象範囲を明らかにする活動。


<!-- reference-category: requirements -->

### 要件定義（Requirements Definition）

実現する機能や品質、制約を、検証できるシステムの条件へ具体化する活動。


<!-- reference-category: requirements -->

### 業務要求（Business Requirement）

事業や業務で達成したい成果と、そのために必要な条件。


<!-- reference-category: requirements -->

### 利用者要求（User Requirement）

利用者が業務や利用状況の中で必要とする機能や性質。


<!-- reference-category: requirements -->

### 機能要件（Functional Requirement）

特定の条件において、システムが実施すべき処理や振る舞い。


<!-- reference-category: requirements -->

### 非機能要件（Nonfunctional Requirement／NFR）

性能、信頼性、保守性など、機能の実現に伴って満たすべき品質や制約。


<!-- reference-category: requirements -->

### 制約条件（Constraint）

方式や実行の選択を制限する条件。


<!-- reference-category: requirements -->

### 前提条件（Assumption）

計画や設計を成立させるために置く、確認や見直しが必要な仮定。


<!-- reference-category: requirements -->

### ユースケース（Use Case）

利用者などの外部主体が、目的のためにシステムと行う相互作用。


<!-- reference-category: requirements -->

### アクター（Actor）

ユースケースにおいて対象システムと相互作用する外部の役割。


<!-- reference-category: requirements -->

### ユーザーストーリー（User Story）

誰が何のために何を必要とするかを簡潔に表した要求の単位。


<!-- reference-category: requirements -->

### 受入テスト駆動開発（Acceptance Test Driven Development／ATDD）

関係者と受入条件の例を先に共有し、それを基に実装を進める方法。


<!-- reference-category: requirements -->

### 要求の追跡可能性（Requirements Traceability）

要求の由来と、設計、実装、検証との対応をたどれる性質。


<!-- reference-category: requirements -->

### 要求トレーサビリティ行列（Requirements Traceability Matrix／RTM）

要求と成果物や検証項目との対応を表で管理したもの。


<!-- reference-category: requirements -->

### 要求の優先順位付け（Requirements Prioritization）

価値、緊急性、依存、費用などから要求への対応順を決めること。


<!-- reference-category: requirements -->

### MoSCoW法（MoSCoW Prioritization）

必須、重要、可能なら対応、今回は対応しない要求へ優先度を整理する方法。


<!-- reference-category: requirements -->

### 要求変更管理（Requirements Change Management）

変更理由、影響、承認、反映結果を管理する活動。


<!-- reference-category: requirements -->

### 仕様（Specification）

システムや成果物に求める性質、構造、振る舞いを明示した記述。


<!-- reference-category: requirements -->

### 事前条件（Precondition）

処理や契約の実行前に成立している必要がある条件。


<!-- reference-category: requirements -->

### 事後条件（Postcondition）

処理が所定の形で終了した後に成立すべき条件。


<!-- reference-category: requirements -->

### 不変条件（Invariant）

定めた状態や処理の範囲で維持されるべき条件。


<!-- reference-category: requirements -->

### ドメインモデル（Domain Model）

対象業務の概念と、それらの関係や規則を表すモデル。


<!-- reference-category: requirements -->

### データフロー図（Data Flow Diagram／DFD）

処理、外部主体、データの保存先と流れを表す図。


<!-- reference-category: requirements -->

### 状態遷移図（State Transition Diagram）

状態と、イベントや条件によって起こる状態の変化を示す図。


<!-- reference-category: requirements -->

### シーケンス図（Sequence Diagram）

参加要素間のメッセージのやり取りを時間順に示す図。


<!-- reference-category: requirements -->

### アクティビティ図（Activity Diagram）

処理の流れ、分岐、合流、並行実行を表す図。


<!-- reference-category: requirements -->

### UML（Unified Modeling Language）

ソフトウェアなどの構造や振る舞いを記述する標準化されたモデリング言語。


<!-- reference-category: requirements -->

### 受入可能性（Acceptability）

定めた利用目的と条件に照らして、成果物を採用できる度合い。


<!-- reference-category: requirements -->

### 要求の曖昧性（Requirements Ambiguity）

要求の記述から複数の異なる解釈が成立してしまう性質。


<!-- reference-category: architecture -->

## システムアーキテクチャ


<!-- reference-category: architecture -->

### システムアーキテクチャ（System Architecture）

構成要素、関係、環境との境界と、設計を方向付ける原則から捉えたシステムの基本構造。


<!-- reference-category: architecture -->

### アーキテクチャ決定記録（Architecture Decision Record／ADR）

方式の決定と、その背景、代替案、結果を記録する文書。


<!-- reference-category: architecture -->

### 関心事（Concern）

関係者にとって重要となる、システムの性質や問題。


<!-- reference-category: architecture -->

### ビュー（View）

特定の関心事を扱う観点から構成した、システムの表現。


<!-- reference-category: architecture -->

### ビューポイント（Viewpoint）

ビューを作成し解釈するための規約や観点の定義。


<!-- reference-category: architecture -->

### 論理構成（Logical Architecture）

役割や機能の分担に着目した構成。物理的な配置とは分けて扱う。


<!-- reference-category: architecture -->

### 物理構成（Physical Architecture）

機器、配置場所、接続などの物理的な実現に着目した構成。


<!-- reference-category: architecture -->

### 階層化アーキテクチャ（Layered Architecture）

異なる責務の層に分け、層間の依存関係を制御する構成。


<!-- reference-category: architecture -->

### 三層アーキテクチャ（Three Tier Architecture）

表示、業務処理、データ管理の責務を分ける構成。


<!-- reference-category: architecture -->

### クライアントサーバー（Client Server Architecture）

要求を出す側と、要求に応じた機能を提供する側を分ける構成。


<!-- reference-category: architecture -->

### モノリス（Monolithic Architecture）

主要な機能を一つの配備単位としてまとめたアプリケーション構成。


<!-- reference-category: architecture -->

### マイクロサービス（Microservices）

業務上の責務を分け、独立して変更・配備できるサービスを組み合わせる構成。


<!-- reference-category: architecture -->

### サービス指向アーキテクチャ（Service Oriented Architecture／SOA）

明確な契約を持つサービスとして機能を公開し、連携させる構成。


<!-- reference-category: architecture -->

### イベント駆動アーキテクチャ（Event Driven Architecture／EDA）

発生した事象を通知し、その事象に応じて各要素が処理する構成。


<!-- reference-category: architecture -->

### ヘキサゴナルアーキテクチャ（Hexagonal Architecture／Ports and Adapters）

業務の中核を外部技術から分離し、ポートとアダプターで接続する構成。


<!-- reference-category: architecture -->

### クリーンアーキテクチャ（Clean Architecture）

業務規則を中心に置き、依存の向きを内側へ制限する設計方針。


<!-- reference-category: architecture -->

### 疎結合（Loose Coupling）

要素間の依存が小さく、一方の変更が他方へ広がりにくい性質。


<!-- reference-category: architecture -->

### 凝集度（Cohesion）

一つのモジュール内の要素が、共通する責務にどれほどまとまっているかの度合い。


<!-- reference-category: architecture -->

### 結合度（Coupling）

モジュール間の依存の強さを表す度合い。


<!-- reference-category: architecture -->

### 関心の分離（Separation of Concerns／SoC）

異なる責務や変更理由を分けて扱う設計原則。


<!-- reference-category: architecture -->

### 責務分離（Separation of Responsibilities）

担当する判断・処理・状態を分け、境界と受渡しを明確にすること。


<!-- reference-category: architecture -->

### 依存関係（Dependency）

ある要素の成立や変更が、別の要素に依存する関係。


<!-- reference-category: architecture; tags: operations -->

### 単一障害点（Single Point of Failure／SPOF）

その要素の故障だけで、必要な機能全体が停止する箇所。


<!-- reference-category: architecture; tags: operations -->

### 冗長化（Redundancy）

障害に備え、必要な機能や資源を複数用意すること。


<!-- reference-category: architecture -->

### 水平スケーリング（Horizontal Scaling／Scale Out）

処理を担う機器やインスタンスの台数を増減させること。


<!-- reference-category: architecture -->

### 垂直スケーリング（Vertical Scaling／Scale Up）

一つの機器やインスタンスに割り当てる処理能力を増減させること。


<!-- reference-category: architecture; tags: operations -->

### 高可用性（High Availability／HA）

障害や保守があっても必要なサービスの継続を図る性質や構成。


<!-- reference-category: architecture; tags: operations -->

### フォールトトレランス（Fault Tolerance）

一部に故障が生じても、求められる機能を継続する能力。


<!-- reference-category: architecture; tags: operations -->

### フェイルオーバー（Failover）

稼働系の障害時に、待機系などへ処理を切り替えること。


<!-- reference-category: architecture; tags: operations -->

### フェイルバック（Failback）

代替系での運転から、復旧した通常系へ処理を戻すこと。


<!-- reference-category: architecture; tags: operations -->

### グレースフルデグラデーション（Graceful Degradation）

障害や負荷の増加に応じて機能を制限し、主要なサービスを維持すること。


<!-- reference-category: architecture; tags: operations -->

### サーキットブレーカー（Circuit Breaker）

失敗が続く呼出しを一時停止し、障害の波及を抑える仕組み。


<!-- reference-category: architecture; tags: operations -->

### バルクヘッド（Bulkhead）

処理資源を分割し、一部の負荷や障害が全体へ広がるのを抑える方式。


<!-- reference-category: architecture -->

### レート制限（Rate Limiting）

単位時間などの条件に基づいて、要求の受入れ量を制限すること。


<!-- reference-category: architecture; tags: operations -->

### バックプレッシャー（Backpressure）

下流の処理能力に応じて上流の送信や処理を抑える制御。


<!-- reference-category: software -->

## ソフトウェア工学


<!-- reference-category: software -->

### ソフトウェアライフサイクル（Software Life Cycle）

構想から開発、利用、保守、廃止までのソフトウェアの一連の段階。


<!-- reference-category: software -->

### ウォーターフォール開発（Waterfall Development）

要求、設計、実装、検証などの工程を段階的に進める開発方式。


<!-- reference-category: software -->

### 反復型開発（Iterative Development）

成果を評価しながら、同じ活動を繰り返して完成度を高める開発。


<!-- reference-category: software -->

### 増分型開発（Incremental Development）

利用可能な機能を段階的に追加していく開発。


<!-- reference-category: software -->

### アジャイル開発（Agile Development）

短いフィードバックを通じ、変化に適応して価値を届ける開発の考え方。


<!-- reference-category: software -->

### スクラム（Scrum）

短い反復と役割、イベント、作成物を定め、複雑な仕事を進める枠組み。


<!-- reference-category: software -->

### エクストリームプログラミング（Extreme Programming／XP）

短い反復、継続的なテスト、協働などの実践を重視する開発方法。


<!-- reference-category: software -->

### ドメイン駆動設計（Domain Driven Design／DDD）

業務領域のモデルと言語を軸に、ソフトウェアの構造と開発を進める方法。


<!-- reference-category: software -->

### ユビキタス言語（Ubiquitous Language）

業務の専門家と開発者が共有し、モデルや実装にも用いる言葉。


<!-- reference-category: software -->

### 境界づけられたコンテキスト（Bounded Context）

特定のモデルや用語の意味が一貫して適用される範囲。


<!-- reference-category: software -->

### エンティティ（Entity）

属性が変わっても、識別子による同一性を持つモデル要素。


<!-- reference-category: software -->

### 値オブジェクト（Value Object）

識別子ではなく、値の組合せによって同等性を判断するモデル要素。


<!-- reference-category: software -->

### 集約（Aggregate）

整合性を保つ境界として、一つの入口を通じて更新する関連オブジェクトのまとまり。


<!-- reference-category: software -->

### リポジトリ（Repository）

成果物の版を管理する保管場所。設計パターンでは永続化へのアクセスを抽象化する役割も指す。


<!-- reference-category: software -->

### リファクタリング（Refactoring）

外部から観測される振る舞いを保ちながら、内部構造を改善する変更。


<!-- reference-category: software -->

### 技術的負債（Technical Debt）

短期的な選択や構造上の問題が、将来の変更や維持に追加の負担を生む状態。


<!-- reference-category: software -->

### レガシーシステム（Legacy System）

既存の業務を支え、過去の技術・仕様・制約を引き継いでいるシステム。


<!-- reference-category: software -->

### リバースエンジニアリング（Reverse Engineering）

既存の実装や振る舞いから、構造や仕様を明らかにする活動。


<!-- reference-category: software -->

### リエンジニアリング（Reengineering）

既存システムの理解に基づき、構造や実装を再構成する活動。


<!-- reference-category: software -->

### 静的解析（Static Analysis）

プログラムを実行せず、コードや構造から性質や問題を調べる解析。


<!-- reference-category: software -->

### 動的解析（Dynamic Analysis）

プログラムを実行し、状態や振る舞いを観測して調べる解析。


<!-- reference-category: software -->

### コードレビュー（Code Review）

コードを読み、要求、設計、保守性などの観点から問題を確認する活動。


<!-- reference-category: software -->

### ペアプログラミング（Pair Programming）

二人が同じ実装に協働して取り組む開発実践。


<!-- reference-category: software -->

### モブプログラミング（Mob Programming）

複数人が同じ課題と実装を共有し、交代しながら開発する実践。


<!-- reference-category: software -->

### 仕様と実装の乖離（Specification Drift）

記述された仕様と、実際の実装や動作が一致しなくなる状態。


<!-- reference-category: software -->

### API契約（API Contract）

呼出し条件、入力、出力、エラー、互換性などを定めたインターフェースの約束。


<!-- reference-category: software -->

### デザインバイコントラクト（Design by Contract／DbC）

事前条件、事後条件、不変条件で要素間の責務を明示する設計。


<!-- reference-category: software -->

### 依存性注入（Dependency Injection／DI）

必要な依存要素を内部で固定せず、外部から受け渡す方式。


<!-- reference-category: software -->

### 制御の反転（Inversion of Control／IoC）

処理の呼出しや組立ての主導権を、利用側から枠組み側へ移す考え方。


<!-- reference-category: software -->

### 例外安全性（Exception Safety）

例外が生じても、資源や状態について定めた保証を保つ性質。


<!-- reference-category: software -->

## 設計原則・設計パターン


<!-- reference-category: software -->

### SOLID原則（SOLID Principles）

単一責任、開放閉鎖、リスコフの置換、インターフェース分離、依存性逆転をまとめた設計原則。


<!-- reference-category: software -->

### 単一責任原則（Single Responsibility Principle／SRP）

モジュールが担う責務と変更理由を、一つのまとまりとして明確にする原則。


<!-- reference-category: software -->

### 開放閉鎖原則（Open Closed Principle／OCP）

既存部分への変更を抑えながら、振る舞いを拡張できる構造を目指す原則。


<!-- reference-category: software -->

### リスコフの置換原則（Liskov Substitution Principle／LSP）

派生型の値を使っても、基底型に対して期待された性質を損なわないという原則。


<!-- reference-category: software -->

### インターフェース分離原則（Interface Segregation Principle／ISP）

利用しない操作への依存を強いないよう、インターフェースを責務別に分ける原則。


<!-- reference-category: software -->

### 依存性逆転原則（Dependency Inversion Principle／DIP）

上位の方針と下位の詳細を、ともに抽象へ依存させる原則。


<!-- reference-category: software -->

### DRY原則（Don't Repeat Yourself／DRY）

同じ知識の正本を重複させず、変更の不整合を抑える原則。


<!-- reference-category: software -->

### KISS原則（Keep It Simple／KISS）

目的を満たす範囲で、理解・維持しやすい単純な構造を選ぶ考え方。


<!-- reference-category: software -->

### YAGNI（You Aren't Gonna Need It）

現在必要と確認できない機能を、将来の想定だけで先に実装しない考え方。


<!-- reference-category: software -->

### 最小驚きの原則（Principle of Least Astonishment）

利用者や保守者の自然な予想と整合する振る舞いを選ぶ原則。


<!-- reference-category: software -->

### 情報隠蔽（Information Hiding）

変更され得る内部の判断や表現を隠し、安定した境界を公開する設計。


<!-- reference-category: software -->

### カプセル化（Encapsulation）

関連する状態と操作をまとめ、外部からのアクセスを制御すること。


<!-- reference-category: software -->

### ポリモーフィズム（Polymorphism／多相性）

共通の操作や型を通じて、異なる実装を扱える性質。


<!-- reference-category: software -->

### 継承（Inheritance）

既存の型やクラスとの関係に基づき、性質や操作を引き継ぐ仕組み。


<!-- reference-category: software -->

### 委譲（Delegation）

ある操作の実施を、別のオブジェクトや要素へ任せること。


<!-- reference-category: software -->

### コンポジション（Composition／合成）

複数の要素を組み合わせて、機能や構造を実現すること。


<!-- reference-category: software -->

### ファクトリーメソッド（Factory Method）

生成する具体的な型の選択を、専用の生成操作へ分離するパターン。


<!-- reference-category: software -->

### 抽象ファクトリー（Abstract Factory）

関連する複数種類のオブジェクトを、一貫した組として生成するパターン。


<!-- reference-category: software -->

### ビルダー（Builder）

複雑な対象の組立て手順と、具体的な表現を分けるパターン。


<!-- reference-category: software -->

### シングルトン（Singleton）

特定の範囲でインスタンスを一つに制限し、その参照方法を提供するパターン。


<!-- reference-category: software -->

### アダプター（Adapter）

既存要素のインターフェースを、利用側が求める形へ変換するパターン。


<!-- reference-category: software -->

### ファサード（Facade）

複数の内部機能に対して、利用しやすい窓口を提供するパターン。


<!-- reference-category: software -->

### デコレーター（Decorator）

対象を包むことで、元の構造を大きく変えずに振る舞いを追加するパターン。


<!-- reference-category: software -->

### プロキシ（Proxy）

別の対象へのアクセスを仲介し、制御や遅延処理などを行うパターン。


<!-- reference-category: software -->

### コンポジット（Composite）

単体とその集合を、共通の操作で再帰的に扱うパターン。


<!-- reference-category: software -->

### ストラテジー（Strategy）

交換可能なアルゴリズムを分離し、利用側から選択できるようにするパターン。


<!-- reference-category: software -->

### オブザーバー（Observer）

対象の変化を、登録された複数の観測側へ通知するパターン。


<!-- reference-category: software -->

### コマンド（Command）

実行する要求をオブジェクトとして表し、受渡しや履歴管理を可能にするパターン。


<!-- reference-category: software -->

### ステート（State Pattern）

状態ごとに振る舞いを分け、状態変化に応じて動作を切り替えるパターン。


<!-- reference-category: software -->

### テンプレートメソッド（Template Method）

処理の骨格を共通化し、一部の手順を差し替え可能にするパターン。


<!-- reference-category: software -->

### イテレーター（Iterator）

集合の内部表現を公開せず、その要素を順に取り出す仕組み。


<!-- reference-category: software -->

### メディエーター（Mediator）

要素間の直接的な相互作用を、仲介する要素へ集約するパターン。


<!-- reference-category: software -->

### 責務連鎖（Chain of Responsibility）

複数の処理担当へ順に要求を渡し、処理可能な担当へ委ねるパターン。


<!-- reference-category: software -->

### メメント（Memento）

内部状態を保全し、後から復元できるようにするパターン。


<!-- reference-category: software -->

### 訪問者（Visitor Pattern）

対象構造から、その構造に適用する操作を分離するパターン。


<!-- reference-category: algorithms -->

## アルゴリズム・データ構造


<!-- reference-category: algorithms -->

### アルゴリズム（Algorithm）

問題を解くために、実行する操作とその順序を定めた手順。


<!-- reference-category: algorithms -->

### データ構造（Data Structure）

データの保持方法と、参照・更新などの操作を組み合わせた構造。


<!-- reference-category: algorithms -->

### 時間計算量（Time Complexity）

入力規模に対する基本操作回数の増加を表す尺度。


<!-- reference-category: algorithms -->

### 空間計算量（Space Complexity）

入力規模に対する必要な記憶領域の増加を表す尺度。


<!-- reference-category: algorithms -->

### ビッグオー記法（Big O Notation）

十分大きな入力に対して、関数の増加を定数倍の上界で表す記法。


<!-- reference-category: algorithms -->

### 最悪計算量（Worst-case Complexity）

同じ入力規模のうち、最も多く資源を必要とする場合の計算量。


<!-- reference-category: algorithms -->

### 償却解析（Amortized Analysis）

一連の操作にかかる総費用から、一操作当たりの費用の上界を評価する方法。


<!-- reference-category: algorithms -->

### 線形探索（Linear Search）

要素を順に調べ、条件に合う要素を探す方法。


<!-- reference-category: algorithms -->

### 二分探索（Binary Search）

順序付けられた探索範囲を比較のたびにほぼ半分に狭める方法。


<!-- reference-category: algorithms -->

### 幅優先探索（Breadth-first Search／BFS）

始点からの辺数が少ない頂点から順に、グラフを探索する方法。


<!-- reference-category: algorithms -->

### 深さ優先探索（Depth-first Search／DFS）

進める経路を深くたどり、行き止まりで戻りながらグラフを探索する方法。


<!-- reference-category: algorithms -->

### 動的計画法（Dynamic Programming／DP）

部分問題の解を保存して再利用し、全体の問題を解く方法。


<!-- reference-category: algorithms -->

### 貪欲法（Greedy Algorithm）

各段階で局所的に望ましい選択を行う方法。全体の最適解が得られる条件は問題による。


<!-- reference-category: algorithms -->

### 分割統治法（Divide and Conquer）

問題を小さな部分問題へ分割し、その解を組み合わせる方法。


<!-- reference-category: algorithms -->

### バックトラッキング（Backtracking）

候補を逐次構築し、条件を満たさないと判明した時点で直前の選択へ戻る探索方法。


<!-- reference-category: algorithms -->

### 再帰（Recursion）

同じ定義や処理を、より小さな部分問題へ適用する構造。


<!-- reference-category: algorithms -->

<span id="停止条件base-case"></span>

### 停止条件（Termination Condition; Base Case）

<!-- reference-aliases: ["停止条件（Base Case）"] -->

反復や処理を終了させる条件。再帰では、再帰呼出しをせず結果を返す基底ケースと、そこへ到達するための問題縮小等を定める。ワークフローの停止・保留・人間移管の条件とは対象を区分する。


<!-- reference-category: algorithms -->

### 配列（Array）

添字によって要素を参照するデータ構造。配置や可変長の可否は実装に依存する。


<!-- reference-category: algorithms -->

### 連結リスト（Linked List）

各要素が次の要素などへの参照を持つことで順序を表す構造。


<!-- reference-category: algorithms -->

### スタック（Stack／LIFO）

最後に追加した要素から取り出すデータ構造。


<!-- reference-category: algorithms -->

### キュー（Queue／FIFO）

先に追加した要素から取り出すデータ構造。


<!-- reference-category: algorithms -->

### 両端キュー（Deque）

先頭と末尾の両方から要素を追加・削除できるデータ構造。


<!-- reference-category: algorithms -->

### 優先度付きキュー（Priority Queue）

各要素に付けた優先度に従って要素を取り出すデータ構造。


<!-- reference-category: algorithms -->

### ヒープ（Heap）

親子間に順序条件を保ち、最小値や最大値を効率よく取得する木構造。


<!-- reference-category: algorithms -->

### ハッシュ表（Hash Table）

キーから計算したハッシュ値を使い、格納位置を決めるデータ構造。


<!-- reference-category: algorithms -->

### ハッシュ衝突（Hash Collision）

異なる入力が同じハッシュ値や格納位置へ対応すること。


<!-- reference-category: algorithms -->

### 集合型（Set Data Type）

要素の重複を持たず、所属判定や集合演算を提供する型。


<!-- reference-category: algorithms -->

### 多重集合（Multiset／Bag）

要素の種類に加えて、それぞれの出現回数を保持する集合の拡張。


<!-- reference-category: algorithms -->

### 辞書型（Dictionary／Map）

キーと値の対応を保持し、キーによる参照を提供する型。


<!-- reference-category: algorithms -->

### 木構造（Tree）

閉路を持たず連結したグラフ。根付き木では親子関係を持つ階層として扱う。


<!-- reference-category: algorithms -->

### 二分木（Binary Tree）

各節点が高々二つの子を持つ木構造。


<!-- reference-category: algorithms -->

### 二分探索木（Binary Search Tree／BST）

左部分木と右部分木のキーに順序条件を設けた二分木。


<!-- reference-category: algorithms -->

### 平衡木（Balanced Tree）

探索経路の長さを抑えるために、高さなどの偏りを制限する木構造。


<!-- reference-category: algorithms -->

### B木（B-tree）

一節点に複数のキーと子を持たせ、平衡を保つ探索木。


<!-- reference-category: algorithms -->

### トライ木（Trie）

文字列などのキーの共通接頭辞を、経路として共有する木構造。


<!-- reference-category: algorithms -->

### グラフ（Graph）

頂点と、その間の関係を表す辺からなる構造。


<!-- reference-category: algorithms -->

### 有向グラフ（Directed Graph）

辺に向きがあるグラフ。


<!-- reference-category: algorithms -->

### 無向グラフ（Undirected Graph）

辺に向きがないグラフ。


<!-- reference-category: algorithms -->

### 有向非巡回グラフ（Directed Acyclic Graph／DAG）

有向の閉路を含まないグラフ。


<!-- reference-category: algorithms -->

### 隣接行列（Adjacency Matrix）

頂点間の辺の有無や重みを、行列として表す方法。


<!-- reference-category: algorithms -->

### 隣接リスト（Adjacency List）

各頂点について、接続先の一覧を保持するグラフ表現。


<!-- reference-category: algorithms -->

### トポロジカルソート（Topological Sort）

有向非巡回グラフの辺の向きに矛盾しないよう、頂点を一次元に並べること。


<!-- reference-category: algorithms -->

### ダイクストラ法（Dijkstra Algorithm）

辺の重みが非負のグラフで、始点からの最短経路を求める方法。


<!-- reference-category: algorithms -->

### 最小全域木（Minimum Spanning Tree／MST）

重み付き無向連結グラフで、全頂点を結ぶ木のうち辺の重みの総和が最小のもの。


<!-- reference-category: algorithms -->

### 整列（Sorting／ソート）

比較規則に従って要素を並べ替えること。


<!-- reference-category: algorithms -->

### 安定ソート（Stable Sort）

比較上等しい要素の元の相対順序を維持する整列方法。


<!-- reference-category: algorithms -->

### クイックソート（Quicksort）

基準要素で入力を分割し、各部分を再帰的に整列する方法。


<!-- reference-category: algorithms -->

### マージソート（Merge Sort）

部分列を整列し、その結果を併合する方法。


<!-- reference-category: algorithms -->

### ヒープソート（Heapsort）

ヒープから順に要素を取り出して整列する方法。


<!-- reference-category: algorithms -->

### 基数ソート（Radix Sort）

キーの桁などを順に処理して整列する方法。


<!-- reference-category: algorithms -->

### 乱択アルゴリズム（Randomized Algorithm）

処理中に乱数を用いるアルゴリズム。


<!-- reference-category: algorithms -->

### 近似アルゴリズム（Approximation Algorithm）

最適化問題に対し、最適解との差について一定の保証を持つ解を求める方法。


<!-- reference-category: algorithms -->

### ヒューリスティック（Heuristic）

実用的に良い解を得るための経験的な方法。最適性の保証は方法ごとに異なる。


<!-- reference-category: algorithms -->

### メモ化（Memoization）

関数の入力と計算結果を保存し、同じ入力での再計算を省く方法。


<!-- reference-category: computer-science -->

### ビット演算（Bitwise Operation）

整数などの各ビットを対象とする論理演算やシフト演算。


<!-- reference-category: computer-science -->

### 正規表現（Regular Expression／Regex）

文字列の集合やパターンを記述する式。実装により扱える機能が異なる。


<!-- reference-category: computer-science -->

### チューリング機械（Turing Machine）

テープ上の記号の読書きと状態遷移によって計算を表す抽象機械。


<!-- reference-category: computer-science -->

### 停止問題（Halting Problem）

任意のプログラムと入力について、その実行が停止するかを判定する問題。


<!-- reference-category: computer-science -->

### Pクラス（P／Polynomial Time）

決定性の計算モデルで、入力長の多項式時間内に判定できる問題の集合。


<!-- reference-category: computer-science -->

### NPクラス（NP／Nondeterministic Polynomial Time）

肯定例に対する証拠を、多項式時間で検証できる判定問題の集合。


<!-- reference-category: computer-science -->

### NP完全（NP-complete）

NPに属し、NPの全問題から多項式時間で帰着できる判定問題の性質。


<!-- reference-category: computer-science -->

### NP困難（NP-hard）

NPの全問題から多項式時間で帰着できる問題の性質。NPに属するとは限らない。


<!-- reference-category: computer-science -->

## OS・ハードウェア


<!-- reference-category: computer-science -->

### オペレーティングシステム（Operating System／OS）

プロセス、記憶、入出力などの資源を管理し、アプリケーションへ共通機能を提供する基本ソフトウェア。


<!-- reference-category: computer-science -->

### カーネル（Kernel）

権限の高い領域で動作し、資源管理やシステムコールなどを担うOSの中核。


<!-- reference-category: computer-science -->

### システムコール（System Call）

利用者側のプログラムが、OSカーネルの機能を要求するための呼出し。


<!-- reference-category: computer-science -->

### プロセス（Process）

独立したアドレス空間などの実行資源を持つ、プログラムの実行単位。


<!-- reference-category: computer-science -->

### スレッド（Thread）

プロセス内でアドレス空間などを共有する実行の流れ。


<!-- reference-category: computer-science -->

### コンテキストスイッチ（Context Switch）

CPUの実行対象を切り替えるため、レジスタなどの実行状態を保存・復元する処理。


<!-- reference-category: computer-science -->

### スケジューリング（Scheduling）

実行可能な処理へ、CPUなどの資源を割り当てること。


<!-- reference-category: computer-science -->

### プリエンプション（Preemption）

OSなどが実行中の処理を中断し、別の処理へ資源を割り当てること。


<!-- reference-category: computer-science -->

### 並行処理（Concurrency）

複数の処理の進行が時間的に重なる構成。


<!-- reference-category: computer-science -->

### 並列処理（Parallelism）

複数の処理を、複数の実行資源で同時に実行する構成。


<!-- reference-category: computer-science -->

### 排他制御（Mutual Exclusion）

共有資源への操作を同時に行わせないなど、競合を制御する仕組み。


<!-- reference-category: computer-science -->

### ミューテックス（Mutex）

一時に一つの実行主体だけが共有資源を操作するための同期機構。


<!-- reference-category: computer-science -->

### セマフォ（Semaphore）

カウンターによって、資源を利用できる処理数などを制御する同期機構。


<!-- reference-category: computer-science -->

### デッドロック（Deadlock）

複数の処理が互いの資源解放などを待ち、進行できなくなった状態。


<!-- reference-category: computer-science -->

### ライブロック（Livelock）

処理が動作を続けても、相互作用によって有効な進行が得られない状態。


<!-- reference-category: computer-science -->

### 飢餓（Starvation）

他の処理が優先され続け、必要な資源を長く割り当てられない状態。


<!-- reference-category: computer-science -->

### 競合状態（Race Condition）

処理の実行順序やタイミングによって結果が変わる不具合の原因となる状態。


<!-- reference-category: computer-science -->

### クリティカルセクション（Critical Section）

共有資源を扱い、同時実行の制御が必要となる処理区間。


<!-- reference-category: computer-science -->

### 仮想記憶（Virtual Memory）

仮想アドレスを物理記憶などへ対応付け、各プロセスに記憶空間を提供する仕組み。


<!-- reference-category: computer-science -->

### ページング（Paging）

記憶を固定長のページに分けて管理する方式。


<!-- reference-category: computer-science -->

### ページフォールト（Page Fault）

参照したページが利用可能な形で物理記憶にないなどの理由で、OSの処理が必要となる例外。


<!-- reference-category: computer-science -->

### スワッピング（Swapping）

記憶内容を補助記憶へ退避・復帰させ、主記憶の利用を調整すること。


<!-- reference-category: computer-science -->

### メモリリーク（Memory Leak）

不要になった記憶領域が解放・回収されず、使用量が増え続ける問題。


<!-- reference-category: computer-science -->

### ガベージコレクション（Garbage Collection／GC）

プログラムから到達不能となった領域などを検出し、自動で記憶を回収する仕組み。


<!-- reference-category: computer-science -->

### ヒープ領域（Heap Memory）

動的に確保するオブジェクトなどを保持する記憶領域。


<!-- reference-category: computer-science -->

<span id="スタック領域call-stack"></span>

### スタック領域（Call Stack; コールスタック）

関数呼出しの戻り先や局所状態などを積み重ねて保持する領域。


<!-- reference-category: computer-science -->

### CPU（Central Processing Unit／中央処理装置）

命令を解釈・実行し、演算や制御を担う装置。


<!-- reference-category: computer-science -->

### GPU（Graphics Processing Unit）

多数の演算を並列実行する構造を持ち、画像処理や数値計算などに用いる処理装置。


<!-- reference-category: computer-science -->

### 命令セット（Instruction Set Architecture／ISA）

機械語命令、レジスタ、メモリアクセスなど、ソフトウェアから見える処理装置の仕様。


<!-- reference-category: computer-science -->

### RISC（Reduced Instruction Set Computer）

比較的単純な命令を基本とする命令セットの設計思想。


<!-- reference-category: computer-science -->

### CISC（Complex Instruction Set Computer）

複雑な処理を行う命令を含む命令セットの設計思想。


<!-- reference-category: computer-science -->

### パイプライン（Instruction Pipeline）

命令処理を複数段階に分け、異なる命令の処理を重ねる構成。


<!-- reference-category: computer-science -->

### キャッシュメモリ（Cache Memory）

主記憶などより高速な記憶にデータを保持し、アクセス遅延を抑える仕組み。


<!-- reference-category: computer-science -->

### キャッシュ局所性（Locality of Reference）

近い時刻に同じデータや近いアドレスのデータが参照されやすい性質。


<!-- reference-category: computer-science -->

### エンディアン（Endianness）

複数バイトからなる値を、どのバイト順で記憶するかの規則。


<!-- reference-category: computer-science -->

### 揮発性メモリ（Volatile Memory）

電源供給が失われると内容を保持できない記憶装置。


<!-- reference-category: computer-science -->

### 不揮発性メモリ（Nonvolatile Memory）

電源供給がなくても内容を保持する記憶装置。


<!-- reference-category: computer-science -->

### SSD（Solid State Drive）

半導体記憶素子を用いた補助記憶装置。


<!-- reference-category: computer-science -->

### HDD（Hard Disk Drive）

回転する磁気ディスクへデータを記録する補助記憶装置。


<!-- reference-category: computer-science -->

### RAID（Redundant Array of Independent Disks）

複数の記憶装置を組み合わせ、性能や耐障害性などを高める方式の総称。


<!-- reference-category: computer-science -->

### ファイルシステム（File System）

ファイルの名前、配置、属性、アクセスなどを管理する仕組み。


<!-- reference-category: computer-science -->

### ジャーナリング（Journaling）

変更予定などをログへ記録し、障害後の整合性回復に利用する方式。


<!-- reference-category: computer-science -->

### ファイル記述子（File Descriptor）

開いたファイルや入出力対象を、プロセス内で識別する値。


<!-- reference-category: computer-science -->

### メモリマップ（Memory Mapping）

ファイルや装置の領域を、プロセスの仮想アドレス空間へ対応付けること。


<!-- reference-category: computer-science -->

### DMA（Direct Memory Access）

CPUが個々のデータ転送を実行せず、装置が主記憶との転送を行う仕組み。


<!-- reference-category: computer-science -->

### 割込み（Interrupt）

装置やタイマーなどのイベントに応じ、通常の実行を一時中断して処理を行う仕組み。


<!-- reference-category: computer-science -->

### ポーリング（Polling）

対象の状態を繰り返し確認し、変化や処理要求を検出する方法。


<!-- reference-category: network -->

### 仮想化（Virtualization）

物理資源を抽象化し、論理的な実行環境や資源として提供すること。


<!-- reference-category: network -->

### ハイパーバイザー（Hypervisor）

仮想マシンを実行し、ハードウェア資源を管理するソフトウェア。


<!-- reference-category: network -->

### コンテナー（Container）

OSカーネルの隔離機能などを利用し、アプリケーションの実行環境を分離する仕組み。


<!-- reference-category: database -->

## データベース


<!-- reference-category: database -->

### データベース（Database／DB）

一定の構造や規則に従ってデータを保持し、参照・更新できるようにした集合。


<!-- reference-category: database -->

### データベース管理システム（Database Management System／DBMS）

データの定義、検索、更新、整合性、権限などを管理するソフトウェア。


<!-- reference-category: database -->

### 関係データベース（Relational Database／RDB）

関係モデルに基づき、行と列を持つ関係としてデータを扱うデータベース。


<!-- reference-category: database -->

### 関係モデル（Relational Model）

属性と組の集合を基本とし、関係演算によってデータを扱うモデル。


<!-- reference-category: database -->

### スキーマ（Schema）

データの構造や制約などを定めた定義。


<!-- reference-category: database -->

### 主キー（Primary Key）

表の行を一意に識別するために選んだキー。


<!-- reference-category: database -->

### 候補キー（Candidate Key）

行を一意に識別し、その一部を除くと一意性を失う属性の組。


<!-- reference-category: database -->

### 外部キー（Foreign Key）

別の表などのキーを参照し、参照関係の整合性を保つための制約。


<!-- reference-category: database -->

### 複合キー（Composite Key）

複数の属性を組み合わせたキー。


<!-- reference-category: database -->

### 代理キー（Surrogate Key）

業務上の意味から独立して、識別のために付与するキー。


<!-- reference-category: database -->

### 参照整合性（Referential Integrity）

外部キーの値が参照先のキーと対応するなど、参照関係が制約を満たす性質。


<!-- reference-category: database -->

### 関数従属性（Functional Dependency）

ある属性の値が決まると、別の属性の値が一意に決まる関係。


<!-- reference-category: database -->

### データベース正規化（Database Normalization）

従属性などに基づいて表を分解し、更新時の不整合を抑える設計方法。


<!-- reference-category: database -->

### 第一正規形（First Normal Form／1NF）

各属性に、関係モデルで単一の値として扱う値を持たせた形。


<!-- reference-category: database -->

### 第二正規形（Second Normal Form／2NF）

第一正規形を満たし、非キー属性の候補キーへの部分関数従属を取り除いた形。


<!-- reference-category: database -->

### 第三正規形（Third Normal Form／3NF）

非自明な関数従属性で、決定項がスーパーキーであるか従属属性が候補キーの一部である形。


<!-- reference-category: database -->

### ボイス・コッド正規形（Boyce-Codd Normal Form／BCNF）

非自明な関数従属性の決定項がすべてスーパーキーである形。


<!-- reference-category: database -->

### 非正規化（Denormalization）

検索性能などの目的で、正規化で分けたデータを統合・重複保持する設計。


<!-- reference-category: database -->

### SQL（Structured Query Language）

関係データベースの定義、検索、更新、権限制御などに使う言語。


<!-- reference-category: database -->

### DDL（Data Definition Language）

表や索引など、データ構造を定義する文の区分。


<!-- reference-category: database -->

### DML（Data Manipulation Language）

データの検索・追加・変更・削除を行う文の区分。


<!-- reference-category: database -->

### 結合（Join）

複数の関係の行を、条件に従って組み合わせる演算。


<!-- reference-category: database -->

### 内部結合（Inner Join）

結合条件を満たす行の組だけを返す結合。


<!-- reference-category: database -->

### 外部結合（Outer Join）

結合相手のない行も残し、欠けた側をNULLなどで補う結合。


<!-- reference-category: database -->

### データの集計（Aggregation）

行の集合から件数、総和、平均などの値を求める処理。


<!-- reference-category: database -->

### ウィンドウ関数（Window Function）

対象行との関係で定めた行集合に計算を行い、元の行ごとに結果を返す関数。


<!-- reference-category: database -->

### NULL（Null Value）

値が不明、存在しないなどを表す標識。空文字列や数値ゼロとは異なる。


<!-- reference-category: database -->

### トランザクション（Transaction）

一まとまりとして確定または取り消す、データ操作の単位。


<!-- reference-category: database -->

### コミット（Commit）

トランザクションの変更を確定すること。


<!-- reference-category: database -->

### ACID（Atomicity Consistency Isolation Durability）

原子性、一貫性、分離性、耐久性という、トランザクションの性質をまとめた呼称。


<!-- reference-category: database -->

### 原子性（Atomicity）

一連の操作を、すべて反映するか、どれも反映しないかの単位として扱う性質。


<!-- reference-category: database -->

### 一貫性（Consistency）

トランザクションの前後で、定めたデータ制約が成立する性質。


<!-- reference-category: database -->

### 分離性（Isolation）

同時実行するトランザクション間の影響を、指定した規則で制限する性質。


<!-- reference-category: database -->

### 耐久性（Durability）

確定した変更が、定めた障害条件でも保持される性質。


<!-- reference-category: database -->

### 分離レベル（Isolation Level）

並行トランザクションに許す読み取りや更新の振る舞いを定めた水準。


<!-- reference-category: database -->

### ダーティリード（Dirty Read）

他のトランザクションの未確定データを読み取ること。


<!-- reference-category: database -->

### ファントムリード（Phantom Read）

同じ条件の検索を繰り返した際、他の更新によって該当する行集合が変わること。


<!-- reference-category: database -->

### 更新消失（Lost Update）

並行する更新の一方が、他方の結果を上書きして失われる問題。


<!-- reference-category: database -->

### 楽観的排他制御（Optimistic Concurrency Control）

競合が少ないと仮定して処理し、確定時に版などを検査して競合を検出する方式。


<!-- reference-category: database -->

### 悲観的排他制御（Pessimistic Concurrency Control）

競合を避けるため、先にロックなどを取得して操作を制限する方式。


<!-- reference-category: database -->

### 多版型同時実行制御（Multiversion Concurrency Control／MVCC）

複数のデータ版を保持し、読み取りと更新の並行性を制御する方式。


<!-- reference-category: database -->

### 先行書込みログ（Write-ahead Logging／WAL）

データ本体より先に変更のログを永続化し、障害回復に利用する方式。


<!-- reference-category: database -->

### チェックポイント（Checkpoint）

障害回復などの開始位置を定めるため、処理状態を保存する区切り。


<!-- reference-category: database -->

### インデックス（Database Index／索引）

条件に合う行などへ、全件走査より効率よく到達するための補助構造。


<!-- reference-category: database -->

### クエリ実行計画（Query Execution Plan）

検索などの要求に対して、走査、結合、集約などを行う具体的な手順。


<!-- reference-category: database -->

### オプティマイザー（Query Optimizer）

複数の実行手順から、推定費用などに基づいて計画を選ぶ機構。


<!-- reference-category: database -->

### 選択率（Selectivity）

条件に合う行が全体に占める割合。索引の有効性などの評価に使う。


<!-- reference-category: database -->

### マテリアライズドビュー（Materialized View）

問い合わせ結果を実体として保持し、定めた方法で更新する仕組み。


<!-- reference-category: database -->

### レプリケーション（Replication）

複数の場所へデータを複製し、可用性や読み取り性能などを高める仕組み。


<!-- reference-category: database -->

### シャーディング（Sharding）

データをキーなどで分割し、複数のサーバーへ配置する方式。


<!-- reference-category: database -->

### パーティショニング（Partitioning）

一つの論理的なデータ集合を、管理や処理のために分割すること。


<!-- reference-category: database -->

### NoSQL（Not Only SQL）

関係モデル以外を主に使うなど、多様なデータベース方式をまとめた呼称。


<!-- reference-category: database -->

### キーバリューストア（Key-value Store）

キーに対応する値を基本単位として保持するデータベース。


<!-- reference-category: database -->

### ドキュメントデータベース（Document Database）

構造を持つ文書を基本単位として保持・検索するデータベース。


<!-- reference-category: database -->

### グラフデータベース（Graph Database）

頂点と辺を基本とし、関係の探索を重視するデータベース。


<!-- reference-category: database -->

### 列指向ストレージ（Column-oriented Storage）

同じ列の値をまとめて格納し、集計などを効率化する格納方式。


<!-- reference-category: database -->

### データウェアハウス（Data Warehouse／DWH）

複数の業務データを統合し、分析に利用するデータ基盤。


<!-- reference-category: database -->

### データレイク（Data Lake）

構造化・非構造化データを、分析などのために蓄積する基盤。


<!-- reference-category: database -->

### ETL（Extract Transform Load）

データを抽出し、変換した後に対象基盤へ格納する処理。


<!-- reference-category: database -->

### ELT（Extract Load Transform）

データを抽出・格納し、格納先の計算機能で変換する処理。


<!-- reference-category: database -->

### 変更データキャプチャ（Change Data Capture／CDC）

データの変更を検出し、他の処理や基盤へ伝える仕組み。


<!-- reference-category: web -->

## Web技術


<!-- reference-category: web -->

### HTML（Hypertext Markup Language）

文書の構造と意味を要素で表す、Webのマークアップ言語。


<!-- reference-category: web -->

### CSS（Cascading Style Sheets）

文書の表示方法やレイアウトを記述するスタイルシート言語。


<!-- reference-category: web -->

### JavaScript（JS／ECMAScript）

Webブラウザーなどで動作するプログラミング言語。言語仕様はECMAScriptとして標準化される。


<!-- reference-category: web -->

### TypeScript（TS）

JavaScriptに静的な型の記述などを加え、JavaScriptへ変換して実行する言語。


<!-- reference-category: web -->

### DOM（Document Object Model）

文書を木構造のオブジェクトとして表し、プログラムから操作するためのモデル。


<!-- reference-category: web -->

### URL（Uniform Resource Locator）

資源の位置と、そのアクセス方法などを表す識別表現。


<!-- reference-category: web -->

### URI（Uniform Resource Identifier）

資源を識別するための文字列の構文と体系。


<!-- reference-category: web -->

### オリジン（Origin）

Webのセキュリティ境界として用いる、通常はスキーム、ホスト、ポートの組。


<!-- reference-category: web -->

### CORS（Cross-origin Resource Sharing）

サーバーの応答ヘッダーなどによって、オリジンをまたぐ読み取り許可を伝える仕組み。


<!-- reference-category: web -->

### Cookie（HTTP Cookie）

サーバーとの通信に付随してブラウザーが保存・送信する、小さな状態情報。


<!-- reference-category: web -->

### セッション（Session）

複数の要求を、一連の利用状態として関連付ける仕組みやその期間。


<!-- reference-category: web -->

### localStorage（Web Storage）

オリジン単位で文字列のキーと値を保持する、同期型のブラウザー保存API。


<!-- reference-category: web -->

### sessionStorage（Web Storage Session Storage）

オリジンと閲覧コンテキストに応じた期間で、文字列のキーと値を保持するAPI。


<!-- reference-category: web -->

### IndexedDB（Indexed Database API）

ブラウザー内で、構造化データを索引付きで非同期に保存するトランザクション対応API。


<!-- reference-category: web -->

### Service Worker（SW）

ページとは別の実行環境で動き、対象範囲の通信処理などを仲介するWebの仕組み。


<!-- reference-category: web -->

### PWA（Progressive Web App）

Web標準を利用し、インストールやオフライン対応などのアプリ的な体験を提供するWebアプリケーション。


<!-- reference-category: web -->

### Web App Manifest（Manifest）

アプリ名、アイコン、起動先、表示方法などをブラウザーへ伝えるメタデータ。


<!-- reference-category: web -->

### Cache Storage（Cache API）

要求と応答の組を、プログラムから保存・検索できるWebのキャッシュ機構。


<!-- reference-category: web -->

### レスポンシブデザイン（Responsive Design）

画面幅や利用環境に応じて、表示や配置を調整する設計。


<!-- reference-category: web -->

### メディアクエリ（Media Query）

画面幅や配色設定などの条件に応じて、CSSなどを適用する仕組み。


<!-- reference-category: web -->

### アクセシビリティ（Accessibility／a11y）

障害の有無や利用環境にかかわらず、情報や機能を利用できる度合い。


<!-- reference-category: web -->

### セマンティックHTML（Semantic HTML）

見出し、段落、操作要素などの意味に合ったHTML要素を使うこと。


<!-- reference-category: web -->

### ARIA（Accessible Rich Internet Applications）

役割や状態などを、支援技術へ伝えるための属性体系。


<!-- reference-category: web -->

### フォーカス（Focus）

キーボード入力などの操作対象として選ばれている状態。


<!-- reference-category: web -->

### タブ順序（Tab Order）

Tabキーによって操作対象が移動する順序。


<!-- reference-category: web -->

### リフロー（Reflow）

利用可能な幅などに応じて、内容の配置や折返しを再計算すること。


<!-- reference-category: web -->

### レンダリング（Rendering）

文書やデータから、画面に表示する像などを生成する処理。


<!-- reference-category: web -->

### 仮想DOM（Virtual DOM）

UIの構造をメモリ上で表し、差分に基づく画面更新などに使う表現。


<!-- reference-category: web -->

### SSR（Server-side Rendering）

サーバー側でHTMLなどを生成して返す方式。


<!-- reference-category: web -->

### CSR（Client-side Rendering）

クライアント側のプログラムで、主な画面内容を生成する方式。


<!-- reference-category: web -->

### SSG（Static Site Generation）

ビルド時などに静的なHTMLを生成して配信する方式。


<!-- reference-category: web -->

### ハイドレーション（Hydration）

生成済みHTMLに、クライアント側の状態やイベント処理を結び付けること。


<!-- reference-category: web -->

### SPA（Single-page Application）

主に同一文書内の更新と履歴操作で、画面遷移を提供するWebアプリケーション。


<!-- reference-category: web -->

### MPA（Multi-page Application）

複数の文書を取得して、画面遷移を提供するWebアプリケーション。


<!-- reference-category: web -->

### ES Modules（ECMAScript Modules／ESM）

importとexportによって依存関係を記述する、JavaScriptの標準モジュール方式。


<!-- reference-category: web -->

### バンドラー（Bundler）

複数のソースや依存資産を解析し、配信用のファイルへまとめるツール。


<!-- reference-category: web -->

### ツリーシェイキング（Tree Shaking）

モジュールの利用状況を解析し、不要なコードを出力から除く最適化。


<!-- reference-category: web -->

### コード分割（Code Splitting）

必要な画面や機能に応じて取得できるよう、配信コードを分割すること。


<!-- reference-category: web -->

### 遅延読み込み（Lazy Loading）

資源や処理が必要になる時点まで、読込みや初期化を遅らせること。


<!-- reference-category: web -->

### プリフェッチ（Prefetch）

今後使う可能性のある資源を、利用前に取得すること。


<!-- reference-category: web -->

### プリロード（Preload）

現在の表示に必要な資源を、早い段階で取得するよう指示すること。


<!-- reference-category: web -->

### WebSocket（WebSocket Protocol）

単一接続上で、クライアントとサーバーが双方向通信するためのプロトコル。


<!-- reference-category: web -->

### Server-Sent Events（SSE）

HTTP接続を通じ、サーバーからクライアントへイベントを継続配信する仕組み。


<!-- reference-category: web -->

### Fetch API（Fetch）

Web資源への要求と応答を扱う、標準の非同期API。


<!-- reference-category: web -->

### Promise（Promise Object）

非同期処理の完了または失敗と、その結果を表すJavaScriptのオブジェクト。


<!-- reference-category: web -->

### イベントループ（Event Loop）

タスクなどを順に実行し、非同期イベントを処理する実行の仕組み。


<!-- reference-category: web -->

### デバウンス（Debounce）

短い間隔で続くイベントをまとめ、一定時間後などに処理する方法。


<!-- reference-category: web -->

### スロットリング（Throttling）

一定期間内の処理回数などを制限する方法。


<!-- reference-category: security; tags: web -->

### XSS（Cross-site Scripting）

信頼できない入力がWebページ内で実行可能な内容となり、利用者の権限で処理される攻撃。


<!-- reference-category: security; tags: web -->

### CSRF（Cross-site Request Forgery）

利用者の認証状態を悪用し、別サイトなどから意図しない要求を送らせる攻撃。


<!-- reference-category: security; tags: web -->

### CSP（Content Security Policy）

読み込める資源やスクリプト実行などの方針を、ブラウザーへ伝える仕組み。


<!-- reference-category: web -->

### Content-Type（Media Type）

HTTP本文などの形式を示すメディア型の情報。


<!-- reference-category: web -->

### MIME（Multipurpose Internet Mail Extensions）

内容の型や符号化などを表すために拡張された形式体系。


<!-- reference-category: web -->

### JSON（JavaScript Object Notation）

オブジェクト、配列、文字列、数値などを使う、テキストのデータ交換形式。


<!-- reference-category: web -->

### XML（Extensible Markup Language）

要素と属性などで、階層的な文書やデータを表すマークアップ言語。


<!-- reference-category: web -->

### YAML（YAML Ain't Markup Language）

字下げなどで構造を表す、人間が読み書きしやすいデータ直列化形式。


<!-- reference-category: web -->

### CSV（Comma-separated Values）

行と区切り文字で表形式の値を表すテキスト形式。引用や改行の規則を確認して使う。


<!-- reference-category: web -->

<span id="markdownmarkdown-markup"></span>

### Markdown（Markdown Markup; MD）

<!-- reference-aliases: ["Markdown（Markdown Markup）"] -->

簡潔な記号で見出しやリンクなどを表す、軽量マークアップ形式の系統。


<!-- reference-category: web -->

### SVG（Scalable Vector Graphics）

図形や文字などをXMLで表す、拡大可能なベクター画像形式。


<!-- reference-category: web -->

### WebAssembly（Wasm）

複数の言語から生成でき、Webなどで実行するための低水準の命令形式。


<!-- reference-category: web -->

### Core Web Vitals（CWV）

Web体験の主要な側面を測る指標群。LCP、INP、CLSなどで評価する。


<!-- reference-category: web -->

### LCP（Largest Contentful Paint）

表示領域内の主要な画像やテキストなど、最大の内容要素が描画されるまでの時間を表す指標。


<!-- reference-category: web -->

### INP（Interaction to Next Paint）

利用者の操作から次の描画までの遅延を基に、ページの応答性を表す指標。


<!-- reference-category: web -->

### CLS（Cumulative Layout Shift）

利用者が予期しないレイアウト移動を、その影響範囲と移動量から集計する指標。


<!-- reference-category: network -->

## ネットワーク・インフラ・クラウド


<!-- reference-category: network -->

### プロトコル（Protocol）

通信などで、メッセージの形式、順序、意味、異常時の処理を定めた規則。


<!-- reference-category: network -->

### パケット（Packet）

通信のために分割し、宛先などの制御情報を付けたデータ単位。


<!-- reference-category: network -->

### フレーム（Frame）

データリンク層で送受信する、ヘッダーや検査情報などを含む単位。


<!-- reference-category: network -->

### OSI参照モデル（Open Systems Interconnection／OSI）

通信機能を七つの層に分け、各層の責務を整理する参照モデル。


<!-- reference-category: network -->

### TCP/IP（Internet Protocol Suite）

IPを中心とする、インターネット通信のプロトコル群。


<!-- reference-category: network -->

### IPアドレス（IP Address）

IPネットワーク上のインターフェースなどを識別し、配送に用いるアドレス。


<!-- reference-category: network -->

### IPv4（Internet Protocol Version 4）

32ビットのアドレスを用いるIPの版。


<!-- reference-category: network -->

### IPv6（Internet Protocol Version 6）

128ビットのアドレスを用いるIPの版。


<!-- reference-category: network -->

### サブネット（Subnet）

アドレスの接頭辞などによって区分した、ネットワークの部分領域。


<!-- reference-category: network -->

### CIDR（Classless Inter-domain Routing）

アドレスと接頭辞長によって、IPアドレスの範囲や経路を表す方式。


<!-- reference-category: network -->

### ルーティング（Routing）

宛先へパケットを届けるため、次に転送する経路を選ぶこと。


<!-- reference-category: network -->

### スイッチ（Network Switch）

主にMACアドレスなどに基づいて、データリンク層のフレームを転送する装置。


<!-- reference-category: network -->

### MACアドレス（Media Access Control Address）

データリンク層で、ネットワークインターフェースなどを識別するアドレス。


<!-- reference-category: network -->

### ARP（Address Resolution Protocol）

同一リンク上で、IPv4アドレスに対応するMACアドレスを調べるプロトコル。


<!-- reference-category: network -->

### DNS（Domain Name System）

ドメイン名に関する情報を、階層的・分散的に管理し検索する仕組み。


<!-- reference-category: network -->

### DHCP（Dynamic Host Configuration Protocol）

IPアドレスなどのネットワーク設定を、端末へ自動提供するプロトコル。


<!-- reference-category: network -->

### NAT（Network Address Translation）

パケットのIPアドレスなどを変換し、異なるアドレス体系の間で通信を仲介する方式。


<!-- reference-category: network -->

### TCP（Transmission Control Protocol）

順序付きの信頼できるバイト列通信を提供する、接続指向のプロトコル。


<!-- reference-category: network -->

### UDP（User Datagram Protocol）

配送順序や到達を保証せず、データグラム単位で通信するプロトコル。


<!-- reference-category: network -->

### QUIC（QUIC Transport Protocol）

UDP上で暗号化や多重化などを提供する、接続指向のトランスポートプロトコル。


<!-- reference-category: network -->

### HTTP（Hypertext Transfer Protocol）

資源に対する要求と応答の意味などを定めた、Webのアプリケーション層プロトコル。


<!-- reference-category: network -->

### HTTPS（HTTP over TLS）

TLSによって保護された通信路でHTTPを利用する方式。


<!-- reference-category: network -->

### TLS（Transport Layer Security）

通信の暗号化、相手の認証、改ざん検出などを提供するプロトコル。


<!-- reference-category: network -->

### HTTPメソッド（HTTP Method）

GET、POSTなど、資源に対して要求する操作の意味を表す指定。


<!-- reference-category: network -->

### HTTPステータスコード（HTTP Status Code）

HTTP要求の処理結果を、三桁の数値で表す情報。


<!-- reference-category: network -->

### 冪等性（Idempotency）

同じ操作を繰り返しても、一回実行した場合と同じ対象状態になる性質。


<!-- reference-category: network -->

### 安全なHTTPメソッド（Safe Method）

HTTPの意味上、資源の状態変更を目的としない要求メソッド。


<!-- reference-category: network -->

### HTTPキャッシュ（HTTP Cache）

応答を保存し、再利用可能性を判断して後続の要求へ利用する仕組み。


<!-- reference-category: network -->

### ETag（Entity Tag）

資源の表現の版を識別し、条件付き要求などに使う検証子。


<!-- reference-category: network -->

### Cache-Control（Cache Control Header）

HTTP応答の保存や再利用などの方針を指定するヘッダー。


<!-- reference-category: network -->

### TTL（Time to Live）

データの有効期間や、パケットが転送可能な残り回数などを表す値。意味はプロトコルによる。


<!-- reference-category: network -->

### CDN（Content Delivery Network）

複数の配信拠点を用い、利用者に近い場所などからコンテンツを届ける仕組み。


<!-- reference-category: network -->

### プロキシサーバー（Proxy Server）

クライアントと対象サーバーの間で、要求や応答を仲介するサーバー。


<!-- reference-category: network -->

### リバースプロキシ（Reverse Proxy）

サーバー側の入口として要求を受け、背後のサーバーへ転送する仕組み。


<!-- reference-category: network -->

### ロードバランサー（Load Balancer）

複数の処理先へ通信や要求を分配する装置または機能。


<!-- reference-category: network -->

### VPN（Virtual Private Network）

共用ネットワーク上に、論理的に分離した通信網を構成する方式。


<!-- reference-category: network -->

### VLAN（Virtual LAN）

物理的な接続とは独立して、データリンク層のネットワークを論理分割する仕組み。


<!-- reference-category: network -->

### ファイアウォール（Firewall）

通信の許可・拒否などを、定めた規則で制御する機能。


<!-- reference-category: network -->

### DMZ（Demilitarized Zone）

公開系サーバーなどを置き、内部ネットワークとの境界を分ける領域。


<!-- reference-category: network -->

### 帯域幅（Bandwidth）

通信路が一定時間に伝送できる量などを表す能力。実際の達成速度とは区別する。


<!-- reference-category: network -->

### ジッター（Jitter）

パケットの到着間隔や通信遅延の揺らぎ。


<!-- reference-category: network -->

### パケットロス（Packet Loss）

送信したパケットが、宛先へ届かず失われること。


<!-- reference-category: network -->

### 輻輳制御（Congestion Control）

ネットワークの混雑に応じて、送信量などを調整する仕組み。


<!-- reference-category: network -->

### フロー制御（Flow Control）

受信側の処理能力などを超えないよう、送信量を調整する仕組み。


<!-- reference-category: network -->

### MTU（Maximum Transmission Unit）

あるリンクで、一度に伝送できるパケットの最大サイズ。


<!-- reference-category: network -->

### ポート番号（Port Number）

トランスポート層で、通信先のサービスや通信の組を識別するための番号。


<!-- reference-category: network -->

### ソケット（Socket）

ネットワーク通信などの入出力を扱う、プログラム上の接続端点。


<!-- reference-category: network -->

### ループバック（Loopback）

自分自身へ通信するための仮想的な経路やインターフェース。


<!-- reference-category: network -->

### クラウドコンピューティング（Cloud Computing）

共有された計算資源などを、ネットワーク経由で必要に応じて利用するモデル。


<!-- reference-category: network -->

### IaaS（Infrastructure as a Service）

仮想マシン、ネットワーク、記憶などの基盤資源をサービスとして提供する形態。


<!-- reference-category: network -->

### PaaS（Platform as a Service）

アプリケーションを実行・開発するための環境を、サービスとして提供する形態。


<!-- reference-category: network -->

### SaaS（Software as a Service）

提供者が運用するアプリケーションを、ネットワーク経由で利用する形態。


<!-- reference-category: network -->

### サーバーレス（Serverless）

サーバー管理を提供者へ委ね、関数や実行単位などを中心に資源を利用する構成。


<!-- reference-category: network -->

### FaaS（Function as a Service）

イベントなどに応じて、関数単位のコードを実行するサービス形態。


<!-- reference-category: network -->

### リージョン（Cloud Region）

クラウド資源を配置する、地理的な区分。


<!-- reference-category: network -->

### アベイラビリティゾーン（Availability Zone／AZ）

障害の影響を分けるよう設計された、リージョン内の拠点区分。


<!-- reference-category: network -->

### オートスケーリング（Autoscaling）

負荷や時刻などの条件に応じて、資源量を自動調整する仕組み。


<!-- reference-category: network -->

### Infrastructure as Code（IaC）

インフラ構成をコードとして記述し、再現や変更管理に利用する方式。


<!-- reference-category: network -->

### 構成ドリフト（Configuration Drift）

実際の環境が、管理された構成定義からずれること。


<!-- reference-category: network -->

### ロードシェディング（Load Shedding）

過負荷時に一部の要求を制限し、全体の停止などを防ぐ方法。


<!-- reference-category: network -->

### 指数バックオフ（Exponential Backoff）

再試行間隔を指数的に長くし、過剰な再試行を抑える方法。


<!-- reference-category: network -->

### タイムアウト（Timeout）

定めた待機時間を超えたとき、処理を打ち切るなどの制御。


<!-- reference-category: network -->

### 分散システム（Distributed System）

複数の計算機などが通信し、協調して機能を提供するシステム。


<!-- reference-category: network -->

### 結果整合性（Eventual Consistency）

新たな更新がなければ、複数の複製が最終的に同じ状態へ収束する整合性モデル。


<!-- reference-category: network -->

### 線形化可能性（Linearizability）

各操作が呼出しと応答の間の一点で生じたように扱え、実時間の順序も保つ性質。


<!-- reference-category: network -->

### CAP定理（CAP Theorem）

ネットワーク分断下の分散データで、線形化可能性と全非故障ノードの応答性を同時に保証できないという結果。


<!-- reference-category: network -->

### クォーラム（Quorum）

読み書きや合意の成立に必要な、参加者や複製の数などの条件。


<!-- reference-category: network -->

### コンセンサス（Consensus）

複数の参加者が、規定された条件の下で一つの値などに合意すること。


<!-- reference-category: network -->

### 二相コミット（Two-phase Commit／2PC）

準備と確定の二段階で、複数の参加者のトランザクションを調整する方式。


<!-- reference-category: network -->

### サービスディスカバリー（Service Discovery）

利用可能なサービスの接続先などを、自動的に発見・解決する仕組み。


<!-- reference-category: security -->

## セキュリティ


<!-- reference-category: security -->

### 機密性（Confidentiality）

許可された主体だけが、情報へアクセスできる性質。


<!-- reference-category: architecture; tags: operations -->

### 可用性（Availability）

許可された利用者が、必要なときに情報や機能を利用できる性質。


<!-- reference-category: security -->

### 真正性（Authenticity）

主体や情報が、主張されたとおりのものである性質。


<!-- reference-category: security -->

### 責任追跡性（Accountability）

行為を特定の主体へ結び付け、責任を追跡できる性質。


<!-- reference-category: security -->

### 否認防止（Non-repudiation）

送信や処理などの事実を、後から否認することに対抗する証拠を提供する性質。


<!-- reference-category: security -->

### 認証（Authentication）

主体や情報について、提示された身元や真正性を確かめること。


<!-- reference-category: security -->

### 認可（Authorization）

主体に対して、資源への操作を許可するかを決めること。


<!-- reference-category: security -->

### 最小権限（Least Privilege）

担当する作業に必要な範囲だけの権限を与える原則。


<!-- reference-category: security -->

### 職務分離（Separation of Duties／SoD）

不正や誤りを抑えるため、相互に牽制すべき職務を分けること。


<!-- reference-category: security -->

### 多要素認証（Multifactor Authentication／MFA）

知識、所持、生体など、異なる種類の要素を組み合わせる認証。


<!-- reference-category: security -->

### シングルサインオン（Single Sign-on／SSO）

一度の認証を利用して、複数のサービスへアクセスする仕組み。


<!-- reference-category: security -->

### RBAC（Role-based Access Control）

役割に権限を対応付け、利用者の役割を通じてアクセスを制御する方式。


<!-- reference-category: security -->

### ABAC（Attribute-based Access Control）

主体、資源、環境などの属性と規則に基づくアクセス制御方式。


<!-- reference-category: security -->

### アクセス制御リスト（Access Control List／ACL）

対象資源について、主体ごとの許可や拒否を列挙した規則。


<!-- reference-category: security -->

### ゼロトラスト（Zero Trust）

ネットワーク上の場所などだけを信頼根拠にせず、資源へのアクセスを継続的に評価する考え方。


<!-- reference-category: security -->

### 多層防御（Defense in Depth）

異なる対策を複数の層に配置し、一つの対策の突破が全体の侵害につながりにくくする設計。


<!-- reference-category: security -->

### 脅威（Threat）

情報やシステムへ、望ましくない影響を与え得る要因や事象。


<!-- reference-category: security -->

### 脆弱性（Vulnerability）

脅威によって悪用され得る、システムや運用の弱点。


<!-- reference-category: security -->

### 攻撃面（Attack Surface）

攻撃者が接触・悪用し得る、入口や機能などの集合。


<!-- reference-category: security -->

### 脅威モデリング（Threat Modeling）

資産、境界、攻撃経路などを整理し、対策を検討する方法。


<!-- reference-category: security -->

### リスクアセスメント（Risk Assessment）

リスクの特定、分析、評価を行う過程。


<!-- reference-category: security -->

### リスク受容（Risk Acceptance）

残るリスクを認識し、定めた責任の下で引き受ける判断。


<!-- reference-category: security -->

### リスク移転（Risk Transfer）

保険や契約などによって、リスクの結果の一部を他者と分担する対応。


<!-- reference-category: security -->

### 暗号化（Encryption）

鍵などを用い、情報を所定の復号手段なしには読み取りにくい形へ変換すること。


<!-- reference-category: security -->

### 共通鍵暗号（Symmetric-key Cryptography）

暗号化と復号に、共通の秘密鍵を用いる方式。


<!-- reference-category: security -->

### 公開鍵暗号（Public-key Cryptography）

公開鍵と秘密鍵の組を用いる暗号方式。


<!-- reference-category: security -->

### ハッシュ関数（Hash Function）

任意長の入力を、一定範囲の値へ対応付ける関数。暗号学的性質の有無は方式による。


<!-- reference-category: security -->

### 暗号学的ハッシュ（Cryptographic Hash）

衝突や元入力の探索などを困難にする性質を備えたハッシュ方式。


<!-- reference-category: security -->

### メッセージ認証コード（Message Authentication Code／MAC）

共有秘密鍵とメッセージから計算し、改ざんや鍵を持たない主体による生成を検出する値。


<!-- reference-category: security -->

### HMAC（Hash-based Message Authentication Code）

暗号学的ハッシュ関数を用いて構成する、メッセージ認証コード。


<!-- reference-category: security -->

### 電子署名（Digital Signature）

秘密鍵で生成し、対応する公開鍵によって作成者や改ざんの検証を可能にする情報。


<!-- reference-category: security -->

### 公開鍵基盤（Public Key Infrastructure／PKI）

公開鍵と主体の対応を、証明書などによって管理する基盤。


<!-- reference-category: security -->

### 電子証明書（Digital Certificate）

公開鍵と主体などの対応を、発行者の署名で示すデータ。


<!-- reference-category: security -->

### 認証局（Certificate Authority／CA）

電子証明書を発行し、その管理などを行う主体。


<!-- reference-category: security -->

### 鍵交換（Key Exchange）

通信相手間で、暗号に用いる鍵などを共有するための手順。


<!-- reference-category: security -->

### 前方秘匿性（Forward Secrecy）

長期鍵が漏えいしても、過去のセッション鍵や通信内容が保護される性質。


<!-- reference-category: security -->

### ソルト（Salt）

同じパスワードなどから異なる保存値を作るため、入力へ加える値。


<!-- reference-category: security -->

### 鍵導出関数（Key Derivation Function／KDF）

秘密値などから、用途に適した鍵を生成する関数。


<!-- reference-category: security -->

### パスワードハッシュ（Password Hashing）

パスワードを直接保存せず、検証用の値を計算して保持する方式。


<!-- reference-category: security -->

### シークレット管理（Secrets Management）

秘密鍵やトークンなどの発行、保存、配布、失効、監査を管理すること。


<!-- reference-category: security -->

### 入力検証（Input Validation）

入力の型、形式、範囲、関係などが、定めた条件を満たすか確かめること。


<!-- reference-category: security -->

### 出力エスケープ（Output Escaping）

出力先の構文に合わせ、入力文字が命令などとして解釈されない表現へ変換すること。


<!-- reference-category: security -->

### サニタイズ（Sanitization）

許可しない要素や内容を除去・変換し、利用可能な内容へ整えること。


<!-- reference-category: security -->

### SQLインジェクション（SQL Injection）

入力がSQL構文の一部として解釈され、意図しないデータ操作などを行う攻撃。


<!-- reference-category: security -->

### コマンドインジェクション（Command Injection）

入力を通じて、意図しないOSコマンドなどを実行させる攻撃。


<!-- reference-category: security -->

### パストラバーサル（Path Traversal）

相対パスなどを悪用し、許可された範囲外のファイルへアクセスする攻撃。


<!-- reference-category: security -->

### SSRF（Server-side Request Forgery）

サーバーの取得機能を悪用し、攻撃者が指定する接続先へ要求させる攻撃。


<!-- reference-category: security -->

### クリックジャッキング（Clickjacking）

表示を重ねるなどして、利用者に意図しない画面操作をさせる攻撃。


<!-- reference-category: security -->

### セッション固定化（Session Fixation）

攻撃者が把握するセッション識別子を、被害者の認証後も使用させる攻撃。


<!-- reference-category: security -->

### リプレイ攻撃（Replay Attack）

取得した有効な通信などを再送し、不正な操作や認証を試みる攻撃。


<!-- reference-category: security -->

### 中間者攻撃（Man-in-the-middle Attack／MITM）

通信する当事者の間に入り、盗聴や改ざんなどを行う攻撃。


<!-- reference-category: security -->

### フィッシング（Phishing）

正規の主体を装い、認証情報や金銭などをだまし取る攻撃。


<!-- reference-category: security -->

### ソーシャルエンジニアリング（Social Engineering）

人の判断や行動を操作し、秘密情報や不正操作を引き出す手法。


<!-- reference-category: security -->

### マルウェア（Malware）

不正な操作や被害を目的とするソフトウェアの総称。


<!-- reference-category: security -->

### ランサムウェア（Ransomware）

情報を暗号化・窃取するなどし、その回復や非公開化と引き換えに要求を行うマルウェア。


<!-- reference-category: security -->

### DoS攻撃（Denial of Service）

資源の枯渇などによって、サービスの利用を妨げる攻撃。


<!-- reference-category: security -->

### DDoS攻撃（Distributed Denial of Service）

複数の発信元から、サービスの利用を妨げる攻撃。


<!-- reference-category: security -->

### WAF（Web Application Firewall）

HTTPなどのアプリケーション通信を検査し、攻撃を制限する機能。


<!-- reference-category: security -->

### IDS（Intrusion Detection System）

通信やシステムの振る舞いから、侵入などの兆候を検出する仕組み。


<!-- reference-category: security -->

### IPS（Intrusion Prevention System）

侵入などの兆候を検出し、通信の遮断などの防止処理を行う仕組み。


<!-- reference-category: security -->

### SIEM（Security Information and Event Management）

複数のログなどを集約・関連付け、セキュリティ監視や調査に使う仕組み。


<!-- reference-category: security -->

### EDR（Endpoint Detection and Response）

端末上の挙動を監視し、侵害の検出や対応を支援する仕組み。


<!-- reference-category: security -->

### SBOM（Software Bill of Materials）

ソフトウェアを構成する部品や依存関係などを列挙した情報。


<!-- reference-category: security -->

### CVE（Common Vulnerabilities and Exposures）

公開された脆弱性に、共通の識別子を付けて参照する体系。


<!-- reference-category: security -->

### CVSS（Common Vulnerability Scoring System）

脆弱性の特徴から、深刻度を共通の方法で表す評価体系。


<!-- reference-category: security -->

### ペネトレーションテスト（Penetration Testing）

許可された範囲で攻撃手法を適用し、侵入や被害の成立可能性を調べる試験。


<!-- reference-category: security -->

### ファジング（Fuzzing）

多様な入力を自動生成・変異させ、異常や脆弱性を探す試験方法。


<!-- reference-category: security -->

### セキュアブート（Secure Boot）

信頼する署名などを確認し、起動時に実行するソフトウェアを制限する仕組み。


<!-- reference-category: security -->

### 秘密情報の漏えい（Secret Leakage）

認証情報や鍵などが、許可されない主体へ渡ること。


<!-- reference-category: security -->

### 個人情報（Personal Information）

特定の個人の識別につながる情報。法令上の範囲は適用される制度に従う。


<!-- reference-category: security -->

### 仮名化（Pseudonymization）

追加情報なしには個人へ対応付けにくくするため、識別情報を別の表現へ置き換えること。


<!-- reference-category: security -->

### 匿名化（Anonymization）

対象となる条件の下で、個人などを識別できないよう情報を加工すること。


<!-- reference-category: security -->

### データ最小化（Data Minimization）

目的に必要な範囲へ、取得・保持・利用するデータを限定する原則。


<!-- reference-category: security -->

### 保存期間（Retention Period）

目的や規則に基づき、データを保持する期間。


<!-- reference-category: security -->

### 監査ログ（Audit Log）

操作主体、時刻、対象、結果などを記録し、後から行為を検証できるようにしたログ。


<!-- reference-category: ai-ml -->

## AI・機械学習・生成AI


<!-- reference-category: gen-ai; tags: ai-ml -->

### Transformer（トランスフォーマー）

Attentionを主要な構成要素として、系列内の要素間の関係を計算するニューラルネットワークの構造。


<!-- reference-category: ai-ml -->

### 機械学習（Machine Learning／ML）

データからモデルのパラメータや規則を学び、予測や判断などへ利用する方法の総称。


<!-- reference-category: ai-ml -->

### 深層学習（Deep Learning／DL）

多層のニューラルネットワークによって、表現や入出力の関係を学ぶ機械学習。


<!-- reference-category: ai-ml -->

### 教師なし学習（Unsupervised Learning）

明示的な正解ラベルを使わず、データの構造や分布などを学ぶ方法。


<!-- reference-category: ai-ml -->

### 自己教師あり学習（Self-supervised Learning／SSL）

データ自身から予測対象を構成し、表現などを学ぶ方法。


<!-- reference-category: ai-ml -->

### 半教師あり学習（Semi-supervised Learning）

ラベル付きとラベルなしのデータを組み合わせる学習方法。


<!-- reference-category: ai-ml -->

### 強化学習（Reinforcement Learning／RL）

環境との相互作用で得る報酬に基づき、行動を選ぶ方策を学ぶ方法。


<!-- reference-category: ai-ml -->

### オンライン学習（Online Learning）

データが到着するたびなどに、モデルを逐次更新する学習方式。


<!-- reference-category: ai-ml -->

### バッチ学習（Batch Learning）

蓄積したデータをまとめて用い、モデルを学習する方式。


<!-- reference-category: ai-ml -->

### 転移学習（Transfer Learning）

ある課題で得た知識やパラメータを、別の課題の学習へ利用する方法。


<!-- reference-category: ai-ml -->

### マルチタスク学習（Multitask Learning）

複数の課題を共同で学び、表現やパラメータなどを共有する方法。


<!-- reference-category: ai-ml -->

### 能動学習（Active Learning）

学習に有用と見込むデータを選び、ラベル付けなどを求める方法。


<!-- reference-category: ai-ml -->

### 特徴量（Feature）

モデルの入力などに使う、対象の性質を表す変数や表現。


<!-- reference-category: ai-ml -->

### 特徴量エンジニアリング（Feature Engineering）

予測などに適した特徴量を、選択・変換・生成する作業。


<!-- reference-category: ai-ml -->

### ラベル（Label）

教師あり学習などで、入力に対応付ける正解や分類情報。


<!-- reference-category: ai-ml -->

### 訓練データ（Training Data）

モデルのパラメータなどの学習に用いるデータ。


<!-- reference-category: ai-ml -->

### 検証データ（Validation Data）

モデル選択やハイパーパラメータ調整などに用いる、訓練とは分けたデータ。


<!-- reference-category: ai-ml -->

### テストデータ（Test Data）

最終的な性能などを評価するため、学習や選択から分離したデータ。


<!-- reference-category: ai-ml -->

### データリーケージ（Data Leakage）

本来利用できない情報が学習や評価に入り、性能を不当に良く見せること。


<!-- reference-category: ai-ml -->

### 過学習（Overfitting）

訓練データの特徴や雑音へ適合しすぎ、未知データへの性能が低下する状態。


<!-- reference-category: ai-ml -->

### 未学習（Underfitting）

モデルの表現力や学習などが不足し、データの有用な関係を捉えられない状態。


<!-- reference-category: ai-ml -->

### エポック（Epoch）

訓練データを一通り学習に使う単位。


<!-- reference-category: ai-ml -->

### ミニバッチ（Minibatch）

勾配計算などで一度に処理する、訓練データの部分集合。


<!-- reference-category: ai-ml -->

### 学習率（Learning Rate）

勾配などに基づくパラメータ更新の大きさを調整する値。


<!-- reference-category: ai-ml -->

### 確率的勾配降下法（Stochastic Gradient Descent／SGD）

データの一部から推定した勾配などを用いる最適化方法。


<!-- reference-category: ai-ml -->

### 自動微分（Automatic Differentiation／AD）

計算を構成する基本操作の微分を組み合わせ、導関数などを計算する仕組み。


<!-- reference-category: ai-ml -->

### ニューラルネットワーク（Neural Network／NN）

重み付きの変換と活性化関数などを組み合わせ、入出力関係を表すモデル。


<!-- reference-category: ai-ml -->

### 活性化関数（Activation Function）

ニューロンなどの入力を変換し、非線形性などを与える関数。


<!-- reference-category: ai-ml -->

### ReLU（Rectified Linear Unit）

入力とゼロの大きい方を返す活性化関数。


<!-- reference-category: ai-ml -->

### シグモイド関数（Sigmoid Function）

実数を通常ゼロと一の間へ写すS字型の関数。代表例はロジスティック関数。


<!-- reference-category: ai-ml -->

### ドロップアウト（Dropout）

学習中に一部のユニットなどを確率的に無効化する正則化手法。


<!-- reference-category: ai-ml -->

### バッチ正規化（Batch Normalization）

ミニバッチの統計量などを用いて、中間表現を正規化する手法。


<!-- reference-category: ai-ml -->

### レイヤー正規化（Layer Normalization）

一つの入力内の特徴次元などについて統計量を計算し、正規化する手法。


<!-- reference-category: ai-ml -->

### 残差接続（Residual Connection／Skip Connection）

層の変換結果に入力などを加え、情報や勾配の伝達を助ける接続。


<!-- reference-category: ai-ml -->

### 畳み込みニューラルネットワーク（Convolutional Neural Network／CNN）

局所的な畳み込み演算を主要要素として、空間的な特徴などを学ぶ構造。


<!-- reference-category: ai-ml -->

### 再帰型ニューラルネットワーク（Recurrent Neural Network／RNN）

過去の状態を次の計算へ受け渡し、系列を処理する構造。


<!-- reference-category: ai-ml -->

### LSTM（Long Short-term Memory）

ゲートと記憶状態を用い、系列の長期的な依存を扱うRNNの構造。


<!-- reference-category: ai-ml -->

### GRU（Gated Recurrent Unit）

更新やリセットのゲートによって状態を制御する、RNNの構造。


<!-- reference-category: ai-ml -->

### オートエンコーダー（Autoencoder）

入力を中間表現へ符号化し、そこから入力の再構成を学ぶモデル。


<!-- reference-category: ai-ml -->

### 変分オートエンコーダー（Variational Autoencoder／VAE）

潜在変数の確率モデルを、変分推論を用いて学ぶ生成モデル。


<!-- reference-category: ai-ml -->

### 敵対的生成ネットワーク（Generative Adversarial Network／GAN）

生成器と識別器などを競わせ、データの生成を学ぶモデル。


<!-- reference-category: gen-ai; tags: ai-ml -->

### 基盤モデル（Foundation Model）

広いデータで学習し、複数の用途へ適応させる基盤として利用するモデル。


<!-- reference-category: gen-ai; tags: ai-ml -->

### 生成モデル（Generative Model）

データの分布や生成過程を表し、データ生成などに利用するモデル。


<!-- reference-category: ai-ml -->

### 識別モデル（Discriminative Model）

入力から目的変数を予測する関係や、条件付き分布などを直接扱うモデル。


<!-- reference-category: gen-ai; tags: ai-ml -->

### 言語モデル（Language Model／LM）

文字やトークンの系列などについて、確率を与えるモデル。


<!-- reference-category: gen-ai; tags: ai-ml -->

### 自己回帰モデル（Autoregressive Model）

過去の要素などを条件として、次の要素の分布を順に定めるモデル。


<!-- reference-category: gen-ai; tags: ai-ml -->

### サブワード（Subword）

単語より小さい単位などとして扱う、文字列の部分表現。


<!-- reference-category: gen-ai; tags: ai-ml -->

### BPE（Byte Pair Encoding）

頻出する隣接記号の組を順に統合する、圧縮やトークン化の方式。


<!-- reference-category: gen-ai; tags: ai-ml -->

### 語彙（Vocabulary）

モデルや処理が扱うトークンなどの集合。


<!-- reference-category: gen-ai; tags: ai-ml -->

### 位置符号化（Positional Encoding）

系列内の位置や順序をモデルへ伝える表現。


<!-- reference-category: gen-ai; tags: ai-ml -->

### 自己注意（Self-attention）

同じ系列などからクエリ、キー、値を求め、要素間の関連を計算するAttention。


<!-- reference-category: gen-ai; tags: ai-ml -->

### 交差注意（Cross-attention）

クエリと、キー・値を別の系列などから得るAttention。


<!-- reference-category: gen-ai; tags: ai-ml -->

### マルチヘッド注意（Multi-head Attention）

異なる射影などで複数のAttentionを計算し、その結果を組み合わせる構造。


<!-- reference-category: gen-ai; tags: ai-ml -->

### 因果マスク（Causal Mask）

自己回帰生成などで、未来位置の情報を参照しないようにする制約。


<!-- reference-category: ai-ml -->

### エンコーダー（Encoder）

入力を、後段の処理に使う表現へ変換する構成要素。


<!-- reference-category: ai-ml -->

### デコーダー（Decoder）

表現や過去の出力などから、目的とする出力を生成する構成要素。


<!-- reference-category: ai-ml -->

### 追加学習（Continued Training）

学習済みモデルに、追加のデータや目的で学習を続けること。


<!-- reference-category: ai-ml -->

### ファインチューニング（Fine-tuning）

学習済みパラメータの一部または全体を、目的の用途へ合わせて更新すること。


<!-- reference-category: gen-ai; tags: ai-ml -->

### 教師あり微調整（Supervised Fine-tuning／SFT）

指示と望ましい応答などの教師データで、モデルを微調整すること。


<!-- reference-category: gen-ai; tags: ai-ml -->

### LoRA（Low-rank Adaptation）

重みの更新を低ランク行列の積などで表し、学習するパラメータ数を抑える手法。


<!-- reference-category: gen-ai; tags: ai-ml -->

### PEFT（Parameter-efficient Fine-tuning）

学習するパラメータなどを限定し、適応の費用を抑える手法群。


<!-- reference-category: ai-ml -->

### 量子化（Quantization）

数値を少ないビット数などの離散表現へ変換し、記憶や演算の費用を抑える方法。


<!-- reference-category: ai-ml -->

### 蒸留（Knowledge Distillation）

別のモデルの出力などを教師として、モデルへ振る舞いを学ばせる方法。


<!-- reference-category: ai-ml -->

### 枝刈り（Pruning）

重要度などに基づき、重みや構造の一部を取り除く方法。


<!-- reference-category: ai-ml -->

### 探索と活用（Exploration and Exploitation）

新しい行動の情報を得ることと、既知の良い行動を選ぶことの配分問題。


<!-- reference-category: ai-ml -->

### オンポリシー（On-policy）

現在の学習対象の方策から得る経験などを使う学習方式。


<!-- reference-category: ai-ml -->

### オフポリシー（Off-policy）

学習対象とは異なる方策の経験なども利用する学習方式。


<!-- reference-category: ai-ml -->

### 破滅的忘却（Catastrophic Forgetting）

追加学習によって、以前学んだ課題への性能が大きく失われる現象。


<!-- reference-category: ai-ml -->

### 分布シフト（Distribution Shift）

学習時と利用時などで、データの分布が変わること。


<!-- reference-category: ai-ml -->

### データドリフト（Data Drift）

時間の経過などに伴い、入力データの分布が変化すること。


<!-- reference-category: ai-ml -->

### 概念ドリフト（Concept Drift）

入力と目的変数の関係など、予測対象の仕組みが変化すること。


<!-- reference-category: ai-ml -->

### キャリブレーション（Calibration）

予測確率などと実際の発生割合が、対応する度合い、またはその調整。


<!-- reference-category: ai-ml -->

### 不確実性推定（Uncertainty Estimation）

予測や推定がどの程度不確かかを、定量的に表すこと。


<!-- reference-category: ai-ml -->

### 特徴重要度（Feature Importance）

予測などに対する、各特徴の寄与や影響を測る尺度。


<!-- reference-category: ai-ml -->

### 説明可能AI（Explainable AI／XAI）

モデルの判断などを理解・説明するための方法や仕組み。


<!-- reference-category: governance; tags: gen-ai -->

### モデルカード（Model Card）

モデルの用途、学習・評価条件、制約などを整理した文書。


<!-- reference-category: governance; tags: gen-ai -->

### データセットカード（Dataset Card）

データの由来、構成、利用条件、制約などを整理した文書。


<!-- reference-category: security; tags: web -->

### プロンプトインジェクション（Prompt Injection）

外部入力などの指示によって、本来の方針に反する処理をモデルに誘導する攻撃。


<!-- reference-category: security; tags: web -->

### 間接プロンプトインジェクション（Indirect Prompt Injection）

検索文書やツール出力などを介し、モデルへ不正な指示を持ち込む攻撃。


<!-- reference-category: security; tags: web -->

### 脱獄（Jailbreak）

モデルの制限や安全方針を回避する出力を引き出そうとする入力や手法。


<!-- reference-category: gen-ai; tags: ai-ml -->

### ツール呼出し（Tool Calling／Function Calling）

モデルが構造化した要求を生成し、外部機能の実行へ結び付ける仕組み。


<!-- reference-category: gen-ai; tags: ai-ml -->

### 構造化出力（Structured Output）

定めたスキーマなどに従い、機械処理しやすい形式で生成する出力。


<!-- reference-category: gen-ai; tags: ai-ml -->

### 思考連鎖（Chain of Thought／CoT）

中間的な推論手順を伴う解答形式や、それを用いる推論手法。


<!-- reference-category: gen-ai; tags: ai-ml -->

### 自己整合性（Self-consistency）

複数の推論や解答を生成し、その一致などを用いて結果を選ぶ方法。


<!-- reference-category: gen-ai; tags: ai-ml -->

### 推論時計算（Test-time Compute／Inference-time Compute）

学習済みモデルの利用時に、候補生成、探索、検証などへ投入する計算。


<!-- reference-category: gen-ai; tags: ai-ml -->

### ビーム探索（Beam Search）

各段階で有望な候補を一定数残し、系列などを探索する方法。


<!-- reference-category: gen-ai; tags: ai-ml -->

### 貪欲復号（Greedy Decoding）

各段階で最も高いスコアの候補を選び、系列を生成する方法。


<!-- reference-category: gen-ai; tags: ai-ml -->

### Top-kサンプリング（Top-k Sampling）

各段階でスコア上位k個に候補を絞り、再正規化して抽出する方法。


<!-- reference-category: gen-ai; tags: ai-ml -->

### Top-pサンプリング（Nucleus Sampling）

確率の累積が閾値に達する候補集合へ絞り、再正規化して抽出する方法。


<!-- reference-category: gen-ai; tags: ai-ml -->

### マルチモーダル（Multimodal）

テキスト、画像、音声など、複数種類の情報を扱うこと。


<!-- reference-category: gen-ai; tags: ai-ml -->

### マルチエージェント（Multi-agent System）

複数のエージェントが、役割分担や相互作用を通じて処理する構成。


<!-- reference-category: gen-ai; tags: ai-ml -->

### MCP（Model Context Protocol）

AIアプリケーションと外部のツールやデータなどを接続するための公開プロトコル。


<!-- reference-category: gen-ai; tags: ai-ml -->

### メモリー（Agent Memory）

エージェントが後の処理で参照するため、対話や経験などを保持する仕組み。


<!-- reference-category: gen-ai; tags: ai-ml -->

### コンテキスト窓（Context Window）

一回のモデル処理で扱えるトークン列などの範囲。


<!-- reference-category: gen-ai; tags: ai-ml -->

### コンテキストエンジニアリング（Context Engineering）

指示、知識、履歴、ツール結果などを、処理に適した文脈として構成・管理する設計。


<!-- reference-category: gen-ai; tags: ai-ml -->

### チャンク（Chunk）

検索や処理の単位として分割した、文書などの一部分。


<!-- reference-category: gen-ai; tags: ai-ml -->

### オーバーラップ（Chunk Overlap）

分割した文書の隣接部分に、共通して含める範囲。


<!-- reference-category: gen-ai; tags: ai-ml -->

### ベクトル検索（Vector Search）

ベクトル表現の距離や類似度などから、関連する対象を検索する方法。


<!-- reference-category: gen-ai; tags: ai-ml -->

### BM25（Best Matching 25）

語の頻度、文書長などに基づいて文書の関連度を計算する検索スコア方式。


<!-- reference-category: gen-ai; tags: ai-ml -->

### ハイブリッド検索（Hybrid Search）

キーワード検索やベクトル検索など、異なる検索方法を組み合わせる方式。


<!-- reference-category: gen-ai; tags: ai-ml -->

### リランキング（Reranking）

取得した候補を、別の評価基準やモデルで並べ替える処理。


<!-- reference-category: mathematics; tags: statistics -->

### コサイン類似度（Cosine Similarity）

非ゼロベクトル間の内積を長さの積で割り、向きの近さを表す尺度。


<!-- reference-category: ai-ml -->

### アノテーション（Annotation）

データにラベル、領域、説明などの追加情報を付ける作業やその情報。


<!-- reference-category: gen-ai; tags: ai-ml -->

### グラウンディング（Grounding）

生成内容や判断を、対象となるデータや環境などへ結び付けること。


<!-- reference-category: governance; tags: gen-ai -->

### AIガバナンス（AI Governance）

AIの開発・利用の目的、責任、権限、リスクなどを管理する枠組み。


<!-- reference-category: governance; tags: gen-ai -->

### 自動化バイアス（Automation Bias）

自動化された結果を過度に信頼し、誤りの確認などが弱まる傾向。


<!-- reference-category: governance; tags: gen-ai -->

### アルゴリズムバイアス（Algorithmic Bias）

データや設計などにより、特定の集団などへ系統的な偏りが生じること。


<!-- reference-category: ai-ml -->

### モデル評価（Model Evaluation）

指定したデータや条件で、モデルの性能や振る舞いを測定・判断すること。


<!-- reference-category: ai-ml -->

### ベンチマーク（Benchmark）

比較や継続評価のため、課題、データ、指標、実行条件などを定めた基準。


<!-- reference-category: ai-ml -->

### アブレーション（Ablation Study）

構成要素を取り除くなどして、その要素が結果へ与える影響を調べる評価。


<!-- reference-category: mathematics -->

## 数学・線形代数・微積分


<!-- reference-category: mathematics -->

### 集合（Set）

対象となる要素をまとめたもの。所属の可否が定まるものとして扱う。


<!-- reference-category: mathematics -->

### 空集合（Empty Set）

要素を一つも持たない集合。


<!-- reference-category: mathematics -->

### 部分集合（Subset）

すべての要素が、別の集合にも属する集合。


<!-- reference-category: mathematics -->

### 直積（Cartesian Product）

複数の集合から要素を一つずつ選んだ、順序付きの組の集合。


<!-- reference-category: mathematics -->

### 写像（Mapping／Function）

集合Xの各要素へ、集合Y（終域）の要素を一つ対応付ける規則。実際に出力される値の集合f(X)は像であり、終域全体と一致するとは限らない。「値域」という語は文献の用法も確認する。


<!-- reference-category: mathematics -->

### 単射（Injection）

異なる入力が、異なる出力へ写る写像。


<!-- reference-category: mathematics -->

### 全射（Surjection）

終域のすべての要素が、少なくとも一つの入力の像となる写像。


<!-- reference-category: mathematics -->

### 全単射（Bijection）

単射と全射の両方を満たす写像。


<!-- reference-category: mathematics -->

### 同値関係（Equivalence Relation）

反射律、対称律、推移律を満たす二項関係。


<!-- reference-category: mathematics -->

### 必要条件（Necessary Condition）

ある命題が成立するとき、必ず成立する条件。


<!-- reference-category: mathematics -->

### 十分条件（Sufficient Condition）

その条件が成立すれば、対象の命題が成立する条件。


<!-- reference-category: mathematics -->

### 必要十分条件（Necessary and Sufficient Condition）

必要条件でもあり十分条件でもある条件。


<!-- reference-category: mathematics -->

### 背理法（Proof by Contradiction）

結論の否定を仮定して矛盾を導き、結論を示す証明方法。


<!-- reference-category: mathematics -->

### 数学的帰納法（Mathematical Induction）

初期の場合と次への継承を示し、自然数などに関する命題を証明する方法。


<!-- reference-category: mathematics -->

### テンソル（Tensor）

数学では座標変換に対応する多重線形な対象。機械学習では多次元配列を指すことも多い。


<!-- reference-category: mathematics -->

### 内積（Inner Product）

二つのベクトルからスカラーを得る演算で、正定値性や線形性などの条件を満たすもの。


<!-- reference-category: mathematics -->

### 距離関数（Metric）

非負性、同一性、対称性、三角不等式を満たす、二点間の距離の関数。


<!-- reference-category: mathematics -->

### 線形独立（Linear Independence）

ベクトルの線形結合がゼロとなるのが、すべての係数がゼロの場合だけである性質。


<!-- reference-category: mathematics -->

### 基底（Basis）

空間を張り、線形独立でもあるベクトルの組。


<!-- reference-category: mathematics -->

### 次元（Dimension）

ベクトル空間では、基底を構成するベクトルの個数。


<!-- reference-category: mathematics -->

### 線形写像（Linear Map）

ベクトルの加算とスカラー倍を保存する写像。


<!-- reference-category: mathematics -->

### ランク（Rank／階数）

行列が表す線形写像の像の次元などを表す値。


<!-- reference-category: mathematics -->

### 転置（Transpose）

行列の行と列を入れ替える操作。


<!-- reference-category: mathematics -->

### 逆行列（Inverse Matrix）

元の正方行列との積が、左右どちらの順でも単位行列になる行列。


<!-- reference-category: mathematics -->

### 固有値（Eigenvalue）

ゼロでないベクトルに線形写像を作用させたとき、そのベクトルの倍率となる値。


<!-- reference-category: mathematics -->

### 固有ベクトル（Eigenvector）

線形写像を作用させても、同じベクトルのスカラー倍になるゼロでないベクトル。


<!-- reference-category: mathematics -->

### 特異値分解（Singular Value Decomposition／SVD）

行列を二つの直交・ユニタリ行列と、非負の対角成分を持つ行列などの積へ分解する方法。


<!-- reference-category: mathematics -->

### 正定値行列（Positive-definite Matrix）

実対称行列では、任意の非ゼロベクトルに対する二次形式が正となる行列。


<!-- reference-category: mathematics -->

### 半正定値行列（Positive-semidefinite Matrix）

実対称行列では、任意のベクトルに対する二次形式が非負となる行列。


<!-- reference-category: mathematics -->

### 直交（Orthogonality）

内積がゼロである関係。


<!-- reference-category: mathematics -->

### 射影（Projection）

ある部分空間などの上へ、定めた規則で対象を写す操作。


<!-- reference-category: mathematics -->

### 微分（Differentiation）

関数の局所的な変化率を、極限によって求めること。


<!-- reference-category: mathematics -->

### 偏微分（Partial Derivative）

多変数関数について、他の変数を固定し一つの変数で微分すること。


<!-- reference-category: mathematics -->

### 全微分（Total Differential）

多変数関数の変化を、すべての変数の微小変化に対する一次式で表すもの。


<!-- reference-category: mathematics -->

### ヤコビ行列（Jacobian Matrix）

ベクトル値関数の各成分の、一階偏微分を並べた行列。


<!-- reference-category: mathematics -->

### ヘッセ行列（Hessian Matrix）

スカラー関数の二階偏微分を並べた行列。


<!-- reference-category: mathematics -->

### 連鎖律（Chain Rule）

合成関数の微分を、各関数の微分の積などで計算する規則。


<!-- reference-category: mathematics -->

### テイラー展開（Taylor Expansion）

関数を、ある点での導関数を係数とする多項式と剰余などで表す方法。


<!-- reference-category: mathematics -->

### 積分（Integration）

微小な量の累積や、微分の逆操作などを扱う演算。


<!-- reference-category: mathematics -->

### リーマン和（Riemann Sum）

区間を分割し、各小区間の幅と代表値の関数値の積を合計したもの。


<!-- reference-category: mathematics -->

### 数値積分（Numerical Integration）

離散点の関数値などから、積分値を数値的に近似する方法。


<!-- reference-category: mathematics -->

### 常微分方程式（Ordinary Differential Equation／ODE）

一つの独立変数に関する、関数とその導関数の関係を表す方程式。


<!-- reference-category: mathematics -->

### 偏微分方程式（Partial Differential Equation／PDE）

複数の独立変数に関する、関数と偏導関数の関係を表す方程式。


<!-- reference-category: mathematics -->

### 収束（Convergence）

数列、関数列、反復計算などが、定めた意味で一定の対象へ近づくこと。


<!-- reference-category: mathematics -->

### 数値安定性（Numerical Stability）

丸めなどの小さな誤差が、計算過程で過度に増幅されにくい性質。


<!-- reference-category: mathematics -->

### 条件数（Condition Number）

入力の小さな変化に対し、問題の解がどの程度変化するかを表す尺度。


<!-- reference-category: mathematics -->

### 丸め誤差（Rounding Error）

有限桁の表現へ丸めることで生じる誤差。


<!-- reference-category: mathematics -->

### 桁落ち（Loss of Significance）

近い値の減算などで、有効な桁が失われること。


<!-- reference-category: mathematics -->

### 浮動小数点数（Floating-point Number）

符号、指数、仮数などを用い、有限の桁で実数を近似する数値表現。


<!-- reference-category: mathematics -->

### オーバーフロー（Overflow）

演算結果などが、表現可能な範囲の上限を超えること。


<!-- reference-category: mathematics -->

### アンダーフロー（Underflow）

数値の絶対値が小さすぎ、通常の精度などで表現できなくなること。


<!-- reference-category: mathematics -->

### 凸集合（Convex Set）

任意の二点を結ぶ線分が、すべてその集合内に含まれる集合。


<!-- reference-category: mathematics -->

### 凸関数（Convex Function）

二点の凸結合での関数値が、その二点の関数値の同じ凸結合以下となる関数。


<!-- reference-category: mathematics -->

### 凸最適化（Convex Optimization）

凸集合上で凸関数の最小化などを行う最適化問題とその方法。


<!-- reference-category: mathematics -->

### 局所最適解（Local Optimum）

ある近傍の実行可能な候補と比べて、目的値が最良となる解。


<!-- reference-category: mathematics -->

### 大域最適解（Global Optimum）

すべての実行可能な候補の中で、目的値が最良となる解。


<!-- reference-category: mathematics -->

### ラグランジュ乗数（Lagrange Multiplier）

制約付き最適化で、制約を目的関数へ組み込む際に用いる係数。


<!-- reference-category: mathematics -->

### 主双対問題（Primal and Dual Problems）

元の最適化問題と、その限界値などを与える対応する問題の組。


<!-- reference-category: mathematics -->

### KKT条件（Karush-Kuhn-Tucker Conditions）

制約付き最適化で用いる、停留性、実行可能性、相補性などの条件。


<!-- reference-category: mathematics -->

### 線形計画法（Linear Programming／LP）

線形の目的関数を、線形制約の下で最適化する方法。


<!-- reference-category: mathematics -->

### 整数計画法（Integer Programming／IP）

一部または全部の変数を整数に制限する最適化問題の方法。


<!-- reference-category: statistics -->

## 確率・統計


<!-- reference-category: statistics -->

### 標本空間（Sample Space）

確率を考える試行で、起こり得る結果をまとめた集合。


<!-- reference-category: statistics -->

### 事象（Event）

確率が割り当てられる、標本空間の部分集合。


<!-- reference-category: statistics -->

### 確率質量関数（Probability Mass Function／PMF）

離散的な確率変数が各値を取る確率を表す関数。


<!-- reference-category: statistics -->

### 確率密度関数（Probability Density Function／PDF）

区間などでの積分によって確率を与える関数。関数値そのものは点の確率ではない。


<!-- reference-category: statistics -->

### 累積分布関数（Cumulative Distribution Function／CDF）

確率変数が指定した値以下となる確率を表す関数。


<!-- reference-category: statistics -->

### 条件付き独立（Conditional Independence）

別の変数などを条件とすると、対象間が独立となる性質。


<!-- reference-category: statistics -->

### ベイズの定理（Bayes Theorem）

条件付き確率の向きを、事前確率と尤度などを用いて変換する関係。


<!-- reference-category: statistics -->

### 事前分布（Prior Distribution）

観測データによる更新前に、未知量について設定する分布。


<!-- reference-category: statistics -->

### 事後分布（Posterior Distribution）

観測データで条件付けし、未知量について更新した分布。


<!-- reference-category: statistics -->

### 周辺分布（Marginal Distribution）

同時分布から他の変数を総和・積分して得る、一部の変数の分布。


<!-- reference-category: statistics -->

### 標準偏差（Standard Deviation／SD）

分散の非負の平方根で、元の量と同じ単位を持つばらつきの尺度。


<!-- reference-category: statistics -->

### 共分散（Covariance）

二変数の平均からの偏差の積の期待値。


<!-- reference-category: statistics -->

### 相関係数（Correlation Coefficient）

共分散を標準偏差の積などで正規化し、関係の強さを表す尺度。


<!-- reference-category: statistics -->

### 条件付き期待値（Conditional Expectation）

ある情報を条件とした、確率変数の期待値。


<!-- reference-category: statistics -->

### 大数の法則（Law of Large Numbers）

一定の条件の下で、標本平均が期待値へ近づくという結果。


<!-- reference-category: statistics -->

### 中心極限定理（Central Limit Theorem／CLT）

一定の条件の下で、標準化した和などの分布が正規分布へ近づくという結果。


<!-- reference-category: statistics -->

### 正規分布（Normal Distribution／Gaussian Distribution）

平均と分散で定まり、釣鐘型の密度を持つ連続分布。


<!-- reference-category: statistics -->

### ベルヌーイ分布（Bernoulli Distribution）

二つの結果をゼロと一などで表し、成功確率で定まる離散分布。


<!-- reference-category: statistics -->

### 二項分布（Binomial Distribution）

独立で同じ成功確率のベルヌーイ試行を、一定回数行った成功数の分布。


<!-- reference-category: statistics -->

### ポアソン分布（Poisson Distribution）

非負整数の発生回数などを、一つの正の率パラメータで表す離散分布。


<!-- reference-category: statistics -->

### 指数分布（Exponential Distribution）

一定率のポアソン過程などで、次の発生までの待ち時間を表す連続分布。


<!-- reference-category: statistics -->

### 一様分布（Uniform Distribution）

対象の区間や有限集合内で、一定の密度または等しい確率を持つ分布。


<!-- reference-category: statistics -->

### 標本（Sample）

母集団から観測・抽出したデータの集合。


<!-- reference-category: statistics -->

### 母集団（Population）

推論や調査の対象とする、全体の集合または確率的な対象。


<!-- reference-category: statistics -->

### 推定量（Estimator）

標本から、未知のパラメータなどを推定するための統計量。


<!-- reference-category: statistics -->

### 不偏性（Unbiasedness）

推定量の期待値が、推定対象のパラメータと一致する性質。


<!-- reference-category: statistics -->

### 一致性（Consistency of Estimator）

標本数が増えると、推定量が適切な意味で真の値へ近づく性質。


<!-- reference-category: statistics -->

### 信頼区間（Confidence Interval）

同じ構成方法を繰り返したとき、一定割合で真のパラメータを含むように作る区間。


<!-- reference-category: statistics -->

### 信用区間（Credible Interval）

事後分布の指定した確率を含む、パラメータの区間。


<!-- reference-category: statistics -->

### 仮説検定（Hypothesis Testing）

帰無仮説の下での統計量などを用い、データとの整合性を判断する方法。


<!-- reference-category: statistics -->

### 帰無仮説（Null Hypothesis）

検定において、棄却の対象として設定する仮説。


<!-- reference-category: statistics -->

### 対立仮説（Alternative Hypothesis）

帰無仮説に対して、検討する別の仮説。


<!-- reference-category: statistics -->

### p値（p-value）

帰無仮説の下で、観測結果以上に極端な統計量が得られる確率。


<!-- reference-category: statistics -->

### 有意水準（Significance Level）

帰無仮説が正しいときに、それを棄却する確率の上限として設定する値。


<!-- reference-category: statistics -->

### 第一種過誤（Type I Error）

帰無仮説が正しいのに、それを棄却する誤り。


<!-- reference-category: statistics -->

### 第二種過誤（Type II Error）

帰無仮説が誤っているのに、それを棄却しない誤り。


<!-- reference-category: statistics -->

### 検出力（Statistical Power）

対立仮説の指定した条件で、帰無仮説を棄却できる確率。


<!-- reference-category: statistics -->

### 効果量（Effect Size）

平均差や関連など、効果の大きさを表す尺度。


<!-- reference-category: statistics -->

### 多重検定（Multiple Testing）

複数の検定を行うこと。全体の過誤率などへの対応が必要となる。


<!-- reference-category: statistics -->

### ブートストラップ（Bootstrap）

観測標本から復元抽出を繰り返し、推定量のばらつきなどを評価する方法。


<!-- reference-category: statistics -->

### モンテカルロ法（Monte Carlo Method）

乱数による標本を用い、積分や確率などを数値的に推定する方法。


<!-- reference-category: statistics -->

### マルコフ連鎖モンテカルロ（Markov Chain Monte Carlo／MCMC）

目的の分布を定常分布に持つマルコフ連鎖などを使う標本生成法。


<!-- reference-category: statistics -->

### 回帰分析（Regression Analysis）

説明変数と目的変数の関係をモデル化し、推定や予測などを行う方法。


<!-- reference-category: statistics -->

### 線形回帰（Linear Regression）

パラメータについて線形なモデルで、目的変数と説明変数の関係を表す回帰。


<!-- reference-category: statistics -->

### ロジスティック回帰（Logistic Regression）

入力の線形結合などをロジスティック関数へ通し、二値の条件付き確率を表すモデル。


<!-- reference-category: statistics -->

### 交差検証（Cross-validation／CV）

データの訓練用と評価用の分割を変え、モデル性能などを評価する方法。


<!-- reference-category: statistics -->

### 主成分分析（Principal Component Analysis／PCA）

分散が大きい直交方向を求め、データを低次元で表す方法。


<!-- reference-category: statistics -->

### クラスタリング（Clustering）

類似性などに基づいて、データを複数の群へ分ける方法。


<!-- reference-category: statistics -->

### k-means（k平均法）

各点と所属する中心との二乗距離の総和などを小さくするよう、k個の群を求める方法。


<!-- reference-category: statistics -->

### 外れ値（Outlier）

他の観測と比べ、定めた尺度で大きく離れた値や観測。


<!-- reference-category: statistics -->

### 欠損値（Missing Value）

観測や記録が得られず、値が存在しないデータ項目。


<!-- reference-category: statistics -->

### 因果推論（Causal Inference）

介入によって結果がどう変わるかなどの、因果的な関係を推論すること。


<!-- reference-category: statistics -->

### 交絡（Confounding）

原因候補と結果の両方へ関係する要因などによって、因果効果の推定がゆがむこと。


<!-- reference-category: statistics -->

### 無作為化比較試験（Randomized Controlled Trial／RCT）

対象を無作為に群へ割り付け、介入の効果を比較する試験。


<!-- reference-category: statistics -->

### 相互情報量（Mutual Information）

二変数の同時分布と周辺分布の積の差異から、依存の強さを表す尺度。


<!-- reference-category: quality -->

## 品質保証・テスト


<!-- reference-category: quality -->

### 品質保証（Quality Assurance／QA）

品質要求を満たすという確信を得るため、工程や仕組みを整備・確認する活動。


<!-- reference-category: quality -->

### 品質管理（Quality Control／QC）

品質要求を満たすため、成果物や工程の品質を管理する活動。


<!-- reference-category: quality -->

### テストケース（Test Case）

前提、入力、操作、期待結果などを定めた試験の単位。


<!-- reference-category: quality -->

### テストオラクル（Test Oracle）

試験結果が正しいかを判定するための根拠や仕組み。


<!-- reference-category: quality -->

### テスト計画（Test Plan）

試験の対象、目的、方法、体制、日程、完了条件などを定めた計画。


<!-- reference-category: quality -->

### 単体テスト（Unit Test）

関数やモジュールなど、定めた小さな単位を検証する試験。


<!-- reference-category: quality -->

### 結合テスト（Integration Test）

<!-- reference-aliases: ["結合評価"] -->

複数の構成要素を接続し、その相互作用を検証する試験。


<!-- reference-category: quality -->

### システムテスト（System Test）

統合されたシステム全体を、要求などに照らして検証する試験。


<!-- reference-category: quality -->

### 受入テスト（Acceptance Test）

利用者や発注者などが、受入条件を満たすか確認する試験。


<!-- reference-category: quality -->

### 回帰テスト（Regression Test）

変更によって、従来の機能や品質が損なわれていないか確認する試験。


<!-- reference-category: quality -->

### スモークテスト（Smoke Test）

後続の詳しい試験へ進めるか判断するため、主要な基本動作を確認する試験。


<!-- reference-category: quality -->

### 探索的テスト（Exploratory Testing）

学習、試験設計、実行を組み合わせ、観察結果に応じて調査する試験方法。


<!-- reference-category: quality -->

### ブラックボックステスト（Black-box Testing）

内部構造よりも、要求された入出力や外部動作に基づく試験。


<!-- reference-category: quality -->

### ホワイトボックステスト（White-box Testing）

内部構造や制御・データの流れに基づく試験。


<!-- reference-category: quality -->

### 同値分割（Equivalence Partitioning）

同じように処理されると考える入力などを分け、代表値で試験する方法。


<!-- reference-category: quality -->

### 境界値分析（Boundary Value Analysis）

条件の境界やその近傍を選び、誤りを検出する試験設計方法。


<!-- reference-category: quality -->

### デシジョンテーブル（Decision Table）

条件の組合せと、それに対応する動作を表で整理する方法。


<!-- reference-category: quality -->

### 状態遷移テスト（State Transition Testing）

状態とイベントに応じた遷移や出力を検証する試験。


<!-- reference-category: quality -->

### ペアワイズテスト（Pairwise Testing）

因子の値の組合せについて、任意の二因子の組を覆うように試験を選ぶ方法。


<!-- reference-category: quality -->

### プロパティベーステスト（Property-based Testing）

広い入力について成立すべき性質を記述し、生成した入力などで検証する方法。


<!-- reference-category: quality -->

### メタモルフィックテスト（Metamorphic Testing）

直接の正解が得にくい場合などに、入力変換に対して成立すべき結果の関係を検証する方法。


<!-- reference-category: quality -->

### ミューテーションテスト（Mutation Testing）

コードへ小さな変更を加え、その誤りを既存テストが検出できるか調べる方法。


<!-- reference-category: quality -->

### カバレッジ（Test Coverage）

文、分岐、要求など、指定した対象を試験がどれだけ実行・確認したかを表す尺度。


<!-- reference-category: quality -->

### 分岐網羅（Branch Coverage）

制御分岐の各結果を、試験で実行した割合などの尺度。


<!-- reference-category: quality -->

### 条件網羅（Condition Coverage）

個々の論理条件が、真と偽の両方を取るようにする網羅基準。


<!-- reference-category: quality -->

### MC/DC（Modified Condition Decision Coverage）

各条件が、他の条件とは独立して判定結果へ影響することを確認する網羅基準。


<!-- reference-category: quality -->

### テストダブル（Test Double）

試験のために、本来の依存対象を置き換える代用品の総称。


<!-- reference-category: quality -->

### スタブ（Stub）

試験に必要な、あらかじめ定めた応答などを返す代用品。


<!-- reference-category: quality -->

### モック（Mock）

期待する呼出しなどを定め、その相互作用を検証する代用品。


<!-- reference-category: quality -->

### フィクスチャ（Test Fixture）

試験の前提となるデータ、状態、資源などの準備物。


<!-- reference-category: quality -->

### フレイキーテスト（Flaky Test）

同じ対象に対して、環境やタイミングなどにより成功と失敗が変わる不安定な試験。


<!-- reference-category: quality -->

### 負荷試験（Load Testing）

想定する要求量などを与え、応答や資源利用を確認する試験。


<!-- reference-category: quality -->

<span id="ストレス試験stress-testing"></span>

### ストレス試験（Stress Testing; ストレステスト）

通常の想定を超える負荷や制約を与え、限界と異常時の挙動を調べる試験。資産管理の条件比較では、仮定した不利な価格変動等の影響を確認する。システムの性能試験と金融上の条件比較では、対象と評価基準を分ける。[金融分野での原則](https://www.bis.org/publications/201810-guidelines-stress-testing-principles)も参照。


<!-- reference-category: quality -->

### 耐久試験（Soak Testing）

長時間の実行によって、資源の増加や性能低下などを調べる試験。


<!-- reference-category: quality -->

### 障害注入（Fault Injection）

意図的に障害を発生させ、検出、制御、回復などを検証する方法。


<!-- reference-category: quality -->

### 復旧試験（Recovery Testing）

障害後に、機能やデータを定めた状態へ戻せるか確認する試験。


<!-- reference-category: quality -->

### 互換性試験（Compatibility Testing）

対象となる環境や他の製品などとの組合せで、要求を満たすか確認する試験。


<!-- reference-category: quality -->

### 形式手法（Formal Methods）

数学的な記述や推論によって、仕様や実装の性質を扱う方法。


<!-- reference-category: quality -->

### モデル検査（Model Checking）

有限状態などのモデルを探索し、指定した性質が成立するか検査する方法。


<!-- reference-category: quality -->

### 定理証明（Theorem Proving）

公理や推論規則に従い、命題が導出できることを示すこと。


<!-- reference-category: quality -->

### 欠陥（Defect／バグ）

要求や期待に対する、成果物や実装の不備。


<!-- reference-category: quality -->

### 障害（Failure）

システムが、要求された機能や性能などを提供できない事象。


<!-- reference-category: quality -->

### 根本原因分析（Root Cause Analysis／RCA）

表面の事象だけでなく、その発生を引き起こす原因を調べる活動。


<!-- reference-category: quality -->

### テスト駆動開発（Test-driven Development／TDD）

失敗するテストの作成、実装、設計改善を短い周期で繰り返す開発方法。


<!-- reference-category: quality -->

### 振舞駆動開発（Behavior-driven Development／BDD）

具体的な振る舞いの例などを共有し、要求と開発・検証を結び付ける方法。


<!-- reference-category: quality -->

### 継続的インテグレーション（Continuous Integration／CI）

変更を頻繁に統合し、自動ビルドや試験で問題を早期に検出する開発の実践。


<!-- reference-category: quality -->

### 継続的デリバリー（Continuous Delivery）

変更を検証し、必要なときに安全にリリースできる状態へ保つ実践。


<!-- reference-category: quality -->

### 継続的デプロイ（Continuous Deployment）

検証を通過した変更を、自動的に本番環境へ反映する実践。


<!-- reference-category: project -->

## プロジェクト管理・開発管理


<!-- reference-category: project -->

### プロジェクト（Project）

固有の成果を得るため、開始と終了を持って行う取組み。


<!-- reference-category: project -->

### プロジェクト憲章（Project Charter）

目的、権限、主要な条件などを示し、プロジェクトを正式に認める文書。


<!-- reference-category: project -->

### WBS（Work Breakdown Structure）

成果物などを基に、プロジェクトの作業範囲を階層的に分解した構造。


<!-- reference-category: project -->

### マイルストーン（Milestone）

重要な達成や判断などを示す、計画上の区切り。


<!-- reference-category: project -->

### クリティカルパス（Critical Path）

依存関係と所要期間から、全体の最短完了時期を決める作業経路。


<!-- reference-category: project -->

### フロート（Float／Slack）

全体などの完了時期へ影響させず、作業を遅らせられる余裕時間。


<!-- reference-category: project -->

### PERT（Program Evaluation and Review Technique）

作業の依存関係と時間見積りなどから、日程を分析する方法。


<!-- reference-category: project -->

### ガントチャート（Gantt Chart）

作業の実施期間や進捗などを、時間軸上の帯で表す図。


<!-- reference-category: project -->

### EVM（Earned Value Management）

計画価値、出来高、実コストを用いて、費用や日程の実績を管理する方法。


<!-- reference-category: project -->

### 変更管理（Change Control）

変更要求の影響を評価し、承認、実施、追跡などを行うこと。


<!-- reference-category: operations -->

### 構成管理（Configuration Management）

構成要素と版、関係、変更、状態などを識別・管理すること。


<!-- reference-category: project -->

### 課題管理（Issue Management）

解決すべき問題を記録し、担当、期限、対応状況などを管理すること。


<!-- reference-category: project -->

### リスク登録簿（Risk Register）

特定したリスクと、その評価、責任者、対応策などを記録した一覧。


<!-- reference-category: governance -->

### RACI（Responsible Accountable Consulted Informed）

実行責任、最終責任、相談先、報告先を整理する責任分担の表現。


<!-- reference-category: project -->

### 調達管理（Procurement Management）

外部から取得する製品やサービスについて、契約、取得、履行などを管理すること。


<!-- reference-category: project -->

### 固定価格契約（Fixed-price Contract）

合意した範囲に対し、原則として一定の価格を定める契約方式。


<!-- reference-category: project -->

### 準委任契約（Quasi-mandate Contract）

法律行為以外の事務処理を委託する契約。責務や報酬などは契約と適用法に従う。


<!-- reference-category: project -->

### 請負契約（Contract for Work）

仕事の完成と、その結果への報酬などを約する契約。


<!-- reference-category: project -->

### スプリント（Sprint）

Scrumで、価値を生む作業などを行う一か月以下の固定長の期間。


<!-- reference-category: project -->

### プロダクトバックログ（Product Backlog）

プロダクトの改善に必要なものを、順序付けして管理する一覧。


<!-- reference-category: project -->

### スプリントバックログ（Sprint Backlog）

スプリント目標、選択した項目、実現するための計画をまとめたもの。


<!-- reference-category: project -->

### プロダクトオーナー（Product Owner）

Scrumで、プロダクトの価値を最大化し、バックログの管理などに責任を持つ役割。


<!-- reference-category: project -->

### スクラムマスター（Scrum Master）

Scrumの理解と実践を支援し、チームなどの有効性に責任を持つ役割。


<!-- reference-category: project -->

### 完成の定義（Definition of Done／DoD）

インクリメントが満たすべき、共通の品質基準などを明示したもの。


<!-- reference-category: project -->

### レトロスペクティブ（Retrospective）

進め方や相互作用などを振り返り、改善策を決める活動。


<!-- reference-category: project -->

### ストーリーポイント（Story Point）

作業の相対的な大きさなどを、チーム内で見積もるための単位。


<!-- reference-category: project -->

### ベロシティ（Velocity）

反復期間などに完了した見積り量。チーム間の単純な生産性比較には向かない。


<!-- reference-category: project -->

### カンバン（Kanban）

作業の流れを可視化し、仕掛りの制限などで流れを改善する方法。


<!-- reference-category: project -->

### WIP制限（Work in Progress Limit）

同時に進行中とする作業の量へ上限を設けること。


<!-- reference-category: operations -->

### バージョン管理（Version Control）

ファイルなどの版と変更履歴を保存し、比較や復元を可能にする仕組み。


<!-- reference-category: operations -->

### ブランチ（Branch）

他の作業系列と分けて、変更を進めるための履歴の系列。


<!-- reference-category: operations -->

### マージ（Merge）

異なる系列の変更を、共通の履歴や内容へ統合すること。


<!-- reference-category: operations -->

### プルリクエスト（Pull Request／PR）

変更の比較、レビュー、統合などを依頼・管理する仕組み。


<!-- reference-category: operations -->

### セマンティックバージョニング（Semantic Versioning／SemVer）

公開APIの互換性などに基づき、主版・副版・修正版の三つの番号を使う規約。


<!-- reference-category: operations -->

### フィーチャーフラグ（Feature Flag）

機能の有効・無効などを、コードの配布と分けて切り替える仕組み。


<!-- reference-category: operations -->

### ブルーグリーンデプロイ（Blue-green Deployment）

二組の環境を用意し、稼働先の切替によって新版を公開する方式。


<!-- reference-category: operations -->

### カナリアリリース（Canary Release）

一部の利用者や通信へ先に新版を提供し、結果を見ながら範囲を広げる方式。


<!-- reference-category: operations -->

### ローリング更新（Rolling Update）

複数の実行単位を、順次新しい版へ入れ替える方式。


<!-- reference-category: operations -->

### ロールフォワード（Roll Forward）

修正版などを追加適用し、障害や不整合を解消すること。


<!-- reference-category: operations -->

### DevOps（Development and Operations）

開発と運用の協働を通じ、変更の提供と安定稼働を両立させる実践や文化。


<!-- reference-category: operations -->

### SRE（Site Reliability Engineering）

信頼性の目標に対し、ソフトウェア工学の方法で運用などを設計・改善する実践。


<!-- reference-category: operations -->

### ポストモーテム（Postmortem）

障害の経緯、影響、原因、再発防止などを振り返る報告や活動。


<!-- reference-category: operations -->

### ランブック（Runbook）

定型作業や障害対応などの実行手順を整理した運用文書。


<!-- reference-category: operations -->

### プレイブック（Playbook）

状況や判断に応じた対応方針、手順、役割などをまとめた資料。


<!-- reference-category: operations -->

## ITサービス管理・ガバナンス・監査


<!-- reference-category: operations -->

### ITサービスマネジメント（IT Service Management／ITSM）

利用者へ価値を提供するため、ITサービスの計画、提供、改善などを管理すること。


<!-- reference-category: operations -->

### サービスカタログ（Service Catalogue）

利用可能なサービスと、その内容、条件、窓口などをまとめた情報。


<!-- reference-category: operations -->

### SLA（Service Level Agreement）

提供者と利用者などが合意した、サービス水準と責務などの取り決め。


<!-- reference-category: operations -->

### SLO（Service Level Objective）

サービスの信頼性などについて、達成すべき目標水準。


<!-- reference-category: operations -->

### SLI（Service Level Indicator）

サービス水準を測るための具体的な指標。


<!-- reference-category: operations -->

### エラーバジェット（Error Budget）

SLOから定まる、許容する失敗や停止などの量。


<!-- reference-category: operations -->

### インシデント管理（Incident Management）

サービスの中断や品質低下に対し、正常な提供を回復するための活動。


<!-- reference-category: operations -->

### 問題管理（Problem Management）

インシデントの原因や潜在的な原因を管理し、影響や再発を抑える活動。


<!-- reference-category: operations -->

### 既知のエラー（Known Error）

原因などが分析され、恒久対策が未完了などの状態で管理される問題。


<!-- reference-category: operations -->

### 回避策（Workaround）

根本原因を解消せず、影響を避けたり軽減したりする方法。


<!-- reference-category: operations -->

### サービス要求（Service Request）

情報提供、利用権限、定型作業など、利用者からの通常の依頼。


<!-- reference-category: operations -->

### 変更イネーブルメント（Change Enablement）

リスク評価や承認などによって、有益な変更を進めやすくする実践。


<!-- reference-category: operations -->

### サービス構成管理（Service Configuration Management）

サービスを構成する項目と、その関係や状態の情報を管理すること。


<!-- reference-category: operations -->

### CMDB（Configuration Management Database）

構成項目と、その属性・関係などを保持するデータベース。


<!-- reference-category: operations -->

### 可用性管理（Availability Management）

合意した可用性を満たすため、設計、測定、改善などを行うこと。


<!-- reference-category: operations -->

### 容量管理（Capacity Management）

現在と将来の需要に対し、必要な資源量と費用などを管理すること。


<!-- reference-category: operations -->

### サービス継続管理（Service Continuity Management）

重大な障害や災害時にも、必要なサービスを維持・回復するための管理。


<!-- reference-category: operations -->

### 事業継続計画（Business Continuity Plan／BCP）

重大な中断に対し、重要業務の継続・復旧を行うための計画。


<!-- reference-category: operations -->

### 事業影響度分析（Business Impact Analysis／BIA）

業務の中断が与える影響と時間的な変化などを分析すること。


<!-- reference-category: operations -->

### RTO（Recovery Time Objective／目標復旧時間）

中断した機能などを回復するまでの、目標とする時間。


<!-- reference-category: operations -->

### RPO（Recovery Point Objective／目標復旧時点）

障害時に、どの時点までのデータを回復するかの目標。


<!-- reference-category: operations -->

### MTBF（Mean Time Between Failures）

修復可能な対象について、故障と次の故障の間の稼働時間の平均。


<!-- reference-category: operations -->

### MTTR（Mean Time to Repair／平均修復時間）

故障した対象を修復するまでの時間の平均。復旧など別の意味で使う場合は対象を明示する。


<!-- reference-category: operations -->

### バックアップ（Backup）

障害や誤操作などに備え、データなどを復元可能な形で複製・保持すること。


<!-- reference-category: operations -->

### フルバックアップ（Full Backup）

指定した対象の全体を保存するバックアップ方式。


<!-- reference-category: operations -->

### 差分バックアップ（Differential Backup）

基準となるフルバックアップからの変更分を保存する方式。


<!-- reference-category: operations -->

### 増分バックアップ（Incremental Backup）

直前のバックアップなどからの変更分を保存する方式。


<!-- reference-category: operations -->

### リストア（Restore）

保存したバックアップなどから、対象のデータや機能を戻すこと。


<!-- reference-category: architecture; tags: operations -->

### フェイルセーフ（Fail-safe）

故障時に、安全側の状態へ移るようにする設計。


<!-- reference-category: architecture; tags: operations -->

### フールプルーフ（Foolproof）

誤操作が起きにくく、起きても危険などにつながりにくくする設計。


<!-- reference-category: operations -->

### オブザーバビリティ（Observability／可観測性）

外部から得る出力などを基に、内部状態を把握できる度合い。


<!-- reference-category: operations -->

### メトリクス（Metrics）

処理数、遅延、資源量など、状態を定量的に表す測定値。


<!-- reference-category: operations -->

### トレーシング（Tracing）

一連の処理が複数の要素を通る経路や時間などを追跡すること。


<!-- reference-category: operations -->

### ログローテーション（Log Rotation）

ログを区切り、古いものの圧縮・削除などによって保存量を管理すること。


<!-- reference-category: operations -->

### ヘルスチェック（Health Check）

システムや構成要素が利用可能かなどを、定めた方法で確認する処理。


<!-- reference-category: governance -->

### ITガバナンス（IT Governance）

組織の目標に沿ってITを方向付け、評価・監視する仕組み。


<!-- reference-category: governance -->

### 内部統制（Internal Control）

業務の有効性、報告の信頼性、法令遵守などの目的を支える組織的な仕組み。


<!-- reference-category: governance -->

### システム監査（Information Systems Audit）

情報システムのリスクや統制などを、独立した立場で検証・評価する活動。


<!-- reference-category: governance -->

### 監査証拠（Audit Evidence）

監査上の判断や結論を裏付ける、確認可能な情報。


<!-- reference-category: governance -->

### 監査証跡（Audit Trail）

取引や操作などを、発生から結果まで追跡できる記録のつながり。


<!-- reference-category: governance -->

### 準拠性（Compliance）

法令、規則、契約、標準などの要求に従う性質。


<!-- reference-category: governance -->

### 説明責任（Accountability for Decisions）

判断や行為の内容と根拠などを、関係者へ説明する責任。


<!-- reference-category: governance -->

### データガバナンス（Data Governance）

データの権限、責任、品質、利用などを、組織として方向付け管理する枠組み。


<!-- reference-category: governance -->

### データスチュワード（Data Steward）

担当するデータの定義や品質などを、日常的に維持・調整する役割。


<!-- reference-category: governance -->

### データオーナー（Data Owner）

担当するデータの利用や管理の方針などに、責任を持つ主体。


<!-- reference-category: database; tags: governance -->

### データリネージ（Data Lineage）

データの取得、変換、移動などの経路を追跡する情報。


<!-- reference-category: database; tags: governance -->

### データ品質（Data Quality）

正確性、完全性、適時性など、利用目的に対してデータが適切である度合い。


<!-- reference-category: database; tags: governance -->

### マスターデータ管理（Master Data Management／MDM）

顧客や製品などの共通基礎データを、整合した定義で管理すること。


<!-- reference-category: database; tags: governance -->

### メタデータ（Metadata）

データの意味、形式、由来、管理条件などを説明するデータ。


<!-- reference-category: database; tags: governance -->

### データ辞書（Data Dictionary）

データ項目の意味、型、制約などをまとめた定義集。


<!-- reference-category: operations -->

### ライフサイクル管理（Lifecycle Management）

作成、利用、変更、保管、廃止などの段階を通じて対象を管理すること。


<!-- reference-category: business -->

## 業務・組織とAI導入


<!-- reference-category: business -->

### IPOモデル（Input Process Output／IPO）

活動を入力、処理、出力に分け、その境界や必要な情報を整理するモデル。


<!-- reference-category: business -->

### SIPOC（Suppliers Inputs Process Outputs Customers）

供給者、入力、プロセス、出力、顧客を対応付け、業務の全体像を整理する方法。


<!-- reference-category: business -->

### 階層的タスク分析（Hierarchical Task Analysis／HTA）

目的を達成する作業を下位のタスクへ分解し、実施の計画や条件を整理する方法。


<!-- reference-category: business -->

### ECRS（Eliminate Combine Rearrange Simplify）

排除、結合、順序変更、簡素化の観点で、業務の改善を検討する方法。


<!-- reference-category: database; tags: business -->

### 構造化データ（Structured Data）

項目や型など、あらかじめ定めた構造に従って表現されたデータ。


<!-- reference-category: database; tags: business -->

### 半構造化データ（Semi-structured Data）

固定的な表だけによらず、タグやキーなどによって構造を表すデータ。


<!-- reference-category: database; tags: business -->

### 非構造化データ（Unstructured Data）

一定の表や項目の構造へ、そのまま当てはめにくい文書や画像などのデータ。


<!-- reference-category: ai-ml -->

### OCR（Optical Character Recognition／光学文字認識）

文書画像などから文字を認識し、機械処理できる文字列へ変換する技術。


<!-- reference-category: web; tags: business -->

### Webhook（ウェブフック）

イベントの発生時に、登録された接続先へHTTP要求などで通知する仕組み。


<!-- reference-category: software -->

### トリガー（Trigger）

イベント、時刻、条件など、処理開始の契機となるもの。


<!-- reference-category: software -->

### 条件分岐（Conditional Branch）

条件の評価結果に応じて、実行する処理を選ぶ構造。


<!-- reference-category: computer-science -->

### 変数（Variable）

プログラムや数式で、値を参照・表現するために用いる名前や記号。


<!-- reference-category: computer-science -->

### 定数（Constant）

対象の計算や処理の範囲で、変化しないものとして扱う値。


<!-- reference-category: governance -->

### CoE（Center of Excellence）

専門知識や標準、支援機能を集約し、組織内の取組みを支える拠点や体制。


<!-- reference-category: governance -->

### 心理的安全性（Psychological Safety）

対人関係上のリスクを伴う発言や行動をしても安全だと、チーム内で共有される認識。


<!-- reference-category: governance -->

### 組織文化（Organizational Culture）

組織の行動や判断に影響する、共有された価値観や慣行など。


<!-- reference-category: governance -->

### 組織的学習（Organizational Learning）

経験や知識の共有を通じて、組織の理解や行動を変える過程。


<!-- reference-category: governance -->

### スキルギャップ（Skill Gap）

必要な能力と、現在持つ能力との差。


<!-- reference-category: governance -->

### リスキリング（Reskilling）

新しい職務や変化した業務へ対応するため、必要な技能を学ぶこと。


<!-- reference-category: governance -->

### アップスキリング（Upskilling）

現在の職務などで、より高度な能力を得るために学ぶこと。


<!-- reference-category: governance -->

### 組織の準備度（Organizational Readiness）

新しい取組みを進めるための、意欲、能力、資源などが整っている度合い。


<!-- reference-category: governance -->

### 定着化（Adoption and Sustainment）

導入した仕組みが、継続して日常の業務へ組み込まれるようにすること。


<!-- reference-category: business -->

### ピボット（Pivot）

学習した結果に基づき、目的の達成方法や事業上の仮説を大きく変更すること。


<!-- reference-category: business -->

### Go/No-Go判断（Go No-go Decision）

定めた条件や検証結果から、次の段階へ進むかを判断すること。


<!-- reference-category: business -->

### 早期失敗（Fail Fast）

小さな範囲で仮説の不成立を早く把握し、追加の損失を抑えながら学ぶ考え方。


<!-- reference-category: business -->

### DAU（Daily Active Users）

一日などの対象期間内に、定めた利用行動を行った利用者数。


<!-- reference-category: business -->

### MAU（Monthly Active Users）

一か月などの対象期間内に、定めた利用行動を行った利用者数。


<!-- reference-category: business -->

### 自動化率（Automation Rate）

対象となる作業や件数のうち、自動で処理した部分の割合。対象と分母を定めて使う。


<!-- reference-category: business -->

### エスカレーション（Escalation）

解決権限や能力などを持つ別の担当へ、判断や対応を引き上げること。


<!-- reference-category: governance; tags: business -->

### 人的監督（Human Oversight）

自動処理の動作や影響を人間が把握し、必要に応じて介入できるようにすること。


<!-- reference-category: ai-ml -->

### 小規模言語モデル（Small Language Model／SLM）

相対的に小さい計算・記憶資源での利用などを意識した言語モデル。共通の規模境界はない。


<!-- reference-category: ai-ml -->

### 汎用人工知能（Artificial General Intelligence／AGI）

多様な知的課題へ広く適応するAIを指す概念。能力や達成の判定基準は一意ではない。


<!-- reference-category: ai-ml -->

### 人工超知能（Artificial Superintelligence／ASI）

広い知的課題で人間の能力を上回るAIを想定した概念。実現済みの一般的分類としては扱わない。


<!-- reference-category: computer-science -->

## 補足する基礎概念


<!-- reference-category: computer-science -->

### ビット（Bit）

二つの値を区別する、情報量の基本単位。


<!-- reference-category: computer-science -->

### バイト（Byte）

通常八ビットを一組として扱う情報の単位。


<!-- reference-category: computer-science -->

### 文字コード（Character Encoding）

文字や符号位置を、バイト列などへ対応付ける規則。


<!-- reference-category: computer-science -->

### Unicode（ユニコード）

多言語の文字などへ符号位置を割り当て、処理の規則を定める文字の標準。


<!-- reference-category: computer-science -->

### UTF-8（Unicode Transformation Format 8-bit）

Unicodeの符号位置を、一から四バイトで表す符号化方式。


<!-- reference-category: computer-science -->

### 文字列の正規化（Unicode Normalization）

文字列の等価な表現を、定めた規則で共通の形へ変換すること。本項では文字の正規化を指す。


<!-- reference-category: software -->

### 参照透過性（Referential Transparency）

式をその値で置き換えても、プログラムの振る舞いが変わらない性質。


<!-- reference-category: software -->

### 純粋関数（Pure Function）

同じ入力に同じ結果を返し、外部の観測可能な状態を変更しない関数。


<!-- reference-category: software -->

### 副作用（Side Effect）

関数などが、戻り値の生成以外に外部状態の変更などを行うこと。


<!-- reference-category: software -->

### クロージャー（Closure）

関数と、その定義時の環境への参照などを組み合わせたもの。


<!-- reference-category: software -->

### 高階関数（Higher-order Function）

関数を引数に取るか、結果として関数を返す関数。


<!-- reference-category: software -->

### 型推論（Type Inference）

明示された型などの情報から、式や変数の型を自動的に求めること。


<!-- reference-category: software -->

### 静的型付け（Static Typing）

プログラムの実行前などに、型に関する条件を検査する方式。


<!-- reference-category: software -->

### 動的型付け（Dynamic Typing）

実行時の値などに基づいて、型に関する操作の可否を扱う方式。


<!-- reference-category: software -->

### ジェネリクス（Generics）

型をパラメータとして、複数の型に共通の処理や構造を記述する仕組み。


<!-- reference-category: software -->

### 直列化（Serialization）

構造を持つデータを、保存や通信に使える列などの表現へ変換すること。


<!-- reference-category: software -->

### 逆直列化（Deserialization）

保存・通信用の表現を、処理に使うデータ構造へ戻すこと。


<!-- reference-category: software -->

### API（Application Programming Interface）

ソフトウェアの機能やデータを、他のプログラムから利用するための境界と規約。


<!-- reference-category: software -->

### SDK（Software Development Kit）

特定の環境や機能を利用する開発のために、ライブラリ、ツール、文書などをまとめたもの。


<!-- reference-category: computer-science -->

### ABI（Application Binary Interface）

機械語レベルでの呼出し規約やデータ配置など、バイナリ間の接続条件。


<!-- reference-category: computer-science -->

### コンパイラー（Compiler）

プログラムを解析し、別の言語や機械語などへ変換するソフトウェア。


<!-- reference-category: computer-science -->

### インタープリター（Interpreter）

プログラムの記述や中間表現などを解釈し、実行する仕組み。


<!-- reference-category: computer-science -->

### JITコンパイル（Just-in-time Compilation／JIT）

実行時に必要な部分などを、機械語などへ変換する方式。


<!-- reference-category: computer-science -->

### リンカー（Linker）

複数のオブジェクトコードなどを結合し、参照を解決して実行形式などを作るツール。


<!-- reference-category: computer-science -->

### パーサー（Parser／構文解析器）

入力を文法に照らして解析し、構文木などの構造を得る処理系。


<!-- reference-category: computer-science -->

### 抽象構文木（Abstract Syntax Tree／AST）

プログラムなどの構文上の本質的な構造を、木として表したもの。


<!-- reference-category: computer-science -->

### 中間表現（Intermediate Representation／IR）

解析や最適化、コード生成の間で用いる、プログラムの内部表現。


<!-- reference-category: software -->

### 型安全性（Type Safety）

型の規則に反する操作などが、規定した方法で防止・検出される性質。


<!-- reference-category: software -->

### メモリ安全性（Memory Safety）

不正な領域への参照や解放後の利用など、記憶の扱いに関する誤りを防ぐ性質。


<!-- reference-category: software -->

### 所有権（Ownership）

資源や値の管理責任を特定の主体へ対応付け、移動や参照を制御する考え方。


<!-- reference-category: software -->

### 不変データ（Immutable Data）

作成した後に、内容を変更しないデータ。


<!-- reference-category: computer-science -->

### コピーオンライト（Copy on Write／CoW）

共有しているデータへ変更が必要になった時点で、分離したコピーを作る方式。


<!-- reference-category: computer-science -->

### ゼロコピー（Zero-copy）

データの転送や処理で、不要なコピーを省く方式。


<!-- reference-category: computer-science -->

### バッファー（Buffer）

速度差の吸収や一括処理などのため、データを一時的に保持する領域。


<!-- reference-category: computer-science -->

### ストリーム（Stream）

一連のデータを、順次読み取り・書き込みする抽象。


<!-- reference-category: quality -->

## 評価・計算の補足


<!-- reference-category: quality -->

### 真陽性（True Positive／TP）

実際に陽性である対象を、陽性と判定した結果。


<!-- reference-category: quality -->

### 偽陽性（False Positive／FP）

実際には陰性である対象を、陽性と判定した結果。


<!-- reference-category: quality -->

### 真陰性（True Negative／TN）

実際に陰性である対象を、陰性と判定した結果。


<!-- reference-category: quality -->

### 偽陰性（False Negative／FN）

実際には陽性である対象を、陰性と判定した結果。


<!-- reference-category: quality -->

### 混同行列（Confusion Matrix）

実際のクラスと予測したクラスの組合せごとに、件数などを整理した表。


<!-- reference-category: quality -->

### ROC曲線（Receiver Operating Characteristic Curve）

判定閾値を変えたときの、偽陽性率と真陽性率の関係を表す曲線。


<!-- reference-category: quality -->

### AUC（Area under the Curve）

指定した曲線の下の面積。どの曲線のどの範囲かを明示して使う。


<!-- reference-category: quality -->

### PR曲線（Precision-recall Curve）

判定閾値などを変えたときの、適合率と再現率の関係を表す曲線。


<!-- reference-category: quality -->

### マクロ平均（Macro Average）

クラスなどごとに指標を求め、それぞれを等しい重みで平均する方法。


<!-- reference-category: quality -->

### マイクロ平均（Micro Average）

クラスなどをまたいで判定件数を合計し、その合計から指標を求める方法。


<!-- reference-category: quality -->

### 重み付き平均（Weighted Average）

各値へ指定した重みを与え、重みの総和で正規化して求める平均。


<!-- reference-category: statistics -->

### 標準誤差（Standard Error／SE）

推定量の標本分布の標準偏差、またはその推定値。


<!-- reference-category: statistics -->

### 中央値（Median）

順序付けたデータや分布を、上下に半分ずつ分ける位置の値。


<!-- reference-category: statistics -->

### 分位点（Quantile）

累積する割合の指定に対応する、分布やデータの境界となる値。


<!-- reference-category: statistics -->

### パーセンタイル（Percentile）

割合を百分率で指定した分位点。


<!-- reference-category: statistics -->

### 四分位範囲（Interquartile Range／IQR）

第三四分位点と第一四分位点の差で表す、ばらつきの尺度。


<!-- reference-category: statistics -->

### 外挿（Extrapolation）

観測した範囲の外側へ、モデルなどを用いて値を推定すること。


<!-- reference-category: statistics -->

### 内挿（Interpolation）

既知の点の間など、観測した範囲内の値を推定すること。


<!-- reference-category: ai-ml; tags: statistics -->

### バイアスと分散（Bias Variance Tradeoff）

推定の系統的なずれと標本による変動を分け、予測誤差などを考える見方。


<!-- reference-category: ai-ml; tags: statistics -->

### L1正則化（Lasso Regularization）

パラメータの絶対値の総和などを罰則に用いる正則化。


<!-- reference-category: ai-ml; tags: statistics -->

### L2正則化（Ridge Regularization）

パラメータの二乗和などを罰則に用いる正則化。


<!-- reference-category: ai-ml; tags: statistics -->

### 早期終了（Early Stopping）

検証性能などを監視し、過学習や不要な計算を抑える時点で学習を止める方法。


<!-- reference-category: ai-ml; tags: statistics -->

### アンサンブル学習（Ensemble Learning）

複数のモデルなどを組み合わせ、予測性能や安定性を改善する方法。


<!-- reference-category: ai-ml; tags: statistics -->

### バギング（Bagging）

再標本化などで複数の学習器を作り、その予測を集約する方法。


<!-- reference-category: ai-ml; tags: statistics -->

### ブースティング（Boosting）

先行する学習器の誤りなどを補うよう、学習器を逐次組み合わせる方法。


<!-- reference-category: ai-ml; tags: statistics -->

### ランダムフォレスト（Random Forest）

標本や特徴の選択へ乱数を用いて複数の決定木を作り、予測を集約する方法。


<!-- reference-category: ai-ml; tags: statistics -->

### 決定木（Decision Tree）

条件による分岐を木として表し、分類や回帰などを行うモデル。


<!-- reference-category: ai-ml; tags: statistics -->

### サポートベクターマシン（Support Vector Machine／SVM）

マージンなどに基づいて、分類境界や回帰関数を求めるモデル。


<!-- reference-category: ai-ml; tags: statistics -->

### カーネル法（Kernel Method）

特徴空間の内積をカーネル関数で計算し、写像を陽に求めずに学習などを行う方法。


<!-- reference-category: ai-ml; tags: statistics -->

### ガウス過程（Gaussian Process／GP）

有限個の点での関数値が、同時に正規分布に従う確率過程。


<!-- reference-category: ai-ml; tags: statistics -->

### ベイズ最適化（Bayesian Optimization）

未知の目的関数を確率モデルで近似し、評価すべき次の点を選ぶ最適化方法。


<!-- reference-category: mathematics -->

### 探索空間（Search Space）

探索で候補として扱う、解やパラメータなどの集合。


<!-- reference-category: mathematics -->

### パレート最適（Pareto Optimality）

複数の目的のうち、他を悪化させずにどれかを改善することができない状態。


<!-- reference-category: mathematics -->

### 多目的最適化（Multi-objective Optimization）

相互に競合し得る、複数の目的関数を扱う最適化。


<!-- reference-category: computer-science -->

<!-- reference-category: computer-science -->

### Python（パイソン）

可読性の高い構文と豊富な標準ライブラリを備えた汎用プログラミング言語。モジュールによる機能分割を支え、自動化、Web処理、データ処理などに用いる。言語そのものと、追加導入する外部パッケージは区別する。[Pythonチュートリアル](https://docs.python.org/3/tutorial/appetite.html)を参照。

<!-- reference-category: web; tags: software -->

### ThreadingHTTPServer（スレッド型HTTPサーバー）

Python標準ライブラリの `http.server` にある、要求をスレッドで処理するHTTPサーバークラス。ブラウザーが事前に接続を開く場合にも対応しやすい。標準実装のセキュリティ検査は基本的な範囲に限られるため、公開範囲や認証などを含む利用条件の検討が必要になる。[Python公式仕様](https://docs.python.org/3/library/http.server.html)を参照。

<!-- reference-category: network; tags: security -->

### Tailscale（テイルスケール）

WireGuardを基盤として端末間の暗号化通信を構成するネットワークサービス。認証された端末や利用者をネットワークへ参加させ、アクセス方針に応じて通信を制御する。接続経路の制御と、接続先アプリの認可は別の責務となる。[公式説明](https://tailscale.com/docs/concepts/what-is-tailscale)を参照。

### Tailscale Serve（テイルスケール・サーブ）

端末内のHTTPサービスやファイルなどを、Tailscaleネットワーク内へ提供する機能。ローカルサービスへのリバースプロキシとして利用できる。インターネット全体への公開を行うFunnelとは公開範囲が異なる。[公式仕様](https://tailscale.com/docs/reference/tailscale-cli/serve)を参照。

<!-- reference-category: gen-ai; tags: software -->

### Codex（コーデックス）

OpenAIが提供するソフトウェア開発支援のAIエージェント。コードの作成、レビュー、修正などを支援する。作業可能な範囲は実行環境や付与された権限に依存し、成果物の受入基準と確認手順は利用者が定める。[公式説明](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)を参照。

<!-- reference-category: security; tags: software -->

### CNG（Cryptography API: Next Generation）

Windowsで暗号処理や鍵の保存・取得などを扱うAPI群。従来のCryptoAPIを置き換える拡張可能な構成を持つ。特定の暗号アルゴリズムの名称ではなく、アプリケーションが暗号機能を利用するための基盤を指す。[Microsoft公式資料](https://learn.microsoft.com/en-us/windows/win32/seccng/about-cng)を参照。

### DPAPI（Data Protection API）

Windowsが提供するデータ保護用API。通常はデータを暗号化した利用者のログオン資格情報と端末を利用して復号を制御する。指定する保護範囲や実行アカウントによって復号条件が変わるため、バックアップやアカウント変更時には復旧条件の確認が必要になる。[CryptProtectDataの仕様](https://learn.microsoft.com/en-us/windows/win32/api/dpapi/nf-dpapi-cryptprotectdata)を参照。

<!-- reference-category: business; tags: software -->

### Excel（Microsoft Excel）

Microsoftの表計算ソフトウェア。セルへ入力した値と数式を使った計算、表の整理、集計や分析などを行う。業務での運用方法と製品の機能は区別して考える。[公式ヘルプ](https://support.microsoft.com/ja-jp/excel/)を参照。

<!-- reference-category: gen-ai; tags: software -->

### GitHub Copilot（ギットハブ・コパイロット）

コードの作成・理解・レビューなどを支援するGitHubのAIアシスタント。開発環境やリポジトリの文脈を使って作業を支援する。他のCopilotという名称の製品とは区別する。[公式説明](https://docs.github.com/en/copilot/get-started/about-github-copilot)を参照。 本サイトの技術調査Bookで「Copilot」と記している開発支援製品はGitHub Copilotを指す。

<!-- reference-category: business -->

### 基準価額（Net Asset Value per Unit; NAV）

投資信託の純資産総額を総口数で割り、表示する口数単位に換算した価額。1口当たりか1万口当たりかなどの単位を確認して保有数量と対応させる。購入時の価額や将来の売却価額とは区別する。[資産運用業協会の説明](https://www.imaj.or.jp/special/toushin-qa100/basic/)を参照。

### 資産配分（Asset Allocation; アセット・アロケーション）

目標配分は目指す資産構成の比率、実績配分は現在の評価額に基づく構成の比率を指す。比較では対象資産と評価時点を揃える。

株式、債券、現金など、資産の種類ごとに保有する割合を定めること。目標とする配分と、価格変動や入出金を反映した実績の配分を区別する。[国民年金基金連合会の用語集](https://www.npfa.or.jp/org/property/glossary.html)を参照。

### リバランス（Rebalancing）

価格変動などで変化した資産の構成割合を、定めた目標や許容範囲へ調整すること。売買だけでなく入出金の配分変更も調整手段となる。実施条件や費用を含む運用ルールと、割合を計算する処理は別に定める。[国民年金基金連合会の用語集](https://www.npfa.or.jp/org/property/glossary.html)を参照。

<!-- reference-category: computer-science -->

### Windows（Microsoft Windows）

Microsoftが提供するOSの系列。プロセス、ファイル、入出力、利用者の環境などを管理し、アプリケーションの実行基盤となる。個々の版や構成によって利用できる機能は異なる。 [根拠資料](https://learn.microsoft.com/en-us/windows/)。

<!-- reference-category: computer-science -->

### Android（アンドロイド）

スマートフォンなどの端末で使われるOS。Android Open Source Projectはその基盤となるソースコードと文書を公開している。端末に搭載される機能や追加サービスと、基盤のOSは区別する。 [根拠資料](https://source.android.com/docs/setup/about)。

<!-- reference-category: business -->

### Word（Microsoft Word）

Microsoftの文書作成ソフトウェア。見出し、段落、表などを使って文書を編集・整形する。ファイル形式を変換する場合は、文書の意味と、見た目の書式の保全を分けて確認する。 [根拠資料](https://support.microsoft.com/ja-jp/word)。

<!-- reference-category: gen-ai -->

### ChatGPT（チャットジーピーティー）

OpenAIが提供する対話型の生成AIサービス。利用者からの入力と対話の文脈に応じて応答する。基盤モデルの名称や系列を指すGPTと、サービスとしてのChatGPTは区別する。本サイトの保守・内製化事例で「GPT」と記している対話製品はChatGPTを指す。 [根拠資料](https://openai.com/index/chatgpt/)。

<!-- reference-category: gen-ai -->

### GPT（Generative Pre-trained Transformer）

Transformerを用い、生成的な事前学習を行う言語モデルの系列・名称。初期の研究では、大量のテキストによる言語モデルの事前学習を下流タスクへ転用した。対話サービスのChatGPTそのものの名称とは区別する。 [根拠資料](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf)。

<!-- reference-category: gen-ai -->

### Microsoft 365 Copilot（マイクロソフト365コパイロット）

Microsoft 365のアプリや業務情報と連携し、文書作成・要約などを支援するAI機能。参照できる情報や動作範囲は権限・設定・利用形態に依存する。コード開発支援のGitHub Copilotとは別の製品である。 [根拠資料](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-overview)。

<!-- reference-category: security -->

### CRA（Cyber Resilience Act; サイバーレジリエンス法）

EU市場に提供されるデジタル要素を持つ製品について、サイバーセキュリティの要件を定めるEU規則。製品のライフサイクルと脆弱性対応を扱う。対象製品・提供者の区分や適用時点は規則に照らして確認する。 [根拠資料](https://digital-strategy.ec.europa.eu/en/policies/cra-summary)。

<!-- reference-category: security -->

### MD5（Message-Digest Algorithm 5）

入力から128ビットのダイジェストを生成するハッシュアルゴリズム。暗号化と復号を行う方式とは異なる。衝突耐性に問題があり、攻撃者による改ざんを防ぐ用途では適切な方式を選び直す必要がある。 [根拠資料](https://www.rfc-editor.org/rfc/rfc6151)。

<!-- reference-category: computer-science -->

### Windowsレジストリ（Windows Registry; レジストリ）

Windowsやアプリケーションの構成情報を、キーと値の階層として格納・参照する仕組み。保存先が同じでも、表示設定と資格情報などでは重要度や復旧方法が異なる。 [根拠資料](https://learn.microsoft.com/en-us/windows/win32/sysinfo/registry)。

<!-- reference-category: computer-science -->

### ユーザープロファイル（User Profile）

OSやアプリが利用者ごとに保持する設定やファイル等の環境。利用者アカウントの識別と、その利用環境を構成する情報は分けて扱う。 [根拠資料](https://learn.microsoft.com/en-us/windows/win32/shell/user-profiles)。

<!-- reference-category: security -->

### 平文（Plaintext）

暗号化の入力、または復号によって得られる元のデータ。文章として人間が読める情報に限らず、バイナリデータも含む。 [根拠資料](https://csrc.nist.gov/glossary/term/plaintext)。

<!-- reference-category: security -->

### 暗号の復号（Decryption; 復号）

暗号文を、適切な鍵と方式を使って元のデータへ戻す処理。文字コードの変換や、言語モデルがトークン列を生成するデコードとは対象が異なる。 [根拠資料](https://csrc.nist.gov/glossary/term/decryption)。

<!-- reference-category: security -->

### 資格情報（Credential; Credentials）

利用者やシステムの認証などに使う情報。パスワード、証明書に対応する鍵、トークン等がある。識別子だけの情報と秘密に保つべき認証材料を区別し、権限と保管方法を定める。 [根拠資料](https://csrc.nist.gov/glossary/term/credential)。

<!-- reference-category: quality -->

### 正常系（Normal Path; Happy Path）

定めた前提と入力の下で処理が正常に完了する経路。何を正常とするかは対象仕様やAPI契約に基づく。Happy Pathが代表的な成功経路を指す場合、正常に完了するすべての分岐を含むとは限らない。[根拠資料](/cases/three-ai-maintenance/implementation-design/) [根拠資料](/cases/three-ai-maintenance/implementation-design/)

<!-- reference-category: quality -->

### 異常系（Exceptional Path; Error Path）

入力不備、資源不足、外部処理失敗など、通常の完了条件を満たさない場合の処理経路。検出、停止、再試行、復旧、利用者への案内を条件に対応付ける。 [根拠資料](/cases/three-ai-maintenance/structuring-failure-handling/)。

<!-- reference-category: software -->

### 安全停止（Safe Stop）

危険な後続処理へ進まないよう、定めた状態や境界で処理を止める設計・動作。何を停止し、何を保全し、どう再開するかを仕様で明確にする。 [根拠資料](/cases/three-ai-maintenance/structuring-failure-handling/)。

<!-- reference-category: computer-science -->

### クラッシュ（Program Crash; 異常終了）

プログラムが処理を継続できず、予期せず終了するなどの現象。観測した停止箇所や例外を手掛かりに、原因を作った処理とその影響を調べる。 [根拠資料](https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/)。

<!-- reference-category: computer-science -->

### メモリダンプ（Memory Dump; クラッシュダンプ; ダンプ）

ある時点のメモリや実行状態を記録したデータ。異常終了時に取得するクラッシュダンプはその一種で、取得設定により含まれる領域や情報量が異なる。[根拠資料](https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/) [根拠資料](https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/)

<!-- reference-category: computer-science -->

### デバッグシンボル（Debug Symbol; シンボル）

実行ファイル内のアドレス等を、関数名・変数名・型などへ対応付けるための情報。調査対象のバイナリと適合する版を使用する。数学記号の意味でのシンボルとは区別する。 [根拠資料](https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/symbols)。

<!-- reference-category: computer-science -->

### 逆アセンブル（Disassembly）

機械語の命令列を、アセンブリ言語の表記へ変換して調べること。元の高水準言語のソースコードをそのまま復元する処理とは異なる。 [根拠資料](https://learn.microsoft.com/en-us/cpp/build/reference/disasm?view=msvc-170)。

<!-- reference-category: computer-science -->

### 未定義動作（Undefined Behavior; UB）

言語仕様が実行結果の要件を定めない動作。特定環境で一度動作した結果から、他の条件でも同じ結果になると推論できない。 [根拠資料](https://eel.is/c++draft/intro.defs)。

<!-- reference-category: quality -->

### 再現条件（Reproduction Conditions）

対象の現象を再び観測するために揃える、版、入力、操作順序、環境などの条件。調査では、条件を記録して変更前後の結果を比較する。 [根拠資料](/cases/ai-technical-investigation/background/)。

<!-- reference-category: quality -->

### 切り分け（Fault Isolation; 切分け）

条件や構成要素を分けて比較し、問題に関係する範囲を絞る調査。変えた条件と観測結果を対応付け、未検証の候補と確認できた原因を区別する。 [根拠資料](/cases/ai-technical-investigation/investigation-scope/)。

<!-- reference-category: quality -->

### 仮説検証（Hypothesis Validation）

考えた説明や原因候補について、観測・試験・コード等との照合で成立範囲を確かめること。統計的な仮説検定は、明示した確率モデルの下で行う別の手続である。 [根拠資料](/cases/ai-technical-investigation/reusable-method/)。

<!-- reference-category: operations -->

### ステージング（Staging; ステージング環境）

本番反映前の変更を、実際に動作する状態で確認・受入評価するための環境。常設か一時設置か、データ・接続先・設定をどう本番から分離するかは運用で定める。 [根拠資料](/cases/asset-management-app-a-architecture/review-and-quality/)。

<!-- reference-category: business -->

### 終値（Closing Price）

ある取引日に最後に売買が成立した価格。価格情報を利用するときは、対象市場と取引日、提供元が定める集計範囲を合わせて確認する。 [根拠資料](https://www.j-flec.go.jp/links/jikan/word/021.html)。

<!-- reference-category: business -->

### 為替レート（Foreign Exchange Rate; Exchange Rate）

一方の通貨を他方の通貨へ換算する比率。どの通貨を何単位として示すか、基準日時、参照値か実際の取引条件かを明確にする。 [根拠資料](/cases/asset-management-app-a-architecture/market-data/)。

<!-- reference-category: business -->

### 資産評価（Asset Valuation）

基準日時と評価方法に従い、資産の価値を金額として見積もること。事例では、保有数量、価格の表示単位、為替を対応付けて評価する。 [根拠資料](/cases/asset-management-app-a-architecture/requirements/)。

<!-- reference-category: business -->

### キャッシュフロー（Cash Flow; 資金収支）

対象期間における資金の流入と流出。収益・費用の計上と、実際の資金移動は時点が異なる場合がある。予定の入出金と確定した実績も分けて管理する。 [根拠資料](/cases/asset-management-app-a-architecture/cashflow-and-input/)。

<!-- reference-category: business -->

### 固定額と変動額（Fixed Amount; Variable Amount）

収支入力の文脈で、事前に額を登録して繰り返し使う部分を固定額、対象期間の実額を確認して入力する部分を変動額と呼ぶ。経済学で生産量との関係を表す固定費・変動費とは分類の目的が異なる。 [根拠資料](/cases/asset-management-app-a-architecture/cashflow-and-input/)。

<!-- reference-category: business -->

### 長期資産予測（Asset Projection）

利回り、入出金、期間などの仮定を置いて、将来の資産額を計算する条件比較。相場の将来価格を推定する予測モデルと区別し、結果と仮定を一緒に読む。 [根拠資料](/cases/asset-management-app-a-architecture/requirements/)。

<!-- reference-category: operations -->

### バックアップ世代（Backup Generation; バックアップの世代管理）

異なる保存時点のバックアップを識別して保持する単位。保持数や期限、保存の検証、古い世代を整理する条件を定め、利用できる復旧元を保つ。 [根拠資料](/cases/asset-management-app-a-architecture/backup-and-recovery/)。

<!-- reference-category: business -->

### 自己解決（Self-service Resolution）

顧客がFAQ・案内・自動応答等を利用し、担当者による対応を受けずに問題を解消すること。案内の閲覧や回答提示と、解決を確認できた件数を分けて評価する。 [根拠資料](/cases/customer-support-ai-dx/why-ai/)。

<!-- reference-category: business -->

### 一次対応（First-line Support）

問い合わせを受け付け、必要な情報の収集や初期確認、定型的な案内などを行う対応。専門判断や追加調査へ引き継ぐ境界を業務として定める。 [根拠資料](/cases/customer-support-ai-dx/human-handoff/)。

<!-- reference-category: business -->

<span id="顧客サポートcustomer-support-カスタマーサポート"></span>

### 顧客サポート（Customer Support; カスタマーサポート; CS）

<!-- reference-aliases: ["顧客サポート（Customer Support; カスタマーサポート）"] -->

製品・サービスの利用に伴う顧客の質問や問題へ対応し、利用や解決を支援する業務。回答、初期調査、専門担当者への引継ぎなどを含み、担当範囲を明確にする。 [根拠資料](/cases/customer-support-ai-dx/executive-summary/)。

<!-- reference-category: business -->

### 問い合わせ（Customer Inquiry; Inquiry）

顧客等からの質問、依頼、問題報告。業務分析では、受付単位、重複、再開、分類変更等の数え方を定め、件数と対応工数を対応付ける。 [根拠資料](/cases/customer-support-ai-dx/why-ai/)。

<!-- reference-category: architecture -->

### 検索対象制御（Retrieval Scope Control）

本サイトのRAG設計で、機種、版、承認状態などの条件により、検索を実行する対象集合を限定すること。候補の順位付けや、取得後の回答許可とは別の責務である。 [根拠資料](/cases/customer-support-ai-dx/design-principles/)。

<!-- reference-category: architecture -->

### 回答許可（Answer Authorization）

本サイトのRAG設計で、取得した根拠の適用条件や承認状態などを確認し、顧客向け回答に使用できるかを判定すること。検索スコアと、回答を使用するための条件を分ける。 [根拠資料](/cases/customer-support-ai-dx/design-principles/)。

<!-- reference-category: database -->

### 全文検索（Full-text Search; FTS）

文書の本文を対象に、検索語やその組合せに対応する文書を探す方式。語の正規化、索引化、関連性による順位付けなどを組み合わせて実装する。 [根拠資料](https://www.postgresql.org/docs/current/textsearch-intro.html)。

<!-- reference-category: architecture -->

### テナント（Tenant）

共有するサービスや環境で、利用組織などを識別し、データ・権限の境界とする単位。その境界を実効化するため、認証、認可、検索等の各経路で識別情報を検証する。 [根拠資料](/cases/design-studies/rag-security/)。

<!-- reference-category: operations -->

### 差分移行（Incremental Migration; 差分データ移行）

初回の移行後に生じた追加・変更・削除などを抽出し、移行先へ反映する方式。差分の範囲、順序、重複や削除の扱いを定めて整合性を確保する。 [根拠資料](/cases/design-studies/data-migration/)。

<!-- reference-category: operations -->

### 再試行（Retry）

失敗や未完了の処理を、条件に従ってもう一度実行すること。回数、間隔、再実行の可否、同じ処理の二重反映を防ぐ方法を定める。 [根拠資料](/cases/design-studies/metadata-batch/)。

<!-- reference-category: governance -->

### 責任分界（Responsibility Boundary; 責任境界）

判断、承認、実行、検証等について、誰がどこまで担い、どの成果物や条件で引き継ぐかを定める境界。作業の委任と、最終的な説明責任の所在を分ける。 [根拠資料](/reference/responsibility-state-model/)。

<!-- reference-category: computer-science -->

### アクセス違反（Access Violation）

許可されないメモリの読出し、書込み、実行などで検出される例外。不正なポインタや権限、領域の状態を調べ、検出箇所と原因を作った処理を照合する。 [根拠資料](https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/)。

<!-- reference-category: computer-science -->

### ポインタ（Pointer）

対象オブジェクトや関数などを指し示すための値や型。参照先の有効性、アクセス可能な範囲、対象の寿命を踏まえて使用する。 [根拠資料](https://learn.microsoft.com/en-us/cpp/cpp/raw-pointers?view=msvc-170)。

<!-- reference-category: software -->

### メンバ変数（Member Variable; Data Member; データメンバ）

クラス等の構成要素として宣言され、状態を保持するデータ。個々のオブジェクトが持つものと、型全体で共有するものを区別する。 [根拠資料](https://learn.microsoft.com/en-us/cpp/cpp/classes-and-structs-cpp?view=msvc-170)。

<!-- reference-category: software -->

### ロック（Lock）

共有資源への同時アクセスを制御するための仕組みや取得状態。排他・共有などの方式により許可する並行操作が異なる。取得、解放、所有権、破棄の条件はAPI契約に従う。 [根拠資料](https://learn.microsoft.com/en-us/windows/win32/sync/synchronization-objects)。

<!-- reference-category: computer-science -->

### 同期オブジェクト（Synchronization Object）

スレッドやプロセスの実行順序、共有資源へのアクセスなどを調整するためのオブジェクト。Mutex、イベント、セマフォ等で、状態や所有権の扱いが異なる。 [根拠資料](https://learn.microsoft.com/en-us/windows/win32/sync/synchronization-objects)。

<!-- reference-category: software -->

### 初期化（Initialization）

使用開始に必要な値や状態を設定する処理。ゼロ埋め、資源確保、既存状態の読込みなど、具体的な内容と成功条件は型やAPIの契約に依存する。 [根拠資料](https://eel.is/c++draft/dcl.init)。

<!-- reference-category: computer-science -->

### メモリ解放（Memory Deallocation）

割り当てられたメモリ領域を、対応する管理機構へ返す処理。ロックの所有権を解放する操作とは対象が異なり、割当て方式に対応した手順を用いる。 [根拠資料](https://eel.is/c++draft/basic.stc.dynamic.deallocation)。

<!-- reference-category: computer-science -->

### オブジェクト寿命（Object Lifetime）

オブジェクトが有効な対象として存在する期間。記憶域を確保している期間や、名前を参照できるスコープとは区別する。寿命が終わった対象への参照を避ける必要がある。 [根拠資料](https://eel.is/c++draft/basic.life)。

<!-- reference-category: security -->

### 二重解放（Double Free）

同じメモリ割当てを複数回解放しようとする不具合。メモリ管理状態の破壊や異常終了につながる場合がある。 [根拠資料](https://cwe.mitre.org/data/definitions/415.html)。

<!-- reference-category: security -->

### 解放後使用（Use After Free; UAF）

解放したメモリを、その後も有効な対象として読み書きする不具合。別の割当てへの影響や、異常終了、情報破壊等を引き起こす場合がある。 [根拠資料](https://cwe.mitre.org/data/definitions/416.html)。

<!-- reference-category: business -->

### スイムレーン（Swimlane）

担当者や役割ごとに領域を分け、処理の流れと担当境界を表す図の形式。領域の長さを、そのまま工数や経過時間と扱わず、時間の尺度を使う場合は明示する。 [根拠資料](/cases/ai-technical-investigation/crash-resolution/)。

<!-- reference-category: project -->

### 工数（Effort）

作業に要した、または必要と見積もる作業量。人日などの単位で人の稼働量を表す場合があり、待ち時間を含む経過期間や、複数人を含む総工数とは範囲を明確にして区別する。 [根拠資料](/cases/ai-technical-investigation/findings-and-evaluation/)。

<!-- reference-category: project -->

### 人日（Person-day）

1人が1日稼働する作業量を基準とした工数の単位。1日当たりの時間の扱いは運用基準に従う。2人日という作業量と、2日間という経過期間は別の量である。 [根拠資料](/cases/ai-technical-investigation/memory-leak-investigation/)。

<!-- reference-category: project -->

### 工期（Duration; 開発期間）

作業やプロジェクトの開始から完了までの期間。暦日と稼働日のどちらで測るかを定め、人の稼働量を合計する工数と区別する。 [根拠資料](/cases/asset-management-app-a-architecture/development-management/)。

<!-- reference-category: business -->

### 有人対応（Human-assisted Support）

担当者が問い合わせの調査や判断、顧客への回答を担う対応。自動応答から移行する場合は、収集済み情報、根拠、未解決事項を引き継ぎ、確認の繰返しを抑える。 [根拠資料](/cases/customer-support-ai-dx/human-handoff/)。

<!-- reference-category: business -->

### 引継ぎ（Handoff; ハンドオフ）

担当や工程を移す際に、必要な情報、判断、未解決事項、責任を次の担当へ受け渡すこと。受渡し物と、引受けを確認する条件を定める。 [根拠資料](/cases/customer-support-ai-dx/human-handoff/)。

<!-- reference-category: quality -->

### 観測事実（Observation; 観測）

測定や操作、ログ等により確認した状態・結果。確認した条件と情報源を示し、その結果を説明する原因仮説や将来の予測と分けて扱う。 [根拠資料](/cases/ai-technical-investigation/reusable-method/)。

<!-- reference-category: software -->

### 版間差分（Version Diff; バージョン差分）

二つの版の間で追加、変更、削除された内容の違い。障害調査では候補を絞る材料として使い、差分と実行時の現象の関係を検証する。 [根拠資料](/cases/ai-technical-investigation/memory-leak-investigation/)。

<!-- reference-category: business -->

### 質問応答（Question Answering; QA）

質問に対応する答えを返す処理や業務。顧客サポートの事例では、質問と参照資料を対応付けて回答する用途を指す。同じ略語QAでも、品質保証（Quality Assurance）とは意味が異なる。 [根拠資料](/cases/customer-support-ai-dx/knowledge-design/)。

<!-- reference-category: computer-science -->

### デバイスドライバー（Device Driver; デバイスドライバ）

OSやアプリケーションと機器の間で、機器固有の操作やデータの受渡しを担うソフトウェア。対応するOS、機器、版の組合せを確認する。 [根拠資料](https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/what-is-a-driver-)。

<!-- reference-category: computer-science -->

### 複合機（Multifunction Printer; MFP）

印刷、複写、読み取りなど複数の機能を統合した機器。搭載機能や設定方法は機種により異なり、問い合わせへの回答では機種と利用条件の特定が必要になる。 [根拠資料](/cases/design-studies/inquiry-analysis/)。

<!-- reference-category: business -->

### 機種（Product Model; モデル名）

製品の仕様や構成を識別するための区分。顧客サポートでは回答の適用対象を絞る情報となる。同一機種でも、ファームウェアの版や設定により条件が異なる場合がある。 [根拠資料](/cases/customer-support-ai-dx/knowledge-design/)。

<!-- reference-category: software -->

### 版数（Version Number; バージョン番号）

ソフトウェアや文書の版を識別する番号・文字列。製品、資料、検索索引など、何の版かを明示し、対応する版の組合せを管理する。 [根拠資料](/cases/design-studies/document-lifecycle/)。

<!-- reference-category: requirements -->

### 適用条件（Applicability Conditions）

定義、手順、回答、設計を利用できる対象と前提の組合せ。対象製品、版、状態、権限など、判断に必要な条件を明記する。 [根拠資料](/cases/customer-support-ai-dx/knowledge-design/)。

<!-- reference-category: business -->

### 原本（Source Document; 一次文書）

情報を抽出・変換する際の元となる文書。検索用の分割データや索引と区別し、出典、版、管理主体を追跡できるようにする。正本として承認された文書かどうかは、別途管理上の位置付けを確認する。 [根拠資料](/cases/design-studies/document-lifecycle/)。

<!-- reference-category: network -->

### 無線LAN（Wireless LAN; WLAN）

無線通信を使って一定の範囲内の端末を接続するローカルネットワーク。IEEE 802.11系列が広く使われる。Wi-Fiは対応製品間の相互接続性などに関わる認証・ブランドであり、無線LANという分類と区別する。 [根拠資料](https://www.ieee802.org/11/)。

<!-- reference-category: network -->

### SSID（Service Set Identifier）

IEEE 802.11の無線LANでサービスセットを識別する値。利用者にはネットワーク名として表示されることが多い。接続先を選ぶ情報であり、接続を認証するパスワードとは役割が異なる。 [根拠資料](https://learn.microsoft.com/en-us/windows/win32/nativewifi/dot11-ssid)。

<!-- reference-category: computer-science -->

### USB（Universal Serial Bus）

コンピューターと周辺機器を接続し、データ転送や給電を行うための規格群。端子の形状、対応する転送方式、給電能力を分けて確認する。 [根拠資料](https://www.usb.org/documents)。

<!-- reference-category: computer-science -->

### ファームウェア（Firmware）

機器の基本動作や制御を担うソフトウェア。更新により動作条件が変わる場合があるため、問い合わせや検証では機器側の版も記録する。 [根拠資料](https://learn.microsoft.com/en-us/windows-hardware/drivers/install/updating-device-firmware-using-windows-update)。

<!-- reference-category: software -->

### 共有ライブラリ（Shared Library）

複数のプログラムやモジュールから利用できる形で提供するコードの集合。実行時に読み込む方式では、呼出し規約、対応する版、初期化・終了処理、資源の所有者を合わせる必要がある。 [根拠資料](/cases/ai-technical-investigation/shared-library-investigation/)。

<!-- reference-category: software -->

### ZIP（ZIP Archive; ZIPファイル）

複数のファイルとその管理情報を一つにまとめるアーカイブ形式。圧縮方法を選べる。バックアップでは形式上の読取りに加え、必要なファイルがそろっているか、内容が整合するかを確認する。 [根拠資料](https://docs.python.org/3/library/zipfile.html)。

<!-- reference-category: business -->

### 自己解決率（Self-service Resolution Rate）

対象とする問い合わせのうち、定めた条件に従い利用者自身で解決した件数の割合。分母の対象範囲、解決の確認方法、集計期間を定める。回答を表示した回数だけで解決件数を代用すると、実際の解決と乖離し得る。 [根拠資料](/cases/customer-support-ai-dx/poc-effect-evaluation/)。

<!-- reference-category: statistics -->

### パーセントポイント（Percentage Point; 百分率の差）

百分率で表した二つの値の差を示す単位。例えば60%から75%への変化は15パーセントポイントの増加であり、元の値に対する増加率は25%となる。 [根拠資料](/cases/customer-support-ai-dx/poc-effect-evaluation/)。

<!-- reference-category: operations -->

### 完全化保守（Perfective Maintenance）

利用者の新たな要求や、性能・保守性などの改善に対応するためにソフトウェアを変更する保守。障害の修正や環境変化への適応と、変更の目的を区別して扱う。 [根拠資料](https://www.computer.org/education/bodies-of-knowledge/software-engineering)。

<!-- reference-category: business -->

### FAQ（Frequently Asked Questions）

よくある質問と、その回答を項目として整理した資料。検索や自己解決の入口に使う。質問応答を行うシステムそのものとは区別する。 [根拠資料](https://www.w3.org/WAI/WCAG22/Techniques/general/G71)。

<!-- reference-category: architecture -->

### Competing Consumers

同じキュー等の処理要求を、複数のconsumerで分担するパターン。一つの要求の処理担当を決める方式と、再配信時の冪等性、順序、失敗時の再投入を設計する。全consumerへ同じ通知を配るPub/Subとは異なる。 [根拠資料](https://learn.microsoft.com/en-us/azure/architecture/patterns/competing-consumers)。

<!-- reference-category: software -->

### OSS（Open Source Software）

ソースコードの利用に加え、再配布や改変等を許可する条件を満たすライセンスの下で提供されるソフトウェア。ソースを閲覧できるだけでOSSとは限らず、具体的な利用条件はライセンスで確認する。 [根拠資料](https://opensource.org/osd)。

<!-- reference-category: computer-science -->

### 識別子（ID; Identifier）

定めた範囲で対象を識別するための名前や値。対象の版や用途と、識別子の一意性が必要な範囲を定める。全世界で永久に一意とは限らない。 [根拠資料](https://developer.mozilla.org/en-US/docs/Glossary/Identifier)。

<!-- reference-category: web -->

### UI（User Interface; ユーザーインターフェース）

利用者が情報を受け取り、操作を入力するための接点。画面、操作要素、入力方法等を含む。利用前後を含む経験を表すUXと区別する。 [根拠資料](https://developer.mozilla.org/en-US/docs/Glossary/UI)。

<!-- reference-category: web -->

### Webアプリケーション（Webアプリ; Web Application）

ブラウザー等のWeb技術を利用して機能を提供するアプリケーション。表示・操作を行うクライアントと、処理・保存の担当を区分する。すべてのWebアプリがサーバー側DBやオフライン機能を持つわけではない。 [根拠資料](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview)。

<!-- reference-category: software -->

### モジュール（Module）

関連するデータや処理をまとめ、他の部分との境界を持たせた構成単位。ファイル、名前空間、配備単位等との対応は言語・設計によって異なる。 [根拠資料](https://docs.python.org/3/tutorial/modules.html)。

<!-- reference-category: software -->

### ビルド（Build）

ソースや設定から、実行・配布する成果物を生成する工程。コンパイル、結合、資産変換等のうち必要な処理を含む。ビルド成功とテスト合格、本番公開成功は別の結果である。 [根拠資料](https://cmake.org/cmake/help/latest/manual/cmake-buildsystem.7.html)。

<!-- reference-category: quality -->

### テストの期待結果（期待結果; 期待値; Expected Result）

指定した前提・入力・操作について、仕様等に照らして得られるべき結果。実際の結果と比較して判定する。統計的な期待値とは別の用法である。 [根拠資料](/cases/three-ai-maintenance/code-generation-and-unit-tests/)。

<!-- reference-category: operations -->

### 業務バッチ処理（Batch Processing; バッチ処理）

対象データや要求をまとめ、定めた契機・手順で処理する方式。逐次実行か並列実行かは別の設計事項。MLで標本をまとめて演算するBatchingとは対象と目的を区別する。 [根拠資料](/cases/design-studies/metadata-batch/)。

<!-- reference-category: operations -->

### 処理状態（Job State）

要求やジョブが待機、実行、成功、失敗等のどの段階にあるかを示す情報。状態を付ける対象ID・版と遷移条件を定める。成果物の検証・承認状態とは別に管理する。 [根拠資料](/cases/design-studies/metadata-batch/)。

<!-- reference-category: computer-science -->

### 実行時状態（Runtime State）

プログラムの実行中に保持する変数、資源の所有、初期化の進捗等の情報。操作順序や終了処理を検討する際に、どの時点の状態かを明示する。強化学習のStateとは文脈が異なる。 [根拠資料](/cases/ai-technical-investigation/background/)。

<!-- reference-category: architecture -->

### 属性の継承（継承; Metadata Inheritance）

本サイトのデータ設計では、文書等にある属性を節や後続の対象へ引き継ぐこと。引継元・版・適用範囲と上書き規則を記録する。オブジェクト指向の継承とは別で、改訂版への承認の引継ぎは別途有効性を確認する。 [根拠資料](/cases/customer-support-ai-dx/stopping-conditions/)。

<!-- reference-category: software -->

### 操作コマンド（コマンド; 操作命令; Command）

アプリケーション等へ操作を要求する命令。名前、引数、結果、エラーの形式は対象仕様に従う。要求をオブジェクトとして表すCommandパターンとは別の文脈である。 [根拠資料](/cases/specification-debt-review/)。

<!-- reference-category: operations -->

### ログ（Log）

処理中の出来事や状態、結果等を記録した情報。時刻、対象、記録水準、利用目的を定めて調査や運用に使う。操作主体を追跡する監査ログはその用途の一つである。 [根拠資料](https://docs.python.org/3/library/logging.html)。

<!-- reference-category: architecture -->

### ワーカー（Worker）

割り当てられた処理を実行する要素。プロセスやスレッド、サービス等で実現される。要求の取得、処理結果の確定、失敗時の扱いを、キューや保存側の責務と分ける。 [根拠資料](https://learn.microsoft.com/en-us/azure/architecture/patterns/competing-consumers)。

<!-- reference-category: computer-science -->

### メモリアドレス（アドレス; Memory Address）

プロセス等のアドレス空間で、記憶領域を指す位置の表現。値が存在するだけで、その領域を有効に読み書きできるとは限らない。IPアドレスとは対象が異なる。 [根拠資料](https://learn.microsoft.com/en-us/cpp/cpp/raw-pointers?view=msvc-170)。

<!-- reference-category: software -->

### 例外（Exception）

プログラムで通常の処理から別の制御経路へ通知・移行する仕組みや、その通知。例外の送出と捕捉、資源の後始末を設計する。すべての処理エラーが例外として通知されるわけではない。 [根拠資料](https://docs.python.org/3/tutorial/errors.html)。

<!-- reference-category: software -->

### 処理エラー（エラー; Processing Error）

処理が正常な結果を得られなかったことを表す状態や通知。APIのエラー戻り値、例外、サービスの障害は区別して扱い、検出箇所と原因の調査を分ける。 [根拠資料](/cases/three-ai-maintenance/cryptography-and-failure-modes/)。

<!-- reference-category: business -->

### 場中価格（場中; Intraday Price）

取引時間内に形成される価格。終値や投資信託の基準価額と、基準時点・公表時点が異なる。取得手段、費用、更新頻度は提供元や要求条件ごとに確認する。 [根拠資料](/cases/asset-management-app-a-architecture/market-data/)。

<!-- reference-category: operations -->

### データ保全（Data Preservation）

データの損失や意図しない変更を防ぎ、必要時に確認・復旧できる状態を保つ取組み。正本管理、整合性確認、バックアップ、復元検証を組み合わせて考える。 [根拠資料](/cases/asset-management-app-a-architecture/backup-and-recovery/)。

<!-- reference-category: mathematics -->

### 類似度（Similarity）

指定した表現と計算方式で、二つの対象の近さを表す量。値域や大きいほど近いかどうかは方式に依存する。コサイン類似度はその一つであり、正答の確率とは区別する。 [根拠資料](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.cosine_similarity.html)。

<!-- reference-category: gen-ai -->

### 検索スコア（スコア; Retrieval Score）

検索方式が、問いと候補の関連性等を評価して与える数値。計算方式や正規化、比較範囲を揃えて読む。回答の正答率、情報の利用許可、校正された確率をそのまま表す値ではない。 [根拠資料](https://www.postgresql.org/docs/current/textsearch-controls.html#TEXTSEARCH-RANKING)。

<!-- reference-category: network -->

### サーバー（Server）

クライアントからの要求に応じ、処理や資源を提供する役割、またはその役割を担うプログラム・機器。役割の呼称と物理機器は区別する。 [根拠資料](https://developer.mozilla.org/en-US/docs/Glossary/Server)。

<!-- reference-category: security -->

### 情報の完全性（Integrity）

情報が不正に変更・破壊されていない性質。論理のCompletenessや、外部キーの参照整合性とは対象と確認条件が異なる。 [根拠資料](https://csrc.nist.gov/glossary/term/integrity)。

<!-- reference-category: database -->

### スーパーキー（Superkey）

関係の各組を一意に識別する属性集合。余分な属性を含んでもよい。どの属性を除いても一意性を失う、包含関係で極小のスーパーキーが候補キーである。一意性は、スキーマの制約が許す各インスタンスで成り立つことが必要となる。 [根拠資料](https://codex.cs.yale.edu/avi/db-book/slides-dir/PDF-dir/ch2.pdf)。

<!-- reference-category: gen-ai -->

### 生成AI（Generative AI）

学習したデータのパターン等を用い、入力条件に応じて文章・画像等の出力を作るAI。生成結果の事実性や利用目的への適合は別に確認する。生成モデルと、そのモデルを利用する業務システム全体を区別する。 [根拠資料](https://doi.org/10.6028/NIST.AI.600-1)。

<!-- reference-category: web -->

### 検索インデックス（Search Index）

検索対象の文書や語等と、その出現位置・属性を対応付け、検索を効率化する補助データ構造。転置索引は語から文書等を引く方式の一つであり、検索インデックス一般と同義にはしない。原文・メタデータの変更後は再構築や更新の整合性を保つ。 [根拠資料](https://lucene.apache.org/core/10_3_1/core/org/apache/lucene/index/package-summary.html)。

<!-- reference-category: architecture -->

### 技術選定（Technology Selection）

要求と制約に対し、候補技術の適合性、導入・継続費用、保守負担、依存関係などを比較し、採用する技術を決める活動。方式比較はその判断材料となるが、比較表の作成と採用判断は区別する。 [事例での適用](/cases/asset-management-app-a-architecture/architecture/)。

<!-- reference-category: architecture -->

### システム方式設計（System Architecture Design）

機能・非機能要求と制約を基に、システム全体の構成、機能の配置、構成要素の責務や接続、データ・処理の分担を定める設計活動。個別の実装手順に先立ち、採用方式と代替案の適用条件を判断する。 [事例での適用](/cases/asset-management-app-a-architecture/requirements/)。

<!-- reference-category: governance -->

### 承認状態（Approval Status）

対象の内容や版について、必要な承認が未了か、有効か、失効したか等を示す状態。承認者、対象版、条件、期限を対応付けて扱う。内容の変更時は承認の有効性を再確認し、検査への合格と区別する。 [事例での適用](/cases/design-studies/document-lifecycle/)。

<!-- reference-category: software -->

### 変数状態（Variable State）

ある時点における変数の値や初期化の状況。参照を扱う場合は参照先の有効性も確認し、どの実行位置・操作履歴で観測したかを対応付ける。実行時状態のうち変数に関する部分であり、資源の所有や処理の進捗等を含む実行時状態全体とは区別する。 [事例での用法](/cases/ai-technical-investigation/shared-library-investigation/)。

<!-- reference-structure: sources -->

## 定義の参照資料

用語の範囲と意味の確認には、以下の一次資料を参照する。各定義は本資料向けに要約している。

- [IPA 試験要綱・シラバス](https://www.ipa.go.jp/shiken/syllabus/gaiyou.html)
- [Python Glossary](https://docs.python.org/3/glossary.html)
- [MDN Web用語集](https://developer.mozilla.org/ja/docs/Glossary)
- [PostgreSQL トランザクション分離](https://www.postgresql.org/docs/current/transaction-iso.html)
- [NIST CSRC Glossary](https://csrc.nist.gov/glossary)
- [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- [Model Context Protocol 仕様](https://modelcontextprotocol.io/specification/latest)
- [NIST 統計ハンドブック](https://www.itl.nist.gov/div898/handbook/)
- [Boyd・Vandenberghe, Convex Optimization](https://web.stanford.edu/~boyd/cvxbook/)
- [Scrum Guide](https://scrumguides.org/scrum-guide.html)
- [Google Site Reliability Engineering](https://sre.google/sre-book/table-of-contents/)
- [ISTQB Foundation Level](https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/)
