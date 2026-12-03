---
title: "Attentionの計算原理と効率化 ― 情報の集約からメモリ転送まで"
summary: "QKVによる情報の集約から、密なAttentionの計算量、オンライン集計、メモリ転送を導く。入力処理と逐次生成、理論上の費用と実測速度を区別する。"
layer: ai-mathematics
ai_theme: ai-mathematics
kind: principle
section: foundations
status: published
public: true
lifecycle: active
published_at: "2026-11-26"
last_updated: "2026-12-04"
tags: [数理基礎, 第1段階]
---

Attentionは、系列の各位置をどの割合で参照するかを求め、値を集約する計算である。その式を追うことで、長い入力で何が増えるか、同じ結果をどのような実行方式で求められるかを説明できる。情報の集約から、計算量・保存量・メモリ転送の違いまでを順に考える。

<a id="統合記事の入口"></a>

## 系列の情報を、重みを付けて集める

<h3 id="文章の途中のトークンは前のどの情報を受け取るのか">文章の途中のトークンは、前のどの情報を受け取るのか</h3>

「猫が窓辺で眠る」という入力を読む言語モデルでは、「眠る」の位置を処理するときに、「猫」や「窓辺」など前の位置の情報をどう混ぜるかが問題になる。実際のトークン化は単語の区切りと一致しないこともあるが、ここでは各語を一位置とした模式例で考える。

各位置は埋め込み（Embedding）などによる数値ベクトルで表現され、層を進むにつれて文脈に応じた表現へ変わる。Attention（注意機構）は、各位置から他の位置への参照の重みを求め、その重みで値を集約する計算である。Query（照会）は「この位置が何を参照するか」を照合するベクトル、Key（キー）は参照先との一致を測るベクトル、Value（値）は実際に受け渡す情報のベクトルであり、同じ入力表現から別の射影（ここでは行列を掛けて別のベクトル空間へ写す線形変換）で作る。

本稿では1ヘッドのscaled dot-product self-attentionを扱う。selfは同じ系列内を参照すること、ヘッドは一組のQuery・Key・Valueによる集約を指す。内積で参照スコアを作り、Softmax（指数を正規化して総和1の重みにする関数）で混ぜる割合へ変えるために、行列と確率に似た重みの数学が必要になる。この重みは、次トークンそのものの生成確率とは別の量である。

これから「どの位置をどれだけ混ぜるか」と、未来位置を見ないマスクを数式で追う。重みの大きさだけで、人間が考える理由や因果関係まで説明できるとは言わない。[次トークン予測の学習](/foundations/language-model-loss/)とは、予測に使う内部表現を作る工程で接続する。

<h3 id="入力からquerykeyvalueを作る">入力からQuery・Key・Valueを作る</h3>

系列長を $n$、入力幅を $d$ とし、行がトークン位置である $X\in\mathbb R^{n\times d}$ を置く。射影行列を $W_Q,W_K\in\mathbb R^{d\times d_k}$、$W_V\in\mathbb R^{d\times d_v}$ とする。

$$
Q=XW_Q,\quad K=XW_K,\quad V=XW_V.
$$

$Q,K$ は $n\times d_k$、$V$ は $n\times d_v$ である。位置 $i$ のQuery $q_i$ と位置 $j$ のKey $k_j$ の内積（対応成分を掛けて足す演算）で、値 $v_j$ を読むためのスコアを作る。

$$
s_{ij}=\frac{q_i^\top k_j}{\sqrt{d_k}}+m_{ij},\qquad
\alpha_{ij}=\frac{e^{s_{ij}}}{\sum_{r=1}^{n}e^{s_{ir}}},\qquad
o_i=\sum_{j=1}^{n}\alpha_{ij}v_j.
$$

$m_{ij}$ は参照可能なら0、参照禁止なら $-\infty$ とする模式的なマスクである。実数計算では少なくとも一つ参照先が必要で、全て禁止された行のsoftmaxをそのまま計算してはいけない。因果マスクでは $j>i$ を禁止する。出力 $O$ は $n\times d_v$ である。

<figure class="diagram diagram-static">
  <img class="diagram-light" src="/diagrams/math-phase-one/attention-light.svg" alt="QueryとKeyから重みを作り、各位置のValueを加重平均する。因果マスクは参照できる位置を制限する" width="480" height="480" loading="lazy" />
  <img class="diagram-dark" src="/diagrams/math-phase-one/attention-dark.svg" alt="QueryとKeyから重みを作り、各位置のValueを加重平均する。因果マスクは参照できる位置を制限する" width="480" height="480" loading="lazy" />
  <figcaption>図1 位置ごとの参照と集約。QueryとKeyから重みを作り、各位置のValueを加重平均する。因果マスクは参照できる位置を制限する。式との対応を示す模式図であり、実測したモデル性能ではない。</figcaption>
</figure>

<h3 id="なぜ内積を次元の平方根で割るのか">なぜ内積を次元の平方根で割るのか</h3>

原論文の動機を、仮定を明示して導く。$q_r,k_r$ の平均は0、分散は1、同じ成分内の $q_r$ と $k_r$ は独立とする。さらに異なる成分の積 $q_rk_r$ 同士は無相関とする。

$$
\mathbb E[q_rk_r]=0,\qquad
\operatorname{Var}(q_rk_r)=\mathbb E[q_r^2]\mathbb E[k_r^2]=1.
$$

$s=\sum_{r=1}^{d_k}q_rk_r$ なら、共分散項が0なので $\operatorname{Var}(s)=d_k$。したがって

$$
\operatorname{Var}\!\left(\frac{s}{\sqrt{d_k}}\right)=1.
$$

これは初期的なスケールの説明であり、学習後の全てのQuery・Keyが独立で分散1だと証明したものではない。一般には共分散項や平均も影響する。スコアの絶対値が大きいとsoftmaxが一つの位置へ集中しやすいことを緩和する動機であり、最適な注意や事実性の保証ではない。

<h3 id="2位置の計算を手で追う">2位置の計算を手で追う</h3>

前の文章での参照を、二つのトークン位置だけへ縮めて数値を追う。「猫」「眠る」の二位置に情報ベクトルを割り当てたと解釈できるが、値は学習された日本語の表現ではない。内積と加重平均の動作だけを確認する人工例である。

射影後の $Q=K=I_2$、$V=((10,0),(0,20))$、$d_k=2$、マスクなしを考える。第1行のスコアは $(1/\sqrt2,0)$ となる。

$$
\alpha_{1,:}\approx(0.669762,0.330238),\qquad
o_1\approx(6.697615,6.604769).
$$

第2行は逆の重みになり、$o_2\approx(3.302385,13.395231)$ となる。どの値をどれだけ混ぜたかは行ごとに決まる。因果マスクを付けると、第1行は未来の第2位置を読めないため $(1,0)$ の重みとなり、出力は $(10,0)$ になる。数値は説明用の人工例であり、日本語や意味を学習したモデルではない。

<h3 id="多頭化と位置情報">多頭化と位置情報</h3>

複数ヘッドでは、別々の射影で同様の計算を行い、結果を連結して出力射影する。ヘッドごとに異なる情報の組合せを表せる構造だが、各ヘッドが必ず一つの人間的概念を担当するという定理はない。

位置情報もマスクもないself-attentionは、入力位置を置換すると出力も同じように置換される。置換行列 $P$ に対して $Q'=PQ,K'=PK,V'=PV$ とすると、

$$
\operatorname{softmax}_{row}(P QK^\top P^\top)=P\operatorname{softmax}_{row}(QK^\top)P^\top
$$

であるため、$O'=PO$ となる。これは順序を区別する手掛かりを追加する必要性を示す。位置符号化、回転位置埋め込み、因果マスクは同一の方式ではなく、ここではその内部の導出まで広げない。

## 計算量と保存・転送の負担を分ける

<h3 id="計算量を区切る">計算量を区切る</h3>

密な1ヘッドのスコア計算は $O(n^2d_k)$、値の集約は $O(n^2d_v)$。スコア行列を保存する素朴な実装は $O(n^2)$ 要素を要する。射影には別に $O(nd(d_k+d_k+d_v))$ が掛かる。

ただし、二乗の中間行列を必ず外部メモリへ保存しなければならないわけではない。この後の効率化の説明では、計算量を変えることとメモリ転送を減らすことを分けて扱う。1ステップだけを更新するdecodeの費用は系列全体を一度に扱うprefillと異なる。

<a id="former-attention-efficiency"></a>

<h3 id="former-attention-efficiency--長い入力を読ませるとattentionの何が重くなるのか">長い入力を読ませると、Attentionの何が重くなるのか</h3>

言語モデルへ長い文書を渡すと、多くのトークン位置をまとめて処理し、位置間で情報を集める必要がある。入力長を2倍にしたとき、全ての位置対を扱う密なAttentionでは、その組数は4倍になる。計算回数だけでなく、巨大な途中結果を保存し、メモリと演算器の間を往復させる負担も問題になる。

ここからは、Query・Keyから重みを作りValueを混ぜる式を、結果を保ちながらどう実行するかを考える。Prefill（入力の一括処理）とDecode（回答の次トークンを順次作る処理）を区別し、同じ「高速化」でも節約する資源を分ける。

FLOPsは浮動小数点演算の回数、FLOPSは毎秒の演算数であり、前者は仕事量、後者は速さの単位である。メモリ帯域幅（Memory Bandwidth）は毎秒どれだけデータを転送できるかを表す。計算量は入力長が増えたときの仕事や必要領域の増え方で、実時間そのものではない。本稿では二乗行列を保存せず集計する数学を導き、演算回数を変える改善と、転送を減らす改善を区別する。

1ヘッドの $Q,K\in\mathbb R^{n\times d_k}$、$V\in\mathbb R^{n\times d_v}$ を用い、$O=\operatorname{softmax}(QK^\top/\sqrt{d_k})V$ を計算する。$n$ はトークン数、$d_k,d_v$ はベクトル幅、$\mathbb R^{a\times b}$ は実数の $a$ 行 $b$ 列の行列、転置 $\top$ は行と列の交換である。

<h3 id="former-attention-efficiency--素朴な実装で増えるもの">素朴な実装で増えるもの</h3>

$QK^\top$ の $n^2$ 要素を作るには $O(n^2d_k)$、重みと $V$ の積には $O(n^2d_v)$ が必要である。素朴な実装はスコアや確率行列を外部メモリへ保存する。

系列長4096なら $n^2=16,777,216$。1行列を2バイト要素で保存すると32 MiB、8192なら128 MiBとなる。これはバッチ1・1ヘッド・1行列だけの概算で、勾配、他ヘッド、作業領域を含まない。実測GPUメモリではない。

## 同じ加重平均を、途中行列を保存せず求める

<h3 id="former-attention-efficiency--二乗行列を保存せず同じ加重平均を求める">二乗行列を保存せず、同じ加重平均を求める</h3>

一つのQuery行を固定し、既に $1,\dots,t$ のスコア $s_j$ と値ベクトル $v_j$ を読んだとする。次の三つだけを保持する。

$$
m=\max_{j\le t}s_j,\quad
\ell=\sum_{j\le t}e^{s_j-m},\quad
u=\sum_{j\le t}e^{s_j-m}v_j.
$$

最終出力は $u/\ell$ である。次のスコア・値 $(s,v)$ を読むとき、新しい最大値を $m'=\max(m,s)$ と置く。過去の項の指数を共通の基準 $m'$ へ変換すると、

$$
\begin{aligned}
e^{s_j-m'}&=e^{s_j-m}e^{m-m'},\\
\ell'&=e^{m-m'}\ell+e^{s-m'},\\
u'&=e^{m-m'}u+e^{s-m'}v.
\end{aligned}
$$

分母・分子へ同じ係数を使うため比が保たれる。初期化は最初の有効要素で $m=s,\ell=1,u=v$ とすればよい。マスクで全要素無効の行は別処理とする。この導出は実数演算上の同値性であり、浮動小数点で素朴な実装とビット一致する保証ではない。

<figure class="diagram diagram-static">
  <img class="diagram-light" src="/diagrams/math-phase-one/efficiency-light.svg" alt="全スコア行列を保存する経路に対し、ブロックごとの最大値・分母・分子を更新して同じ出力を得る" width="480" height="480" loading="lazy" />
  <img class="diagram-dark" src="/diagrams/math-phase-one/efficiency-dark.svg" alt="全スコア行列を保存する経路に対し、ブロックごとの最大値・分母・分子を更新して同じ出力を得る" width="480" height="480" loading="lazy" />
  <figcaption>図1 中間行列の保存と逐次集計。全スコア行列を保存する経路に対し、ブロックごとの最大値・分母・分子を更新して同じ出力を得る。式との対応を示す模式図であり、実測したモデル性能ではない。</figcaption>
</figure>

この1行の集計では値幅を固定すれば、保持する状態は $m,\ell,u$ の $O(d_v)$ であり、スコア長 $n$ の配列は不要である。ただし、全てのQueryとKeyの組を計算する密な方式の $O(n^2d_k+n^2d_v)$ の演算は残る。

<h3 id="former-attention-efficiency--ブロック化が転送を減らす">ブロック化が転送を減らす</h3>

上の集計を複数行・複数Keyのブロックへ拡張し、GPU内部の高速メモリに置いたブロックを再利用するのがFlashAttentionを理解する入口である。巨大なスコア行列を外部メモリへ書いてから読み直す代わりに、ブロックを計算して出力統計へ合流させる。

FlashAttention原論文§3.1、Algorithm 1の要点は、密なAttentionの結果を近似せずにIOを減らすことである。密な行列積のFLOPsが線形になるという主張ではない。逆伝播では中間結果を再計算する設計もあり、計算を増やして転送と保存を減らすトレードオフがある。

## 計算方式と近似の保証を比較する

<h3 id="former-attention-efficiency--同じ節約でも保証が異なる">同じ「節約」でも保証が異なる</h3>

|方式|主に節約するもの|元の密なAttentionとの関係|
|---|---|---|
|タイル化・オンライン集計|中間行列保存と外部メモリIO|実数演算で同じ式を評価できる|
|疎な参照|参照する組の数|元から制限されたAttentionとして定義するか、密な計算の近似かを明示する|
|低ランク・カーネル化|計算と中間表現|別の演算・近似の条件や誤差が必要|
|KVキャッシュ|過去位置のKey・Valueの再計算|過去表現の再利用。キャッシュ容量は増える|

比較の対象は、計算そのものを変更する方式と、同じ計算の実装を改善する方式の違いである。各近似法の詳しい導出は、それぞれの成立条件とともに別途確認する必要がある。

## 入力処理と逐次生成で費用を区別する

<h3 id="former-attention-efficiency--prefillとdecodeで支配要因が変わる">Prefillとdecodeで支配要因が変わる</h3>

KVキャッシュ（Key–Value Cache）は、過去位置について計算済みのKey・Valueを保持し、新しいトークンの生成で再利用する仕組みである。モデルの重みを書き換える学習ではなく、同じリクエストの途中結果を保存する。再計算を減らす代わりに、文脈が長いほど容量と読出しが増える。

Prefillは入力の多数のQueryをまとめて扱う。1トークンのdecodeでは、新しい1行のQueryが既存 $n$ 個のKey・Valueを読むため、Attention本体は $O(n(d_k+d_v))$ となる。KVキャッシュは $O(n(d_k+d_v))$ 要素であり、ヘッド数・層数・バッチ数を掛ける必要がある。

密な自己回帰モデルで長さ $n$ まで逐次decodeすると、各時点の読出しの和は $1+\cdots+n=O(n^2)$ になる。したがって「1ステップが線形」と「系列全体が線形」を混同しない。出力射影やMLPの費用はこの式の外にある。

<h3 id="former-attention-efficiency--速さを式だけで決めない">速さを式だけで決めない</h3>

概念的な下限として、演算量を $F$、実効演算速度を $P$、転送量を $D$、実効帯域を $W$ とすれば、所要時間には $\max(F/P,D/W)$ という資源制約がある。単純な説明用モデルであり、同期や起動費用、通信、並列度を捨てた正確な実行時間式ではない。

精度、ハードウェア、形状、バッチ、カーネル、マスク、学習か推論かを揃えて測定する必要がある。本稿のPythonはオンライン集計の数値同値性と容量の算術を確認するだけで、GPU高速化率は測定していない。

<h3 id="限界と検算">限界と検算</h3>

Attentionの式は真偽判定器や検索の完全性を定義しない。値の加重和は学習された表現上の計算であり、根拠の妥当性は別に評価する。Transformer全体には残差、正規化、MLPなどもあり、本稿の1ヘッドの式だけでその能力全体を決めない。

Python検算は2位置の重みとマスク、行の総和、置換同変性を確認する。さらに独立な人工乱数で内積の分散とスケーリングの効果を確認する。有限標本の乱数実験は、実モデルで仮定が成立する証拠ではない。

用語の定義は、<a href="/reference/glossary/#query-key-value" data-reference-page>Query・Key・Value</a>と<a href="/reference/glossary/#kv-cache" data-reference-page>KVキャッシュ</a>で確認できる。数式は各節の記号と成立条件に従う。

<span id="統合記事のまとめ" aria-hidden="true"></span>

## まとめ

密なAttentionの式と、その実装が保存・転送する途中結果は分けて考える。オンライン集計やブロック化は、同じ加重平均を求めながら中間保存を減らせますが、密な計算の演算回数まで線形にするものではない。入力処理と逐次生成、理論的な費用と実環境の速度を区別して評価する。

## 参考資料

<span id="一次資料" aria-hidden="true"></span>
<span id="former-attention-efficiency--一次資料と研究の境界" aria-hidden="true"></span>

- Vaswani et al., [Attention Is All You Need](https://arxiv.org/html/1706.03762v7), NeurIPS 2017, §3.2.1、脚注1、§3.2.2、§3.5、Table 1。計算式、スケーリングの仮定、位置情報、計算量を照合した。置換式と2位置例は本稿の導出である。
- Bahdanau et al., [Neural Machine Translation by Jointly Learning to Align and Translate](https://arxiv.org/abs/1409.0473), ICLR 2015, §3。Attentionによる入力表現の加重和という先行研究。加算型のスコアをscaled dot-productと混同しない。

- Dao et al., [FlashAttention](https://arxiv.org/html/2205.14135v2), NeurIPS 2022, §2、§3.1、Algorithm 1、§3.2。IOとFLOPsの区別を参照。上の1行・1要素の集計は本稿の導出である。
- Milakov and Gimelshein, [Online normalizer calculation for softmax](https://arxiv.org/abs/1805.02867), 2018技術報告, Algorithm 3。最大値を更新するオンライン正規化の基礎。
- Williams et al., [Roofline: an insightful visual performance model for multicore architectures](https://doi.org/10.1145/1498765.1498785), Communications of the ACM, 2009。演算と帯域の制約を考える性能モデル。

2026年の特定GPU向け実装の優位性は、同じ理論から無条件には導けない。本稿は新実装の速度ランキングを作らず、基礎演算とメモリ階層の区別に範囲を限定した。
