---
title: "AI導入の前に、廃止できる業務を探せ"
summary: "毎月の報告書を作る前に、誰が何に使っているかを確かめる。架空の月次報告を例に、ECRSと、業務を安全にやめるための判断を考える。"
layer: publication
publication_format: essay
kind: essay
section: essays
status: published
primaryCategory: business-transformation
secondaryCategories: [value-design, selection-retirement]
featuredInCategory: true
published_at: "2026-10-03"
updated_at: "2026-10-03"
last_updated: "2026-12-09"
entry_points: ["ai", "dx"]
tags: ["業務設計", "ECRS", "ai適用判断"]
update_type: revised
source:
  type: repository
  url: https://github.com/nullcontroller/Rosarium/blob/master/src/content/essays/rethink-work-before-ai.md
---

毎月作っている報告書を、誰が読んでいるのだろうか。

AIを使えば、転記も文章作成も速くできそうです。でも、誰も必要としていない報告書なら、そもそも作らなくてもよいのではないでしょうか。

私は、AIの導入を考える前に、その仕事を残す理由を確かめたいと思います。速く作る方法を探すことと、作る必要があるかを考えることは、別の問いだからです。



<span id="成果物から業務の存在理由をたどる" aria-hidden="true"></span>
<span id="月次報告をなくす前に何を調べるか" aria-hidden="true"></span>
<span id="ai化する前に業務そのものを疑う" aria-hidden="true"></span>
<span id="同じ成果条件で四つの案を比べる" aria-hidden="true"></span>

## その報告書は、何のためにあるのか

架空の会社で、月次報告を作る仕事を考えます。担当者がシステムから数値を取り出し、表計算へ転記し、文章を添えて配布しています。最初に出た案は、AIに転記と文章作成を任せることでした。ここでは説明のための例を使い、実在企業の業務や成果を示すものではありません。

その前に、受け取る側へ尋ねてみます。どの数字を見て、何を決めているのか。報告書が届かなければ、何に困るのか。

仮に、会議で使うのは例外案件の一覧だけだったとします。毎月の長い説明文は読まれていない。一方、一部の記録は監査で判断の経緯を確認するために使われている。この場合、報告書を丸ごとなくすのも、今の形のまま自動化するのも、早すぎます。

必要なのは「例外を判断すること」と「判断の記録を残すこと」で、今の帳票そのものではないかもしれません。作業の手順から少し離れ、成果物の使い道へ戻ると、違う改善案が見えてきます。

ただ、普段読まれないことだけでは不要と決められません。年に一度の監査や、まれな事故のために必要な記録もあります。利用履歴が見つからないときは、利用がないと断定せず、分からないこととして確認を続けます。



<span id="ecrsで残す仕事を見極める" aria-hidden="true"></span>
<span id="eliminate--まず消せないか" aria-hidden="true"></span>
<span id="eliminateを先に問うが先に実行はしない" aria-hidden="true"></span>
<span id="残す業務は結合再配置簡素化する" aria-hidden="true"></span>
<span id="combine--まとめられないか" aria-hidden="true"></span>
<span id="rearrange--業務の順序や責任を変えられないか" aria-hidden="true"></span>
<span id="simplify--aiを使う前に単純化できないか" aria-hidden="true"></span>
<span id="その後で何を自動化するかを考える" aria-hidden="true"></span>
<span id="aiが向いている仕事既存ソフトウェアが向いている仕事" aria-hidden="true"></span>

## AIより先に、ECRSで考える

業務改善には、ECRSという考え方があります。排除する、結合する、入れ替える、簡素化する、という四つの観点です。最初のEはEliminate、つまり排除を意味します。

私はこの順番を、改善案を考えるときの出発点にしたいと思います。まず、なくせないか。残すなら、ほかの仕事とまとめられないか。順番や担当を変えられないか。もっと単純にできないか。その後で、残った処理を誰に、何に任せるかを考えます。すべての業務で同じ順に決裁するという規則ではありません。

月次報告なら、読まれない説明文はやめ、必要な例外一覧と記録は残す案があります。別の会議資料と情報をまとめれば、二重の転記をなくせるかもしれません。最後に管理者が全件を見直すより、入力時に条件を確認し、例外だけを人へ回す方が適する場合もあります。

<figure class="diagram diagram-static editorial-figure">
<div class="editorial-wide">
<a class="diagram-light" href="/diagrams/ai-design-essays/business-existence-wide-light.svg" aria-label="廃止の前に、必要性と影響を確認するを拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/business-existence-wide-light.svg" width="680" height="320" alt="目的・利用・義務を確かめ、不要という根拠がある場合だけ影響確認を経て廃止を検討する。必要又は不明なら調査・簡素化・実行方式の比較へ進む。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/business-existence-wide-dark.svg" aria-label="廃止の前に、必要性と影響を確認するを拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/business-existence-wide-dark.svg" width="680" height="320" alt="目的・利用・義務を確かめ、不要という根拠がある場合だけ影響確認を経て廃止を検討する。必要又は不明なら調査・簡素化・実行方式の比較へ進む。" loading="lazy" decoding="async" /></a>
</div>
<div class="editorial-narrow">
<a class="diagram-light" href="/diagrams/ai-design-essays/business-existence-narrow-light.svg" aria-label="廃止の前に、必要性と影響を確認するを拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/business-existence-narrow-light.svg" width="280" height="514" alt="目的・利用・義務を確かめ、不要という根拠がある場合だけ影響確認を経て廃止を検討する。必要又は不明なら調査・簡素化・実行方式の比較へ進む。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/business-existence-narrow-dark.svg" aria-label="廃止の前に、必要性と影響を確認するを拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/business-existence-narrow-dark.svg" width="280" height="514" alt="目的・利用・義務を確かめ、不要という根拠がある場合だけ影響確認を経て廃止を検討する。必要又は不明なら調査・簡素化・実行方式の比較へ進む。" loading="lazy" decoding="async" /></a>
</div>
</figure>

残す仕事にも、向き不向きがあります。決まった値の転記や厳密な形式の確認は、既存システムで処理できるかもしれません。文章の整理や候補の提示にはAIが役立つことがあります。人が判断すべき例外まで、まとめてAIへ渡す必要はありません。

結合は情報の受け渡しを減らすこと、入替えは順番や責任の置き方を見直すこと、簡素化は入力や確認ルールを減らすことにもつながります。単に一人の操作を速くするだけでなく、仕事全体の流れを変える視点です。詳しい業務分析と役割設計は、[IT投資戦略Book](/essays/ai-investment-strategy/)で扱っています。



<span id="廃止が後工程への押し付けになっていないか" aria-hidden="true"></span>
<span id="改善の主体と廃止を決める権限を分ける" aria-hidden="true"></span>

## やめる前に、困る人と残す責任を確かめる

報告書をやめて担当者の仕事が減っても、受取側が同じ情報を集め直すなら、負担を移しただけです。関係者、後工程、保存する記録、顧客との約束を確認します。法令や内部統制のために必要な確認を、面倒だからという理由で省くことはできません。

業務を知る担当者は、必要性を調べ、廃止案や簡素化案を提案できます。ただし、改善の主体であることと、廃止を決める権限があることは別です。業務責任者やシステム責任者と影響を確かめ、社内の権限に沿って決定します。小さな部門内の変更と、契約や全社の人員配分を変える判断では、必要な決裁も異なります。すべてを経営会議へ上げる必要はありません。

影響が読みにくければ、許される範囲で対象を限定して試し、どんな問題が起きたら戻すかを決めます。短期間うまくいっただけで、年次の確認まで不要と判断しないことも大切です。こうした目的・影響・評価を結ぶ考え方は、[GAOの業務改革ガイド](https://www.gao.gov/assets/aimd-10.1.15.pdf)も参考になります。ただし、米国の連邦機関向けの手順を、そのまま自社の決裁規則にするものではありません。



<span id="aiはdxの一部でしかない" aria-hidden="true"></span>
<span id="it戦略とは技術を増やすことではなく選択すること" aria-hidden="true"></span>
<span id="解放した資源の使い道まで決める" aria-hidden="true"></span>
<span id="何でもai化しない" aria-hidden="true"></span>

## 効率化できる仕事と、残すべき仕事は違う

仕事をなくせば、調査や移行にも費用がかかります。今すぐ廃止するより、まず簡素化する方が合理的な場合もあります。比べたいのはAI導入の費用だけでなく、その後の運用や変更まで含めた負担です。

そして、時間が空いたら何に使うのか。顧客への対応、品質の改善、次の業務の見直しなど、本当に必要な仕事へ振り向けられるかを考えます。廃止した件数だけでは、改善の価値は分かりません。

AIも、既存ソフトウェアも、人の仕事の進め方も、目的を満たすための選択肢です。[作る・使う・作らないの判断](/essays/it-strategy-and-not-building/)ともつながりますが、最初に問いたいのは、何を使うかより、何を残すかです。

毎月の報告書を速く作れるようになった。その先で、「この報告書は、今も必要だろうか」と聞けること。それも、AI時代に大切にしたい業務改革の力だと考えます。
