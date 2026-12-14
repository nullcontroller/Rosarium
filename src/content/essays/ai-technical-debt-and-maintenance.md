---
title: "技術的負債を、何を根拠に返すのか"
summary: "AI生成コードを一律に負債とせず、将来の変更を余分に難しくする条件を識別する。元本・利息、変更頻度、依存関係から返済対象を選び、実装・理解・検証・整理へ経営資源をどう配分するかを考える。"
layer: publication
publication_format: essay
kind: essay
section: essays
status: published
public: true
published_at: "2026-12-14"
created_at: "2026-12-08"
last_updated: "2026-12-14"
primaryCategory: continuous-value
entry_points: [ai, dx]
tags: [技術的負債, 保守, ソフトウェア設計, IT投資]
---
<figure class="essay-illustration essay-hero" data-essay-visual="debt-hero">
  <img src="/assets/essay-visuals/debt-hero.webp" alt="木組みの構造を調べ、必要な接合部だけを慎重に補修する職人の概念イラスト。" width="704" height="396" />
  <figcaption>何を残し、どこから直すかを見極める</figcaption>
</figure>


AIで機能を作る時間が短くなっても、その機能の前提を理解し、依存先の変更へ対応し、安全に修正する能力が、同じ割合で増えるとは限りません。生成されたコードを取り込む速さだけで開発体制を評価すると、理解と検証を後回しにしたまま、維持する対象が増える可能性があります。

AIは調査、テスト、リファクタリングも支援できます。私は、その力を新しい機能の追加だけでなく、**何を負債と判定し、何から返すか**という判断にも使いたいと考えています。

## 規模、保守、負債を分ける

技術的負債（Technical Debt）は、単に古いコードや大きなシステムを意味しません。SEIが紹介する作業定義は、短期的に都合のよい設計・実装の構造が、将来の変更を高コスト又は困難にするという関係を捉えます。必要な複雑さ、通常の保守、欠陥、負債を同じ箱へ入れないことが重要です。[SEI: The Future of Managing Technical Debt](https://www.sei.cmu.edu/blog/the-future-of-managing-technical-debt/)

例えば、法令変更に合わせて税率を直す作業は、通常の保守です。一方、同じ率が多数の画面へ別々に埋め込まれ、変更箇所の探索と整合確認が毎回余分に必要なら、その重複構造は負債候補になります。現在の仕様のために必要な計算の複雑さまで、負債として除去してはいけません。

ソフトウェアのエントロピー（Software Entropy）は、変更を重ねるうちに構造が分かりにくくなる傾向を説明する比喩として使います。物理的なエントロピーの測定値でも、時間が経てば必ず劣化する法則でもありません。保守容易性（Maintainability）は、原因を調べ、修正し、その結果を確かめやすい性質として考えます。コードの新旧だけでは判定できません。

認知負荷（Cognitive Load）にも区別が必要です。業務固有の難しさを理解する負担と、不要な分岐や命名の不一致を追う負担は同じではありません。後者を減らすことで前者へ注意を向けやすくするのが、構造改善の狙いです。

## 元本と利息は、異なる費用である

負債の元本（Technical Debt Principal）は、負債となっている構造を直すための費用です。利息（Technical Debt Interest）は、その構造を残すことによって、変更や運用で追加的に払う負担です。Ward Cunninghamの原典は、未整理な実装を残した際の負担を負債の比喩で示しています。これはAIについての研究ではありません。[The WyCash Portfolio Management System, 1992](https://c2.com/doc/oopsla92.html)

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

### 架空の二つの負債を、単純回収期間で比較する

以下は計算を説明する架空事例です。Rosariumや実在企業の工数を測った値ではありません。返済工数を $R$、返済によって年間に削減できる追加保守工数を $H$ と置くと、$H>0$ のとき、単純回収期間 $T$ は次です。

$$
T=\frac{R}{H}
$$

$R$ の単位は時間、$H$ は時間／年なので、$T$ の単位は年です。ここでは返済によって年間追加保守工数が全量解消され、その削減量が将来も一定で、初期の返済工数以外に追加作業がないと仮定します。割引、物価・単価の変化、失敗確率、便益の発生時点は考慮しません。人の時間が空くことと、支出が減ることも別です。

| 項目 | 負債A | 負債B |
| --- | ---: | ---: |
| 返済工数 $R$ | 20時間 | 40時間 |
| 年間追加保守工数＝年間削減可能工数 $H$ | 40時間／年 | 10時間／年 |
| 単純回収期間 $R/H$ | 0.5年＝6か月 | 4年 |

同じ仮定なら、Aは $20/40=0.5$ 年、Bは $40/10=4$ 年です。しかし、この順序をそのまま返済の優先順位にはしません。将来ほとんど変更しないAなら、40時間／年という仮定が成立しない可能性があります。Bの残存利用期間が短ければ、工数だけで返済を回収できないこともあります。反対にBに重大な障害・セキュリティリスクがあれば、回収の遅さだけで保留できません。

返済する変更自体の移行リスクと回帰検証も費用に含めます。返済中に別の重要な改善を進められない機会費用、利用期間、今後の変更頻度を合わせて評価します。返済しないまま監視する、対象を限定して返す、機能を廃止する、システム全体の置換・廃止へ資源を振り向けることも選択肢です。必要な品質や統制を満たさない状態を、回収期間が長いという理由だけで放置しません。

削減量が一定でない場合や金額・時点を扱う場合は、この単純モデルから離れます。[IT投資戦略BookのTCO・NPV](/essays/ai-investment-strategy/investment-lifetime/)へ接続し、費用と便益の範囲を明確にします。数値例は返済の判断材料を見えるようにする道具であり、機械的な採否基準ではありません。

同じ構造を保ち続ける期間が長くても、その箇所をほとんど変更しなければ、変更時の利息は小さいかもしれません。逆に頻繁に触る境界の不整合は、毎回の影響調査や検証へ波及します。Fowlerの技術的負債の説明も、修正に伴う余分な仕事と、改善する費用を分けています。[Technical Debt](https://martinfowler.com/bliki/TechnicalDebt.html)

本稿では返済の候補を比較する際、「想定する変更で避けられる追加費用」と「返済・検証・移行の費用」を別々に見積もります。将来変更の頻度や費用は不確実なので、精密そうな単一額にせず、前提と幅を示します。障害や情報漏洩の重大リスクは、短期的な費用差だけで後回しにしません。

意図的な負債が合理的な場合もあります。期限のある仮説検証で、利用範囲を限定し、何を省略したか、どこで返済又は廃棄を判断するかを記録する場合です。ただし、現時点で守るべき安全条件まで「後で返す」と先送りする根拠にはなりません。返済予定のない妥協を、戦略的な負債と呼ぶだけでは管理になりません。

## AI生成コードが負債になる条件

AIが書いたこと自体は、負債の判定条件ではありません。人が書いたコードでも同じ問題は起こり得ます。確認したいのは、取り込む変更にどの前提と責任が付いてくるかです。

例えば、AIが既存の共通処理を見つけられず、似た処理を別に実装したとします。二つの処理に異なる仕様が必要なら、分離は正当かもしれません。同じ規則を複製しただけなら、次の変更で両方を直す責任が生まれます。差分が動くことに加え、既存の責務へどう収まるかを確認する必要があります。

また、AIの説明だけで採用し、判断根拠や依存する版が残っていなければ、次の担当者が再調査しなければなりません。依存関係管理（Dependency Management）は、パッケージの数を減らすことではなく、必要性、互換性、更新方針、脆弱性、代替可能性を管理する活動です。依存があることと、管理されていないことを区別します。

コードの追加・変更・削除の量を示すCode Churnも、負債の直接測定ではありません。探索的な実装や大規模な整理でも増えます。変更費用（Change Cost）、レビューのやり直し、影響範囲の広さなどと合わせて、調査対象を見つける手掛かりとして使います。アーキテクチャの複雑性も、ノード数だけではなく、境界を越えて変更が伝わる構造として捉えます。

## 負債は、コード以外にも現れる

次は、AIを使って継続的に開発するプロジェクトを想定した例です。

| 蓄積物 | それだけでは負債としない理由 | 負債候補となる条件 |
| --- | --- | --- |
| 過去案件用スクリプト | 再現や監査の証跡に必要な場合がある | 通常検証から誤って実行され、現行判断を妨げる |
| 重複するテスト | 別の境界や失敗経路を守る場合がある | 同じ仕様を別々に固定し、改訂時に不整合を生む |
| 未使用に見えるSVG | 動的参照や旧URLから利用される場合がある | 参照と所有者が不明で、配信・改訂判断の負担が続く |
| 古い設定・互換処理 | 現役の利用者や保存データを守る場合がある | 終了条件がなく、変更影響が追えない |
| 複数の仕様文書 | 目的の違う記録なら共存できる | 同じ現行仕様の正本が複数あり、矛盾が続く |

SEIの整理でも、対象はコードに限らず、アーキテクチャやビルド、テスト等の成果物に及びます。だからこそ「古いから削除」ではなく、現行の役割と将来変更への影響を確認します。重要な承認証跡は、通常運用の正本と区別して保全すべきです。

## 発見から返済までを、通常の変更管理へ入れる

負債項目には、対象成果物、問題となる構造、発生条件、観測した追加負担、是正案、保留する理由を記録します。「設計が悪い」という評語より、「一つの規則を変えると三つの定義の整合確認が必要」という因果の説明が役立ちます。数字が未計測なら、見積もり又は調査仮説と明示します。

<figure class="diagram diagram-static editorial-figure">
<div class="editorial-wide">
<a class="diagram-light" href="/diagrams/ai-design-essays/debt-capacity-wide-light.svg" aria-label="取り込む速さと、維持する仕事を分けるを拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/debt-capacity-wide-light.svg" width="680" height="320" alt="変更候補は理解と検証を経て採用する。未確認の候補は保留する。採用後も運用と負債の観測を行い、次の変更と資源配分へ戻す。流入が確認能力を超えると保留が増え得る。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/debt-capacity-wide-dark.svg" aria-label="取り込む速さと、維持する仕事を分けるを拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/debt-capacity-wide-dark.svg" width="680" height="320" alt="変更候補は理解と検証を経て採用する。未確認の候補は保留する。採用後も運用と負債の観測を行い、次の変更と資源配分へ戻す。流入が確認能力を超えると保留が増え得る。" loading="lazy" decoding="async" /></a>
</div>
<div class="editorial-narrow">
<a class="diagram-light" href="/diagrams/ai-design-essays/debt-capacity-narrow-light.svg" aria-label="取り込む速さと、維持する仕事を分けるを拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/debt-capacity-narrow-light.svg" width="280" height="538" alt="変更候補は理解と検証を経て採用する。未確認の候補は保留する。採用後も運用と負債の観測を行い、次の変更と資源配分へ戻す。流入が確認能力を超えると保留が増え得る。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/debt-capacity-narrow-dark.svg" aria-label="取り込む速さと、維持する仕事を分けるを拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/debt-capacity-narrow-dark.svg" width="280" height="538" alt="変更候補は理解と検証を経て採用する。未確認の候補は保留する。採用後も運用と負債の観測を行い、次の変更と資源配分へ戻す。流入が確認能力を超えると保留が増え得る。" loading="lazy" decoding="async" /></a>
</div>
</figure>

返済方法は、外部の振る舞いを保った構造改善であるリファクタリング（Refactoring）だけではありません。必要性を失った機能の廃止、共通基盤への移行、対象範囲の縮小が適する場合もあります。廃止は利用者とデータを扱う別の判断を要するため、[安全な機能廃止](/essays/legacy-change-and-retirement/)へ接続します。

一度に全面刷新すると、新しい仕様の誤りや移行リスクが増える場合があります。変更頻度と依存の強い箇所から、小さく改善し、残す振る舞いを回帰検証する方法が考えられます。完了の証拠は削除行数ではなく、例えば正本の一元化、必要な検証経路の維持、実際の変更時に調査対象が減ったかという観測です。

## AIによる保守支援を、負債返済へも使う

AIは参照候補の抽出、差分説明、テスト案、重複の候補発見を支援できます。しかし「未使用」という回答は、動的参照や運用での利用まで検証した証拠にはなりません。候補を出す処理と、削除を認める判断を分けます。

同じAIが実装とテストを作る場合、共通の誤前提を残す危険にも注意します。要求と根拠に照らす経路を別に置く方法は[協働レビューの設計](/essays/human-ai-collaborative-review/)で扱います。AIが返済を速める可能性も、変更履歴、検証結果、作業範囲をそろえて評価します。

## 開発能力の拡大を、取り込み量の目標にしない

組織が変更を理解し、確認し、運用へ引き渡す速度より、取り込む変更が継続的に多ければ、未確認の仕事が蓄積します。その蓄積がすべて技術的負債になるわけではありませんが、急いで境界や検証を省略する圧力にはなり得ます。対応はレビュー人数を増やすだけでなく、変更の流入量や同時進行数を調整することも含みます。

経営資源の配分では、TCOに変更・検証・移行の費用を含め、返済に使う時間の機会費用も評価します。AI導入で浮いたと見込む時間をすべて機能追加へ回せば、改善と障害対応の余力は増えません。固定の返済比率を置くより、頻繁な変更、重大なリスク、近い将来の移行へどこが影響するかを基準にします。

AI時代に重要なのは、作れる量に維持対象を合わせることではありません。作る、理解する、検証する、整理するという能力を合わせて設計することです。必要なソフトウェアを継続して変えられる状態を保つために、何を取り込み、どこを返済し、何を終えるかを選ぶ。その判断が、実装能力の拡大を持続的な価値へつなぐIT戦略になると考えます。
