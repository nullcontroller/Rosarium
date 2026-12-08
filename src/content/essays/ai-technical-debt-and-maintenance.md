---
title: "AIで作ったものを、誰が維持するのか"
summary: "作った機能には、仕様変更や不具合修正、動作確認の仕事が残る。Rosariumと架空の重複処理を例に、AIを機能追加だけでなく理解・整理・修正・廃止にも使う意味を考える。"
layer: publication
publication_format: essay
kind: essay
section: essays
status: draft
public: false
last_updated: "2026-12-09"
primaryCategory: continuous-value
entry_points: [ai, dx]
tags: [技術的負債, 保守, ソフトウェア設計, IT投資]
---

AIに頼んだ機能が動くと、次に作りたいものが見えてきます。個人でも、以前なら手を出しにくかった開発に取り組める。これは大きな恩恵です。

でも、その機能を半年後に直すのは誰でしょうか。AIが作ったからといって、作った後の仕事までなくなるわけではありません。

私は、AIに何を作らせるかと同じように、すでに作ったものをどう維持するかも考えたいと思います。

<span id="開発能力の拡大を取り込み量の目標にしない" aria-hidden="true"></span>

## 作ることが簡単になった、その後で

AIは、コードの候補を書き、エラーの原因を探し、テストの案を出してくれます。分からないところを調べながら、個人でもソフトウェアを形にしやすくなりました。

ただ、最初に動いたことは、その後も安心して使えることと同じではありません。利用するライブラリが変わることもあれば、自分が必要とする機能が変わることもあります。開発中には気づかなかった不具合が見つかるかもしれません。

実装をAIに任せても、誰が変更を確認し、問題が起きたら何を手掛かりに直すのかは残ります。AIを使う人だけでなく、運用や判断を担う人も含めて、維持する責任を決める必要があります。

<span id="規模保守負債を分ける" aria-hidden="true"></span>

## 動き続けるものには、世話が必要になる

Rosariumも、ページが表示されたら終わりではありません。記事や機能を変えれば、内部リンクや検索、図解の表示を確かめます。ブックマークのように保存データを扱う機能なら、変更後もそのデータを使えるかの確認が必要です。

新しい機能を一つ作ると、その機能について知っておくことも増えます。どの処理が動くのか。ほかの機能と何を共有しているのか。依存先が変わったら、どこを確かめるのか。こうした仕事は、画面には見えにくくても残ります。

これはすべて技術的負債、という話ではありません。必要な仕様変更や不具合修正は、普通の保守にもあります。機能が多い、コードが古い、AIが書いた、という理由だけで負債とは決められません。

一方、作り方によって、毎回の変更を余分に難しくしてしまうことはあります。

<span id="ai生成コードが負債になる条件" aria-hidden="true"></span>
<span id="次の変更で同じ場所を何度も直す" aria-hidden="true"></span>

## 同じ計算を、三か所で直すとしたら

架空のシステムを考えます。同じ料金計算が、三つの画面に別々に書かれているとします。今はどの画面も正しい答えを出していても、計算規則が変わるたびに、三か所を探して直さなければなりません。一つ直し忘れると、画面ごとに答えが変わります。

同じ規則を使うのであれば、共通の計算処理を呼ぶ形に整理する案があります。計算の定義を直す場所が一つになれば、同じ修正を繰り返す負担を減らせます。

<figure class="diagram diagram-static editorial-figure">
<div class="editorial-wide">
<a class="diagram-light" href="/diagrams/ai-design-essays/maintenance-duplication-wide-light.svg" aria-label="同じ規則をどこで直すかを拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/maintenance-duplication-wide-light.svg" width="680" height="338" alt="同じ料金規則を三画面へ複製すると規則変更で各所の修正が必要になる。適切に共通化すれば計算定義の修正箇所は一つになるが、各画面の動作確認は必要。架空の構造比較。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/maintenance-duplication-wide-dark.svg" aria-label="同じ規則をどこで直すかを拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/maintenance-duplication-wide-dark.svg" width="680" height="338" alt="同じ料金規則を三画面へ複製すると規則変更で各所の修正が必要になる。適切に共通化すれば計算定義の修正箇所は一つになるが、各画面の動作確認は必要。架空の構造比較。" loading="lazy" decoding="async" /></a>
</div>
<div class="editorial-narrow">
<a class="diagram-light" href="/diagrams/ai-design-essays/maintenance-duplication-narrow-light.svg" aria-label="同じ規則をどこで直すかを拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/maintenance-duplication-narrow-light.svg" width="280" height="562" alt="同じ料金規則を三画面へ複製すると規則変更で各所の修正が必要になる。適切に共通化すれば計算定義の修正箇所は一つになるが、各画面の動作確認は必要。架空の構造比較。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/maintenance-duplication-narrow-dark.svg" aria-label="同じ規則をどこで直すかを拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/maintenance-duplication-narrow-dark.svg" width="280" height="562" alt="同じ料金規則を三画面へ複製すると規則変更で各所の修正が必要になる。適切に共通化すれば計算定義の修正箇所は一つになるが、各画面の動作確認は必要。架空の構造比較。" loading="lazy" decoding="async" /></a>
</div>
</figure>

こうした、短期的には都合のよい構造が、後の変更で余分な負担になることを、技術的負債という考え方で捉えます。[SEIの説明](https://www.sei.cmu.edu/blog/the-future-of-managing-technical-debt/)も、設計・実装の構造と将来の変更費用の関係を扱っています。

ただし、似て見える処理でも、画面ごとに異なる要件があるなら、無理に一つへまとめる必要はありません。共通化した後も、それぞれの画面から正しく使えるかの確認は必要です。修正する場所が一つになったことと、テストが一つで済むことは違います。

<span id="元本と利息は異なる費用である" aria-hidden="true"></span>
<span id="架空の二つの負債を単純回収期間で比較する" aria-hidden="true"></span>
<span id="負債はコード以外にも現れる" aria-hidden="true"></span>
<span id="発見から返済までを通常の変更管理へ入れる" aria-hidden="true"></span>
<span id="aiによる保守支援を負債返済へも使う" aria-hidden="true"></span>
<span id="bookmark-panel-title" aria-hidden="true"></span>
<span id="今直す費用と残したまま払う費用" aria-hidden="true"></span>
<span id="すべて返すことが正解とは限らない" aria-hidden="true"></span>
<span id="aiを返す仕事にも使う" aria-hidden="true"></span>

## AIを、整理する仕事にも使う

AIには、新しい機能を作るだけでなく、似た処理の探索、使われなくなった機能の調査、依存関係の整理も頼めます。内部の構造を動作を保ちながら改善するリファクタリングや、その前後のテスト、説明が食い違った文書の整理にも使えます。

もちろん、AIが「重複」「未使用」と答えたら、そのまま直してよいわけではありません。動的に呼ばれる処理や、まれに使う復旧機能かもしれません。実際の参照と利用を調べ、小さく変更し、人間とAIで結果を確かめます。具体的な確認の考え方は[協働レビューの論考](/essays/human-ai-collaborative-review/)で扱っています。

必要性を失った機能なら、磨き直すより、[安全に廃止する](/essays/software-feature-retirement/)選択もあります。残す保存データや他の機能への影響を調べることまで含めて、整理する仕事です。

[作る・使う・作らないの判断](/essays/it-strategy-and-not-building/)は、作る前に範囲を選ぶ話です。その後も、AIを機能追加だけに使わず、作ったものを理解し、維持し、必要なら整理して終えるために使う。その力まで含めて、AI時代の開発能力を考えたいと思います。
