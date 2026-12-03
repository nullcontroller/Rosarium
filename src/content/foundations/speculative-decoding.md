---
title: "投機的復号の分布保存と高速化条件"
summary: "提案分布と目標分布から受理確率・棄却時の補正を導き、単一トークンと条件付き系列で分布保存を確認する。期待生成数、検証費用、バッチ依存性を分け、人工分布の列挙と乱数実験で検算する。"
layer: ai-mathematics
ai_theme: ai-mathematics
kind: principle
section: foundations
status: published
public: true
lifecycle: active
published_at: "2026-11-26"
last_updated: "2026-12-03"
tags: [数理基礎, 投機的復号, 第2段階]
---

## 逐次依存を残したまま、重いモデルの呼出しを減らす

自己回帰生成では、次トークンの分布が生成済み接頭辞に依存するため、Target Modelを逐次呼び出す。投機的復号は、小さいDraft Modelで先の候補を作り、Target Modelでまとめて検証する。未来の正解を知っているわけではない。棄却と補正を正しく行えば、Targetだけで標本化した場合の分布を保てることが重要である。

前提は[条件付き確率](/foundations/conditional-probability/)、[Attentionの計算原理](/foundations/attention-information-flow/)、[計算効率](/foundations/attention-efficiency/)である。本稿は標本分布を厳密に保存する基本方式を扱い、近似的な受理や出力の品質改善を目的とする探索とは分ける。

例えば「今日は」の続きへ、小さいDraft Model（下書きモデル）が数トークンを先に提案し、使いたいTarget Model（目標モデル）がその接頭辞をまとめて評価する。Targetの高い得点だけを見て採用すると、元の生成分布からずれることがある。そこで受理確率と棄却後の補正を使う。下書きが誤答かを真偽判定する処理ではなく、Targetの選び方を保つ確率的な検証である。

提案分布（Proposal Distribution）$q$ はDraftが次トークンを出す確率、目標分布（Target Distribution）$p$ は保ちたいTargetの確率である。受理確率（Acceptance Probability）は提案を採用する条件付き確率、補正分布（Correction Distribution）は棄却時に不足した確率質量を埋める引き直し先である。接頭辞とは入力と既に確定した出力のトークン列で、後の式はこれを固定して比べる。

短い待ち時間で一回答を返すレイテンシ（Latency）と、単位時間の総処理量であるスループット（Throughput）は別の評価である。バッチ処理（Batching）は複数の系列などをまとめて計算することを指す。確率分布の保存を証明した後も、下書き・一括検証の費用、ハードウェア、バッチ条件で速くなるかを別に確かめる。

## 提案をどれだけ受理すればよいか

有限の同じ語彙 $\mathcal V$、固定した接頭辞 $h$ でのTarget分布 $p(x\mid h)$、Draft分布 $q(x\mid h)$ を置く。どちらも非負で総和1とする。この節では $h$ を省略する。まず $X\sim q$ を提案し、0から1の間で一様に選ぶ独立な乱数 $U\sim\mathrm{Unif}(0,1)$ によって

$$
a(x)=\min\left(1,\frac{p(x)}{q(x)}\right),\qquad
U\le a(X)
$$

なら提案を受理する。比は $q(x)>0$ の提案だけで評価する。$q(x)=0$ のトークンは提案されないため、その位置の比を計算する必要はない。

受理経路からトークン $x$ へ届く確率質量は $q(x)a(x)=\min(p(x),q(x))$。受理しすぎる位置を抑え、目標の質量を超えないようにする。総受理率を

$$
\alpha=\sum_x\min\{p(x),q(x)\}
=1-\frac12\sum_x|p(x)-q(x)|
$$

と書く。最後は $\min(p,q)=(p+q-|p-q|)/2$ を総和して得る。二分布の全変動距離と重なりが直接対応する。

## 棄却後はTargetをそのまま引き直さない

受理経路で不足する質量は $(p(x)-q(x))_+=\max(p(x)-q(x),0)$ である。$\alpha<1$ の場合、棄却時の補正分布を

$$
r(x)=\frac{(p(x)-q(x))_+}{\sum_z(p(z)-q(z))_+}
=\frac{(p(x)-q(x))_+}{1-\alpha}
$$

と置く。分母の等式は、二つの分布の総和が同じで、正の差の総和と負の差の絶対値の総和が等しいことから従う。

最終出力を $Y$ とすれば、受理・棄却の経路を足して

$$
\begin{aligned}
P(Y=x)
&=\min(p(x),q(x))+(1-\alpha)r(x)\\
&=\min(p(x),q(x))+(p(x)-q(x))_+\\
&=p(x).
\end{aligned}
$$

これが単一トークンの分布保存の証明である。棄却後に単に $p$ で引き直すと、一般にはこの等式を満たさない。$p=q$ なら $\alpha=1$ で棄却は起きず、補正分布を定義する必要もない。$p$ にしか支持がないトークンは補正経路から生成できるので、必ずしも $q$ が $p$ を全面的に被覆する必要はない。

<figure class="diagram diagram-static">
  <img class="diagram-light" src="/diagrams/math-phase-two/speculation-light.svg" alt="Draftの提案を確率比で受理し、棄却時は正の不足質量から補正してTarget分布を復元する" width="480" height="650" loading="lazy" />
  <img class="diagram-dark" src="/diagrams/math-phase-two/speculation-dark.svg" alt="Draftの提案を確率比で受理し、棄却時は正の不足質量から補正してTarget分布を復元する" width="480" height="650" loading="lazy" />
  <figcaption>図1 一トークンの受理・棄却・補正。受理質量と不足質量を合算すると目標分布pに戻る。</figcaption>
</figure>

## 複数トークンでは、どの条件付き分布を使うか

現在の確定済み接頭辞を $h$、先読み数を $m\ge1$ とする。

1. Draftで $x_i\sim q_i(\cdot)=q(\cdot\mid h,x_{<i})$ を $i=1,\ldots,m$ の順に生成する。
2. Targetで同じ提案接頭辞に対する $p_i(\cdot)=p(\cdot\mid h,x_{<i})$ と、全受理時の追加位置 $p_{m+1}$ を一括評価する。因果マスクにより位置ごとの条件が保たれる。
3. 提案を前から順に検証し、各位置で独立な一様乱数と $\min(1,p_i(x_i)/q_i(x_i))$ を使う。
4. 最初の棄却位置 $i$ で、同じ接頭辞における $(p_i-q_i)_+$ の正規化分布から一つ引く。その位置以後のDraft候補は捨て、修正した接頭辞から再開する。
5. 全て受理した場合は $p_{m+1}$ から追加の一トークンを引く。途中でEOS（系列の終了を示すトークン）が確定した場合や最大長へ達した場合はそこで停止し、余分なトークンを追加しない。

各検証位置では、到達した接頭辞を固定して前節の恒等式が使える。その結果を確定済み接頭辞へ順に適用する帰納法と確率の連鎖律により、系列分布もTargetの条件付き分布の積になる。棄却以後の提案接頭辞を再利用すると、この前提が崩れる。

分布保存は、同じ乱数シードで同じ文章を得るという意味ではない。乱数を使う順番・回数が変わるので、一回の出力は異なり得る。温度やtop-pを使うなら、変換・再正規化後の実際の $p,q$ に基づいて受理と補正を行う必要がある。別の分布のlogitを混ぜたり、近似の受理判定だけを使ったりした方式は、別途の誤差分析を要する。

## 三トークンの人工分布

$p=(0.5,0.3,0.2)$、$q=(0.2,0.5,0.3)$ とする。受理率は0.7、不足質量は $(0.3,0,0)$ である。

|トークン|$p$|$q$|受理確率 $a$|受理質量|補正分布 $r$|最終質量|
|---|---:|---:|---:|---:|---:|---:|
|A|0.5|0.2|1|0.2|1|0.5|
|B|0.3|0.5|0.6|0.3|0|0.3|
|C|0.2|0.3|2/3|0.2|0|0.2|

検算 `python scripts/math-phase-two/n14_speculation.py` は全経路を列挙して恒等式を確認する。さらに乱数シード20261126、標本数200,000で経験分布を比較する。各確率の絶対誤差許容を0.005とし、Hoeffdingの不等式とunion boundから、3カテゴリのいずれかがこの誤差を超える確率は $6e^{-2n(0.005)^2}\approx0.0002724$ 以下である。これは独立標本という人工実験の条件に対する上界で、実装の正しさを統計検定だけで証明するものではない。

条件付き分布を位置で変える二値・長さ2の例も用意し、先読み2と棄却後の再開を実装した生成分布を、Targetの連鎖律から直接得る4系列の確率と比較する。$p=q$、支持集合が重ならない場合、$q(x)=0$ の端点は全経路の厳密計算で確認する。Python標準ライブラリのみ、解析恒等式の誤差 $10^{-12}$、系列実験100,000本・許容0.008である。

<figure class="diagram diagram-static" data-visual-enrichment="math-speculation-mass"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/math-speculation-mass-mobile-light.svg" width="320" height="500"><img class="diagram-light" src="/assets/visual-enrichment/math-speculation-mass-desktop-light.svg" width="800" height="500" alt="本文の人工分布p=(0.5,0.3,0.2)、q=(0.2,0.5,0.3)。受理質量min(p,q)=(0.2,0.3,0.2)、不足質量(p−q)+=(0.3,0,0)。不足を棄却時の確率0.3で補うと各列でpになる。補正条件付き分布は(1,0,0)。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/math-speculation-mass-mobile-dark.svg" width="320" height="500"><img class="diagram-dark" src="/assets/visual-enrichment/math-speculation-mass-desktop-dark.svg" width="800" height="500" alt="本文の人工分布p=(0.5,0.3,0.2)、q=(0.2,0.5,0.3)。受理質量min(p,q)=(0.2,0.3,0.2)、不足質量(p−q)+=(0.3,0,0)。不足を棄却時の確率0.3で補うと各列でpになる。補正条件付き分布は(1,0,0)。" loading="lazy" decoding="async"></picture><figcaption>受理の質量と不足を足し、目標の分布へ戻す</figcaption></figure>


## 受理率から期待生成数を求める

1回で確定するトークン数を $K$ とする。EOS・最大長がなく、各検証での条件付き受理率を一定の $\alpha$ とする単純モデルでは、$K\ge j+1$ の確率は $\alpha^j$ になる。

$$
\mathbb E[K]=\sum_{j=0}^{m}P(K\ge j+1)
=\sum_{j=0}^m\alpha^j
=\frac{1-\alpha^{m+1}}{1-\alpha}.
$$

$\alpha=1$ なら $m+1$。現実は接頭辞で受理率が変わるため、平均受理率を代入すれば常に正確という式ではない。一般には、最初の $j$ 個が全て受理される同時確率を総和する。

Targetの逐次一トークン時間を $t_T>0$、Draftの一トークン時間を $t_D$、一括検証時間を $t_V(m)$、その他の処理を $t_O$ とする。単純な逐次レイテンシモデルの速度比は

$$
S\approx\frac{\mathbb E[K]t_T}{m t_D+t_V(m)+t_O}.
$$

同じモデル上で高速化する条件は分母が分子より小さいことである。Targetをまとめて評価できても、検証時間が一トークン時間と必ず等しいわけではない。

|人工条件（$m=4,t_T=1$）|$\alpha$|$t_D$|$t_V$|$t_O$|$\mathbb E[K]$|速度比 $S$|
|---|---:|---:|---:|---:|---:|---:|
|軽いDraft・高受理|0.8|0.05|1.2|0.1|3.3616|2.2411|
|重いDraft・低受理|0.3|0.2|1.5|0.1|1.4251|0.5938|

時間の単位は任意で、実機測定ではない。先読みを増やしても、生成してから捨てる仕事と検証費用が増え、速くならない場合がある。

## ハードウェアとバッチを外した保証はない

標準のDraftは先読み $m$ 回を逐次生成し、Targetは提案位置をまとめて計算する。確率ベクトルを既に得ている場合の受理・補正の単純実装は語彙数 $v$ に対して各位置 $O(v)$。モデル本体、KVキャッシュ、語彙射影、候補の保存・巻戻しは別に必要である。

少バッチで重みのメモリ読出しが律速なら、Targetの呼出しを減らす利点が出やすい。一方、大バッチで既に演算器を十分使っている場合は、追加のDraftや検証がスループットを下げることもある。リクエスト単体の待ち時間と、単位時間の総生成量は同じ指標ではない。モデル配置、GPU、バッチ、文脈長、受理率、KVキャッシュの制御を揃えて実測する必要がある。

厳密な分布保存型は「同じTarget分布を別の実行順序で標本化する」方式である。近似的な一致判定や枝刈り、別の選択規則で品質との交換を許す方式まで同じ保証で括らない。高速化の数値は条件依存である一方、前節の受理・補正の恒等式は定義した分布の下で成立する。この二つの確かさの違いが本稿の結論である。

用語の別名や定義を確認するときは、<a href="/reference/glossary/#correction-distribution" data-reference-page>補正分布の定義</a>を参照できる。本文の数式は、各節で示した記号と成立条件に従って読む。

## 一次資料

- Leviathan, Kalman and Matias, [Fast Inference from Transformers via Speculative Decoding](https://proceedings.mlr.press/v202/leviathan23a.html), 初出2022-11-30、ICML 2023（査読済み）, §2.3、Algorithm 1、§3、Appendix A.1。受理・補正、系列処理、費用の原典。
- Chen et al., [Accelerating Large Language Model Decoding with Speculative Sampling](https://arxiv.org/abs/2302.01318), 2023-02-02, Algorithm 1、Theorem 1、§4。独立した技術報告。分布保存と実装条件を照合し、報告速度を本稿の環境の実測値として転用しない。
