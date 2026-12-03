---
title: 数式・記号集
summary: "確率・学習・モデル構造・計算効率・形式的検証で共用する記号と式を定義する。定義域、次元、成立条件を併記し、数学上の恒等式、学習目的、近似モデルを区別する。"
layer: reference
kind: principle
section: foundations
status: stable
last_updated: "2026-12-03"
order: 20
tags: [数学, 確率]
updated_at: "2026-09-22"
published_at: "2026-09-23"
publication_date_basis: fallback
---

<!-- reference-category: mathematics; tags: ai-ml -->

<!-- reference-structure: introduction -->

<span id="数式記号リファレンス"></span>

## 数式・記号集

記事を読む途中で、記号の意味と式の成立条件を確認するための資料である。ここでは有限離散分布を基本とし、連続分布や無限集合を扱う場合は条件を別に示す。導出と技術ごとの具体例は各専門記事で扱う。

<!-- reference-category: mathematics; tags: ai-ml -->

<!-- reference-structure: note; into: introduction -->

### 記号と表記の規約

|<!-- reference-category: mathematics; tags: ai-ml -->表記|意味・範囲|
|---|---|
|<!-- reference-category: mathematics; tags: ai-ml -->$a,\tau,\eta\in\mathbb R$|スカラー。$\tau>0$は温度、$\eta>0$は学習率として使う|
|<!-- reference-category: mathematics; tags: ai-ml -->$\boldsymbol{x}\in\mathbb R^d$、$W\in\mathbb R^{d\times m}$|ベクトルと行列。積を取る前に次元を確認する|
|<!-- reference-category: mathematics; tags: ai-ml -->$\mathcal V$、$\lvert\mathcal V\rvert=v$|有限の語彙集合とその要素数。一般の集合には$\mathcal X$などを使う|
|<!-- reference-category: mathematics; tags: ai-ml --><var>X</var>、<var>x</var>|確率変数とその実現値。文脈によって入力行列<var>X</var>を使う記事では、その場の定義に従う|
|<!-- reference-category: mathematics; tags: ai-ml -->$y_{1:n}$、$y_{<t}$|長さ<var>n</var>の系列と、位置<var>t</var>より前の接頭辞。$1\le t\le n$|
|<!-- reference-category: mathematics; tags: ai-ml -->$p_\theta(y\mid c)$|パラメータ<var>θ</var>のモデルが、文脈<var>c</var>で出力<var>y</var>へ与える確率|
|<!-- reference-category: mathematics; tags: ai-ml -->$\mathbb E_p[f(X)]$、$\widehat{\mathbb E}[f]$|分布<var>p</var>に関する期待値と、有限標本から求める平均|
|<!-- reference-category: mathematics; tags: ai-ml -->$\mathbf1[A]$、$(u)_+$|事象<var>A</var>の指示関数と、$\max(u,0)$|
|<!-- reference-category: mathematics; tags: ai-ml -->$=$、$\approx$、$\propto$|厳密な等式、近似、正の定数倍までの一致。正規化条件も確認する|

対数は断りがなければ自然対数とし、情報量の単位はナット（nat）である。底を2にすればビット（bit）になる。<var>N</var>は標本数にもパラメータ数にも、<var>T</var>は系列長にもTemperatureにも使われるため、本資料では文脈を分ける。既存記事の記号を機械的に置き換える規約ではない。

<span id="数学上の定義"></span>

<!-- reference-category: mathematics; tags: statistics -->

### 確率・生成原理

<!-- reference-category: mathematics; tags: ai-ml -->

#### 条件付き出力分布

事象$A,B$について、$P(B)>0$なら

$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}.
$$

この比による定義は$P(B)=0$には使えない。連続変数の一点への条件付けには条件付き密度や正則条件付き分布など別の定義を要する。

モデルの出力分布$p_\theta(y\mid c)$は、文脈<var>c</var>と学習済みパラメータを固定して定義する。指示・入力・参照資料は<var>c</var>へ含められる。Temperatureや候補の切り詰めを適用した後のサンプリング分布は、元のモデル分布と区別する。出力の確率と、内容が正しい確率は異なる。

<!-- reference-category: mathematics; tags: ai-ml -->

#### 自己回帰分解

固定長$n\ge1$の離散系列では、正の確率を持つ文脈・接頭辞上で連鎖律により

$$
p_\theta(y_{1:n}\mid c)
=\prod_{t=1}^{n}p_\theta(y_t\mid y_{<t},c).
$$

長さが変わる生成では、終端トークンや長さの扱いも定める。接頭辞の確率が0の場合、比からの条件付き分布は未定義である。一方、生成モデルが各接頭辞で正規化された分布を直接定めることはできる。

<span id="temperature付きsoftmax"></span>

<!-- reference-category: mathematics; tags: ai-ml -->

#### Temperature付きソフトマックス

空でない有限候補集合<var>J</var>、有限のロジット$z_i\in\mathbb R$、温度$\tau>0$に対し

$$
\begin{aligned}
p_i(\tau)&=\frac{\exp((z_i-m)/\tau)}
{\sum_{j\in J}\exp((z_j-m)/\tau)},\\
m&=\max_{j\in J}z_j.
\end{aligned}
$$

最大値の差し引きは実数の厳密演算では分布を変えず、数値計算での桁あふれを抑える。$\tau=0$は式の定義域外である。全候補をマスクで除外すると正規化できない。上位<var>k</var>件や累積確率で切り詰めた場合は、残した集合で再正規化する。

<span id="設計上の説明モデル"></span>
<span id="ragの二段階モデル"></span>

<!-- reference-category: mathematics; tags: ai-ml -->

#### 周辺化とRAGの二段階モデル

文脈<var>x</var>に対して検索結果の組$z\in\mathcal Z$を潜在変数とするなら

$$
p(y\mid x)=\sum_{z\in\mathcal Z}p(z\mid x)p(y\mid x,z).
$$

有限集合で、同じ同時分布から定義した条件付き分布なら全確率の公式である。確率0の<var>z</var>の項は0として扱う。RAGをこの形で表す場合、<var>z</var>に何を含めるか、検索器が確率的か、どの生成分布を用いるかをモデル化する。実システムが全検索結果を列挙してこの和を計算する、という意味ではない。

<!-- reference-category: mathematics; tags: statistics -->

#### ベイズ更新

潜在タスク$Z\in\mathcal Z$の事前確率$\pi_z$と、観測例<var>D</var>の尤度$\ell_z(D)$を置く。

$$
P(Z=z\mid D)=\frac{\pi_z\ell_z(D)}
{\sum_{u\in\mathcal Z}\pi_u\ell_u(D)}.
$$

分母は正でなければならない。尤度を例ごとの積に分けるには、タスクを条件とした独立性などの仮定が必要である。ICLの解釈にこの式を使う場合と、実モデルの内部アルゴリズムを特定した場合は分ける。

基礎定義：[確率・条件付き確率](https://d2l.ai/chapter_preliminaries/probability.html)。導出・例：[条件付き確率モデル](/foundations/conditional-probability/)、[Temperature](/foundations/temperature-design/)、[ICL](/foundations/in-context-learning/)。

<!-- reference-category: mathematics; tags: ai-ml -->

### 学習理論

<!-- reference-category: mathematics; tags: ai-ml -->

#### 期待値・経験平均・期待損失

有限集合$\mathcal X$上の実数値関数<var>f</var>について

$$
\begin{aligned}
\mathbb E_p[f(X)]&=\sum_{x\in\mathcal X}p(x)f(x),\\
\widehat{\mathbb E}[f]&=\frac1N\sum_{a=1}^N f(x_a),\quad N\ge1.
\end{aligned}
$$

後者は観測標本の平均である。母集団の期待値を推定するには、標本の抽出方法や依存関係を確認する。無限集合・連続変数の有限な期待値には、絶対可積分性などの条件が必要になる。

<span id="riskと期待損失"></span>

失敗事象<var>F</var>のときだけ一定の損失$I\ge0$が生じるモデルでは、$L=I\mathbf1[F]$より$\mathbb E[L]=P(F)I$となる。複数の損失を$L=\sum_{k=1}^m I_k\mathbf1[F_k]$と**加算可能な形で定義した場合**は

$$
\mathbb E[L]=\sum_{k=1}^m I_kP(F_k).
$$

有限和の線形性なので独立性は不要である。同じ被害を複数項へ数えれば二重計上になる。損失額が事象内でも変わる場合は、一定の<var>I</var>の代わりに条件付き期待損失を用いる。確率と影響の積は、この条件を持つモデルであり、あらゆるリスクの定義ではない。

<!-- reference-category: mathematics; tags: ai-ml -->

#### エントロピー・交差エントロピー・KL

同じ有限集合上の分布$p,q$について

$$
\begin{aligned}
H(p)&=-\sum_{i:p_i>0}p_i\log p_i,\\
H(p,q)&=-\sum_{i:p_i>0}p_i\log q_i,\\
D_{\rm KL}(p\Vert q)&=\sum_{i:p_i>0}p_i\log\frac{p_i}{q_i}.
\end{aligned}
$$

$p_i>0$のすべてで$q_i>0$なら有限で、$H(p,q)=H(p)+D_{\rm KL}(p\Vert q)$が成り立つ。目標確率が正で予測確率が0の位置があれば交差エントロピーとKLは$+\infty$とする。$0\log0=0$の規約を用いる。KLは非負だが対称な距離ではない。

観測した<var>N</var>個の予測位置$(c_a,y_a)$に対するトークン平均の負の対数尤度は

$$
\mathcal L(\theta)=-\frac1N\sum_{a=1}^N\log p_\theta(y_a\mid c_a).
$$

$N>0$かつ観測トークンへの確率が正なら有限となる。系列ごとの平均とトークンごとの平均では、長さの異なる系列への重みが異なる。

基礎資料：[交差エントロピーによる学習](https://d2l.ai/chapter_linear-classification/softmax-regression.html)。定義と導出：[言語モデルの損失関数](/foundations/language-model-loss/)。

<!-- reference-category: mathematics; tags: ai-ml -->

#### 方策・累積報酬・選好学習の目的

有限長<var>H</var>、時点$0\le t<H$、割引率$0\le\gamma\le1$、有限な報酬$R_{k+1}$に対し

$$
\begin{aligned}
G_t&=\sum_{k=t}^{H-1}\gamma^{k-t}R_{k+1},\\
J(\theta)&=\mathbb E_{\xi\sim p_\theta}[G_0].
\end{aligned}
$$

$\xi$は状態・行動の軌跡であり、本資料では温度<var>τ</var>と区別する。方策$\pi_\theta(a\mid s)$は状態<var>s</var>での行動分布である。対数微分を用いる方策勾配では、微分する近傍での支持集合の固定・正値性と、和と微分の交換条件を確認する。

有限回答集合でのKL正則化目的の一例は

$$
\max_\pi\left\{\mathbb E_\pi[r(Y)]
-\beta D_{\rm KL}(\pi\Vert\pi_{\rm ref})\right\},\quad\beta>0.
$$

参照方策の支持外に質量を置くとKLが無限になり得る。これは報酬と基準分布への近さを両立する目的の定義であり、学習中のKLの厳密な上限ではない。DPOへの変換には選好モデルなどの追加条件がある。

原著：[DPO §3–4・付録A](https://arxiv.org/html/2305.18290v2)。詳細：[方策更新](/foundations/policy-gradient-learning/)、[選好学習](/foundations/preference-learning-dpo/)、[RLVR](/foundations/verifiable-reward-reasoning/)。

<!-- reference-category: mathematics; tags: ai-ml -->

#### スケーリング則

パラメータ数$N_{\rm par}>0$と訓練トークン数$D_{\rm tok}>0$に対する損失の近似モデルは

$$
L(N_{\rm par},D_{\rm tok})\approx E+
\frac{A}{N_{\rm par}^{\alpha}}+
\frac{B}{D_{\rm tok}^{\beta}}.
$$

$A,B,\alpha,\beta>0$などの係数は指定した実験範囲から推定する。経験的な関係であり、数学的な恒等式や能力の保証とは異なる。演算回数の近似$C\approx\kappa N_{\rm par}D_{\rm tok}$も、モデル構造と数え方に依存する。

原著：[Hoffmannほか §3.3](https://arxiv.org/html/2203.15556)。適用条件：[スケーリング則](/foundations/compute-optimal-scaling/)。

<!-- reference-category: mathematics; tags: ai-ml -->

### モデルの計算構造

<!-- reference-category: mathematics; tags: ai-ml -->

#### Attentionの次元と正規化

クエリ行列Qは照会位置数×キー次元、キー行列Kは参照位置数×キー次元、バリュー行列Vは参照位置数×値次元を持つ。照会位置数を<var>n</var><sub>q</sub>、参照位置数を<var>n</var><sub>k</sub>、キー次元を<var>d</var><sub>k</sub>、値次元を<var>d</var><sub>v</sub>とし、全て正の整数とする。

$$
\begin{aligned}
S&=QK^\top/\sqrt{d_k}+M,\\
O&=\operatorname{softmax}_{\rm row}(S)V.
\end{aligned}
$$

加算マスクMは照会位置数×参照位置数の行列で、各成分は実数または−∞である。出力Oの形は照会位置数×値次元になる。各行に少なくとも一つ有限なスコアが必要となる。Attentionの重みは参照先の集約係数で、出力の真偽確率や因果的寄与とは異なる。

原著：[Attention Is All You Need §3.2](https://arxiv.org/html/1706.03762v7)。計算例：[Attentionの計算原理](/foundations/attention-information-flow/)。

<figure class="diagram diagram-static" data-visual-enrichment="reference-attention-dimensions"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/reference-attention-dimensions-mobile-light.svg" width="320" height="620"><img class="diagram-light" src="/assets/visual-enrichment/reference-attention-dimensions-desktop-light.svg" width="800" height="520" alt="Qはn_q×d_k、K転置はd_k×n_k、SとマスクMはn_q×n_k。行ごとのsoftmaxで正規化した重みにn_k×d_vのVを掛け、Oはn_q×d_vとなる。すべての次元は正の整数。枠の形は次元の実際の比率を示さない。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/reference-attention-dimensions-mobile-dark.svg" width="320" height="620"><img class="diagram-dark" src="/assets/visual-enrichment/reference-attention-dimensions-desktop-dark.svg" width="800" height="520" alt="Qはn_q×d_k、K転置はd_k×n_k、SとマスクMはn_q×n_k。行ごとのsoftmaxで正規化した重みにn_k×d_vのVを掛け、Oはn_q×d_vとなる。すべての次元は正の整数。枠の形は次元の実際の比率を示さない。" loading="lazy" decoding="async"></picture><figcaption>行列の内側の次元をそろえ、出力の形を追う</figcaption></figure>


<!-- reference-category: mathematics; tags: ai-ml -->

#### MoEの選択と合成

同じ出力次元を持つExpert関数を選び、Routerの重みで合成する。選択集合内の重みを合計1へ再正規化する方式と、元のRouter確率をそのまま使う方式がある。前者では、選択した確率の和が正でなければ正規化できない。同点時の選択や容量超過の扱いも実装規約である。

原著：[Switch Transformers §2](https://www.jmlr.org/papers/v23/21-0998.html)。Expert関数・合成式・正規化方式の比較：[MoE](/foundations/mixture-of-experts/)。

<!-- reference-category: ai-ml; tags: mathematics -->

<!-- reference-structure: note; into: 状態空間モデル -->

#### 状態空間モデル

入力の次元を<var>d</var>、状態の次元を<var>m</var>、出力の次元を<var>r</var>とし、いずれも正の整数とする。離散線形時不変モデルは

$$
\begin{aligned}
\boldsymbol{h}_t&=\bar A\boldsymbol{h}_{t-1}+\bar B\boldsymbol{x}_t,\\
\boldsymbol{y}_t&=C\boldsymbol{h}_t+D\boldsymbol{x}_t.
\end{aligned}
$$

|<!-- reference-category: ai-ml -->行列|行数|列数|
|---|---|---|
|<!-- reference-category: ai-ml -->$\bar A$（状態遷移）|<var>m</var>|<var>m</var>|
|<!-- reference-category: ai-ml -->$\bar B$（入力）|<var>m</var>|<var>d</var>|
|<!-- reference-category: ai-ml --><var>C</var>（出力）|<var>r</var>|<var>m</var>|
|<!-- reference-category: ai-ml --><var>D</var>（直接項）|<var>r</var>|<var>d</var>|

初期状態を指定する。連続系からの離散化では方式と刻み幅を定める。ゼロ次ホールドは区間内の入力一定を仮定し、行列指数と積分で定義する式は状態行列が特異でも使える。逆行列を用いた同値な式には可逆性が必要である。入力依存の係数を使うSelective SSMを、固定係数の畳み込みとして扱わない。

原著：[S4 §2](https://arxiv.org/html/2111.00396v3)、[Mamba §2–3](https://arxiv.org/html/2312.00752v2)。離散化方式は論文間でも異なる。定義と導出：[SSM](/foundations/state-space-sequence-models/)。

<!-- reference-category: mathematics; tags: ai-ml -->

#### 潜在経路と変分下界

離散拡散などで、観測$x_0$と有限の潜在経路<var>z</var>を考える。以下の式で、<var>p</var><sub>θ</sub>は観測と経路の同時分布、<var>q</var>は観測を固定した経路の補助分布を表す。

$$
\begin{aligned}
\mathcal E(q,\theta)&=\mathbb E_q[\log p_\theta(x_0,Z)]\\
&\quad-\mathbb E_q[\log q(Z\mid x_0)]\\
&\le\log p_\theta(x_0).
\end{aligned}
$$

観測値の周辺尤度が正で、補助分布が正の経路では同時分布も正であり、期待値が有限であるとする。下界と対数周辺尤度の差は、補助分布から事後分布へのKLである。両分布が一致すれば下界は対数周辺尤度に等しくなる。

尤度を「同時確率と補助分布の比の期待値」へ書き換える別の等号には、補助分布が生成側の全ての正の経路を覆う条件がさらに必要である。

原著：[MDLM §2–3](https://arxiv.org/html/2406.07524v2)。有限経路と終端分布の条件：[拡散言語モデル](/foundations/diffusion-language-models/)。

<!-- reference-category: mathematics; tags: ai-ml -->

### 推論・計算効率

<span id="工程成功の連鎖"></span>

<!-- reference-category: mathematics; tags: ai-ml -->

#### 工程成功と候補中の成功

工程<var>i</var>の成功事象を$S_i$とする。すべての前段成功の確率が正なら

$$
P\!\left(\bigcap_{i=1}^n S_i\right)
=\prod_{i=1}^n P\!\left(S_i\mid\bigcap_{j<i}S_j\right).
$$

$i=1$の条件は全標本空間とする。独立かつ各成功確率が<var>p</var>なら$p^n$となる。これと異なり、固定した問題について$k\ge1$個のIID候補を生成したとき、少なくとも一つが成功する確率は$1-(1-p)^k$である。後者は正解候補の存在確率で、検証器による選択後の成功率ではない。

詳細：[ハルシネーション](/foundations/hallucination-mechanisms/)、[推論時計算](/foundations/test-time-compute-allocation/)。

<!-- reference-category: mathematics; tags: ai-ml -->

#### 投機的復号の受理・補正

同じ有限語彙・接頭辞での目標分布<var>p</var>と提案分布<var>q</var>を置く。$X\sim q$への受理確率と平均受理率は

$$
\begin{aligned}
a(x)&=\min\{1,p(x)/q(x)\}\quad(q(x)>0),\\
\alpha&=\sum_x\min\{p(x),q(x)\}.
\end{aligned}
$$

$\alpha<1$なら棄却後に$r(x)=(p(x)-q(x))_+/(1-\alpha)$から引き直すと、受理経路と補正経路の合計は$p(x)$になる。$\alpha=1$なら棄却経路を使わず<var>r</var>を定義しない。$q(x)=0$の候補を提案して確率比を計算することもない。分布の保存と、通信・検証を含む実時間の高速化は別の条件である。

原著：[Leviathanほか Algorithm 1・付録A](https://proceedings.mlr.press/v202/leviathan23a.html)。導出：[投機的復号](/foundations/speculative-decoding/)。

<!-- reference-category: mathematics; tags: ai-ml -->

#### 計算量と実測時間

<var>n</var>を系列長、<var>d</var>を表現次元とすると、標準的な密な自己Attentionの行列積は$O(n^2d)$演算となる。射影計算、学習・推論、KVキャッシュの有無は別に数える。$O(\log n)$の並列深さと$O(n)$の総演算量は両立し、逐次実行時間を同じ値とすることはできない。

比較条件：[Attentionの効率](/foundations/attention-efficiency/)、[Transformerの計算能力](/foundations/transformer-computational-limits/)。

<!-- reference-category: mathematics; tags: ai-ml -->

### 解釈・理論的限界

<!-- reference-category: mathematics; tags: ai-ml -->

#### ノルムと疎性

$\boldsymbol{u}\in\mathbb R^d$について、$\|\boldsymbol{u}\|_1=\sum_{i=1}^d|u_i|$、$\|\boldsymbol{u}\|_2^2=\sum_{i=1}^d u_i^2$とする。非ゼロ成分数をL0と呼ぶのは慣用表記で、ノルムの公理を満たさない。L1罰則は疎性を促すが、非ゼロ成分数そのものを最小化する式ではない。

定義・次元の基礎：[線形代数](https://d2l.ai/chapter_preliminaries/linear-algebra.html)。利用例：[機構的解釈可能性](/foundations/mechanistic-interpretability/)。

<!-- reference-category: mathematics; tags: ai-ml -->

#### 証明可能性と論理的帰結

$\Gamma\vdash\varphi$は指定した証明体系で前提$\Gamma$から$\varphi$を導けること、$\Gamma\models\varphi$は指定した意味論ですべての$\Gamma$のモデルが$\varphi$を満たすことを表す。健全性は前者から後者への含意、完全性は後者から前者への含意である。どちらも、全入力で停止する判定アルゴリズムの存在や、現実についての前提の正しさとは異なる。

基礎資料：[Logic and Proofの命題論理の意味論](https://leanprover-community.github.io/logic_and_proof/semantics_of_propositional_logic.html)。適用条件：[神経記号推論と形式的検証](/foundations/neural-symbolic-proof/)。

<!-- reference-category: mathematics; tags: ai-ml -->

<!-- reference-structure: introduction -->

### 読み方の注意

記号の意味は、定義域・次元・条件と合わせて読む。観測比率を理論確率と、実験から推定した近似関係を恒等式と読み替えない。記事で異なる記号が使われている場合は、その記事の局所的な定義へ対応付ける。
