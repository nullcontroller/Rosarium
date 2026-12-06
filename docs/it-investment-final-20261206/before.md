---
title: "AI時代のIT投資戦略 ― 企業が蓄積すべきは技術ではなく判断力である"
summary: "AIへの投資を、システムの経済的寿命と総コスト、自社に残る要求・要件の判断能力から考える。FDEとの協働、現業社員の育成、判断根拠の継承を通じ、技術投資と組織能力への投資を両立する条件を整理する。"
layer: publication
publication_format: essay
kind: essay
section: essays
status: draft
public: false
primaryCategory: value-design
secondaryCategories: [selection-retirement]
entry_points: [ai, dx]
tags: [IT投資戦略, AI投資, TCO, FDE, 要求定義, 要件定義, 人材育成, 組織能力]
last_updated: "2026-12-06"
update_type: new
---

AIを使ってシステムを作ってもらうことに投資するのか。それとも、自社に必要なシステムを構想し、選び直せる能力に投資するのか。私は、AI時代のIT投資では、この二つを一緒に問い直す必要があると考えています。

コードや要件定義書が手元に残っても、なぜその方式を選んだのか、何が変われば見直すのかを自社で説明できなければ、次の改革も外部の判断に依存します。反対に、社員を研修へ送り出すだけで、改革を実行できる組織になるわけでもありません。

本稿では、システムの投資回収と、判断能力の蓄積を同じ投資計画の中で考えます。特定技術の寿命や人材育成の効果を予測するものではなく、企業が何を内部に残すべきかについての私の戦略上の考察です。

## AIの進化によって、投資すべき能力が変わる

AIによるコード生成、技術調査、設計案の比較、テストの作成、既存システムの分析は、実装や調査を補完する手段になります。従来なら人手や専門性の不足で見送っていた案も、検討の対象へ入れられるようになってきました。

ただし、候補を用意することと、業務で採用できることは異なります。生成されたコードの妥当性、データの扱い、既存システムへの影響を確認する技術的専門性は引き続き必要です。AIに支援できる仕事が増えても、何を実現するべきか、何を許容しないかという企業の判断は残ります。

<figure class="diagram diagram-static editorial-figure">
  <div class="editorial-wide">
    <a class="diagram-light" href="/diagrams/editorial/it-investment-judgment-wide-light.svg" aria-label="実装支援と企業の判断を拡大表示"><img class="diagram-light" src="/diagrams/editorial/it-investment-judgment-wide-light.svg" alt="AIや外部専門家が選択肢と根拠の用意を支援し、企業が業務目的・制約と照合して採否を判断する。技術的な検証と専門家のレビューも必要。" width="680" height="300" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/it-investment-judgment-wide-dark.svg" aria-label="実装支援と企業の判断を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/it-investment-judgment-wide-dark.svg" alt="AIや外部専門家が選択肢と根拠の用意を支援し、企業が業務目的・制約と照合して採否を判断する。技術的な検証と専門家のレビューも必要。" width="680" height="300" loading="lazy" decoding="async" /></a>
  </div>
  <div class="editorial-narrow">
    <a class="diagram-light" href="/diagrams/editorial/it-investment-judgment-narrow-light.svg" aria-label="実装支援と企業の判断を拡大表示"><img class="diagram-light" src="/diagrams/editorial/it-investment-judgment-narrow-light.svg" alt="AIや外部専門家が選択肢と根拠の用意を支援し、企業が業務目的・制約と照合して採否を判断する。技術的な検証と専門家のレビューも必要。" width="280" height="460" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/it-investment-judgment-narrow-dark.svg" aria-label="実装支援と企業の判断を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/it-investment-judgment-narrow-dark.svg" alt="AIや外部専門家が選択肢と根拠の用意を支援し、企業が業務目的・制約と照合して採否を判断する。技術的な検証と専門家のレビューも必要。" width="280" height="460" loading="lazy" decoding="async" /></a>
  </div>
</figure>

ここでいう判断力は、技術を知らずに採否を決める能力ではありません。業務上の必要性と技術の特性を結び付け、根拠と制約を説明し、専門家へ確認すべきことを識別できる能力です。特定の実装方式を覚えることだけに投資すると、その方式が変わった際に、選び直すための根拠が不足します。

「技術ではなく判断力」という主張は、技術資産や技術者を不要とする意味ではありません。技術を理解し、評価し、必要なら別の技術へ移る力を、企業が優先的に蓄積するべきだという意味です。

## AI技術の陳腐化と投資回収

### 動く期間と、維持する合理性がある期間を分ける

システムの**技術的寿命**と**経済的寿命**は一致するとは限りません。前者は必要な動作や品質を技術的に維持できる期間、後者は代替手段と比較して、そのシステムを使い続ける経済的合理性がある期間として区別します。

動作するシステムでも、より安価で保守しやすい標準機能や既製品が要求を満たすようになれば、独自実装を維持する理由を見直す必要があります。一方、独自の業務要件や情報管理の条件が続くなら、代替手段の登場だけで既存システムの価値が消えるわけではありません。

AI技術の変化は、独自システムの経済的寿命を短くする可能性があります。ただし、すべてのAIシステムの寿命が短くなると断定したり、特定の年数で陳腐化すると見積もったりはできません。複数の利用期間や代替案を置き、判断が変わる条件を確かめます。

### TCOは、作った後まで含める

TCO（総保有コスト）には、初期企画・設計・開発だけでなく、外部専門人材への委託、運用・保守、モデル更新、回帰評価、障害対応、技術移行、廃止までを含めます。内製でも社員の時間や検証環境は必要であり、外注しなかった費用だけを便益と数えることはできません。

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

複数年の金額を比べる場合は、発生時期をそろえるため、割引現在価値を用いる考え方があります。同じ評価範囲の金額換算可能な増分便益を $B_t$、増分費用を $C_t$ とすると、一定の割引率を置く簡略モデルは次のとおりです。

$$
\mathrm{NPV}=\sum_{t=0}^{H}\frac{B_t-C_t}{(1+r)^t}
$$

$H$ は評価する最終期で0以上の整数、$t$ は各期、$r$ は1期当たりの割引率で $r>-1$ とします。金額の単位と期の長さをそろえ、初期費用は $C_0$、終了時費用は発生する期の費用に含めます。名目額か実質額かも割引率と整合させます。一定率は説明上の仮定であり、具体的な率は企業の評価方針に従います。

英国財務省の[Green Bookにおける割引の説明](https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026)も、時点の異なる便益と費用を現在価値へそろえる考え方を示しています。これは公共事業等の評価指針であり、そこで用いる社会的割引率を企業の投資へそのまま適用するものではありません。

NPVや回収時点だけで採否を決めるわけでもありません。金額換算しにくい品質や知識の再利用性、情報管理上の必須条件、便益の不確実性を併記します。将来の継続判断では、すでに支出した費用を回収したいという理由だけに引かれず、これから生じる便益と費用で比較し直します。

短期間で回収できる案や、独自要件に継続的な価値がある案は、技術変化が速くても合理的な投資になり得ます。反対に、実装できるという理由だけでは、回収可能性を説明できません。維持できる実装範囲の選び方は、[作る・使う・作らないの判断](/essays/it-strategy-and-not-building/)で詳しく扱っています。

## 要件定義書を得ることと、要件定義能力を得ることは違う

外部専門家やAIが作成した要件定義書は、有用な成果物になり得ます。しかし、文書の所有と、その文書に含まれる判断を理解して変更できることは別です。要件定義を文書作成の作業だけとして捉えると、企業側に残すべき意思決定を見失います。

本稿では、**要求定義**を経営・業務の目的、課題、望ましい業務の姿と必要性を明らかにすること、**要件定義**をその要求からシステムが満たすべき機能・品質・制約・受入条件を具体化することとして区別します。工程名や職務範囲は組織によって異なり、実際には両者を行き来して整合させます。

| 判断の対象 | 自社で説明できるようにすること |
| --- | --- |
| 課題と業務の必要性 | 誰のどの問題を解き、その仕事を残す理由があるか |
| To-Be業務 | 何が変われば目的を達成したと言えるか |
| 要求の優先順位と対象範囲 | 何を先に行い、何をシステム化しないか |
| 機能・非機能要件 | 必要な動作と品質、運用条件をどう具体化したか |
| 制約と許容リスク | 守る条件と、誰がどのリスクを引き受けるか |
| 受入条件 | 何を根拠に採用・保留・不採用を決めるか |

AIや専門家は調査や文書化を支援できます。企業はその根拠、代替案、未確定事項を理解し、必要な決裁者と業務責任者が採否を決められる状態を作ります。専門的な内容まで全社員が一人で判断する必要はなく、どこから誰のレビューを求めるかを決めることも能力の一部です。

<figure class="diagram diagram-static editorial-figure">
  <div class="editorial-wide">
    <a class="diagram-light" href="/diagrams/editorial/it-investment-handover-wide-light.svg" aria-label="成果物の受領と能力の蓄積を拡大表示"><img class="diagram-light" src="/diagrams/editorial/it-investment-handover-wide-light.svg" alt="文書を受け取っただけでは次の変更を判断できるか未確認。共同で比較・評価し、社員が理由を説明して記録することが、次の判断を担う条件になる。能力形成や外部依存は契約と実践次第であり、必然ではない。" width="680" height="310" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/it-investment-handover-wide-dark.svg" aria-label="成果物の受領と能力の蓄積を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/it-investment-handover-wide-dark.svg" alt="文書を受け取っただけでは次の変更を判断できるか未確認。共同で比較・評価し、社員が理由を説明して記録することが、次の判断を担う条件になる。能力形成や外部依存は契約と実践次第であり、必然ではない。" width="680" height="310" loading="lazy" decoding="async" /></a>
  </div>
  <div class="editorial-narrow">
    <a class="diagram-light" href="/diagrams/editorial/it-investment-handover-narrow-light.svg" aria-label="成果物の受領と能力の蓄積を拡大表示"><img class="diagram-light" src="/diagrams/editorial/it-investment-handover-narrow-light.svg" alt="文書を受け取っただけでは次の変更を判断できるか未確認。共同で比較・評価し、社員が理由を説明して記録することが、次の判断を担う条件になる。能力形成や外部依存は契約と実践次第であり、必然ではない。" width="280" height="460" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/it-investment-handover-narrow-dark.svg" aria-label="成果物の受領と能力の蓄積を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/it-investment-handover-narrow-dark.svg" alt="文書を受け取っただけでは次の変更を判断できるか未確認。共同で比較・評価し、社員が理由を説明して記録することが、次の判断を担う条件になる。能力形成や外部依存は契約と実践次第であり、必然ではない。" width="280" height="460" loading="lazy" decoding="async" /></a>
  </div>
</figure>

成果物を受け取るだけの契約が必ず失敗するわけではありません。必要な範囲を外部へ任せる選択もあります。ただし、自社の継続改善能力を求める投資なら、説明会への参加だけでなく、社員が代替案を比較し、変更理由を説明する機会まで設ける必要があります。要求から方式へ具体化する方法は、[要求とシステム方式の設計](/architecture/requirements-to-system-method/)へ接続します。

## FDEへの投資によって企業に何が残るのか

FDE（Forward Deployed Engineer）は、顧客の現場へ深く関わり、課題の理解からシステムの構築・導入へつなぐ役割です。職務範囲や契約条件は企業によって異なり、単なる実装担当者と一律に捉えることはできません。

例えば[OpenAIのFDE公式採用情報](https://openai.com/careers/forward-deployed-engineer-%28fde%29-nyc-new-york-city/)では、顧客の技術・業務チームと協働し、課題探索、技術的な対象範囲の設定、設計、構築、本番展開に関わる職務が示されています。特定企業の公開職務情報であり、すべてのFDEに共通する契約や権限を定めるものではありません。

企業がFDEを活用する理由には、短期間で専門性を補えること、導入を速められること、現場社員に改革を検討する時間が不足していることなどが考えられます。また、完成したシステムは目に見える成果物として評価しやすい面があります。これらは一般的に考えられる動機であり、企業全体の実態や私の勤務先の事情を述べたものではありません。

一方、課題設定、要求・要件、設計の採否まで外部へ委ね、自社は納品物を受け取るだけであれば、選択の理由が自社に残らない可能性があります。次の変更でも同じ相手に判断を求めることになり、その条件が投資判断で見えていなければ、導入後の費用や待ち時間を見誤ります。

協働や知識移転を支援するFDEには、その不足を埋める価値があります。判断の根拠、評価方法、変更手順を共有し、顧客側が次の判断に参加できるようにする支援を、実装成果と合わせて評価したいと考えています。知識移転は肩書きから自動的に保証されるものではないため、契約と実際の進め方で確認します。

## 現業を理解する社員をストラテジストへ育成する

現場には、例外処理、顧客との約束、規則が作られた背景、データの欠け方など、外から短期間で把握しにくい知識があります。私は、その知識を持つ社員が、業務を守るだけでなく変える判断へ参加できるようにすることに、持続的な投資価値があると考えています。

ここでいうストラテジストは、特定の資格や職種の保有者に限りません。業務課題と経営目的を結び付け、改革の選択肢を構想し、価値とリスクから評価できる役割を意味します。現業の経験が長いだけで身に付く能力でもありません。

<figure class="diagram diagram-static editorial-figure">
  <div class="editorial-wide">
    <a class="diagram-light" href="/diagrams/editorial/it-investment-capability-wide-light.svg" aria-label="現業知識から改革を判断する力へを拡大表示"><img class="diagram-light" src="/diagrams/editorial/it-investment-capability-wide-light.svg" alt="現業知識を基盤に、課題設定と業務設計、要求・要件、投資判断と成果評価を結び付ける。教育・実践・専門家レビューが全体を支える。自動的な成長や資格取得の段階を表すものではない。" width="680" height="330" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/it-investment-capability-wide-dark.svg" aria-label="現業知識から改革を判断する力へを拡大表示"><img class="diagram-dark" src="/diagrams/editorial/it-investment-capability-wide-dark.svg" alt="現業知識を基盤に、課題設定と業務設計、要求・要件、投資判断と成果評価を結び付ける。教育・実践・専門家レビューが全体を支える。自動的な成長や資格取得の段階を表すものではない。" width="680" height="330" loading="lazy" decoding="async" /></a>
  </div>
  <div class="editorial-narrow">
    <a class="diagram-light" href="/diagrams/editorial/it-investment-capability-narrow-light.svg" aria-label="現業知識から改革を判断する力へを拡大表示"><img class="diagram-light" src="/diagrams/editorial/it-investment-capability-narrow-light.svg" alt="現業知識を基盤に、課題設定と業務設計、要求・要件、投資判断と成果評価を結び付ける。教育・実践・専門家レビューが全体を支える。自動的な成長や資格取得の段階を表すものではない。" width="280" height="430" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/it-investment-capability-narrow-dark.svg" aria-label="現業知識から改革を判断する力へを拡大表示"><img class="diagram-dark" src="/diagrams/editorial/it-investment-capability-narrow-dark.svg" alt="現業知識を基盤に、課題設定と業務設計、要求・要件、投資判断と成果評価を結び付ける。教育・実践・専門家レビューが全体を支える。自動的な成長や資格取得の段階を表すものではない。" width="280" height="430" loading="lazy" decoding="async" /></a>
  </div>
</figure>

育成では、現業理解を土台に、業務分析と課題設定、ECRS・BPR、To-Be業務設計、要求定義・要件定義、投資判断・技術選定、成果評価・継続改善を関連付けます。ECRSは仕事をなくす・まとめる・入れ替える・単純化する観点、BPRは業務プロセスを根本から見直す考え方です。手順の詳細は、[AI化する前に業務を見直す](/essays/rethink-work-before-ai/)に委ねます。

IPAの[ビジネスアーキテクトのロール説明](https://manabi-dx.ipa.go.jp/roles/261)も、事業戦略と事業構造、施策の組合せ、関係者の合意形成をつなぐ役割を示しています。この説明は本稿のストラテジストと完全に同一の職種定義ではありませんが、業務知識を目的と実現の判断へ結び付ける際の参照になります。

教育では知識を学び、実践では小さな業務課題に当てはめ、専門家のレビューで根拠と抜けを確かめます。AIが用意した資料を読めることだけでなく、別の案を棄却した理由や、追加調査が必要な条件を説明できるかを確認します。判断できないと認識し、適切な専門家へ戻せることも評価します。

すべての専門性を一人へ集約する必要はありません。業務、技術、セキュリティ、運用等の専門家と協働しながら、何を自社で決めるべきかをつなぐ人材を育てます。

## 人材育成を成立させる組織設計

研修を受けても、通常業務だけで時間が埋まり、情報や決裁に近付けなければ、学んだ判断を実践できません。改革を検討する時間、必要な情報へのアクセス、意思決定への参加、経営層の支援、専門家のレビュー、実践機会を、投資計画の中で確保します。

<figure class="diagram diagram-static editorial-figure">
  <div class="editorial-wide">
    <a class="diagram-light" href="/diagrams/editorial/it-investment-cycle-wide-light.svg" aria-label="判断根拠を次の改革へ戻すを拡大表示"><img class="diagram-light" src="/diagrams/editorial/it-investment-cycle-wide-light.svg" alt="課題設定、改革構想、実現、成果評価、判断根拠の記録を循環させ、記録と評価を次の課題設定へ戻す。実務では必要に応じて工程を往復する。" width="680" height="290" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/it-investment-cycle-wide-dark.svg" aria-label="判断根拠を次の改革へ戻すを拡大表示"><img class="diagram-dark" src="/diagrams/editorial/it-investment-cycle-wide-dark.svg" alt="課題設定、改革構想、実現、成果評価、判断根拠の記録を循環させ、記録と評価を次の課題設定へ戻す。実務では必要に応じて工程を往復する。" width="680" height="290" loading="lazy" decoding="async" /></a>
  </div>
  <div class="editorial-narrow">
    <a class="diagram-light" href="/diagrams/editorial/it-investment-cycle-narrow-light.svg" aria-label="判断根拠を次の改革へ戻すを拡大表示"><img class="diagram-light" src="/diagrams/editorial/it-investment-cycle-narrow-light.svg" alt="課題設定、改革構想、実現、成果評価、判断根拠の記録を循環させ、記録と評価を次の課題設定へ戻す。実務では必要に応じて工程を往復する。" width="280" height="450" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/it-investment-cycle-narrow-dark.svg" aria-label="判断根拠を次の改革へ戻すを拡大表示"><img class="diagram-dark" src="/diagrams/editorial/it-investment-cycle-narrow-dark.svg" alt="課題設定、改革構想、実現、成果評価、判断根拠の記録を循環させ、記録と評価を次の課題設定へ戻す。実務では必要に応じて工程を往復する。" width="280" height="450" loading="lazy" decoding="async" /></a>
  </div>
</figure>

判断を組織に残すには、採用案だけでなく、目的、制約、比較した代替案、棄却理由、未確定事項、評価結果、再評価する条件を記録します。次の担当者が同じ結論を再現するためだけでなく、前提が変わったときに結論を変えられる記録にします。

例えば小さな改革案件で、業務担当者が要求の優先順位を説明し、外部専門家と方式を比較し、導入後の評価を自社で行う進め方が考えられます。これは進め方の例であり、私が企業で実施して効果を確認した事例ではありません。

人材投資にもリスクがあります。教育には時間と費用がかかり、育成した人が離職することもあります。判断が一人へ集中すれば、その人の不在が改革を止めます。技術知識や業務知識も陳腐化します。複数人によるレビュー、引継ぎ、判断記録へのアクセス、後任が実際に見直す機会によって、個人の知識と組織の継続能力をつなぎます。

人材育成が必ず回収できる投資だとは言えません。研修人数や受講時間だけではなく、自社で説明できる要求、妥当な差し戻し、次の案件で再利用できた判断根拠など、目的に対応する確認方法を設けます。実務への定着方法は[役割・教育・評価を一つの運用にする](/practices/adoption-governance/)、技術と組織の更新周期の違いは[AIの能力と人間のAI活用能力](/essays/ai-capability-and-organization/)で詳しく扱っています。

## FDEを活用することと、FDEに依存することは違う

企業自身に残すべき判断と、外部の専門性で補う仕事を、肩書きではなく責任で区別します。

<figure class="diagram diagram-static editorial-figure">
  <div class="editorial-wide">
    <a class="diagram-light" href="/diagrams/editorial/it-investment-boundary-wide-light.svg" aria-label="企業と外部専門家の責任境界を拡大表示"><img class="diagram-light" src="/diagrams/editorial/it-investment-boundary-wide-light.svg" alt="企業の業務目的・許容リスクと、FDEなど外部専門家の調査・設計・実装の専門性を持ち寄って比較・検証する。企業は権限に沿って採否・継続を決め、判断の根拠と変更手順を自社へ残す。実際の契約と役割に応じて定める。" width="680" height="410" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/it-investment-boundary-wide-dark.svg" aria-label="企業と外部専門家の責任境界を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/it-investment-boundary-wide-dark.svg" alt="企業の業務目的・許容リスクと、FDEなど外部専門家の調査・設計・実装の専門性を持ち寄って比較・検証する。企業は権限に沿って採否・継続を決め、判断の根拠と変更手順を自社へ残す。実際の契約と役割に応じて定める。" width="680" height="410" loading="lazy" decoding="async" /></a>
  </div>
  <div class="editorial-narrow">
    <a class="diagram-light" href="/diagrams/editorial/it-investment-boundary-narrow-light.svg" aria-label="企業と外部専門家の責任境界を拡大表示"><img class="diagram-light" src="/diagrams/editorial/it-investment-boundary-narrow-light.svg" alt="企業の業務目的・許容リスクと、FDEなど外部専門家の調査・設計・実装の専門性を持ち寄って比較・検証する。企業は権限に沿って採否・継続を決め、判断の根拠と変更手順を自社へ残す。実際の契約と役割に応じて定める。" width="280" height="560" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/it-investment-boundary-narrow-dark.svg" aria-label="企業と外部専門家の責任境界を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/it-investment-boundary-narrow-dark.svg" alt="企業の業務目的・許容リスクと、FDEなど外部専門家の調査・設計・実装の専門性を持ち寄って比較・検証する。企業は権限に沿って採否・継続を決め、判断の根拠と変更手順を自社へ残す。実際の契約と役割に応じて定める。" width="280" height="560" loading="lazy" decoding="async" /></a>
  </div>
</figure>

企業内部では、経営・業務課題、仕事の必要性、To-Beの採否、要求・要件の承認、投資判断、許容リスク、運用責任、継続・変更・終了の判断について、誰が決めるのかを明らかにします。担当社員がすべてを単独で決裁するという意味ではなく、必要な権限を持つ関係者へ根拠を届けられる状態にします。

FDEや外部専門家は、課題分析、技術調査、方式比較、アーキテクチャ設計、難しい技術課題の解決、実装、本番導入、評価方法の整備、知識移転、人材育成を支援できます。課題設定や業務改革へ参加すること自体に問題があるわけではありません。

実際の責任・権限は組織や契約によって異なります。外部の助言、共同で作る設計案、企業としての承認を区別し、障害や契約終了の際にも判断経路を追えるようにします。運用を外部へ委託していても、企業として必要な業務継続や情報管理の判断まで消えるわけではありません。

契約時には、成果物に加え、判断記録、変更・評価手順、必要な権利やアクセス範囲、引継ぎ方法、終了時の移行条件を確認します。自社が説明できない部分を発見し、追加の支援を依頼できることも、主体性の一部です。

## システムへの投資と組織能力への投資

両者は排他的な選択ではありません。必要なシステムを実現する過程を、社員が判断に参加し、次の改革へ知識を持ち越す機会にできます。ただし、実装と育成の双方を目的にするなら、双方に必要な時間と評価条件を見積もります。

| 観点 | システム投資と組織能力投資の違い |
| --- | --- |
| 得られる成果 | **システム：** 機能、サービス、運用可能な仕組み。 **組織能力：** 課題設定、比較、採否判断、改善を担う力。 |
| 技術進化の影響 | **システム：** モデルや方式の見直しが必要になる。 **組織能力：** 技術知識を更新し、判断の前提を見直す必要がある。 |
| 継続的な維持負担 | **システム：** 保守、評価、障害対応、更新、移行・廃止。 **組織能力：** 実践機会、レビュー、教育更新、引継ぎ。 |
| 再利用性 | **システム：** 構成や権利、依存関係によって異なる。 **組織能力：** 業務や条件の差を見極めて次の案件へ応用する。 |
| 外部依存 | **システム：** 製品、基盤、委託先への依存を管理する。 **組織能力：** 専門家の支援を得つつ、自社の判断根拠を残す。 |
| 次の業務改革 | **システム：** 既存の機能や連携を再利用する。 **組織能力：** 目的と手段を選び直す過程を再利用する。 |
| 陳腐化への対応 | **システム：** 更新、置換、統合、廃止を比較する。 **組織能力：** 学び直し、記録の更新、専門性の補完を行う。 |
| 投資回収 | **システム：** 利用期間中の便益と総コストで評価する。 **組織能力：** 判断や改善への貢献を確認し、育成・継承費も含める。 |
| 長期的なリスク | **システム：** 依存先の変化、技術的負債、停止や移行の負担。 **組織能力：** 離職、属人化、知識の陳腐化、実践不足。 |

例えば、導入案件の方式比較を社員と専門家が共同で行い、社員が根拠を説明し、導入後に自社の評価結果で見直す設計が考えられます。システムの便益と人材育成の効果は分けて確認し、同じ便益を両方へ重複計上しません。組織能力への寄与を期待できても、必要な品質や情報管理の条件を満たさないシステムを採用する理由にはなりません。

## IT投資の判断チェック

<figure class="diagram diagram-static editorial-figure">
  <div class="editorial-wide">
    <a class="diagram-light" href="/diagrams/editorial/it-investment-decision-wide-light.svg" aria-label="IT投資の判断経路を拡大表示"><img class="diagram-light" src="/diagrams/editorial/it-investment-decision-wide-light.svg" alt="業務の必要性、既存手段やAI標準機能、独自開発の価値とTCO、保守能力と組織能力への寄与を順に確認し、既存利用、内製と外部支援の組合せ、見送りや条件整備を選ぶ。機械的な採点や一度きりの判定ではない。" width="680" height="560" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/it-investment-decision-wide-dark.svg" aria-label="IT投資の判断経路を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/it-investment-decision-wide-dark.svg" alt="業務の必要性、既存手段やAI標準機能、独自開発の価値とTCO、保守能力と組織能力への寄与を順に確認し、既存利用、内製と外部支援の組合せ、見送りや条件整備を選ぶ。機械的な採点や一度きりの判定ではない。" width="680" height="560" loading="lazy" decoding="async" /></a>
  </div>
  <div class="editorial-narrow">
    <a class="diagram-light" href="/diagrams/editorial/it-investment-decision-narrow-light.svg" aria-label="IT投資の判断経路を拡大表示"><img class="diagram-light" src="/diagrams/editorial/it-investment-decision-narrow-light.svg" alt="業務の必要性、既存手段やAI標準機能、独自開発の価値とTCO、保守能力と組織能力への寄与を順に確認し、既存利用、内製と外部支援の組合せ、見送りや条件整備を選ぶ。機械的な採点や一度きりの判定ではない。" width="280" height="725" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/it-investment-decision-narrow-dark.svg" aria-label="IT投資の判断経路を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/it-investment-decision-narrow-dark.svg" alt="業務の必要性、既存手段やAI標準機能、独自開発の価値とTCO、保守能力と組織能力への寄与を順に確認し、既存利用、内製と外部支援の組合せ、見送りや条件整備を選ぶ。機械的な採点や一度きりの判定ではない。" width="280" height="725" loading="lazy" decoding="async" /></a>
  </div>
</figure>

検討の出発点は、どのAI製品を導入するかではなく、解くべき業務課題です。次の項目を、未確定の前提や追加調査を見つけるために使います。

- 本当に解決するべき業務課題か。
- 既存の業務自体を見直したか。
- AIを使用しない選択肢を検討したか。
- 標準機能や既製品で要求を満たせないか。
- 想定利用期間を明確にしたか。
- TCOと便益を比較したか。
- 技術が陳腐化した場合の代替手段があるか。
- 要求・要件を自社で説明できるか。
- 設計判断の根拠が自社に残るか。
- 外部専門家が離れた後も改善できるか。
- 次の改革に活用できる能力が蓄積されるか。
- 人材育成に必要な時間と権限が確保されているか。

項目数や「はい」の数によって採否を機械的に決めません。必須の品質条件を満たさない場合と、見積もりが不確かで追加調査が必要な場合では、次に行うことが異なります。実装を見送る場合も、残る手作業や機会損失を把握して判断します。

また、内製・既製品・外部支援は組み合わせることができます。外部専門家のレビューを受けながら内製することも、既製品を使うための業務改革へ投資することもできます。採用後も、前提と成果を確認し、必要なら変更・縮小・終了を選びます。

## まとめ

技術は変化し、現在のシステムもいずれ役割を終えます。そのとき何が必要なのかを自ら考え、選択肢と制約を理解して合理的に選び直せる企業であれば、次の改革へ進む条件を持てます。

私は、現業を理解する社員を、業務課題と経営目的を結び付けられるストラテジストへ育成することに、AI時代のIT投資としての価値があると考えています。FDEの専門性を活用しながら、改革の主体と最終的な判断責任を企業自身に残す進め方です。

企業が蓄積するべきものは、特定技術への依存ではなく、技術を理解し、評価し、選択し直せる判断力です。必要なシステムを得ることと、それを必要とする理由を説明できる人を育てることを、同じ投資戦略の中で設計したいと考えています。

## 参考資料

- [OpenAI：Forward Deployed Engineer（公式採用情報）](https://openai.com/careers/forward-deployed-engineer-%28fde%29-nyc-new-york-city/) — 顧客との協働、探索から本番展開までの職務範囲を確認。特定企業の職務情報として使用。
- [IPA：ビジネスアーキテクトのロール説明](https://manabi-dx.ipa.go.jp/roles/261) — 事業戦略、施策、合意形成を接続する役割を参照。本稿の役割名と同一視しない。
- [英国財務省：The Green Book（2026）](https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026) — 異なる時点の便益と費用を現在価値へそろえる考え方を参照。公共部門の割引率は転用しない。

外部資料の確認日：2026年12月6日。企業が判断能力への投資を優先すべきだという結論は、これらの資料が効果を保証したものではなく、著者の考察です。
