---
title: "機能を廃止するという設計 ― ソフトウェアの引き算"
summary: "標準機能で要求を満たせるようになった後も、独自集計を残す理由はあるだろうか。架空の業務システムを例に、必要な業務とデータを守りながら機能を廃止する設計を考える。"
layer: publication
publication_format: essay
kind: essay
section: essays
status: draft
public: false
last_updated: "2026-12-09"
entry_points: [ai]
tags: [ソフトウェア設計, ライフサイクル, 互換性, 保守]
---

ある業務システムに、独自の集計機能があるとします。開発当時は、基幹システムの標準機能だけでは要求を満たせず、必要なものとして作りました。

その後、標準機能が充実し、同じ目的を満たせるようになりました。それでも、以前の独自機能は残っています。仕様が変われば修正し、システムを更新すれば動作を確かめなければなりません。

この機能を維持し続ける理由は、今もあるのでしょうか。以下は架空の事例であり、著者の実務経験や実在企業の成果ではありません。



## 以前は必要だった機能

独自集計は、当時の業務を支えるために必要でした。今になって代わりがあるからといって、開発した判断が誤りだったとは限りません。変わったのは、使える選択肢です。

見直すときは、「似た機能がある」だけで済ませず、集計対象、計算規則、更新時刻、権限、出力形式など、業務に必要な条件を比べます。例外や過去データの扱いも含めて、標準機能が要求を満たせるかを確認します。

画面上は同じ数字でも、締め時点や対象範囲が違えば、同じ業務には使えません。名前が同じ機能に置き換わることと、要求を引き継げることは違います。

<span id="ボタン一つでも維持する仕事はある" aria-hidden="true"></span>

## 機能を残し続けることの負担

独自機能を残せば、その計算規則やデータ連携を理解し、変更に対応する仕事が続きます。基幹システムの更新に合わせた修正、結果のテスト、障害時の調査も必要です。標準機能と独自機能の数字が食い違えば、どちらを業務で使うかも確かめます。

機能が動いていることは、維持する価値があることの十分な理由ではありません。今も独自で実現すべき要求があるのか。それとも、標準機能へ移した方が、将来の変更を扱いやすくなるのかを考えます。

ただし、移行にも費用があります。設定変更、利用者の教育、連携先の修正、結果の照合、過去記録の扱いが必要になるかもしれません。標準機能側の制限や更新方針を受け入れられない場合もあります。廃止すれば必ず安くなる、と決めることはできません。

比べるのは、独自機能を維持する負担と、移行して使い続ける負担です。今は残す、一部だけ移す、必要な条件が整ってから廃止するという選択もあります。

<span id="非表示は廃止の完了条件にならない" aria-hidden="true"></span>
<span id="互換性と保存データは別々に設計する" aria-hidden="true"></span>
<span id="rosariumのpwa廃止で確認したこと" aria-hidden="true"></span>
<span id="廃止の工程を戻せる変更単位へ分ける" aria-hidden="true"></span>
<span id="隠したボタンの裏で処理は動いていないか" aria-hidden="true"></span>
<span id="rosariumで消えたものと残ったもの" aria-hidden="true"></span>

## 安全に機能を廃止するための設計

まず、誰が独自集計を使い、どの後続処理が出力を受け取っているかを調べます。画面の利用だけでなく、バッチ、ファイル、連携先、運用手順も対象です。利用回数が少なくても、決算や例外処理で必要な経路かもしれません。

<figure class="diagram diagram-static editorial-figure">
<div class="editorial-wide">
<a class="diagram-light" href="/diagrams/ai-design-essays/custom-aggregation-retirement-wide-light.svg" aria-label="独自の集計を止めても、業務と記録は残すを拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/custom-aggregation-retirement-wide-light.svg" width="680" height="410" alt="架空の設計例。標準機能の要求充足と移行結果を確認して独自集計を廃止する。必要な集計業務、利用者への出力と過去の記録は保全する。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/custom-aggregation-retirement-wide-dark.svg" aria-label="独自の集計を止めても、業務と記録は残すを拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/custom-aggregation-retirement-wide-dark.svg" width="680" height="410" alt="架空の設計例。標準機能の要求充足と移行結果を確認して独自集計を廃止する。必要な集計業務、利用者への出力と過去の記録は保全する。" loading="lazy" decoding="async" /></a>
</div>
<div class="editorial-narrow">
<a class="diagram-light" href="/diagrams/ai-design-essays/custom-aggregation-retirement-narrow-light.svg" aria-label="独自の集計を止めても、業務と記録は残すを拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/custom-aggregation-retirement-narrow-light.svg" width="280" height="674" alt="架空の設計例。標準機能の要求充足と移行結果を確認して独自集計を廃止する。必要な集計業務、利用者への出力と過去の記録は保全する。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/custom-aggregation-retirement-narrow-dark.svg" aria-label="独自の集計を止めても、業務と記録は残すを拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/custom-aggregation-retirement-narrow-dark.svg" width="280" height="674" alt="架空の設計例。標準機能の要求充足と移行結果を確認して独自集計を廃止する。必要な集計業務、利用者への出力と過去の記録は保全する。" loading="lazy" decoding="async" /></a>
</div>
</figure>

移行では、同じ入力と集計条件で結果を比べ、差があれば理由を確認します。丸めや締め時点など、違いを許容する条件も決めます。標準機能への切替後は、利用者が必要な作業を続けられるか、後続処理へ正しく渡せるかを確かめます。

古い画面を隠すだけでは、独自の処理やデータ連携が裏で動き続ける場合があります。切替が確認できたところから、不要な実行経路、設定、権限、テスト、手順を整理します。一方、共有処理や必要な検証まで一緒に削ってはいけません。

機能を止めることと、保存データを消すことも別です。過去の集計結果、判断の記録、保存が必要な情報は、廃止後も読める方法を決めます。データを変換した後では、コードを戻すだけでは元に戻らないことにも注意します。戻せる範囲と、不具合時の代替手段を先に用意します。

既存の利用側が期待する振る舞いを守るという観点は、[GoogleのAPI互換性指針](https://google.aip.dev/180)にもあります。これはAPI向けの指針で、業務システム全体に同じ版管理規則を課すものではありません。廃止する側の都合だけでなく、依存する側の契約を確認する参考になります。

<span id="機能は画面より広い範囲に存在する" aria-hidden="true"></span>
<span id="廃止判断は利用と依存の証拠から始める" aria-hidden="true"></span>
<span id="必要な機能を安心して残すために" aria-hidden="true"></span>

## 機能を減らすことも、価値になる

切替後は、必要な業務が続き、残す機能やデータが壊れていないかを確認します。変更によって別の場所に不具合が出ていないかを確かめるのが、回帰検証です。移行のために残した互換処理にも、誰がいつまで維持するかを決めます。

この論考でやめるのは、業務そのものではありません。必要な集計は続けながら、それを担う独自機能を見直します。業務の存在理由を問う話は[第一論考](/essays/rethink-work-before-ai/)、作った後の理解や整理は[維持の論考](/essays/ai-technical-debt-and-maintenance/)へ分けています。

機能を減らせば、将来の修正や調査、確認に必要な負担を減らせる場合があります。その価値は、削除した行数だけでは分かりません。必要な要求を満たし、利用者が困らず、変更を理解しやすい状態を保てるかを見ます。

以前は必要だった。でも今は、別の方法で目的を満たせる。そう確かめられた機能を安全に終えることも、ソフトウェア設計の大切な仕事だと考えます。
