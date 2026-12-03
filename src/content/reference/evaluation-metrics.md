---
title: 評価指標集
summary: "検索・回答・受理判断・運用品質の指標を、対象集合、分子・分母、単位、値域とともに定義する。理論確率、観測比率、目標値と、分母がゼロになる場合の扱いを区別する。"
layer: reference
kind: principle
section: evaluation-hitl
status: stable
last_updated: "2026-12-03"
order: 30
tags: [Evaluation, RAG]
updated_at: "2026-09-22"
published_at: "2026-09-23"
publication_date_basis: fallback
---

<!-- reference-category: quality; tags: gen-ai -->

<!-- reference-structure: introduction -->

<span id="評価指標リファレンス"></span>

## 評価指標集

指標は、対象集合、評価単位、正解・関連性の判定規則、測定期間、モデルやデータの版と合わせて記録する。同じ名称でも算出規約が異なれば比較できない。以下の比率はすべて、分母が正の場合に定義する。

<!-- reference-category: statistics -->

<!-- reference-structure: note; into: 実測比率・推定値 -->

### 理論値・実測値・目標値

|区分|意味|記録する条件|
|---|---|---|
|<!-- reference-category: statistics -->理論確率・期待値|確率モデルで定義した値|分布・条件付け・仮定|
|<!-- reference-category: statistics -->実測比率・推定値|観測した件数や時間から求める値|標本数、抽出法、誤差やばらつき|
|<!-- reference-category: statistics -->目標値|運用上の採否基準として定める値|閾値、適用対象、決定者|

実測比率が0でも母集団の事象確率が0とは限らない。無作為抽出・独立性などの前提が満たされない場合、通常の二項標本の誤差評価をそのまま使わない。母集団が変われば、過去の測定値が現在の性能を表すとも限らない。

<figure class="diagram diagram-static" data-visual-enrichment="reference-value-types"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/reference-value-types-mobile-light.svg" width="320" height="515"><img class="diagram-light" src="/assets/visual-enrichment/reference-value-types-desktop-light.svg" width="800" height="300" alt="理論確率と期待値は分布や仮定から定義し、実測比率と推定値は標本と観測から求め、目標値は適用範囲と決定者を伴う採否条件として置く。これらは相互に置換できない。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/reference-value-types-mobile-dark.svg" width="320" height="515"><img class="diagram-dark" src="/assets/visual-enrichment/reference-value-types-desktop-dark.svg" width="800" height="300" alt="理論確率と期待値は分布や仮定から定義し、実測比率と推定値は標本と観測から求め、目標値は適用範囲と決定者を伴う採否条件として置く。これらは相互に置換できない。" loading="lazy" decoding="async"></picture><figcaption>理論モデル・観測・採否条件を区別する</figcaption></figure>


<span id="retrieval"></span>

<!-- reference-category: algorithms; tags: gen-ai -->

### 検索

問い$q$の正解根拠集合を$G_q$、重複を除いた上位$k$件の取得集合を$R_{q,k}$とする。$k\ge1$で、実際に返した件数が$k$以下の場合もある。

$$
\begin{aligned}
\operatorname{Recall@}k(q)&=\frac{|G_q\cap R_{q,k}|}{|G_q|},\\
\operatorname{Precision@}k(q)&=\frac{|G_q\cap R_{q,k}|}{|R_{q,k}|}.
\end{aligned}
$$

両指標は無単位で値域は$[0,1]$。正解根拠が空ならRecallは未定義、取得集合が空なら本資料のPrecisionは未定義とする。未定義値は理由と件数を示し、0へ自動置換しない。

Precision@kの分母を常に$k$とし、未取得枠を非関連と数える規約もある。本資料は**実際の取得件数**を分母とする。比較時には規約を一致させる。

問いごとに計算して平均するマクロ平均と、分子・分母を合計して比を取るマイクロ平均は異なる。長い文書を分割した数、重複排除、正解根拠の粒度も結果を変える。関連根拠を多く取れたことと、回答が正しいことは別に測る。

基礎定義：[scikit-learnの適合率・再現率と平均方法](https://scikit-learn.org/stable/modules/model_evaluation.html#precision-recall-f-measure-metrics)。取得集合への対応と件数不足時の規約は、上記のとおり本資料で定める。

<span id="回答根拠"></span>

<!-- reference-category: quality; tags: gen-ai -->

<!-- reference-structure: note; into: 根拠支持率（Groundedness） -->

### 回答と根拠

|指標|分子／分母または採点単位|値域・単位|解釈上の限界|
|---|---|---|---|
|<!-- reference-category: quality; tags: gen-ai -->根拠支持率（Groundedness）|提示根拠で支持された検証可能な主張数／評価した検証可能な主張数|$[0,1]$、無単位|主張の分割規則と根拠品質に依存。根拠自体の正しさは別|
|<!-- reference-category: quality; tags: gen-ai -->正答率（Correctness）|正答と判定した回答数／評価した回答数|$[0,1]$、無単位|自由記述では採点規則・許容解を指定。部分点を用いる場合は別定義|
|<!-- reference-category: quality; tags: gen-ai -->充足率（Completeness）|満たした必須項目数／評価した必須項目数|$[0,1]$、無単位|項目の粒度や重みを固定。文章の長さを数える指標ではない|
|<!-- reference-category: quality; tags: gen-ai -->判断一致率（Consistency）|所定の一致条件を満たした比較数／評価した比較数|$[0,1]$、無単位|同義入力・反復生成など比較方法を明示。一致して誤る場合もある|

これらは本資料で使う**観測比率の定義**であり、各名称に唯一の国際共通算式があるという意味ではない。評価不能、根拠不足、採点者の不一致を除外する場合、その件数と理由を併記する。モデルによる採点値も推定値として扱う。

<span id="受理拒否"></span>

<!-- reference-category: quality; tags: gen-ai -->

### 回答率と受理・拒否

評価入力集合を$U$、実際に回答した部分集合を$A\subseteq U$、そのうち誤りと判定した集合を$E_A\subseteq A$とする。

$$
\widehat{\operatorname{Coverage}}=\frac{|A|}{|U|},\qquad
\widehat{R}_{\rm sel}=\frac{|E_A|}{|A|}.
$$

前者は回答率、後者は回答した集合での観測誤り率（選択的リスク）で、ともに無単位・$[0,1]$。回答0件では選択的リスクは未定義であり、0%とはしない。連続損失を使う研究の選択的リスクは、受理集合での平均損失となり、二値誤り率とは値域が異なる。

受理判定器の評価では、別途「受理不可」と人手等でラベル付けした集合$B$と「受理可能」とした集合$S$を定める。両集合は重ならず、未判定は別に記録する。判定器が受理した集合を$C$とすると

$$
\widehat{\operatorname{FAR}}=\frac{|C\cap B|}{|B|},\qquad
\widehat{\operatorname{FRR}}=\frac{|S\setminus C|}{|S|}.
$$

FARは誤受理率、FRRは誤拒否率で、無単位・$[0,1]$。対応する理論値は$P(\mathrm{accept}\mid\mathrm{unacceptable})$と$P(\mathrm{reject}\mid\mathrm{acceptable})$である。観測比率を理論値と同一視しない。FARの分母は全入力でも全受理でもなく、受理不可の評価対象数である。

回答の有無と、回答を業務利用に受理するかは異なる判断である。同じ標本・固定スコア・同じ閾値規則で比較する場合と、データや判定器も変更した場合を区別する。閾値を変えた実測結果と人間への移管量を併記し、単一指標だけで採否を決めない。

<!-- reference-category: operations -->

<!-- reference-structure: note; into: レイテンシ -->

### 運用と人間負荷

|指標|算出・集計単位|必要な条件と限界|
|---|---|---|
|<!-- reference-category: operations -->レイテンシ|要求受信から所定の終了点までの秒・ミリ秒|最初のトークンまで／回答完了までを区別。中央値・p95等の分位点規約、件数、タイムアウト・失敗の扱いを記録|
|<!-- reference-category: operations -->スループット|測定期間内の完了要求数またはトークン数／経過秒|単位は要求/秒、トークン/秒など。並列数・バッチ・入力長を固定。期間は正|
|<!-- reference-category: operations -->費用|所定期間・要求集合に対する費用の合計、または件数当たり|通貨、料金時点、検索・再試行・運用費の範囲を指定。平均費用の分母0は未定義|
|<!-- reference-category: operations -->人間レビュー負荷|処理件数、合計・件当たり確認時間、差戻し件数|時間の単位、難度、待ち時間と作業時間を区別|
|<!-- reference-category: operations -->修正・却下率（Override率）|人間が修正または却下した候補数／レビューした候補数|無単位・$[0,1]$。二重計上しない。未レビュー候補は分母へ含めない|
|<!-- reference-category: operations -->障害・未遂|定義した期間の発生件数と影響、検出段階|件数と発生率を区別。率なら要求数・稼働時間などの露出量を指定|

レイテンシ・スループットの定義は[基本用語集](/reference/glossary/#latency)、数理上の期待損失は[数式・記号集](/reference/mathematical-reference/#riskと期待損失)を参照する。安全性・説明責任を含む評価の観点は[NIST AI RMF](https://airc.nist.gov/airmf-resources/airmf/3-sec-characteristics/)に整理されているが、本資料の業務別比率の算式は各評価集合に対する定義である。
