---
title: "AI導入の前に、業務を再設計せよ ― ECRSによる業務改革"
summary: "IT施策を複数会議へ繰り返し報告する架空例を、業務目的・意思決定権限・ECRSから再設計する。必要な監督や調整を維持し、判断への経路、改善効果の評価、再設計後のAI適用を考える。"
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

AIを使えば、会議資料の作成や議事録の整理を速められます。しかし、その会議では何が決まるのでしょうか。報告した情報は、誰のどの判断に使われるのでしょうか。

同じ内容を複数の会議で報告し、そのたびに資料を作り直しているなら、改善すべきなのは作成速度だけではないかもしれません。私は、報告の目的と判断への経路を確かめ、仕事の流れを設計した後でAIの役割を選びたいと考えています。

## 資料は増えるのに、判断が進まない

ある企業では、IT施策の担当者が、部門の進捗確認、関係部門との調整、IT施策の管理、予算・採否の会議へ報告しているとします。進捗、課題、リスク、予算、対応案は似ていますが、会議ごとに資料の形式が異なります。

追加予算が必要な課題も、まず進捗会議、次にIT管理会議を経由し、決裁できる予算・採否会議まで持ち越されます。担当者は資料作成だけでなく、事前説明、出席、指摘への対応、再作成を繰り返しています。そこでAIによる資料・議事録作成の効率化が提案されました。

**以下は一つの架空企業を用いた説明であり、著者の勤務先や実務経験、実測した成果ではありません。** AIで同じ報告を速く作る前に、各会議が果たす役割を確かめます。

既存の手順を所与とせず、目的からプロセスを見直すのがBPR（Business Process Reengineering：業務改革）の視点です。[GAOの業務改革ガイド](https://www.gao.gov/assets/aimd-10.1.15.pdf)も、組織の目標や顧客の必要性に立ち戻って業務を捉えます。本稿は米国連邦機関向けの決裁制度を転用せず、この視点を事例へ適用します。

<span id="成果物から業務の存在理由をたどる" aria-hidden="true"></span>
<span id="月次報告をなくす前に何を調べるか" aria-hidden="true"></span>
<span id="ai化する前に業務そのものを疑う" aria-hidden="true"></span>
<span id="同じ成果条件で四つの案を比べる" aria-hidden="true"></span>
<span id="その報告書は何のためにあるのか" aria-hidden="true"></span>
<span id="aiで効率化する前に存在理由を問う" aria-hidden="true"></span>
<span id="システムが変わっても仕事は残る" aria-hidden="true"></span>

## 何のための報告か、誰が判断するか

まず、[IPO（Input・Process・Output）](https://www.open.edu/openlearn/money-business/business-strategy-studies/introduction-operations-management/content-section-2)で報告業務を分け、成果物を使う人も確認します。

| 分析対象 | この企業で確かめること |
| --- | --- |
| 入力 | 施策の進捗、課題、リスク、予算、判断を求める事項。その根拠と更新時点。 |
| 処理 | 情報収集、資料作成、事前説明、会議、部門間調整。何が判断を待たせているか。 |
| 出力 | 意思決定、対応方針、関係者間の合意、監督の結果。資料ができたことと分ける。 |
| 利用者 | 意思決定者、業務責任者、関係部門、実行担当者。誰が結果を使って何をするか。 |

この事例では、部門の進捗会議は担当や日程の調整、関係部門の会議は影響と対応の合意、IT管理会議は施策の監督とリスクの把握を担い、追加予算の採否は別の権限者が決めるものとします。決定権限がない会議にも、共有・監督・調整・説明責任という正当な役割があります。

意思決定権限（Decision Rights）は、誰が、どの範囲・条件で決められるかという問題です。規程上の責務と実際の議事録・指摘後の行動を照合し、何を決め、何を監督し、誰と調整する会議なのかを分けます。監督を担うはずでも、実際には資料を受け取り、別会議へ送り直すだけになっていないでしょうか。

役割の整理には、[RACI](https://coe.gsa.gov/2020/09/23/io-update-2.html#play-1-define-the-objectives-roles-and-responsibilities-for-infrastructure-optimization)の実行・説明責任・相談・共有という見方も使えます。ただし、役割表を作るだけで決裁権が変わるわけではありません。実際の権限と承認手続に沿って、報告後に誰が行動するかまで確かめます。

<span id="残す業務は結合再配置簡素化する" aria-hidden="true"></span>
<span id="ecrsで残す仕事を見極める" aria-hidden="true"></span>
<span id="eliminate--まず消せないか" aria-hidden="true"></span>
<span id="eliminateを先に問うが先に実行はしない" aria-hidden="true"></span>
<span id="combine--まとめられないか" aria-hidden="true"></span>
<span id="rearrange--業務の順序や責任を変えられないか" aria-hidden="true"></span>
<span id="simplify--aiを使う前に単純化できないか" aria-hidden="true"></span>
<span id="aiより先にecrsで考える" aria-hidden="true"></span>
<span id="ecrsで不要な業務を見直す" aria-hidden="true"></span>
<span id="ecrsで業務全体を組み直す" aria-hidden="true"></span>

## ECRSを組み合わせ、報告と判断の経路を変える

現在のAs-Isと、目的を満たすTo-Beを分け、ECRSの四原則で案を作ります。[中小企業基盤整備機構の解説](https://digiwith.smrj.go.jp/cocoapp/info/feature/rigle90000001023hvw.php)も、排除、結合、順序や方法の見直し、簡素化を業務改善へ結び付けています。四原則をすべて適用することが目的ではありません。

- **Eliminate（排除）**：意思決定、監督、調整、共有のどれにも寄与していない報告枠や、利用されない資料を廃止候補にします。権限がないという理由だけで会議全体をなくさず、必要な監督や内部統制は残します。
- **Combine（結合）**：同じ進捗を写し直す代わりに、共通の情報源と資料の共通部分を使います。同じ目的の確認工程は集約を検討しますが、独立した監督や職務分離まで統合しません。閲覧権限も維持します。
- **Rearrange（再配置）**：追加予算の課題は、必要な根拠と部門間調整をそろえ、決裁できる権限者へ届けます。重要なリスクは定例日を待たず伝達する経路を定めます。判断に必要な事前調整を単なる遠回りとして省きません。
- **Simplify（簡素化）**：定型進捗は既存の共有資料で非同期に確認し、会議は判断事項、重大な課題、例外を中心にします。更新頻度、必要な項目、参加者、承認経路を目的に合わせます。新しいダッシュボードの開発を前提にせず、共有だけでは理解や確認が成立しない場合は対話を残します。

組合せ後は、一つの情報源に進捗・課題・判断依頼を記録し、定型情報を共有します。監督や調整が必要な案件は、その担当者・会議体が確認します。追加予算のような判断事項は、必要な調整を終えて権限者へ届け、決定・理由・対応者を同じ記録へ戻します。全件をすべての会議に順番に通す方式から、目的に応じて経路を分ける案です。

<figure class="diagram diagram-static editorial-figure">
<div class="editorial-wide">
<a class="diagram-light" href="/diagrams/ai-design-essays/meeting-reporting-redesign-wide-light.svg" aria-label="報告と判断の経路の比較を拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/meeting-reporting-redesign-wide-light.svg" width="680" height="580" alt="架空企業の報告と判断の経路を比較。会議ごとの資料再作成から、共通情報源と定型情報の共有、必要な監督・調整、権限者の判断と結果の記録へ再設計する。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/meeting-reporting-redesign-wide-dark.svg" aria-label="報告と判断の経路の比較を拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/meeting-reporting-redesign-wide-dark.svg" width="680" height="580" alt="架空企業の報告と判断の経路を比較。会議ごとの資料再作成から、共通情報源と定型情報の共有、必要な監督・調整、権限者の判断と結果の記録へ再設計する。" loading="lazy" decoding="async" /></a>
</div>
<div class="editorial-narrow">
<a class="diagram-light" href="/diagrams/ai-design-essays/meeting-reporting-redesign-narrow-light.svg" aria-label="報告と判断の経路の比較を拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/meeting-reporting-redesign-narrow-light.svg" width="280" height="1080" alt="架空企業の報告と判断の経路を比較。会議ごとの資料再作成から、共通情報源と定型情報の共有、必要な監督・調整、権限者の判断と結果の記録へ再設計する。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/meeting-reporting-redesign-narrow-dark.svg" aria-label="報告と判断の経路の比較を拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/meeting-reporting-redesign-narrow-dark.svg" width="280" height="1080" alt="架空企業の報告と判断の経路を比較。会議ごとの資料再作成から、共通情報源と定型情報の共有、必要な監督・調整、権限者の判断と結果の記録へ再設計する。" loading="lazy" decoding="async" /></a>
</div>
<figcaption>追加予算の判断経路を見直す架空の案。会議の削減自体ではなく、必要な役割と判断への接続を設計する。</figcaption>
</figure>

これは会議数を減らす案に限りません。例えばIT管理会議の重複報告枠を廃止しても、リスク監督と是正要求は残します。判断に不要な通過点と、必要な調整・監督を区別して初めて、何を変えるか決められます。

<span id="廃止が後工程への押し付けになっていないか" aria-hidden="true"></span>
<span id="改善の主体と廃止を決める権限を分ける" aria-hidden="true"></span>
<span id="やめる前に困る人と残す責任を確かめる" aria-hidden="true"></span>
<span id="解放した資源の使い道まで決める" aria-hidden="true"></span>
<span id="効率化できる仕事と残すべき仕事は違う" aria-hidden="true"></span>
<span id="必要な仕事に経営資源を振り向ける" aria-hidden="true"></span>

## 組織が変えられる条件と、評価する結果

規程で設置された会議体なら、その目的や権限の変更には所定の承認が必要です。担当者が改善を提案することと、会議体や決裁構造を変える権限を持つことは別です。業務責任者、関係部門、会議体の責任者や決裁権者が、責務、共有先、代替手段、緊急時の経路を確認し、組織の手続に従って決めます。

報告を省くことへの不安には、情報が届かなくなる、監督責任を果たせない、といった理由もあります。必要な情報を誰がいつ確認し、未対応のリスクをどう上げるかを示さなければ、共有資料へ移しただけでは代替になりません。会議をなくした結果、非公式な事前説明や個別調整が増える可能性もあり、組織的な抵抗を非合理と片付けません。

試行では、対象案件の範囲を定め、必要な役割が残るかを確かめます。評価するのは、資料作成・事前説明・出席・再作成の負担と、課題発生から権限者の判断までのリードタイムです。待ち時間も含め、起点と判断完了の定義をそろえます。併せて、必要な情報がそろったか、判断理由を説明できるか、監督・承認・リスク検知が維持されたか、実行部門の手戻りが増えていないかを確認します。

準備工数や判断までの時間が記録されていなければ、予定表、議事録、資料の更新履歴、案件記録、聞取り、作業観察を突き合わせます。予定時間と実際の参加時間は同じではなく、議事録にない事前調整もあります。観察した工数は実測、一部から広げた工数は推定、利用者の負担感や判断の妥当性は根拠を付けた定性的評価として分けます。基準値が不明なら、精密な削減率は出せません。

調査の精度自体を目的にせず、案件の重要性、変更リスク、調査費用に応じて証拠の水準を決めます。会議や資料が減ったことは確認できても、それだけで意思決定の質や業務継続性が向上したとは言えません。重要な情報が届かない、調整が滞るなら範囲を戻し、必要な証拠が不足すれば変更を保留します。得られた余力は課題対応や施策の実行へ再配分し、人件費削減と自動的に同一視しません。

<span id="その後で何を自動化するかを考える" aria-hidden="true"></span>
<span id="aiが向いている仕事既存ソフトウェアが向いている仕事" aria-hidden="true"></span>
<span id="aiはdxの一部でしかない" aria-hidden="true"></span>
<span id="it戦略とは技術を増やすことではなく選択すること" aria-hidden="true"></span>
<span id="何でもai化しない" aria-hidden="true"></span>
<span id="再設計した業務に実現手段を選ぶ" aria-hidden="true"></span>

## 残った仕事に、AIを使う理由はあるか

このTo-Beが定まってから、AIによる情報整理、進捗の要約、判断事項の抽出、資料・議事録の作成支援、過去の対応履歴の検索を検討します。判断の入口が変わらないまま、会議ごとの資料だけ大量に生成しても、問題は残ります。

既存の共有手段や検索で十分なら、それを使います。定型の集計・通知は従来型の自動化、利害調整や採否は必要な権限を持つ人間が担う案と比較します。AIの支援には、原資料との照合、要約の欠落・誤りの訂正、機密情報や閲覧権限の管理という負担もあります。それが便益を上回るなら、AIを使わないことも正式な選択肢です。AIへ意思決定権限を無条件に委ねません。

[IT投資戦略Book](/essays/ai-investment-strategy/)が扱う投資・組織能力の体系に対し、本稿は報告を誰のどの判断や監督へつなぐかという業務設計に焦点を置きます。その業務を支えるソフトウェア資産の採用・維持・代替・廃止は、別の設計判断です。

AIで資料を速く作ることに価値がある場合もあります。しかし、その前に、何のための報告かを問い、不要な作業を排除し、重複を結合し、順序と責務を再配置し、手順を簡素化する。必要な組織機能を保って業務を再設計した結果として、AIを適用する範囲を選びたいと思います。

**AI導入の前に、業務そのものを設計する。**
