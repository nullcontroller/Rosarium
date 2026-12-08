---
title: "AI時代の技術的負債 ― 作る能力と維持する能力の非対称性"
summary: "AIで機能を作れた後、その変更を半年後も理解して直せるだろうか。重複した処理の架空例から、技術的負債の元本・利息と、返済するかを考える。"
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

AIを使えば、昨日まで存在しなかった機能が、今日には動いているかもしれません。では、半年後に仕様が変わったときも、安心して直せるでしょうか。

作れることが増えるのは、うれしい変化です。ただ、作る速さと、作ったものを理解して維持する力が、同じだけ増えるとは限りません。

私は、動いたところで一度立ち止まりたいと思います。この機能を、次に誰が、何を手掛かりに直すのか。今回は、作る前の採否よりも、作った後に残る負担をどう扱うかを考えます。



<span id="規模保守負債を分ける" aria-hidden="true"></span>
<span id="ai生成コードが負債になる条件" aria-hidden="true"></span>

## 次の変更で、同じ場所を何度も直す

架空のシステムを考えます。AIの支援で機能を追加した際、既存の共通処理に気づかず、同じ料金計算を別の画面にも作ったとします。どちらも今の計算は正しく、テストも通っています。

ところが、計算規則が変わるたびに、担当者は複数の実装を探して直し、結果がそろうか確かめることになります。一か所を直し忘れれば、画面によって答えが変わるかもしれません。

こうした、将来の変更を余分に難しくする構造を考えるのが、技術的負債という見方です。[SEIの整理](https://www.sei.cmu.edu/blog/the-future-of-managing-technical-debt/)も、短期的に都合のよい構造と、後の変更費用の関係を扱っています。

大きなソフトウェアや古いコードが、そのまま負債なのではありません。料金の変更に対応すること自体は普通の保守です。同じ規則が散らばっているために、毎回余分な探索と確認が必要になるなら、その構造が負債の候補です。二つの画面で本当に異なる規則が必要なら、分ける方が正しい場合もあります。

AIが書いたことも、負債の条件ではありません。人が同じ重複を作ることもあれば、AIを使って重複を見つけ、整理することもできます。



<span id="元本と利息は異なる費用である" aria-hidden="true"></span>
<span id="架空の二つの負債を単純回収期間で比較する" aria-hidden="true"></span>

## 今直す費用と、残したまま払う費用

負債の比喩では、構造を直すための費用を「元本」、残すことで余分にかかる負担を「利息」と呼びます。[Ward Cunninghamの原典](https://c2.com/doc/oopsla92.html)も、未整理な実装を残す費用を説明しています。AIについての研究ではありません。

<figure class="diagram diagram-static editorial-figure">
<div class="editorial-wide">
<a class="diagram-light" href="/diagrams/ai-design-essays/debt-principal-wide-light.svg" aria-label="同じ変更を、異なる構造で考えるを拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/debt-principal-wide-light.svg" width="680" height="290" alt="負債を残す経路は変更ごとに追加の調査や修正を要し得る。返済する経路は先に整理と検証の費用を払い、その後の追加負担を減らすことを狙う。費用の尺度を示さない。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/debt-principal-wide-dark.svg" aria-label="同じ変更を、異なる構造で考えるを拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/debt-principal-wide-dark.svg" width="680" height="290" alt="負債を残す経路は変更ごとに追加の調査や修正を要し得る。返済する経路は先に整理と検証の費用を払い、その後の追加負担を減らすことを狙う。費用の尺度を示さない。" loading="lazy" decoding="async" /></a>
</div>
<div class="editorial-narrow">
<a class="diagram-light" href="/diagrams/ai-design-essays/debt-principal-narrow-light.svg" aria-label="同じ変更を、異なる構造で考えるを拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/debt-principal-narrow-light.svg" width="280" height="468" alt="負債を残す経路は変更ごとに追加の調査や修正を要し得る。返済する経路は先に整理と検証の費用を払い、その後の追加負担を減らすことを狙う。費用の尺度を示さない。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/debt-principal-narrow-dark.svg" aria-label="同じ変更を、異なる構造で考えるを拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/debt-principal-narrow-dark.svg" width="280" height="468" alt="負債を残す経路は変更ごとに追加の調査や修正を要し得る。返済する経路は先に整理と検証の費用を払い、その後の追加負担を減らすことを狙う。費用の尺度を示さない。" loading="lazy" decoding="async" /></a>
</div>
</figure>

例えば、重複をまとめ、動作を確かめるのに20時間かかるとします。それによって毎年40時間の追加保守がなくなるなら、単純計算では20÷40＝0.5年、6か月で同じ工数になります。別の負債で、返済に40時間、年間の削減が10時間なら、4年です。

これは実測ではなく、計算を説明する架空の値です。年間の余分な作業が返済で全量なくなり、その量が一定で、返済後に追加作業がないと仮定しています。式にすれば「返済工数÷年間削減工数＝回収年数」で、削減工数が正のときに使えます。金額や時点、割引、失敗確率は含めていません。人の時間が空くことと、支出が減ることも別です。

もちろん、6か月だから先に返す、4年だから放置する、と決められるわけではありません。来月で使わなくなる機能なら返済を回収できないかもしれませんし、重大な障害やセキュリティの問題があるなら、回収の遅さだけで待つことはできません。

将来どれだけ変更するか、いつまで使うか、整理の際に壊す危険はないか。その時間に別の改善を進める価値はどうか。数値は、こうした判断の材料を見えるようにするために使います。[投資評価の詳しい考え方](/essays/ai-investment-strategy/investment-lifetime/)はBookへ分けています。



<span id="負債はコード以外にも現れる" aria-hidden="true"></span>
<span id="発見から返済までを通常の変更管理へ入れる" aria-hidden="true"></span>

## すべて返すことが、正解とは限らない

重複した計算なら、変更の多い部分から共通化し、今の振る舞いが保たれるかを確かめる方法があります。一度に全面刷新するより、小さく直す方が影響を追いやすい場合があります。内部の構造を、外から見た動作を変えずに改善するのがリファクタリングです。

一方、ほとんど変更しない箇所なら、問題を記録して今は返さない選択もあります。不要になった機能なら、整理する前に[安全に廃止する](/essays/software-feature-retirement/)方がよいかもしれません。使い続けるか、直すか、終えるかを、同じ目的に照らして選びます。

期限のある試作では、後で捨てる前提で簡単な構造を選ぶこともあります。そのときも、何を省いたか、どこまで使うか、いつ見直すかを残します。今守るべき安全条件まで、後で返すという理由で先送りはできません。

負債はコード以外にもあり得ます。同じ現行仕様を複数の文書で管理し、毎回食い違いを調べるなら、そこにも余分な変更費用があります。ただし、古い文書でも承認の証跡なら保存が必要です。「古いから削除」ではなく、現在の役割を確かめます。



<span id="aiによる保守支援を負債返済へも使う" aria-hidden="true"></span>
<span id="開発能力の拡大を取り込み量の目標にしない" aria-hidden="true"></span>

## AIを、返す仕事にも使う

AIには、似た処理の探索、変更箇所の説明、テスト案の作成を頼めます。機能追加だけでなく、理解し、確かめ、整理する仕事へも使いたいところです。ただし、AIが「未使用」と答えただけで、コードや資材を削除してよいわけではありません。実際の参照や利用を確認します。

AIが必ず技術的負債を増やす、と私は考えていません。保守を助ける可能性もあります。ここで心配しているのは、機能を取り込む速さだけを優先して、確認と整理の時間が残らなくなることです。

[保守できる範囲を設計する論考](/essays/it-strategy-and-not-building/)では、作る前に範囲を選びます。作った後も、どこに余分な負担が生まれ、どこを返すかを見直し続ける必要があります。

今日動いた機能を、半年後にも理解して変えられる。その状態を維持することまで含めて、AIで開発する力を考えたいと思います。
