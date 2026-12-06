---
title: "AI時代の業務改革 ― 現業担当者からストラテジストへ"
summary: "現業担当者が業務を分析し、不要な仕事を見直し、人間・AI・システムの役割を設計する。仮想の申請業務を通じ、専門家と協働しながら改革を検証・評価・継承する方法を考える。"
layer: publication
publication_format: essay
kind: essay
section: essays
status: published
lifecycle: retired
lifecycle_reason: "IT投資戦略の論考へ業務分析・役割設計・成果評価を統合。旧原稿・記事IDを保全。"
public: true
primaryCategory: business-transformation
secondaryCategories: [continuous-value]
entry_points: [ai, dx]
tags: [業務改革, 業務分析, AIエージェント, 要求定義, 責任分界, 組織能力]
published_at: "2026-12-06"
last_updated: "2026-12-06"
update_type: new
---

AI時代に変えるべきものは、利用する技術だけではなく、これまでの業務改革の習慣です。SIerへの依頼先をFDEやAIへ置き換えても、課題設定と改善構想まで委ね続けるなら、現業が次の改革を判断できないという構造は残ります。

業務を理解する担当者自身が、目的と問題を整理し、不要な仕事を見直し、改善後の業務を構想する。そのうえで、専門家とAIを活用して不足を補う。私は、この行動を継続できる人材、責任分担、評価の仕組みへ企業が投資する必要があると考えています。

本稿では、架空の「申請の受付・確認・承認」を使い、現業が改革を進める際の判断を具体化します。**すべて説明用の仮想事例であり、著者の勤務先の業務、実装済みシステム、確認済みの成果ではありません。** 工数や精度、投資効果を実績として示すものでもありません。

## 依頼先ではなく、改革の主体を変える

仮想例の出発点は、「申請の確認が大変なので、AIで自動化してほしい」という相談です。ここで直ちに製品や開発方式を選ぶと、何の確認が必要で、なぜ手戻りが生じるのかを調べないまま、現在の手順を維持する可能性があります。

目指したい相談は、「申請者が必要な判断を受けられるようにしたい。受付記録を調べると、不足情報の照会が繰り返されている。申請項目と確認の役割を見直したい」というものです。現業が事実と仮説を持ち寄れば、専門家は分析の不足を問い、実現方式を比較する支援へ入れます。

<figure class="diagram diagram-static editorial-figure">
  <div class="editorial-wide">
    <a class="diagram-light" href="/diagrams/editorial/it-investment-cycle-wide-light.svg" aria-label="業務改革の習慣の転換を拡大表示"><img class="diagram-light" src="/diagrams/editorial/it-investment-cycle-wide-light.svg" alt="依存型では現業が専門家へ改善を依頼し、専門家の分析・構想・設計と導入の後も次の改善を依頼する。目指す現業主体型では現業自身が業務を分析し改善を構想、専門家とAIで補完して実装・成果評価を行い、知識と判断根拠を次の改革へ戻す。すべてのSIerや企業の実態ではなく責任分担と行動様式を比較する概念モデル。" width="680" height="660" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/it-investment-cycle-wide-dark.svg" aria-label="業務改革の習慣の転換を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/it-investment-cycle-wide-dark.svg" alt="依存型では現業が専門家へ改善を依頼し、専門家の分析・構想・設計と導入の後も次の改善を依頼する。目指す現業主体型では現業自身が業務を分析し改善を構想、専門家とAIで補完して実装・成果評価を行い、知識と判断根拠を次の改革へ戻す。すべてのSIerや企業の実態ではなく責任分担と行動様式を比較する概念モデル。" width="680" height="660" loading="lazy" decoding="async" /></a>
  </div>
  <div class="editorial-narrow">
    <a class="diagram-light" href="/diagrams/editorial/it-investment-cycle-narrow-light.svg" aria-label="業務改革の習慣の転換を拡大表示"><img class="diagram-light" src="/diagrams/editorial/it-investment-cycle-narrow-light.svg" alt="依存型では現業が専門家へ改善を依頼し、専門家の分析・構想・設計と導入の後も次の改善を依頼する。目指す現業主体型では現業自身が業務を分析し改善を構想、専門家とAIで補完して実装・成果評価を行い、知識と判断根拠を次の改革へ戻す。すべてのSIerや企業の実態ではなく責任分担と行動様式を比較する概念モデル。" width="280" height="1110" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/it-investment-cycle-narrow-dark.svg" aria-label="業務改革の習慣の転換を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/it-investment-cycle-narrow-dark.svg" alt="依存型では現業が専門家へ改善を依頼し、専門家の分析・構想・設計と導入の後も次の改善を依頼する。目指す現業主体型では現業自身が業務を分析し改善を構想、専門家とAIで補完して実装・成果評価を行い、知識と判断根拠を次の改革へ戻す。すべてのSIerや企業の実態ではなく責任分担と行動様式を比較する概念モデル。" width="280" height="1110" loading="lazy" decoding="async" /></a>
  </div>
</figure>

図は責任分担と行動様式の概念モデルです。すべての企業やSIerの実態を表してはいません。SIerにも顧客主体の改革を支援する形態があり、FDE（Forward Deployed Engineer）も現場での課題理解や実装だけでなく、知識移転を担えます。否定するのは専門家の存在ではなく、業務の必要性や改善の判断まで委ね続ける習慣です。

現業主体とは、専門家の提案を拒むことでも、自分だけで決めることでもありません。提案の根拠を問い、業務上の制約と照合し、必要な承認につなげられることです。

## 現業担当者から、改革を構想するストラテジストへ

本稿では、**AIエージェント・ストラテジスト**を、業務、技術、組織、投資を横断し、AIへ任せる仕事と人間が引き受ける判断を設計する実務上の役割として使います。標準化された職種や資格の公式定義ではなく、本稿における人材像です。AIエージェントを採用しない案も選択肢に含みます。

必要なのは、製品操作やプロンプト作成だけではありません。業務を構造的に理解し、課題と原因を分け、改善案を比較し、業務と技術の適合性、責任、リスク、成果を説明する能力です。要求を技術者へ渡して終えるのではなく、関係者の異なる目的を調整し、導入後の見直しまでつなぎます。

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

仮想の申請業務なら、受付担当者が「確認を速くする」だけでなく、申請者が迷う項目、承認者が判断する条件、後続部門が必要とする記録を整理します。技術者はデータ構造や連携方式を、セキュリティ担当者は情報と権限の制約を補います。

全社員を高度な技術専門家にする必要はありません。各部門に改革を構想できる人材を育て、専門家と協働する体制を作ります。IPAの[デジタルスキル標準ver.2.0の改訂説明](https://www.ipa.go.jp/pressrelease/2026/press20260416.html)も、ビジネス変革に関わる役割を区別しています。本稿の人材像を、その特定の役割と同一視するものではありません。

## 現状を、目的に応じた見方で分析する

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

## 自動化の前に、残す仕事を選ぶ

BPR（Business Process Re-engineering）は、業務目的に立ち戻ってプロセスを根本から再設計する考え方です。現在の手順を少し速くすることだけに対象を限りません。一方、ECRSは仕事を見直す四つの問いとして使えます。

- **Eliminate：排除**。誰も使っていない重複台帳を残す必要があるか。ただし、保存義務や内部統制の確認を先に行う。
- **Combine：結合**。受付と後続部門が同じ申請内容を転記していないか。共通の記録へ集約できるか。
- **Rearrange：順序変更**。判断に必須の入力を提出時に確認し、後からの照会を減らせないか。責任の移動も確認する。
- **Simplify：簡素化**。自由記述でなく選択式で目的を満たせる項目はないか。必要な例外まで消さない。

不要な確認をAIで高速化しても、その確認を残す必要性は説明できません。反対に、確認を減らして承認者へ負担を移すだけでも改革とは言えません。廃止可能な仕事は廃止し、残る仕事の方式を選びます。AIエージェントを作らないことも正当な判断です。詳細な問いは[AI化する前に、業務そのものを疑う](/essays/rethink-work-before-ai/)で扱っています。

## To-Be業務を、要求と実現条件に分ける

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

本稿では、**要求定義**を目的、課題、望ましい業務と必要性の明確化、**要件定義**を実現に必要な機能・品質・制約・受入条件への具体化として区別します。例えば「理由を説明できる判断が必要」が要求で、「参照した規程の版と承認理由を記録し、権限者が確認できる」が要件候補です。

現業が要求を持ち、専門家と実現条件を具体化します。応答時間、可用性、権限、連携、復旧の条件は、現業だけで断定せず運用・技術の担当者と確認します。方式への具体化は[要求とシステム方式の設計](/architecture/requirements-to-system-method/)に分けています。

## 人間・AI・システムの役割を選び直す

「申請業務全体をAIへ任せる」では粗すぎます。仕事を、入力確認、規程照合、説明案の作成、承認、記録、例外対応へ分け、選択肢を比較します。

| 選択肢 | 向く条件と、確認する制約 |
| --- | --- |
| 業務の廃止 | 成果物の必要性がなく、法令・契約・統制にも反しない。残るリスクを確認する。 |
| 人間による実行 | 曖昧な利害調整や説明責任を伴う判断。処理能力、ばらつき、引継ぎも設計する。 |
| ルールベース処理 | 必須項目、型、既知の明確な条件。条件変更と例外への対応を管理する。 |
| RPA（Robotic Process Automation） | 既存画面を通じた定型操作。画面変更や実行権限の影響を調べ、API等の代替も比較する。 |
| 生成AIによる支援 | 自由記述の整理や説明案。誤生成を前提に根拠と採否の確認を置く。 |
| AIを組み込んだワークフロー | 決めた経路の一部でAIを使う。分岐、再試行、停止、承認を定義する。 |
| 自律型AIエージェント | 状況に応じた手順やツール選択が必要。権限、探索範囲、上限、観測・評価可能性を確認する。 |

Anthropicの[ワークフローとエージェントの区別](https://www.anthropic.com/research/building-effective-agents)は、事前に定めた経路と、モデルが動的に処理やツールを選ぶ構成の違いを説明しています。本稿でも両者を同一視せず、複雑性を増やす理由を問います。これは一つの設計上の整理であり、統一された製品分類ではありません。

起動が定時かイベントか、手順が固定か動的か、実行できる権限はどこまでかは別の軸です。自動起動だから高い自律性があるとも、複数ツールを使うから承認権限まであるとも言えません。

仮想例では、必須項目確認はルール、自由記述の要点整理と根拠候補の提示はAI、承認は権限者、と分担する候補を置きます。文脈依存性、例外頻度、誤りの影響、可逆性と検証負担を比較し、より簡単な方式で要求を満たせるならそれを選びます。

## 委任する作業と、残る責任を設計する

**デリゲーション**は、目標と条件を定めて作業や一定範囲の判断・実行を委ねることです。AIへ作業を任せても、組織と人間の説明・是正責任がAIへ移るわけではありません。

仮想例では、次の境界を置く設計候補を考えます。

- 参照情報：その申請と、利用者の権限内にある有効な規程だけ。別申請の個人情報へアクセスさせない。
- AIの範囲：要点整理、根拠候補、確認事項の案。承認・却下を確定しない。
- 操作権限：候補欄へ保存できても、正式な承認記録は書き換えない。
- 人間の承認：根拠と例外を確認できる権限者が確定する。承認前に外部送信を行わない。
- 停止条件：規程が見つからない、資料同士が矛盾する、権限外の情報を要求する、試行上限に達する場合。
- フォールバック：AIを停止して手動処理へ引き継ぎ、未確定の候補が正式データと混ざらないようにする。

<figure class="diagram diagram-static editorial-figure">
  <div class="editorial-wide">
    <a class="diagram-light" href="/diagrams/editorial/operational-reform-delegation-wide-light.svg" aria-label="候補の生成と、承認・実行の境界を拡大表示"><img class="diagram-light" src="/diagrams/editorial/operational-reform-delegation-wide-light.svg" alt="権限内の申請と有効規程からAIが候補を作り、人間が根拠と例外を確認して承認し、正式記録へ反映する。根拠不足や例外なら止めて人間へ引き継ぐ。AIが承認を代行しない仮想設計。" width="680" height="360" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/operational-reform-delegation-wide-dark.svg" aria-label="候補の生成と、承認・実行の境界を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/operational-reform-delegation-wide-dark.svg" alt="権限内の申請と有効規程からAIが候補を作り、人間が根拠と例外を確認して承認し、正式記録へ反映する。根拠不足や例外なら止めて人間へ引き継ぐ。AIが承認を代行しない仮想設計。" width="680" height="360" loading="lazy" decoding="async" /></a>
  </div>
  <div class="editorial-narrow">
    <a class="diagram-light" href="/diagrams/editorial/operational-reform-delegation-narrow-light.svg" aria-label="候補の生成と、承認・実行の境界を拡大表示"><img class="diagram-light" src="/diagrams/editorial/operational-reform-delegation-narrow-light.svg" alt="権限内の申請と有効規程からAIが候補を作り、人間が根拠と例外を確認して承認し、正式記録へ反映する。根拠不足や例外なら止めて人間へ引き継ぐ。AIが承認を代行しない仮想設計。" width="280" height="610" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/operational-reform-delegation-narrow-dark.svg" aria-label="候補の生成と、承認・実行の境界を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/operational-reform-delegation-narrow-dark.svg" alt="権限内の申請と有効規程からAIが候補を作り、人間が根拠と例外を確認して承認し、正式記録へ反映する。根拠不足や例外なら止めて人間へ引き継ぐ。AIが承認を代行しない仮想設計。" width="280" height="610" loading="lazy" decoding="async" /></a>
  </div>
</figure>

**HITL**（Human-in-the-Loop）は、必要な時点で人間へ判断・制御を戻す構成です。人を最後に置くだけでは足りません。申請原文、参照規程と版、AIの提案、判断できない点を示し、確認に使える時間と権限を確保します。理由を確認せず押される承認ボタンは、想定した統制として機能しているか再評価が必要です。

再試行による二重処理を防ぐ識別、承認した内容と実行対象の一致、失敗時の再開位置も技術者と詰めます。監査ログには、誰が何を参照・変更・承認したかを追える情報を残し、個人情報を必要以上に記録しない保存・アクセス方針を定めます。詳細な状態と権限の設計は[AI出力の責任境界とHITL](/evaluation-hitl/responsibility-and-hitl/)へ接続します。

## 業務知識を、AIと組織の両方で使える形にする

担当者の「この場合は一度確認する」という暗黙知を、理由、適用条件、反例とともに整理します。ただし、文書化しにくい経験もあり、形式知へ変換した時点で業務をすべて表現できたとはしません。実際の例外と突き合わせて更新することが、ナレッジマネジメントの一部です。

仮想例なら、規程、申請書の記入例、例外の判断記録が候補です。文書には所有者、対象業務、有効期間、版、公開範囲を付け、古い規程が検索される条件を減らします。判断根拠は追跡できても、閲覧権限を越えて共有してはいけません。

<figure class="diagram diagram-static editorial-figure">
  <div class="editorial-wide">
    <a class="diagram-light" href="/diagrams/editorial/operational-reform-knowledge-wide-light.svg" aria-label="業務知識の正本と二つの利用経路を拡大表示"><img class="diagram-light" src="/diagrams/editorial/operational-reform-knowledge-wide-light.svg" alt="版・有効期間・権限を管理する規程と判断記録を、検索を経てAIへ渡す一方、人間も正本と根拠を確認する。例外の評価を人間が記録へ反映する。検索やAIの出力だけを正本にしない。" width="680" height="365" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/operational-reform-knowledge-wide-dark.svg" aria-label="業務知識の正本と二つの利用経路を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/operational-reform-knowledge-wide-dark.svg" alt="版・有効期間・権限を管理する規程と判断記録を、検索を経てAIへ渡す一方、人間も正本と根拠を確認する。例外の評価を人間が記録へ反映する。検索やAIの出力だけを正本にしない。" width="680" height="365" loading="lazy" decoding="async" /></a>
  </div>
  <div class="editorial-narrow">
    <a class="diagram-light" href="/diagrams/editorial/operational-reform-knowledge-narrow-light.svg" aria-label="業務知識の正本と二つの利用経路を拡大表示"><img class="diagram-light" src="/diagrams/editorial/operational-reform-knowledge-narrow-light.svg" alt="版・有効期間・権限を管理する規程と判断記録を、検索を経てAIへ渡す一方、人間も正本と根拠を確認する。例外の評価を人間が記録へ反映する。検索やAIの出力だけを正本にしない。" width="280" height="650" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/operational-reform-knowledge-narrow-dark.svg" aria-label="業務知識の正本と二つの利用経路を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/operational-reform-knowledge-narrow-dark.svg" alt="版・有効期間・権限を管理する規程と判断記録を、検索を経てAIへ渡す一方、人間も正本と根拠を確認する。例外の評価を人間が記録へ反映する。検索やAIの出力だけを正本にしない。" width="280" height="650" loading="lazy" decoding="async" /></a>
  </div>
</figure>

**コンテキストエンジニアリング**は、AIの推論時に渡す指示、関連情報、履歴、ツール情報などを選び、組み立て、更新する設計です。Anthropicの[文脈設計の説明](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)を参照しつつ、本稿では業務条件と情報管理に焦点を置きます。資料を大量に渡すことと、必要な根拠を過不足なく渡すことは異なります。

**RAG**（Retrieval-Augmented Generation：検索拡張生成）は、検索した情報をモデル入力へ加えて生成する方式です。[Microsoftの公式説明](https://learn.microsoft.com/en-us/azure/foundry/concepts/retrieval-augmented-generation?view=foundry-classic)も検索、情報追加、生成の関係を示しています。RAGを使っても、情報の正しさや回答の根拠との一致が保証されるわけではありません。

申請種別ごとの規程が検索されるか、失効した版が混じらないか、条項の分割で条件が欠けないか、権限外の文書が出ないかを確認します。検索品質と生成品質は分けて測定します。ここでいう**AI Ready**は、用途に対して品質、形式、更新、権限、追跡性を整え、実際に利用可能か検証した状態を指す説明上の表現です。

AI向けの検索データだけに知識を閉じ込めず、人間が正本と判断記録へ到達できるようにします。担当者交代時に理由を説明できることと、AIが必要な情報を取り出せることを両立させます。技術の詳細は[モデル性能より先に、参照情報を整える](/knowledge-context/context-before-model-performance/)で扱います。

## 小さく試し、結果から設計へ戻る

本稿の説明用の改革プロセスは、次の流れです。標準化された独自手法として提案するものではありません。

1. 業務目的を確認する。
2. 現状を分析する。
3. 課題と原因の仮説を見つける。
4. 業務そのものの必要性と手順を見直す。
5. To-Be業務を構想する。
6. 人間・AI・システムの役割を設計する。
7. 要求・要件を具体化する。
8. 技術選定と投資判断を行う。
9. 小さな実験で仮説を検証する。
10. 運用、移行、復旧の条件を満たして本運用へ進む。
11. 業務上の成果を評価する。
12. 根拠を蓄積し、次の改善へ戻す。

固定したウォーターフォールではありません。規程の例外を整理できなければ分析へ戻り、運用の負担が大きければ自動化範囲を縮めます。AI不採用や業務廃止も、目的に照らして妥当なら改革の成果です。

**PoC**（Proof of Concept：概念実証）では、仮説の実現可能性を確かめます。仮想例なら、権限を限定した架空の申請と規程を使い、根拠候補を適切に出せるか試します。**MVP**（Minimum Viable Product）は、必要最小限の価値を提供して利用から学ぶ対象であり、技術の動作確認だけとは区別します。**パイロット**は、範囲を限定した実運用に近い試行で、役割、負荷、例外、利用者への影響を確かめます。

これらは名称だけで安全性を決める段階表ではありません。実データを使うなら、試行でも権限・利用許諾・情報管理が必要です。安全性や監査の条件を「試験だから」と省略しません。技術的に動くことを確認したPoCを、本番で効果を確認した実績として扱わないことも重要です。

## 精度・利用・業務成果を分けて評価する

仮想例では、AIが申請内容を正しく要約しても、確認画面が読みにくければ受付担当者の仕事は増えます。利用回数が増えても、承認の手戻りが増えれば目的を達成していません。

<figure class="diagram diagram-static editorial-figure">
  <div class="editorial-wide">
    <a class="diagram-light" href="/diagrams/editorial/operational-reform-evaluation-wide-light.svg" aria-label="出力品質・利用・業務成果を分けるを拡大表示"><img class="diagram-light" src="/diagrams/editorial/operational-reform-evaluation-wide-light.svg" alt="AIの出力品質、現業による利用と確認、業務全体の成果を別々の対象として測定する。目的と導入前の基準に照らして合わせて評価し、次の改善を決める。精度から成果への自動的な因果関係は示さない。" width="680" height="330" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/operational-reform-evaluation-wide-dark.svg" aria-label="出力品質・利用・業務成果を分けるを拡大表示"><img class="diagram-dark" src="/diagrams/editorial/operational-reform-evaluation-wide-dark.svg" alt="AIの出力品質、現業による利用と確認、業務全体の成果を別々の対象として測定する。目的と導入前の基準に照らして合わせて評価し、次の改善を決める。精度から成果への自動的な因果関係は示さない。" width="680" height="330" loading="lazy" decoding="async" /></a>
  </div>
  <div class="editorial-narrow">
    <a class="diagram-light" href="/diagrams/editorial/operational-reform-evaluation-narrow-light.svg" aria-label="出力品質・利用・業務成果を分けるを拡大表示"><img class="diagram-light" src="/diagrams/editorial/operational-reform-evaluation-narrow-light.svg" alt="AIの出力品質、現業による利用と確認、業務全体の成果を別々の対象として測定する。目的と導入前の基準に照らして合わせて評価し、次の改善を決める。精度から成果への自動的な因果関係は示さない。" width="280" height="600" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/operational-reform-evaluation-narrow-dark.svg" aria-label="出力品質・利用・業務成果を分けるを拡大表示"><img class="diagram-dark" src="/diagrams/editorial/operational-reform-evaluation-narrow-dark.svg" alt="AIの出力品質、現業による利用と確認、業務全体の成果を別々の対象として測定する。目的と導入前の基準に照らして合わせて評価し、次の改善を決める。精度から成果への自動的な因果関係は示さない。" width="280" height="600" loading="lazy" decoding="async" /></a>
  </div>
</figure>

**アウトプット**は作成した機能や文書など、活動から直接得られる成果物です。**アウトカム**は、利用者や業務に生じる変化です。システム完成は前者であり、根拠に基づく判断が滞りなく行えるかは後者として確認します。

**KGI**（Key Goal Indicator）を目的達成の指標、**KPI**（Key Performance Indicator）を進捗や状態を捉える指標として用いるなら、両者の関係は仮説として説明します。例えば、期限内に必要な判断が完了した割合を成果の指標候補とし、根拠候補の適合、再照会、修正、例外滞留を経路の確認に使います。KPIが良くなれば必ずKGIも改善するとは扱いません。

| 評価対象 | 仮想例で確かめること |
| --- | --- |
| AIの出力品質 | 要点の欠落、根拠条項との不一致、誤った提案。例外を含む評価データで確認する。 |
| 業務適合と定着 | 担当者が理由を理解し、必要な訂正や停止を行えるか。利用しない理由も確認する。 |
| 時間と手戻り | 操作時間だけでなく確認・補正・照会・待ち時間を測る。作業の分母と測定範囲を固定する。 |
| 関係者への影響 | 申請者の再提出、後続部門の補正、顧客の不利益など、部門外へ負担が移っていないか。 |
| 経済性と継続性 | 便益、維持費、レビュー工数、次の改善を現業が構想できるか。 |

導入前のベースライン、申請の種類と難易度、件数、対象期間、測定方法をそろえます。繁忙期や規程変更など、比較を歪める要因も記録します。[英国政府のサービス指標設計](https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service)も、目的から測定へつなげる考え方を示しています。公共サービス固有の必須指標をそのまま転用するものではありません。

削減工数に単価を掛けた試算と、実際に支出が減ったことを区別します。空いた時間を何に再配分したか、品質が維持されたかまで確認します。モデル変更や規程改訂後も評価を続け、効果が見えなければ方式や対象範囲を戻せるようにします。

## 現業と横断的専門支援を組み合わせる

現業に改革の主体を置いても、全社アーキテクチャや共通データ、法務・セキュリティは部門だけでは完結しません。経営、各現業、専門支援の責任を組み合わせます。

<figure class="diagram diagram-static editorial-figure">
  <div class="editorial-wide">
    <a class="diagram-light" href="/diagrams/editorial/it-investment-boundary-wide-light.svg" aria-label="現業主体と横断的専門支援を拡大表示"><img class="diagram-light" src="/diagrams/editorial/it-investment-boundary-wide-light.svg" alt="経営・IT戦略が投資方針・全社最適・承認を担い、各現業部門が課題・改革構想・要求・成果評価を担う。社内外のFDE、アーキテクト、専門家が補完し、AIは作業を支援する。現業社員だけに全決裁を集中させない説明用組織モデル。" width="680" height="425" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/it-investment-boundary-wide-dark.svg" aria-label="現業主体と横断的専門支援を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/it-investment-boundary-wide-dark.svg" alt="経営・IT戦略が投資方針・全社最適・承認を担い、各現業部門が課題・改革構想・要求・成果評価を担う。社内外のFDE、アーキテクト、専門家が補完し、AIは作業を支援する。現業社員だけに全決裁を集中させない説明用組織モデル。" width="680" height="425" loading="lazy" decoding="async" /></a>
  </div>
  <div class="editorial-narrow">
    <a class="diagram-light" href="/diagrams/editorial/it-investment-boundary-narrow-light.svg" aria-label="現業主体と横断的専門支援を拡大表示"><img class="diagram-light" src="/diagrams/editorial/it-investment-boundary-narrow-light.svg" alt="経営・IT戦略が投資方針・全社最適・承認を担い、各現業部門が課題・改革構想・要求・成果評価を担う。社内外のFDE、アーキテクト、専門家が補完し、AIは作業を支援する。現業社員だけに全決裁を集中させない説明用組織モデル。" width="280" height="565" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/it-investment-boundary-narrow-dark.svg" aria-label="現業主体と横断的専門支援を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/it-investment-boundary-narrow-dark.svg" alt="経営・IT戦略が投資方針・全社最適・承認を担い、各現業部門が課題・改革構想・要求・成果評価を担う。社内外のFDE、アーキテクト、専門家が補完し、AIは作業を支援する。現業社員だけに全決裁を集中させない説明用組織モデル。" width="280" height="565" loading="lazy" decoding="async" /></a>
  </div>
</figure>

現業は課題設定、業務分析、改革構想、要求定義、要件定義への主体的参加、成果評価と継続改善を担います。横断組織は共通基盤、技術選定、品質レビュー、セキュリティ、部門横断の整合と知識移転を補います。経営は目的、投資方針、優先順位とガバナンスを担い、現業担当者だけに全決裁を集中させません。

CoE（Center of Excellence）は、専門知識や実践を集約し、組織へ展開する拠点です。社内外のFDE、アーキテクト、技術専門家とともに、案件を代行するだけでなく、現業が判断できる状態を育てる役割を持てます。

中央集権型は共通基準と専門性を集めやすい一方、依頼集中や現場との距離を管理する必要があります。分散型は現業への適合と判断の速さを得やすい一方、重複投資や基準の不一致が課題になります。ハイブリッド型は共通基盤・最低基準を横断側へ、業務構想と成果評価を現業へ置くなどの組合せですが、責任の曖昧さを防ぐ調整が必要です。これは構造上の特徴の整理で、実証済みの優劣ではありません。

企業規模、共通業務の多さ、情報の機密性、専門性、投資余力で適切な形は変わります。[NIST AI RMF](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/)のガバナンス、状況把握、測定、管理という観点も参照し、特定の組織図を置くだけで統制できたとしないようにします。

## 現業主体にもあるリスクを抑える

業務に詳しい人ほど、現在の手順を当然と考える場合があります。別部門や専門家のレビューで、目的から問い直す余地を作ります。また、申請受付の負担を減らして承認者へ補正を移すような局所最適は、工程全体の評価で検出します。

技術的専門性の不足を自覚しないまま連携・権限を設計することも危険です。AIの説明を理解したことと、実装の安全性を検証できたことは同じではありません。独立したレビューと検証環境を確保します。

判断を一人へ集中させれば属人化と依頼集中が起き得ます。複数人のレビュー、根拠の共有、後任の実践を組み合わせます。さらに、許可なくデータや権限を外部AIへ渡すシャドーAI、契約・法務・セキュリティ上の問題も、現業主体を理由に許容しません。業務分析の権限と、データ提供・システム変更の承認は分けます。

通常業務へ改革活動を単純に上乗せすれば、負担が特定の担当者へ偏ります。経営と管理者は実践時間、案件数、専門家の支援枠を確保し、中止や範囲縮小を申し出られる運用にします。現業の自律性と全社統制は、どちらかをなくす関係ではありません。

## 人材育成と評価制度を、改革の実践へ結び付ける

新しい役割に必要な能力を学ぶ**リスキリング**と、現在の役割の能力を高める**アップスキリング**を、製品研修だけで終えないことが重要です。業務分析、改善構想、委任範囲、評価を、小さな改革案件で実践します。

仮想例なら、担当者が申請の差し戻し理由を分類し、原因の仮説を立て、専門家と代替案を比較します。試行では誤りと例外を記録し、成果を説明して次の案を作ります。これを業務の時間内で行えるよう、管理者が優先順位と支援を調整します。

**チェンジマネジメント**では、新しい画面の説明だけでなく、仕事や責任が変わる理由、影響を受ける人の懸念、移行時の支援、定着後の見直しを扱います。間違いや懸念を報告しても不利益を恐れず話せる心理的安全性と、品質上の説明責任を両立させます。失敗を隠させず、根拠を確かめて改善するためです。

AI利用回数や構築したエージェント数だけで人材を評価しません。目的を説明できるか、不要な仕事を見直したか、リスクに気付いてレビューを求めたか、成果と次の課題を共有できるかを確認します。判断記録と後任育成を評価対象へ含め、個人の成功で終わらせないようにします。定着運用の詳細は[役割・教育・評価を一つの運用にする](/practices/adoption-governance/)へ分けています。

## IT投資戦略との接続

個別システムは業務成果の実現、専門家は不足する専門性の補完、共通基盤は安全で再利用可能な実行環境、人材育成と知識蓄積は次の改革の継続を担います。どれか一つだけで企業の改革能力を説明しないことが重要です。

投資にはTCO（Total Cost of Ownership：総保有コスト）、ROI（Return on Investment：投資利益率）、NPV（Net Present Value：正味現在価値）などの観点を必要に応じて使います。ただし、育成効果を根拠なく金額換算したり、便益を重複計上したりしません。通常業務との調整、レビュー、維持管理、技術の経済的寿命も含めます。

なぜ判断能力を投資対象にするか、その費用評価とNPVの成立条件は、別稿[AI時代のIT投資戦略 ― 企業が蓄積すべきは技術ではなく判断力である](/essays/ai-investment-and-organizational-judgment/)で扱います。本稿は現業が改革を構想する方法を担い、数式や投資論の詳細は繰り返しません。

企業は、システムを導入する費用だけでなく、現業が分析・構想・評価を実践する時間と組織能力へ投資する必要があります。短期の案件完成と、次の改革を自ら進められることを分けて評価します。

## 現業担当者の業務改革チェック

- 業務目的と、誰が使う成果物かを説明できるか。
- 現状を記録に基づいて構造的に把握し、事実と改善仮説を分けたか。
- 不要な業務、重複、順序、複雑さを見直したか。
- 改善後の業務と、現状から変える条件を構想したか。
- AI導入や専門家への依頼そのものが目的になっていないか。
- 人間・ルール・RPA・生成AI・エージェントなど、適切な方式を比較したか。
- 参照情報、判断、実行操作の委任範囲と上限を定義したか。
- 人間の責任、承認、停止、例外、復旧の条件を定義したか。
- 業務知識とデータの品質・更新・権限・追跡性を整えたか。
- 成功条件、導入前の基準、測定範囲と期間を定義したか。
- 申請者、後続部門、全社への影響を確認したか。
- 不足する専門性を認識し、適切なレビューを受けたか。
- 判断根拠を共有し、後任が見直せるようにしたか。
- 次の改善を現業自身が構想できるか。

これは点数で採否を決める一覧ではありません。情報管理などの必須条件を満たさない場合と、効果の仮説を小さく検証する場合を分け、止める条件も明確にします。

## まとめ

AI時代に求められる現業担当者は、単にAIを使いこなす人材ではありません。自らの業務を構造的に理解し、不要な仕事を見直し、人間・AI・システムの役割を設計し、業務上の成果を評価できる人材です。

依頼先をSIerからFDEやAIへ置き換えるだけでは、企業の業務改革能力が向上するとは限りません。必要なのは、現業担当者自身が、何をどのように改善するべきかを考える習慣を形成することです。

すべての担当者が技術専門家になる必要はありません。必要な専門性は社内外の専門家とAIで補完できます。しかし、何を改善し、どの業務を実現し、成果をどう評価するかという判断まで委ね続けるべきではありません。

企業は、人材育成だけでなく、組織構造、責任分担、評価制度、IT投資方針を変える必要があります。現業が構想し、専門家が不足を問い、経営が目的と投資を支え、成果から学び直す。その継続を可能にすることが目標です。

**AI時代の業務改革とは、AIによって既存業務を置き換えることではなく、企業自身が業務を改革し続けられる組織へ変わることです。**

## 参考資料と本稿の位置づけ

- [Open University：The input–process–output model](https://www.open.edu/openlearn/money-business/business-strategy-studies/introduction-operations-management/content-section-2) — 入力・変換・出力の基本的な見方。
- [AHRQ：SIPOC](https://digital.ahrq.gov/health-it-tools-and-resources/evaluation-resources/workflow-assessment-health-it-toolkit/all-workflow-tools/sipoc)／[HTA](https://digital.ahrq.gov/health-it-tools-and-resources/evaluation-resources/workflow-assessment-health-it-toolkit/all-workflow-tools/hierarchical-task-analysis) — 業務境界とタスク・実行計画の整理。
- [Anthropic：Building effective agents](https://www.anthropic.com/research/building-effective-agents) — ワークフローと動的なエージェントの区別。特定企業の設計上の説明として参照。
- [Anthropic：Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) — 推論時に使う情報を選び、維持する考え方。
- [Microsoft：RAG and indexes](https://learn.microsoft.com/en-us/azure/foundry/concepts/retrieval-augmented-generation?view=foundry-classic) — 検索とモデル入力・生成の関係。
- [NIST：AI RMF Core](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/) — ライフサイクルを通じたリスク管理と横断的なガバナンス。
- [GOV.UK：How to set performance metrics for your service](https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service) — 目的・期待する変化と測定の対応。
- [IPA：デジタルスキル標準ver.2.0の改訂説明](https://www.ipa.go.jp/pressrelease/2026/press20260416.html) — ビジネス変革に必要な役割とスキルの整理。

公開資料の確認日：2026年12月6日。一般的な手法を仮想業務へ接続した構成、役割配置と投資に関する提案は本稿の整理と著者の考察です。特定の組織構成の成功、育成効果、削減量を実証するものではありません。
