---
title: "03. 現業から業務を構造的に理解する"
summary: "第Ⅱ部。仮想の申請業務を通じ、IPO・SIPOC・HTAによる分析を扱います。"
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
created_at: "2026-12-06"
last_updated: "2026-12-06"
series: ai-investment-strategy
series_title: "AI時代のIT投資戦略 ― 企業が蓄積すべきは技術ではなく判断力である"
order: 3
---

## 第Ⅱ部：現業担当者は、どう改革を構想するか

ここからは、架空の「申請の受付・確認・承認」を一貫した例にします。**説明用の仮想事例であり、実在企業や著者の勤務先の業務、実装済みのシステム、実測した成果ではありません。**

「確認が大変なのでAIで自動化してほしい」から、「誰が何を判断する必要があり、なぜ照会と手戻りが生じるのか」へ問いを変えます。担当者が申請項目、受付記録、承認条件、後続部門の成果物を確認し、改善仮説を持ち寄れば、専門家は不足する分析と技術を補えます。

ここでのストラテジストは、業務、技術、組織、投資を横断して改革を構想する役割です。特定の資格や標準職種の定義ではありません。長い現業経験だけで備わる能力でもなく、AIエージェントを採用しない案を含めて比較し、根拠を説明する実践を要します。全社員がすべての専門性や決裁権を持つ必要はありません。

<span id="同じ会社でも業務分析は省略できない" aria-hidden="true"></span>
<span id="現状を目的に応じた見方で分析する" aria-hidden="true"></span>

## 目的・境界・タスクから現状を理解する

まず、現状の事実である**As-Is**と、望ましい状態である**To-Be**を分けます。「AIなら即時に確認できるはず」は現状の事実ではありません。申請書、受付記録、担当者への確認、処理時間と待ち時間を使い、何が起きているかを確かめます。

以下の手法は競合する正解ではなく、違う問いを見るための道具です。

| 見方 | 明らかにすることと、仮想例への適用 |
| --- | --- |
| IPO（Input・Process・Output） | 入力・処理・出力。申請内容と規程を入力、確認と判断を処理、決定と記録を出力として、目的との関係を確かめる。 |
| SIPOC（Suppliers・Inputs・Process・Outputs・Customers） | 供給者と顧客を含む業務境界。申請者が何を渡し、誰が決定と記録を利用するかを確かめる。ここでの顧客は成果物の利用者を含む。 |
| HTA（Hierarchical Task Analysis：階層的タスク分析） | 目標、下位目標、タスク、実行計画。判断を完了する目標を分解し、不足時の照会や再確認の順序・条件も整理する。 |
| 業務フロー図 | 担当者、処理順序、分岐、部門間の引継ぎ。受付、補正、承認のどこで戻りや待ちが発生するかを確認する。 |

<figure class="diagram diagram-static editorial-figure">
  <div class="editorial-wide">
    <a class="diagram-light" href="/diagrams/editorial/operational-reform-analysis-wide-light.svg" aria-label="申請業務の境界とタスクの構造を拡大表示"><img class="diagram-light" src="/diagrams/editorial/operational-reform-analysis-wide-light.svg" alt="仮想の申請業務を、申請者、申請内容、受付・確認、決定・記録、結果利用者のSIPOCで捉え、入力・処理・出力と業務目標から分解したタスクを対応させる。実行計画では不備時に確認へ戻る。" width="680" height="390" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/operational-reform-analysis-wide-dark.svg" aria-label="申請業務の境界とタスクの構造を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/operational-reform-analysis-wide-dark.svg" alt="仮想の申請業務を、申請者、申請内容、受付・確認、決定・記録、結果利用者のSIPOCで捉え、入力・処理・出力と業務目標から分解したタスクを対応させる。実行計画では不備時に確認へ戻る。" width="680" height="390" loading="lazy" decoding="async" /></a>
  </div>
  <div class="editorial-narrow">
    <a class="diagram-light" href="/diagrams/editorial/operational-reform-analysis-narrow-light.svg" aria-label="申請業務の境界とタスクの構造を拡大表示"><img class="diagram-light" src="/diagrams/editorial/operational-reform-analysis-narrow-light.svg" alt="仮想の申請業務を、申請者、申請内容、受付・確認、決定・記録、結果利用者のSIPOCで捉え、入力・処理・出力と業務目標から分解したタスクを対応させる。実行計画では不備時に確認へ戻る。" width="280" height="880" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/operational-reform-analysis-narrow-dark.svg" aria-label="申請業務の境界とタスクの構造を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/operational-reform-analysis-narrow-dark.svg" alt="仮想の申請業務を、申請者、申請内容、受付・確認、決定・記録、結果利用者のSIPOCで捉え、入力・処理・出力と業務目標から分解したタスクを対応させる。実行計画では不備時に確認へ戻る。" width="280" height="880" loading="lazy" decoding="async" /></a>
  </div>
</figure>

IPOの入力・変換・出力という見方は[Open Universityの教材](https://www.open.edu/openlearn/money-business/business-strategy-studies/introduction-operations-management/content-section-2)、SIPOCとHTAはAHRQの[業務境界](https://digital.ahrq.gov/health-it-tools-and-resources/evaluation-resources/workflow-assessment-health-it-toolkit/all-workflow-tools/sipoc)・[タスク分析](https://digital.ahrq.gov/health-it-tools-and-resources/evaluation-resources/workflow-assessment-health-it-toolkit/all-workflow-tools/hierarchical-task-analysis)の説明を参照しています。図はそれらの転載ではなく、今回の仮想例から制作したものです。

境界が曖昧ならSIPOC、判断に必要な作業の抜けを疑うならHTA、引継ぎや待ちを見たいなら業務フローを選びます。すべてを作ることを完了条件にせず、不確実な点を減らせたかで評価します。

また、照会が多いことは症状であって原因とは限りません。記入項目の曖昧さ、規程の不一致、承認者の不足などの仮説を、記録と当事者への確認で絞ります。ボトルネック分析は全体の処理を制約する工程を探す見方、根本原因分析は症状を生む条件を調べる見方です。最も時間がかかる作業と、最終的な待ちを支配する工程が同じとは限りません。

<span id="要件定義書を得ることと要件定義能力を得ることは違う" aria-hidden="true"></span>
<span id="自動化の前に残す仕事を選ぶ" aria-hidden="true"></span>
<span id="to-be業務を要求と実現条件に分ける" aria-hidden="true"></span>
