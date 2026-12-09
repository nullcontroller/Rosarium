---
title: "04. 業務を見直し、要求と要件へつなぐ"
summary: "第Ⅱ部。BPR・ECRS、To-Beと要求・要件の関係を扱います。"
layer: publication
publication_format: book
kind: guide
section: essays
status: published
public: true
lifecycle: active
primaryCategory: value-design
secondaryCategories: [selection-retirement]
entry_points: [ai, dx]
tags: [IT投資戦略, 業務改革, 組織能力]
published_at: "2026-12-06"
last_updated: "2026-12-06"
series: ai-investment-strategy
series_title: "AI時代のIT投資戦略 ― 企業が蓄積すべきは技術ではなく判断力である"
order: 4
---

## 不要な仕事を見直し、To-Beと要件を具体化する

BPR（Business Process Re-engineering）は、業務目的に立ち戻ってプロセスを根本から再設計する考え方です。現在の手順を少し速くすることだけに対象を限りません。一方、ECRSは仕事を見直す四つの問いとして使えます。

- **Eliminate：排除**。誰も使っていない重複台帳を残す必要があるか。ただし、保存義務や内部統制の確認を先に行う。
- **Combine：結合**。受付と後続部門が同じ申請内容を転記していないか。共通の記録へ集約できるか。
- **Rearrange：順序変更**。判断に必須の入力を提出時に確認し、後からの照会を減らせないか。責任の移動も確認する。
- **Simplify：簡素化**。自由記述でなく選択式で目的を満たせる項目はないか。必要な例外まで消さない。

不要な確認をAIで高速化しても、その確認を残す必要性は説明できません。反対に、確認を減らして承認者へ負担を移すだけでも改革とは言えません。廃止可能な仕事は廃止し、残る仕事の方式を選びます。AIエージェントを作らないことも正当な判断です。詳細な問いは[AI導入の前に、業務を再設計せよ ― ECRSによる業務改革](/essays/rethink-work-before-ai/)で扱っています。

仮想例では、目的を「必要な申請が、説明可能な根拠に基づいて判断され、結果を追跡できること」と置きます。単に「AIで審査する」とはしません。成果物、関係者、判断基準、入出力、例外、保存条件、成功条件を含めて、将来の業務を描きます。

<figure class="diagram diagram-static editorial-figure">
  <div class="editorial-wide">
    <a class="diagram-light" href="/diagrams/editorial/operational-reform-redesign-wide-light.svg" aria-label="申請業務の現状と改善案を拡大表示"><img class="diagram-light" src="/diagrams/editorial/operational-reform-redesign-wide-light.svg" alt="説明用の仮想例。現状の受付・繰り返し照会・承認に対し、改善案では提出時のルール確認、AIの整理、人間の承認、記録を分ける。重複台帳は必要性を確認して統合する。実装済みや効果測定済みの構成ではない。" width="680" height="350" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/operational-reform-redesign-wide-dark.svg" aria-label="申請業務の現状と改善案を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/operational-reform-redesign-wide-dark.svg" alt="説明用の仮想例。現状の受付・繰り返し照会・承認に対し、改善案では提出時のルール確認、AIの整理、人間の承認、記録を分ける。重複台帳は必要性を確認して統合する。実装済みや効果測定済みの構成ではない。" width="680" height="350" loading="lazy" decoding="async" /></a>
  </div>
  <div class="editorial-narrow">
    <a class="diagram-light" href="/diagrams/editorial/operational-reform-redesign-narrow-light.svg" aria-label="申請業務の現状と改善案を拡大表示"><img class="diagram-light" src="/diagrams/editorial/operational-reform-redesign-narrow-light.svg" alt="説明用の仮想例。現状の受付・繰り返し照会・承認に対し、改善案では提出時のルール確認、AIの整理、人間の承認、記録を分ける。重複台帳は必要性を確認して統合する。実装済みや効果測定済みの構成ではない。" width="280" height="820" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/operational-reform-redesign-narrow-dark.svg" aria-label="申請業務の現状と改善案を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/operational-reform-redesign-narrow-dark.svg" alt="説明用の仮想例。現状の受付・繰り返し照会・承認に対し、改善案では提出時のルール確認、AIの整理、人間の承認、記録を分ける。重複台帳は必要性を確認して統合する。実装済みや効果測定済みの構成ではない。" width="280" height="820" loading="lazy" decoding="async" /></a>
  </div>
</figure>

図は採用候補の設計であり、実装や効果を確認した構成ではありません。現状との**ギャップ分析**では、何をなくし、誰の仕事や情報を変え、どの能力・仕組みを追加するかを明らかにします。新しいシステムだけでなく、規程の整理や役割変更も候補です。

本書では、**要求定義**を目的、課題、望ましい業務と必要性の明確化、**要件定義**を実現に必要な機能・品質・制約・受入条件への具体化として区別します。例えば「理由を説明できる判断が必要」が要求で、「参照した規程の版と承認理由を記録し、権限者が確認できる」が要件候補です。

現業が要求を持ち、専門家と実現条件を具体化します。応答時間、可用性、権限、連携、復旧の条件は、現業だけで断定せず運用・技術の担当者と確認します。方式への具体化は[要求とシステム方式の設計](/architecture/requirements-to-system-method/)に分けています。

要件定義書を受け取ることと、その理由を説明して変更できることは別です。現業は、課題、優先順位、対象範囲、許容リスク、受入条件の根拠を持ち、専門家と代替案を比較します。文書化を任せても、組織に必要な決裁と業務成果の確認まで委ねたことにはしません。

<span id="人間aiシステムの役割を選び直す" aria-hidden="true"></span>
<span id="委任する作業と残る責任を設計する" aria-hidden="true"></span>
