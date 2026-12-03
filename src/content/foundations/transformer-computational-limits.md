---
title: "Transformerの計算能力と理論的限界"
summary: "層数、精度、文脈窓、中間生成を条件として、Transformerの計算能力に関する理論を読み分ける。有限状態の計算例を検算し、計算可能性と学習・汎化を区別する。"
layer: ai-mathematics
ai_theme: ai-mathematics
kind: principle
section: foundations
status: published
public: true
lifecycle: active
published_at: "2026-11-26"
last_updated: "2026-12-03"
tags: [数理基礎, 言語モデル, 第4段階]
---

## 同じ「Transformer」でも、計算の条件は同じではない

言語モデルに記号の置換を何度も追わせるとき、一度に答えだけを求める場合と、途中の状態を書き出させる場合では、使える計算の回数が異なる。「Transformerは万能な計算ができる」という研究と「計算能力には上限がある」という研究を読むには、何を固定し、何を入力とともに増やせるのかを確認する必要がある。

ここで扱うのは、学習後のモデルを計算モデルとして調べる問いである。ある関数を表現できること、学習によってその関数を獲得できること、未知の長さでも正しく実行できることは別である。本稿では、言語モデルの入力長、層数、数値精度、生成する中間トークンを数学の条件へ対応付け、相反するように見える結論の読み方を整理する。

<span id="figure-1"></span>

<figure class="diagram diagram-static">
  <img class="diagram-light" src="/diagrams/math-phase-four/computation-contract-light.svg" alt="入力、モデルの条件、中間生成、最終回答を分けた計算条件の図。" width="480" height="640" loading="lazy" />
  <img class="diagram-dark" src="/diagrams/math-phase-four/computation-contract-dark.svg" alt="入力、モデルの条件、中間生成、最終回答を分けた計算条件の図。" width="480" height="640" loading="lazy" />
  <figcaption>図1 計算能力の比較では、固定する条件と増やせる資源を先に揃える。</figcaption>
</figure>

### まず、何を計算資源として数えるか

**系列長** $n$ は入力トークン数である。トークンは文章をモデルが処理する単位に分けたものであり、文字数とは一致しない。**層数** $L$ は表現を順に更新する段数、**隠れ次元** $d$ は各トークンの内部ベクトルの成分数、**数値精度** $b$ は成分などを表すビット数を指す。実際の数値形式には指数などもあり、ここでは研究ごとの精度モデルを確認するための記号として使う。

自己回帰生成は、それまでの入力と出力を条件として次のトークンを生成する方式である。最終回答までに生成する中間トークン数を $k(n)$、参照できる文脈の窓を $W(n)$ とする。中間トークンが増えるとモデルの重みが変わるのではなく、同じモデルを繰り返し呼ぶ回数と、参照できる計算履歴が変わる。

| 条件 | 固定した場合と増やす場合の違い |
| --- | --- |
| $L,d$ | 一回の評価で使える段数と表現の幅が変わる |
| $b$ | 数値に区別して保存できる状態が変わる |
| $k(n)$ | 回答前に行う逐次的な計算の回数が変わる |
| $W(n)$ | 後の生成から参照できる過去情報の量が変わる |
| Attentionと位置表現 | softmax、最大値選択、相対位置などの計算規則が変わる |

Attentionはトークン表現を重み付きで参照する処理である。基本式は[Attentionの計算原理](/foundations/attention-information-flow/)に委ねる。概略として、入力の埋め込みと位置表現から $H^{(0)}$ を作り、$H^{(\ell+1)}=F_\ell(H^{(\ell)})$ を $L$ 回適用し、出力を読む。各 $F_\ell$ のマスク、演算、丸め規則も計算モデルの定義の一部である。

## 有限の表現と、長さを制限しない計算を分ける

**形式言語**（formal language）は、有限の記号集合 $\Sigma$ から作る有限列の集合 $\Sigma^*$ の部分集合である。その列が言語に属するかを判定する問題なら、入力長がどこまで増えても正しく答える計算モデルを考えられる。有限長のテスト集合で正答したことは、この無制限の条件を証明しない。

**チューリング完全性**は、指定した資源の拡張を許した計算モデルが、チューリング機械の計算を模擬できるという性質である。チューリング機械は必要に応じて記憶領域を増やせる抽象的な計算モデルである。完全性は、実機上の有限メモリで任意の問題を解けることや、短い時間で解けることを意味しない。

### 固定した窓に、何を保存できるか

簡単な場合として、語彙数 $V$、窓幅 $W$ が固定され、次の出力が最後の $W$ トークンだけで決まる決定的な生成器を考える。重みと読み出し規則も固定し、外部記憶や位置カウンターなどの増え続ける状態を持たないものとする。この生成器が区別する文脈は高々 $V^W$ 通りである。窓が埋まった後、同じ文脈に戻れば、以後の出力も繰り返す。

この数え上げは、長い出力を続けられることと、必要な過去情報を無制限に取り出せることの違いを示す。有限精度のキャッシュを別に保持するなら、その状態数も数える必要がある。乱数を使う場合は有限状態の確率過程となり、決定的な循環の議論をそのまま適用できない。増える位置表現や外部ツールを持つモデルへ、この固定窓の結論を移してはならない。

数値精度も、定義を確認する必要がある。説明用に、位置 $i\in\{0,\ldots,9\}$ を $c_i=\operatorname{round}(7i/9)$ という一つの3ビット整数で表すと、符号は高々8通りであり、10位置をすべて区別できない。これはこの符号化の衝突である。別の成分、相対位置、層間の計算を利用するTransformer全体の不可能性の証明ではない。

## 中間状態を書くことは、何を増やすのか

**有限オートマトン**（finite automaton）は、有限個の状態と、入力記号に応じた状態遷移で列を処理する計算モデルである。言語モデルが記号操作の途中経過を出力する状況を理解するため、3状態 $\{0,1,2\}$ の人工例を用いる。

記号 $a$ は状態を $0\to1\to2\to0$ と回し、$b$ は $0$ と $1$ を交換し、$2$ は変えない。初期状態を $q_0=0$ とすると、更新は次である。

<span id="equation-1"></span>

$$
q_i=\delta(q_{i-1},x_i),\qquad x_i\in\{a,b\}.
$$

入力 `abba` の状態列は $0,1,0,1,2$ となる。途中の状態を書けば、次の処理は直前の状態と入力記号から行える。ただし、この例が示すのはアルゴリズムの分解であり、LLMがこの手順を学習済みであるという実験結果ではない。

<span id="figure-2"></span>

<figure class="diagram diagram-static">
  <img class="diagram-light" src="/diagrams/math-phase-four/state-composition-light.svg" alt="入力abbaを状態0から処理し、1、0、1、2へ遷移する例。" width="480" height="640" loading="lazy" />
  <img class="diagram-dark" src="/diagrams/math-phase-four/state-composition-dark.svg" alt="入力abbaを状態0から処理し、1、0、1、2へ遷移する例。" width="480" height="640" loading="lazy" />
  <figcaption>図2 人工的な3状態の更新。木状合成の深さは、十分な並列資源を使う場合の値である。</figcaption>
</figure>

### 同じ関数にも、異なる計算の組み方がある

状態を3次元のone-hotベクトル $s_i$、各記号の遷移を $3\times3$ 行列 $M_{x_i}$ とすると、状態更新は $s_i=M_{x_i}s_{i-1}$ である。各行列は、列に対応する状態の移動先だけが1となる。したがって、最終状態は

<span id="equation-2"></span>

$$
s_n=M_{x_n}M_{x_{n-1}}\cdots M_{x_1}s_0
$$

で求められる。関数合成は結合的なので、隣接する遷移関数を木状に合成できる。この3状態の例のように状態表の大きさが固定され、一回の合成を定数コストとみなせるなら、$n\ge1$ 個の遷移を合成する総演算量は $O(n)$ である。十分な並列演算資源があり、独立した合成を同時に実行できる場合の計算深さは $O(\log n)$ となる。最初の段には $O(n)$ 個の演算器が必要であり、同じ処理を一つの演算器で逐次実行する時間は $O(n)$ である。直列の状態更新も $O(n)$ 演算・$O(n)$ 段であり、木状合成の深さを逐次実行時間と読み替えてはならない。順序の交換はできず、実際に `ab` の最終状態は0、`ba` は2である。

この構成を一層のAttentionで実装できると主張しているわけではない。計算の段数、同時に使う演算、途中状態の保存を区別するための例である。

<figure class="diagram diagram-static" data-visual-enrichment="math-external-state"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/math-external-state-mobile-light.svg" width="320" height="375"><img class="diagram-light" src="/assets/visual-enrichment/math-external-state-desktop-light.svg" width="800" height="300" alt="固定した窓と有限精度で保持できる情報を限定した場合と、中間状態を出力へ書き次の計算で利用する場合では、数える資源が異なる。理論上の計算条件と、実モデルが手順を実行できるかは別に確認する。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/math-external-state-mobile-dark.svg" width="320" height="375"><img class="diagram-dark" src="/assets/visual-enrichment/math-external-state-desktop-dark.svg" width="800" height="300" alt="固定した窓と有限精度で保持できる情報を限定した場合と、中間状態を出力へ書き次の計算で利用する場合では、数える資源が異なる。理論上の計算条件と、実モデルが手順を実行できるかは別に確認する。" loading="lazy" decoding="async"></picture><figcaption>固定窓の制約と、外に書く中間状態を区別する</figcaption></figure>


## 理論上の「上限」と「計算可能」を条件付きで読む

**計算複雑性**は、入力長に対して時間、空間、回路の深さなどがどう増えるかを調べる分野である。回路は演算を接続した計算モデルであり、深さは最長の依存段数に相当する。しきい値ゲートは入力の加重和などがしきい値を超えるかを判定するゲートである。$\mathrm{TC}^0$ は、定数深さ・多項式サイズのしきい値回路による計算のクラスである。回路の生成規則である一様性の条件も、定理の一部となる。

| 一次資料と結果 | 必ず併せて読む条件 |
| --- | --- |
| Pérezほか（JMLR 2021）のチューリング完全性 | 定理6のencoder 1層・decoder 3層という固定構成。次元は模擬する機械に依存し、入力長では増やさない。任意精度の有理数、hard attention、特定の絶対位置表現と増える計算履歴を使う。有限精度の通常のLLMへの無条件な結論ではない |
| Merrill・Sabharwal（TACL 2023）の回路による上界 | 固定した深さ・幅・ヘッド数、$O(\log n)$ 精度。位置埋め込み・Attention・集約関数の計算可能性を原典§4の条件に制限し、一回の評価を対数空間一様な $\mathrm{TC}^0$ で模擬する |
| Merrill・Sabharwal（ICLR 2024）の中間生成に関する結果 | 固定構造のdecoder-onlyモデルに $O(\log(n+k(n)))$ 精度を許す。過去の履歴を参照し、下界構成では平均hard attention、位置表現、厳密な因果マスク、projected pre-norm等の条件を使う。中間生成長の結果を固定窓へ移さない |
| Li・Wang（NeurIPS 2025）の定数ビット構成 | 固定した層数・次元・モデルのビット数で、hardmaxと窓幅に依存する非標準の相対位置表現を用いる。文脈窓は入力に応じて増やし、中間生成時間は制限しない。固定幅の文脈窓についての万能性ではない |

hard attentionやhardmaxは、softmaxで全候補に滑らかな重みを付ける計算とは異なり、最大値の位置などを選択する演算である。名称がTransformerであるという共通点だけで、表の結果を同じモデルの性質として重ねてはならない。

TACL 2023の結果から特定の困難な問題を除外するときには、計算クラス間の未証明の分離を仮定する場合がある。たとえば論文が論じる $\mathrm{L}\ne\mathrm{P}$ は仮定であり、本稿で確立した定理として扱わない。

また、「定数深さだから偶奇を計算できない」と一括りにしてはいけない。入力ビット $z_i\in\{0,1\}$ の和を $S$、しきい値の出力を $T_j=\mathbf1[S\ge j]$ とする。奇数の添字集合を $J=\{1,3,5,\ldots\}\cap\{1,\ldots,n\}$ とすると、次の恒等式が成り立つ。

<span id="equation-3"></span>

$$
\begin{aligned}\mathbf1[S\text{ is odd}]&=\bigvee_{j\in J}(T_j\land\neg T_{j+1}),\\T_{n+1}&=0.\end{aligned}
$$

$S=s$ のとき、$T_j\land\neg T_{j+1}$ が真になるのは $j=s$ だけである。したがって、しきい値の判定、隣接する判定の差、論理和という定数段数でも偶奇を表現できる。この説明はしきい値回路のものであり、任意のAttention層がその回路を実装する証明ではない。

### 定数ビットでも、窓と時間を増やすなら結論が変わる

Li・Wangの定義と定理1は、非減少な $s(n)\ge n$ について、論文中のモデルで $\mathrm{WINDOW}[s(n)]=\mathrm{SPACE}[s(n)]$ を示す。右辺は指定した大きさの記憶領域を使う計算のクラスであり、左辺は指定した文脈窓で中間生成を行う論文独自の定義である。

この同値には、定数精度だけでなく、窓の拡張、位置表現、hardmax、中間生成の時間を制限しないことが含まれる。本文の証明では記憶内容を列として保持・更新する構成を用いる。ここから実機のLLMが短い出力で同じ計算を行えることや、学習によってその構成を獲得することは導けない。本稿の有限例による検算も、この定理の独立な証明ではない。

2026年のLi・Cotterellによる[局所Attentionの表現能力の研究](https://aclanthology.org/2026.acl-long.1739/)も、参照範囲と計算能力の関係を扱っている。本稿では会議公式の要旨で確認できた研究課題の位置付けに限って参照し、その定理を上の異なるモデルへ適用したり、全LLMで局所Attentionが優れると結論したりしない。

## 計算量と、実際に問題を解く能力を照合する

標準的なdense Attentionと全結合層について、ヘッド数などを定数に含め、各算術演算を単位費用とする演算数の近似は、一回の評価で $O(L(n^2d+nd^2))$ となる。中間生成を毎回全系列から計算し直すなら、長さ $k$ までの総量は

<span id="equation-4"></span>

$$
O\!\left(\sum_{t=0}^{k-1}L\big((n+t)^2d+(n+t)d^2\big)\right)
$$

となる。これはキャッシュを使わない場合の算定である。[Attentionの計算効率](/foundations/attention-efficiency/)で扱うKVキャッシュなどによって費用構造は変わる。演算量の増加が、そのまま正答率の増加を保証するわけではない。

検算コード `scripts/math-phase-four/verify.py` は、長さ0〜8の全511列について、直列更新・遷移行列・平衡木合成の最終状態を照合する。また、長さ0〜10の全2,047ビット列で偶奇の恒等式を確認する。位置符号の衝突も独立に数え上げる。Transformerの学習や推論性能は測定しない。

## 何が理解できたか

Transformerの計算能力は、モデル名だけで決まらない。入力長に対して層、幅、精度、参照窓、中間生成をどう許すかによって、異なる数学的問いとなる。理論をLLMの評価へ結び付けるには、定理の計算規則を実装条件と照合し、そのうえで学習と汎化を別に検証する必要がある。

補助用語は[共通用語集](/reference/glossary/#computational-complexity)で確認できる。

## 一次資料

- Pérezほか（2021）, [Attention is Turing Complete](https://www.jmlr.org/papers/volume22/20-302/20-302.pdf). JMLR、計算モデルの定義と構成を確認。
- Merrill・Sabharwal（2023）, [The Parallelism Tradeoff: Limitations of Log-Precision Transformers](https://aclanthology.org/2023.tacl-1.31/). TACL、定理2と系2.1の前提を参照。
- Merrill・Sabharwal（2024）, [The Expressive Power of Transformers with Chain of Thought](https://arxiv.org/html/2310.07923v5). ICLR 2024対応版、モデル定義と中間生成の条件を参照。
- Li・Wang（2025）, [Constant Bit-size Transformers Are Turing Complete](https://papers.neurips.cc/paper_files/paper/2025/file/59d501de2e283999feb3bbca259ca4d1-Paper-Conference.pdf). NeurIPS、定義1・定理1・付録Aの計算規則を確認。
- Li・Cotterell（2026）, [Characterizing the Expressivity of Local Attention in Transformers](https://aclanthology.org/2026.acl-long.1739/). ACL、公式要旨で研究範囲を確認。個別定理の全文照合は対象外。
