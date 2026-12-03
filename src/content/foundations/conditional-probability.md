---
summary: "自己回帰の連鎖律からTemperatureと候補切詰めまで、生成分布が変わる仕組みを説明する。入力条件、RAG、外部制御、正確性・再現性の評価を区別する。"
layer: ai-mathematics
ai_theme: ai-mathematics
title: "生成AIの出力はどう決まるか ― 条件付き確率と生成設定の数理"
kind: principle
section: foundations
status: published
last_updated: "2026-12-04"
tags:
  - foundations
published_at: "2026-09-23"
updated_at: "2026-09-22"
source:
  type: wiki
  url: https://github.com/nullcontroller/Rosarium/wiki/%E7%94%9F%E6%88%90AI%E3%81%AE%E6%9D%A1%E4%BB%B6%E4%BB%98%E3%81%8D%E7%A2%BA%E7%8E%87%E3%83%A2%E3%83%87%E3%83%AB%E5%9F%BA%E7%A4%8E
  original_type: wiki
  slug: 生成AIの条件付き確率モデル基礎
  topics: []
publication_date_basis: fallback
---

自己回帰型言語モデルでは、与えられた情報と生成済みの系列を条件に、次トークンの分布を求めます。本稿ではその確率モデルを起点に、知識や検索による条件付け、Temperatureや候補の切詰め、正確性と再現性の評価をつなぎます。

<span id="自己回帰型生成aiの条件付き確率モデル" aria-hidden="true"></span>



<a id="統合記事の入口"></a>

## 生成される系列を、条件付き確率で表す

<h3 id="同じaiへ聞いてもなぜ答えが変わるのか">同じAIへ聞いても、なぜ答えが変わるのか</h3>


社内規程の質問へ、資料を渡さず答えさせた場合と、対象年度の規程を渡した場合では、回答の選ばれやすさが変わる。これを「AIの気分」ではなく、入力条件から次のトークンの分布を計算する仕組みとして考えるのが本稿の目的です。

トークン（Token）は、文字列を分けてモデルが処理する単位であり、単語と一対一とは限りません。トークン化（Tokenization）は、その文字列を処理単位の列へ変換する工程です。確率分布（Probability Distribution）は候補ごとの選ばれやすさを非負の数で表し、全体を1にしたもの、確率変数（Random Variable）は生成結果を数値や記号へ対応させるものです。以下では出力列を $Y$ と書く。

条件付き確率（Conditional Probability）は、ある情報を与えた下での確率です。例えば、冒頭の「資料を渡した」を条件に加える。二つの事象が同時に起きる同時確率（Joint Probability）とは区別します。数式は、入力・参照資料・指示・生成設定のどれが条件になるかを整理し、一回答の成功と、出力傾向の評価を分けるために用います。

自己回帰（Autoregression）は、既に生成したトークンを次の予測へ戻す生成方法です。文章全体の確率を次トークンの確率の積へ分解してから、指示や検索で変えられることと、外部の検証・実行制御が必要なことを確かめる。特定製品の内部実装を決め付けず、自己回帰型の説明として範囲を限定します。

<h3 id="この説明が扱う生成方式">この説明が扱う生成方式</h3>


本稿は自己回帰型言語モデルを対象とします。拡散型など別の生成方式まで同じ内部機構とみなしません。確率の連鎖律自体と、その順序で実際にサンプリングする算法も別の事項です。プロンプトや検索で条件を変えることと、許可しない出力・操作を外部で止めることは、後の節で区別します。

<h3 id="言語モデルは系列の確率を扱う">言語モデルは系列の確率を扱う</h3>


系列長を $L$ とし、出力するトークン列を

$$
Y=(y_1,y_2,\ldots,y_L)
$$

Contextを含む入力条件を $C$ とすると、自己回帰型言語モデルは、系列全体の確率を次のように分解して扱えます。

$$
P(Y\mid C)
=
\prod_{t=1}^{L}
P(y_t\mid y_1,\ldots,y_{t-1},C)
$$

言語生成の二手だけを人工的に考えます。ある文脈で最初の候補を選ぶ確率が0.6、その候補の後に次の候補を選ぶ条件付き確率が0.5なら、その二トークン列の確率は0.3です。実モデルの測定値ではありません。ここで求めるのは文章の真偽ではなく、系列としての選ばれやすさです。

この分解は確率の連鎖律です。例えば長さ2なら、$P(y_1,y_2\mid C)=P(y_1\mid C)P(y_2\mid y_1,C)$ です。$P(y_1\mid C)>0$ の場合に条件付き確率の定義を掛け戻せば確認できます。長さが増えても同じ分解を繰り返します。零確率の接頭辞に対する条件付き分布は、積の結果が0であることと区別して定義します。

各時点では、それまでに生成したトークンとContextを条件に、次のトークンの分布を計算します。

```text
入力・Context
    ↓
次トークンの確率分布
    ↓
トークンを選択
    ↓
選択結果をContextへ追加
    ↓
次の確率分布を計算
```

この処理を繰り返すことで、一つの回答が生成されます。

ただし、**トークン列の確率と、回答内容の正しさは同じではありません。**

文章として自然に続きやすいことは、その内容が事実であることを保証しません。


<h3 id="設計上の説明として使う確率空間">設計上の説明として使う「確率空間」</h3>


数学における確率空間は、一般に次の三つ組で表されます。

$$
(\Omega,\mathcal{F},P)
$$

| 記号 | 意味 |
| --- | --- |
| $\Omega$ | 起こり得る結果の集合 |
| $\mathcal{F}$ | 確率を扱う事象の集合 |
| $P$ | 各事象へ確率を割り当てる確率測度 |

言語生成へ単純化して対応させるなら、$\Omega$ は生成可能なトークン列、$P$ は条件に応じて各トークン列へ与えられる確率と考えられます。

ただし、実際の言語モデルは、完成した回答を最初から一覧化して選んでいるわけではありません。各生成時点で次トークンの条件付き分布を計算しています。

そのため、このサイトで「確率空間を狭める」「方向付ける」と表現する場合、それは厳密な内部実装の説明ではなく、

> 条件を変えることで、生成されやすい出力と生成されにくい出力の分布を変える

という設計上の説明モデルを意味します。


<h3 id="出力分布を決める条件">出力分布を決める条件</h3>


AIシステム全体の出力を、次のように簡略化します。

$$
P(Y\mid X,C,I,M,D)
$$

| 記号 | 意味 |
| --- | --- |
| $X$ | 利用者の質問や依頼 |
| $C$ | 会話履歴、仕様、検索結果などのContext |
| $I$ | 役割、制約、出力形式などの指示 |
| $M$ | モデルとそのパラメータ |
| $D$ | Temperature、top-pなどの生成条件 |
| $Y$ | 生成される出力 |

この式は、実装を完全に表すものではありません。

実務上、同じモデルでも条件によって結果が変わることを整理するための簡略モデルです。

例えば、モデル $M$ を変更しなくても、

- 関連仕様をContextへ追加する
- 出典の提示を指示する
- 回答可能な範囲を限定する
- 不明時の停止条件を与える
- Temperatureを変更する

ことで、出力分布は変化します。


## 知識・検索・指示を生成条件へつなぐ

<h3 id="プロンプトは条件付けである">プロンプトは条件付けである</h3>


プロンプトへ役割、目的、制約、例を追加すると、それらもContextの一部としてモデルへ与えられます。

例えば、

```text
根拠として提示された資料だけを使用し、
資料から確認できない場合は「確認できない」と回答する。
```

という指示は、根拠を示す回答や回答拒否を生成しやすくする可能性があります。

禁止出力の集合を $B$、指示を $I$ とし、その条件での禁止出力確率を $p_B(I)=P(Y\in B\mid I)$ と定義します。自然言語で制約を書いたという事実だけから、$p_B(I)=0$ は保証できません。

これは、$p_B(I)>0$ が必ず成立するという主張でもありません。0になる場合も含め、値はモデル、入力、生成方式、外部制御に依存します。指示だけによる保証と、個々の設定で得られる確率の値を分けて扱います。

禁止出力を確実に止めたい場合は、プロンプトだけでなく、

- 出力形式の検証
- 許可値の検査
- 権限制御
- 実行前承認
- 禁止操作のハードコード

など、AIの外側に決定論的な制御を置く必要があります。


<h3 id="knowledgeは利用可能になって初めて条件となる">Knowledgeは、利用可能になって初めて条件となる</h3>


Knowledgeを保存しただけでは、その情報が常にAIの判断へ使われるわけではありません。

Knowledgeが出力へ影響するには、少なくとも、

1. 対象Knowledgeが選択される
2. モデルが利用できるContextへ入る
3. モデルが質問との関係を読み取る
4. 生成時にその情報が反映される

必要があります。

したがって、Knowledge設計では情報の内容だけでなく、

- いつ読み込むか
- どの情報を優先するか
- 古い情報をどう除外するか
- 矛盾時にどう停止するか

まで設計対象になります。


<h3 id="ragは検索結果で生成を条件付ける">RAGは検索結果で生成を条件付ける</h3>


RAGでは、質問 $X$ に対して関連文書 $Z$ を検索し、その文書を条件として回答 $Y$ を生成します。

簡略化すると、次のように表せます。

$$
P(Y\mid X)
=
\sum_Z P(Z\mid X)P(Y\mid X,Z)
$$

ここでは検索結果 $Z$ を潜在変数として周辺化する説明モデルです。LewisらのRAG原論文にはretrieverの分布と生成の近似があり、実装上のtop-k切詰めもあります。決定的な検索 $Z=f(X)$ を用いる構成なら、その結果だけを条件とした $P(Y\mid X,f(X))$ と表す方が実装に直接対応します。この総和式を、全てのRAGが検索時に文書をランダム抽選するという主張には使いません。

- $P(Z\mid X)$：質問に対して文書 $Z$ が選ばれる確率
- $P(Y\mid X,Z)$：質問と文書を条件に回答 $Y$ が生成される確率

この式から、RAGには少なくとも二つの誤りの入口があると分かります。

1. 必要な文書を取得できない
2. 取得した文書を使って回答を正しく構成できない

また、古い文書、矛盾した文書、無関係な文書が取得されれば、それらも生成条件になります。

したがって、RAGは単純に「知識を追加する仕組み」ではありません。

> どの情報を取得し、どの情報をモデルの条件として採用するかを設計する仕組み

と捉える必要があります。


## logitから生成分布を求める

<a id="temperatureは分布の形を変える"></a>

ここからは、他の条件を固定した一時点の候補 $i$ の確率 $P(y_t=i)$ を $p_i(T)$ と書き、Temperature $T>0$ による変化を調べます。

<a id="former-temperature-design"></a>

<span id="former-temperature-design--temperatureの数理原理" aria-hidden="true"></span>

同じ言語モデルへ同じ質問をしても、回答の言い回しや内容が変わる場合があります。Temperature（温度）は、次のトークンを選ぶ際の分布を調整する設定値です。学習済みの重みを書き換えず、今回の文脈で計算したスコアから、各候補の選ばれやすさを変えます。

例えば「今日は」の次に続く候補が複数あるとき、上位だけへ集中させるか、下位も選びやすくするかを考えます。この違いを、正規化前のスコアであるlogitと、指数を正規化するSoftmaxの式で説明します。サンプリング（Sampling）はその分布から実際の候補を取り出すことであり、確率と一回の生成結果は同じではありません。

本稿では固定したlogitから、候補間の確率比と分布の不確実性を表すエントロピーを導きます。文章生成、QAチャット、コード生成、AIエージェントの生成条件を比較するために、数理的な性質と実験設計・評価・運用をつなぎます。何が変わり、なぜ正しさの保証にはならないかまで確認します。[条件付き確率](#統合記事の入口)が前提です。Temperatureは創造性や知識量を直接指定する数値ではなく、用途ごとの評価が必要な生成設定です。


<h3 id="former-temperature-design--aiは次のトークンへスコアを与える">AIは次のトークンへスコアを与える</h3>


言語モデルは、直前までの入力と出力から、次に続く各トークンのスコアを計算します。

この正規化前のスコアをlogitと呼びます。

トークン $i$ のlogitを $z_i$ とすると、Temperature $T$ を適用した確率は、一般に次のsoftmaxで表せます。

$$
p_i(T)
=
\frac{\exp(z_i/T)}
{\sum_j \exp(z_j/T)}
\qquad (T>0)
$$

Temperatureは、モデルが持つ知識を書き換えるものではありません。

同じlogitに対して、確率分布の形を変えます。

- $0<T<1$：上位候補の差を拡大する
- $T=1$：元のsoftmax分布を使う
- $T>1$：候補間の差を縮める

式に $T=0$ を代入することはできません。

製品上の「Temperature 0」が、greedy decodingや極めて低い値としてどう処理されるかは実装依存です。


<h3 id="former-temperature-design--temperatureは候補の順位ではなく確率差を変える">Temperatureは候補の順位ではなく、確率差を変える</h3>


二つのトークン $i,j$ の確率比を取ると、Temperatureの働きが分かります。

$$
\frac{p_i(T)}{p_j(T)}
=
\exp\left(\frac{z_i-z_j}{T}\right)
$$

$z_i>z_j$ なら、Temperatureを低くするほど、上位候補 $i$ が相対的に強くなります。

一方、Temperatureを高くすると、この差が小さくなります。

三候補を「晴れ」「雨」「曇り」のような次トークン候補へ対応付ければ、続く表はその一位置での選ばれやすさを比較していると読める。各語が一トークンという仮定とlogit値は人工的に置いたもので、実モデルの天候予測や回答品質を測った表ではありません。

例えば、logitが次の三候補だったとします。

$$
z=(2,1,0)
$$

<figure class="diagram diagram-static editorial-figure" data-editorial-figure="temperature-probability">
<div class="editorial-wide">
<img class="diagram-light" src="/diagrams/editorial/temperature-probability-wide-light.svg" width="680" height="260" alt="人工的な固定logit z=(2,1,0)に対する候補A・B・Cの確率曲線。Tを上げると順位を保ちながら確率差が縮まる。" loading="lazy" decoding="async" />
<img class="diagram-dark" src="/diagrams/editorial/temperature-probability-wide-dark.svg" width="680" height="260" alt="人工的な固定logit z=(2,1,0)に対する候補A・B・Cの確率曲線。Tを上げると順位を保ちながら確率差が縮まる。" loading="lazy" decoding="async" />
</div>
<div class="editorial-narrow">
<img class="diagram-light" src="/diagrams/editorial/temperature-probability-narrow-light.svg" width="300" height="238" alt="人工的な固定logit z=(2,1,0)に対する候補A・B・Cの確率曲線。Tを上げると順位を保ちながら確率差が縮まる。" loading="lazy" decoding="async" />
<img class="diagram-dark" src="/diagrams/editorial/temperature-probability-narrow-dark.svg" width="300" height="238" alt="人工的な固定logit z=(2,1,0)に対する候補A・B・Cの確率曲線。Tを上げると順位を保ちながら確率差が縮まる。" loading="lazy" decoding="async" />
</div>
<figcaption>固定logitでの確率の変化。下の表は同じ人工例の代表値です。</figcaption></figure>

softmax後の確率は、およそ次のようになります。

<div class="editorial-value-table">

| $T$ | 候補A | 候補B | 候補C |
| ---: | ---: | ---: | ---: |
| 0.5 | 86.7% | 11.7% | 1.6% |
| 1.0 | 66.5% | 24.5% | 9.0% |
| 2.0 | 50.6% | 30.7% | 18.6% |

</div>

候補の順位は変わっていません。

変わったのは、下位候補が実際に選ばれる余地です。


## 分布の広がりと文章の分岐を追う

<h3 id="former-temperature-design--エントロピーで分布の広がりを見る">エントロピーで分布の広がりを見る</h3>


期待値は候補ごとの値を確率で重み付けした平均、分散はその平均からのずれの二乗の期待値です。後の $\operatorname{Var}_{p(T)}(z)$ は、その一位置の候補logitのばらつきを、生成確率で重み付けした量です。回答間の事実性のばらつきとは別の定義です。

確率分布の不確実性は、エントロピーで表せます。

$$
H(T)
=
-\sum_i p_i(T)\log p_i(T)
$$

logitを固定した場合、Temperatureに対する変化は次のように書けます。

$$
\frac{dH(T)}{dT}
=
\frac{\operatorname{Var}_{p(T)}(z)}{T^3}
\ge 0
$$

途中を確認します。有限個の実数logit $z_i$ を固定し、対数を自然対数、$Z(T)=\sum_i e^{z_i/T}$、$\mu(T)=\sum_i p_i(T)z_i$ と置きます。ここでの $Z$ は正規化定数であり、検索文書ではありません。

$$
\log p_i=\frac{z_i}{T}-\log Z,\qquad
H=\log Z-\frac{\mu}{T}.
$$

$Z$ を微分すると $Z'/Z=-\mu/T^2$ です。また、

$$
\frac{dp_i}{dT}=\frac{p_i(\mu-z_i)}{T^2},\qquad
\mu'=\sum_i z_i\frac{dp_i}{dT}
=-\frac{\operatorname{Var}_{p(T)}(z)}{T^2}.
$$

これを $H$ の微分へ代入すると、

$$
H'=-\frac{\mu}{T^2}-\frac{\mu'}T+\frac{\mu}{T^2}
=\frac{\operatorname{Var}_{p(T)}(z)}{T^3}.
$$

したがって、固定されたlogit、$T>0$、自然対数という条件では、Temperatureを上げるほど分布のエントロピーは減少しません。底2の対数なら右辺を $\ln 2$ で割ります。logitが全て等しい場合は分散0で、一様分布のままです。

三候補 $z=(2,1,0)$ の $T=1$ では分散は約0.424405で、$H'$ も同じ値になります。公開用のPython検算では、この値と中央有限差分の一致を確認します。数値検算は途中式の局所的な誤りを探すもので、数学的証明や文章品質の測定の代替ではありません。

直感的には、選択肢の広がりが大きくなります。

ただし、これは**各生成ステップでlogitが固定されている場合の数学的性質**です。

文章生成では、一つのトークンが変わると、次のステップの入力もlogitも変わります。

そのため、Temperatureと最終文章の品質を、この式だけから直接決めることはできません。


固定した同じlogitの例について、式から計算したエントロピーの変化を確認します。

<figure class="diagram diagram-static editorial-figure" data-editorial-figure="temperature-entropy">
<div class="editorial-wide">
<img class="diagram-light" src="/diagrams/editorial/temperature-entropy-wide-light.svg" width="680" height="260" alt="固定logit z=(2,1,0)を用い、T=0.2から3までのエントロピーを自然対数で計算した曲線。" loading="lazy" decoding="async" />
<img class="diagram-dark" src="/diagrams/editorial/temperature-entropy-wide-dark.svg" width="680" height="260" alt="固定logit z=(2,1,0)を用い、T=0.2から3までのエントロピーを自然対数で計算した曲線。" loading="lazy" decoding="async" />
</div>
<div class="editorial-narrow">
<img class="diagram-light" src="/diagrams/editorial/temperature-entropy-narrow-light.svg" width="300" height="238" alt="固定logit z=(2,1,0)を用い、T=0.2から3までのエントロピーを自然対数で計算した曲線。" loading="lazy" decoding="async" />
<img class="diagram-dark" src="/diagrams/editorial/temperature-entropy-narrow-dark.svg" width="300" height="238" alt="固定logit z=(2,1,0)を用い、T=0.2から3までのエントロピーを自然対数で計算した曲線。" loading="lazy" decoding="async" />
</div>
<figcaption>H(T)の計算例。固定logit・T>0・自然対数という導出の条件に対応します。</figcaption></figure>

<h3 id="former-temperature-design--文章全体では小さな差が連鎖する">文章全体では、小さな差が連鎖する</h3>


出力列を $Y=(y_1,y_2,\ldots,y_n)$ とします。

自己回帰型の言語モデルでは、文章全体の確率は各ステップの条件付き確率の積です。

$$
P_T(Y\mid X,C)
=
\prod_{t=1}^{n}
P_T(y_t\mid X,C,y_{<t})
$$

途中で別のトークンが選ばれると、その後の条件 $y_{<t}$ が変わります。

結果として、初期の小さな差が、文章後半で大きな差になる場合があります。

同じ入力でも、序盤で別のトークンが選ばれると以後のContextが変わり、次の確率分布も変わります。この連鎖が、異なる文章への分岐につながります。

Temperatureが高いほど、こうした分岐が起きる機会は増えやすくなります。

ただし、同じ出力になる場合もあり、必ず大きく変化するわけではありません。


## Temperatureと候補の切詰めを区別する

<h3 id="former-temperature-design--top-ktop-pとは役割が異なる">top-k、top-pとは役割が異なる</h3>


Temperature以外にも、サンプリング候補を制御する設定があります。

<h3 id="former-temperature-design--top-k">top-k</h3>


確率上位 $k$ 個だけを候補として残します。

$$
S_k
=
\operatorname{TopK}\{p_i\}
$$

<h3 id="former-temperature-design--top-p">top-p</h3>


確率の累積値が閾値 $\rho$ 以上になる最小の上位集合を残します。

$$
p_{(1)}\ge\cdots\ge p_{(v)},\qquad
r^*=\min\left\{r\in\{1,\dots,v\}:\sum_{j=1}^{r}p_{(j)}\ge\rho\right\},\qquad
S_\rho=\{(1),\dots,(r^*)\}
$$

ここでは閾値を $0<\rho\le1$ とし、同確率の順位は固定した規則で決めます。集合を残した後は $q_i=p_i\mathbf1[i\in S_\rho]/\sum_{j\in S_\rho}p_j$ と再正規化します。例えば $T=1$ の三候補に $\rho=0.8$ を使えば、上位2候補を残し、約 $(0.731059,0.268941,0)$ になります。softmaxだけのエントロピー微分式を、この切詰め処理後へ無条件に適用しません。

<h3 id="former-temperature-design--temperature">Temperature</h3>


候補を直接削除するのではなく、候補間の相対確率を変えます。

| 設定 | 主な作用 |
| --- | --- |
| Temperature | 確率差を拡大・縮小する |
| top-k | 候補数を上位 $k$ 個へ制限する |
| top-p | 一定の累積確率に入る候補だけ残す |

これらを併用したときの処理順序や指定可能範囲は、製品・API・モデルによって異なります。

固定の数値を他製品へそのまま移植しない方がよいでしょう。


## 正確性・再現性・外部制御の境界を押さえる

<h3 id="former-temperature-design--低temperatureは正しさを保証しない">低Temperatureは正しさを保証しない</h3>


ここは最も誤解されやすい点です。

低Temperatureは、上位候補を選びやすくします。

しかし、最上位候補が正しいとは限りません。

誤った候補 $w$ のlogitが、正しい候補 $c$ より高い場合を考えます。

$$
z_w > z_c
$$

このときTemperatureを下げると、

$$
\frac{p_w(T)}{p_c(T)}
=
\exp\left(\frac{z_w-z_c}{T}\right)
$$

は大きくなります。

つまり、**誤った最上位候補を、さらに確信的に選ぶ可能性があります。**

低Temperatureで期待できるのは、主に出力の揺れを抑えることです。

次のものは別に設計しなければなりません。

- 正しい根拠を取得する
- 根拠外の主張を検出する
- 必要な情報がなければ回答を拒否する
- 出力をSchema・型・ルール・テストで検証する
- 高影響な処理を人間へ戻す

Temperatureはハルシネーション対策の一要素にはなり得ますが、最後の安全弁ではありません。


<h3 id="former-temperature-design--低temperatureと再現性も同じではない">低Temperatureと再現性も同じではない</h3>


Temperatureを低くすると、同じ入力から同じ候補が選ばれやすくなります。

しかし、再現性を保証するには条件が足りません。

出力は、少なくとも次の要素でも変わります。

- モデルとバージョン
- System Prompt
- 会話履歴
- RAGの検索結果と順位
- Toolの実行結果
- top-k、top-pなどの生成設定
- 乱数seed
- 提供サービス側の実装変更

したがって、再現性を評価する場合は、Temperatureだけでなく入力条件と実行環境を記録します。

```text
モデルID
プロンプト版
Knowledge版
検索結果
生成パラメータ
Tool結果
出力
```

また、greedy decodingを使っても、提供環境まで含めた完全な再現性が保証されるとは限りません。


<h3 id="確率を変える制御と出力を止める制御を分ける">「確率を変える制御」と「出力を止める制御」を分ける</h3>


AIシステムの制御は、大きく二つに分けられます。

| 制御 | 役割 | 例 |
| --- | --- | --- |
| 確率的制御 | 望ましい出力を生成しやすくする | プロンプト、例示、RAG、Temperature |
| 決定論的制御 | 許可しない出力・操作を止める | スキーマ検証、権限制御、ルール、承認 |

プロンプトで「実行しないでください」と依頼することと、システム側で実行権限を与えないことは同じではありません。

高いリスクを持つ処理ほど、確率的制御だけに依存せず、決定論的制御とHuman in the Loopを組み合わせます。


<h3 id="aiが理解しているかはこの数式だけでは決められない">AIが「理解しているか」は、この数式だけでは決められない</h3>


自己回帰的にトークンを生成するという説明から、直ちに

```text
AIは意味を理解していない
```

と結論付けることはできません。

そもそも「理解」を何と定義するかによって議論が変わるためです。

実務設計で必要なのは、AIに理解があるかを断定することではありません。

出力が確率的であり、事実性や業務上の妥当性が自動的には保証されないという性質を前提に、検証可能なシステムを作ることです。


<h3 id="実務への接続">実務への接続</h3>


| 要素 | 確率的な役割 | 追加で必要な設計 |
| --- | --- | --- |
| プロンプト | 出力分布を条件付ける | 禁止事項の外部検証 |
| Knowledge | 継続的な前提を与える | 選択、優先順位、更新管理 |
| RAG | 検索結果を生成条件へ加える | 検索評価、出典、矛盾処理 |
| Temperature | トークン分布の形を変える | タスクごとの評価 |
| ガードレール | 出力傾向または許可範囲を制御する | 確率的制御と決定論的制御の分離 |
| HITL | AIだけで確定しない | 判断者、移管条件、記録 |


## 用途に合わせ、条件を固定して評価する

<h3 id="former-temperature-design--用途別の数値は推奨値ではなく初期仮説とする">用途別の数値は、推奨値ではなく初期仮説とする</h3>


「QAなら0.1、解説なら0.5、創作なら0.8」のような表は分かりやすい反面、誤解も生みます。

同じTemperatureでも、モデル、API、top-p、プロンプト、タスクによって出力は変わります。

そのため、絶対的な推奨値より、次の設計方針を使います。

| 用途 | まず試す方向 | 主に評価するもの |
| --- | --- | --- |
| 根拠限定QA | 低い側 | 正確性、根拠支持率、回答拒否 |
| 情報抽出・分類 | 低い側 | 一致率、Schema適合率、再試行率 |
| コード差分案 | 低〜中 | テスト成功率、静的解析、差分妥当性 |
| 設計案の比較 | 中程度 | 有効案の数、重複率、検証可能性 |
| 発想・創作 | 中〜高 | 多様性、新規性、一貫性 |

数値は、評価セットで比較して決めます。

例えば候補となるTemperature集合を $\mathcal{T}$、品質指標を $Q(T)$、多様性を $D(T)$、損失を $R(T)$ とすると、目的に応じて次のように選択できます。

$$
T^*
=
\arg\max_{T\in\mathcal{T}}
\left[
\alpha Q(T)
+
\beta D(T)
-
\gamma R(T)
\right]
$$

$\alpha,\beta,\gamma$ は業務上の重みです。

QAでは正確性とリスクの重みを大きくし、発想では多様性の重みを大きくします。

これはTemperatureの万能な最適値ではなく、**用途ごとの評価関数に対する最適値**です。


<h3 id="former-temperature-design--temperatureは単独で評価しない">Temperatureは単独で評価しない</h3>


Temperatureを比較するときは、他の条件を固定します。

```text
同じモデル
同じプロンプト
同じKnowledge
同じ検索結果
同じtop-k / top-p
同じ評価データ
```

その上で、各設定を複数回実行します。

一回だけの出力では、確率的な差と偶然を区別できません。

最低限、次の指標を用途に合わせて測ります。

- 正答率・タスク成功率
- 根拠支持率
- 出力形式の適合率
- 回答拒否の妥当性
- 同一入力に対する一致率
- 有効な候補の多様性
- 人間の修正時間

業務QAであれば、Temperatureを下げた結果、文章が似るようになっただけなのか、誤答や確認工数まで減ったのかを分けて確認します。


<h3 id="former-temperature-design--実務での設計順序">実務での設計順序</h3>


Temperatureは、AIシステム設計の最後に近い調整項目です。

先に決めるべきものがあります。

```text
1. 業務目的と許容損失を決める
2. 回答範囲と停止条件を決める
3. 必要なContextと根拠を与える
4. 出力検証と実行制御を作る
5. 評価データと指標を作る
6. Temperatureなどの生成設定を比較する
```

根拠が不足したRAGや、評価基準のないQAチャットを、Temperature調整だけで安全にすることはできません。

逆に、業務上の境界と検証方法が定義されていれば、Temperatureが品質へ与える影響を実験できます。


<h3 id="評価対象は一つの回答ではなく出力分布">評価対象は一つの回答ではなく出力分布</h3>


生成AIは、入力や生成条件によって出力が変わります。

そのため、一つの質問に一度正しく答えたことだけでは、品質を判断できません。

実務評価では、

- 通常質問
- 情報不足の質問
- 対象外の質問
- 矛盾する資料を含む質問
- 表現を変えた同義質問

など、入力の集合を用意し、複数の評価軸で確認します。

評価すべきものは、単発の成功例ではなく、想定利用範囲における出力傾向です。


## 統合記事のまとめ

<a id="まとめ"></a>
<a id="former-temperature-design--結論"></a>

生成条件を変えることは、候補や系列の選ばれやすさを変えることです。Temperatureはその分布を調整しますが、根拠の正しさや再現性を単独で保証しません。条件と数理的な作用を区別し、他条件を固定した複数回の評価と、システム側の検証・実行制御へ接続します。

## 出典と導出の参照先

<h3 id="参考資料">参考資料</h3>


- Brown et al., [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165), 2020.
- Lewis et al., [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401), 2020.

<h3 id="former-temperature-design--参考資料">参考資料</h3>


- Geoffrey Hinton, Oriol Vinyals, Jeff Dean, [Distilling the Knowledge in a Neural Network](https://arxiv.org/abs/1503.02531), 2015
- Ari Holtzman et al., [The Curious Case of Neural Text Degeneration](https://arxiv.org/abs/1904.09751), ICLR 2020
- Hugging Face, [Generation](https://huggingface.co/docs/transformers/v4.57.0/main_classes/text_generation)
- Luca Massarelli et al., [How Decoding Strategies Affect the Verifiability of Generated Text](https://aclanthology.org/2020.findings-emnlp.22/), Findings of EMNLP 2020
