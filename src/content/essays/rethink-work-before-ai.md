---
title: "AI導入の前に、廃止できる業務を探せ"
summary: "自動連携ができた後も、以前の転記・照合は必要だろうか。架空の企業を例に、ECRSで不要な作業と必要な統制を分け、AI導入の前に業務の存在理由を考える。"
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

システムが新しくなっても、仕事の進め方まで変わるとは限りません。以前は連携できず、人がデータを転記し、照合していた。その後、自動連携が実現しても、昔の手順が残っていることがあります。

この仕事をAIで速くするべきでしょうか。それとも、仕事そのものを見直すべきでしょうか。

以下は、企業の業務を考えるための架空の事例です。著者の勤務先や実務経験を示すものではありません。



## システムが変わっても、仕事は残る

ある企業では、二つのシステムの間で情報を連携できず、担当者がデータを取り出し、もう一方へ転記していました。入力を間違えないよう、元の内容との照合も必要でした。

システムの刷新後、必要な情報は自動連携されるようになりました。それでも、従来の手作業の一部は業務手順に残っています。そこで、残った転記や照合をAIに任せる案が出たとします。

開発当時の制約がなくなったのに、仕事だけが残る。こうした場面では、速くする方法を探す前に、その手順が今も何を担っているかを確かめたいと思います。

<figure class="diagram diagram-static editorial-figure">
<div class="editorial-wide">
<a class="diagram-light" href="/diagrams/ai-design-essays/integration-and-residual-work-wide-light.svg" aria-label="連携が変わっても、手順が残るを拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/integration-and-residual-work-wide-light.svg" width="680" height="310" alt="架空の企業の説明用モデル。自動連携の実現後も残った転記・照合の必要性を再確認し、不要な作業と必要な統制・例外処理を分ける。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/integration-and-residual-work-wide-dark.svg" aria-label="連携が変わっても、手順が残るを拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/integration-and-residual-work-wide-dark.svg" width="680" height="310" alt="架空の企業の説明用モデル。自動連携の実現後も残った転記・照合の必要性を再確認し、不要な作業と必要な統制・例外処理を分ける。" loading="lazy" decoding="async" /></a>
</div>
<div class="editorial-narrow">
<a class="diagram-light" href="/diagrams/ai-design-essays/integration-and-residual-work-narrow-light.svg" aria-label="連携が変わっても、手順が残るを拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/integration-and-residual-work-narrow-light.svg" width="280" height="620" alt="架空の企業の説明用モデル。自動連携の実現後も残った転記・照合の必要性を再確認し、不要な作業と必要な統制・例外処理を分ける。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/integration-and-residual-work-narrow-dark.svg" aria-label="連携が変わっても、手順が残るを拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/integration-and-residual-work-narrow-dark.svg" width="280" height="620" alt="架空の企業の説明用モデル。自動連携の実現後も残った転記・照合の必要性を再確認し、不要な作業と必要な統制・例外処理を分ける。" loading="lazy" decoding="async" /></a>
</div>
</figure>

ただ、自動連携が動いているから、すべての照合をやめられるわけではありません。欠損や重複を見つける確認、例外の処理、障害の検知には、今も役割があるかもしれません。連携が成功したことと、業務上必要な正しさが確保されたことは、別に確かめます。

<span id="成果物から業務の存在理由をたどる" aria-hidden="true"></span>
<span id="月次報告をなくす前に何を調べるか" aria-hidden="true"></span>
<span id="ai化する前に業務そのものを疑う" aria-hidden="true"></span>
<span id="同じ成果条件で四つの案を比べる" aria-hidden="true"></span>
<span id="残す業務は結合再配置簡素化する" aria-hidden="true"></span>
<span id="その後で何を自動化するかを考える" aria-hidden="true"></span>
<span id="aiが向いている仕事既存ソフトウェアが向いている仕事" aria-hidden="true"></span>
<span id="廃止が後工程への押し付けになっていないか" aria-hidden="true"></span>
<span id="その報告書は何のためにあるのか" aria-hidden="true"></span>

## AIで効率化する前に、存在理由を問う

まず、残った手順を一つずつたどります。何を入力し、何と照合し、その結果を誰が使っているのか。自動連携された情報を、別の場所へ同じ形で写し直しているだけなのか。それとも、システムでは分からない例外を判断しているのか。

例えば、既に連携された値の再入力に目的がないなら、廃止候補になります。一方、後続処理へ渡す前に異常を検知する確認なら、残す方法を考えます。担当者の印象だけでなく、実際のデータ経路、手順、確認記録、関係者の使い道を突き合わせます。

残す統制まで「直接価値を生まない仕事」と一括りにしないことも大切です。法令、顧客との約束、社内の統制として必要な活動もあります。普段使わない手順でも、障害時の代替かもしれません。

AIで置き換える案だけを比べていると、今の仕事を続けることが前提になります。私は、「なくす」「まとめる」「進め方を変える」も、最初から選択肢に入れたいと考えます。

<span id="ecrsで残す仕事を見極める" aria-hidden="true"></span>
<span id="eliminate--まず消せないか" aria-hidden="true"></span>
<span id="eliminateを先に問うが先に実行はしない" aria-hidden="true"></span>
<span id="combine--まとめられないか" aria-hidden="true"></span>
<span id="rearrange--業務の順序や責任を変えられないか" aria-hidden="true"></span>
<span id="simplify--aiを使う前に単純化できないか" aria-hidden="true"></span>
<span id="改善の主体と廃止を決める権限を分ける" aria-hidden="true"></span>
<span id="aiより先にecrsで考える" aria-hidden="true"></span>
<span id="やめる前に困る人と残す責任を確かめる" aria-hidden="true"></span>

## ECRSで、不要な業務を見直す

ECRSは、排除、結合、入替え、簡素化という四つの観点です。最初のEはEliminate、排除を意味します。まず、何の目的を支える仕事かを確かめ、不要ならやめられないかを問います。最初に問うことと、確認せず最初に消すことは違います。

残す仕事も、そのままでよいとは限りません。別々の確認をまとめる。入力の後で全件を見直すのではなく、異常を検知した時点で担当者へ知らせる。例外の受付を一つにする。そうした変更から、結合、入替え、簡素化を検討できます。

残った処理について、既存システム、AI、人の役割を選びます。決まった条件の照合なら、既存の仕組みで対応できるかもしれません。曖昧な情報の整理にはAIが役立つ場合もあります。重要な例外の採否や業務上の責任まで、自動的にAIへ移るわけではありません。

現業担当者は改善案をつくる主体ですが、他部門の作業や統制を単独で廃止できるとは限りません。後工程への影響を確認し、業務責任者やシステム責任者と、組織の権限に沿って決めます。小さな部門内の変更と、全社の統制を変える判断では、必要な決裁の深さも違います。

<span id="aiはdxの一部でしかない" aria-hidden="true"></span>
<span id="it戦略とは技術を増やすことではなく選択すること" aria-hidden="true"></span>
<span id="解放した資源の使い道まで決める" aria-hidden="true"></span>
<span id="何でもai化しない" aria-hidden="true"></span>
<span id="効率化できる仕事と残すべき仕事は違う" aria-hidden="true"></span>

## 必要な仕事に、経営資源を振り向ける

転記が減っても、後工程で情報の不足を補う仕事が増えたら、負担を移しただけです。処理全体の正確さ、例外への対応、待ち時間や手戻りを含めて、改善を確かめます。

[GAOの業務改革ガイド](https://www.gao.gov/assets/aimd-10.1.15.pdf)も、目的からプロセスを見直し、リスクと結果を評価する考え方を扱っています。米国の連邦機関向けの手順を、そのまま自社へ当てはめる規則ではなく、仕事全体を見るための参考です。

廃止によって生まれる余力は、必要な例外対応や品質改善へ振り向けられます。AIの導入件数や、なくした作業の数だけを成果にしません。移行や教育の負担も含め、必要な価値を届ける仕事全体がよくなったかを見ます。

ここで問うのは、業務そのものの必要性です。必要な業務を残し、不要なソフトウェアを終える判断は、[機能廃止の論考](/essays/software-feature-retirement/)で扱います。業務分析の体系は[IT投資戦略Book](/essays/ai-investment-strategy/)へつなげています。

システムが変わった今も、この仕事を続ける理由はあるか。AIで効率化する前に、その問いを置くことから業務改革を始めたいと思います。
