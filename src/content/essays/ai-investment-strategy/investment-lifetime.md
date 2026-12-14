---
title: "01. 技術の寿命とIT投資の評価"
summary: "第Ⅰ部。技術的・経済的寿命、TCO、NPVと投資回収を扱います。"
layer: publication
publication_format: book
kind: guide
section: essays
status: published
public: true
lifecycle: retired
primaryCategory: value-design
secondaryCategories: [selection-retirement]
entry_points: [ai, dx]
tags: [IT投資戦略, 業務改革, 組織能力]
published_at: "2026-12-06"
created_at: "2026-12-06"
last_updated: "2026-12-06"
series: ai-investment-strategy
series_title: "AI時代のIT投資戦略 ― 企業が蓄積すべきは技術ではなく判断力である"
order: 1
lifecycle_reason: "著者の承認に基づき、論点を統合先へ集約しました。"
---

## 技術の寿命と総コストから、投資回収を考える

### 動く期間と、維持する合理性がある期間を分ける

システムの**技術的寿命**と**経済的寿命**は一致するとは限りません。前者は必要な動作や品質を技術的に維持できる期間、後者は代替手段と比較して、そのシステムを使い続ける経済的合理性がある期間として区別します。

動作するシステムでも、より安価で保守しやすい標準機能や既製品が要求を満たすようになれば、独自実装を維持する理由を見直す必要があります。一方、独自の業務要件や情報管理の条件が続くなら、代替手段の登場だけで既存システムの価値が消えるわけではありません。

AI技術の変化は、独自システムの経済的寿命を短くする可能性があります。ただし、すべてのAIシステムの寿命が短くなると断定したり、特定の年数で陳腐化すると見積もったりはできません。複数の利用期間や代替案を置き、判断が変わる条件を確かめます。

<span id="tcoは作った後まで含める" aria-hidden="true"></span>

### 総コストは、作った後まで含める

TCO（Total Cost of Ownership：総保有コスト）には、初期企画・設計・開発だけでなく、外部専門人材への委託、運用・保守、モデル更新、回帰評価、障害対応、技術移行、廃止までを含めます。内製でも社員の時間や検証環境は必要であり、外注しなかった費用だけを便益と数えることはできません。

<figure class="diagram diagram-static editorial-figure">
  <div class="editorial-wide">
    <a class="diagram-light" href="/diagrams/editorial/it-investment-lifetime-wide-light.svg" aria-label="寿命と投資回収を拡大表示"><img class="diagram-light" src="/diagrams/editorial/it-investment-lifetime-wide-light.svg" alt="技術的に動く期間と経済的に維持する期間は異なり得る。累積便益が累積総コストを上回る時点が経済的寿命より前か後かを比較する。実測値や予測値ではない概念図。" width="680" height="490" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/it-investment-lifetime-wide-dark.svg" aria-label="寿命と投資回収を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/it-investment-lifetime-wide-dark.svg" alt="技術的に動く期間と経済的に維持する期間は異なり得る。累積便益が累積総コストを上回る時点が経済的寿命より前か後かを比較する。実測値や予測値ではない概念図。" width="680" height="490" loading="lazy" decoding="async" /></a>
  </div>
  <div class="editorial-narrow">
    <a class="diagram-light" href="/diagrams/editorial/it-investment-lifetime-narrow-light.svg" aria-label="寿命と投資回収を拡大表示"><img class="diagram-light" src="/diagrams/editorial/it-investment-lifetime-narrow-light.svg" alt="技術的に動く期間と経済的に維持する期間は異なり得る。累積便益が累積総コストを上回る時点が経済的寿命より前か後かを比較する。実測値や予測値ではない概念図。" width="280" height="740" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/it-investment-lifetime-narrow-dark.svg" aria-label="寿命と投資回収を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/it-investment-lifetime-narrow-dark.svg" alt="技術的に動く期間と経済的に維持する期間は異なり得る。累積便益が累積総コストを上回る時点が経済的寿命より前か後かを比較する。実測値や予測値ではない概念図。" width="280" height="740" loading="lazy" decoding="async" /></a>
  </div>
</figure>

この図は、経済的寿命と回収時点の前後関係を示す説明用の概念図です。軸の尺度、線の傾き、寿命の長さは実測値や将来予測を表していません。実際の費用には段階的な更新費や終了費があり、便益も一定には増えません。

比較する業務範囲、期間、品質条件をそろえ、現状維持や既製品の利用を基準に、追加の便益と追加の費用を評価します。時間が空くことと、支出が減ることや売上が増えることを区別し、同じ効果を二重に計上しません。利用終了時の移行・廃止費用も、回収時点より後だからといって落とさないようにします。

ROI（Return on Investment：投資利益率）は、定めた評価範囲の投資額に対する利益の割合を見る指標です。便益からどの費用を控除するか、期間と分母を明示し、単なる売上や削減時間と混同しません。比率だけでは便益の時期やリスクを十分に表せないため、回収時点と併せて確認します。

複数年の金額を比べる場合は、発生時期をそろえるため、割引現在価値を用いる考え方があります。同じ評価範囲の金額換算可能な増分便益を $B_t$、増分費用を $C_t$ とすると、正味現在価値（NPV）を表す、一定の割引率を置く簡略モデルは次のとおりです。

$$
\mathrm{NPV}=\sum_{t=0}^{H}\frac{B_t-C_t}{(1+r)^t}
$$

$H$ は評価する最終期で0以上の整数、$t$ は各期、$r$ は1期当たりの割引率で $r>-1$ とします。金額の単位と期の長さをそろえ、初期費用は $C_0$、終了時費用は発生する期の費用に含めます。名目額か実質額かも割引率と整合させます。一定率は説明上の仮定であり、具体的な率は企業の評価方針に従います。

英国財務省の[Green Bookにおける割引の説明](https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026)も、時点の異なる便益と費用を現在価値へそろえる考え方を示しています。これは公共事業等の評価指針であり、そこで用いる社会的割引率を企業の投資へそのまま適用するものではありません。

こうした評価は個別システムだけでなく、育成・実践・レビューを含む改革計画にも必要です。ただし、判断能力の将来の効果を根拠なく金額換算せず、確認できる便益と費用、不確実性を分けます。NPVや回収時点だけで採否を決めるわけでもありません。金額換算しにくい品質や知識の再利用性、情報管理上の必須条件、便益の不確実性を併記します。将来の継続判断では、すでに支出した費用を回収したいという理由だけに引かれず、これから生じる便益と費用で比較し直します。

短期間で回収できる案や、独自要件に継続的な価値がある案は、技術変化が速くても合理的な投資になり得ます。反対に、実装できるという理由だけでは、回収可能性を説明できません。維持できる実装範囲の選び方は、[作る・使う・作らないの判断](/essays/it-strategy-and-not-building/)で詳しく扱っています。

<span id="fdeへの投資によって企業に何が残るのか" aria-hidden="true"></span>
