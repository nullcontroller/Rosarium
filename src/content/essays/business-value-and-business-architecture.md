---
title: "AI時代のビジネスアーキテクチャ ― 業務価値から企業の仕組みを再設計する"
summary: "AIで作業が速くなっても、業務価値は同じ割合では高まらない。ソフトウェア企業の仮想例を通じ、業務価値から必要な業務能力を定め、プロセス・組織・情報・システムを設計し直す判断を考える。"
layer: publication
publication_format: essay
kind: essay
section: essays
status: published
public: true
primaryCategory: value-design
entry_points: [dx]
tags: [IT戦略, システム企画, 業務設計, 業務改革, 価値創造]
created_at: "2026-12-26"
published_at: "2026-12-26"
last_updated: "2026-12-26"
---

## 作業が速くなっても、業務価値が高まるとは限らない

AIを使い、従来10時間かかっていた実装が1時間で終わったとする。作業時間は大きく減る。しかし、要求の確認や品質評価、利用開始の判断で止まっていれば、顧客が改善を使える日はほとんど変わらないかもしれない。この時間は、作業効率と価値の違いを考えるための仮定である。

もう一つ、先に確かめたいことがある。その実装には、そもそも10時間を投入する価値があったのだろうか。使われない機能を速く作っても、顧客の問題は解決しない。反対に、利用頻度が低い復旧機能でも、必要なときに業務を再開できるなら重要な価値を持つ。

私は、AI時代の業務改革を、個々の作業を速くする取り組みだけで評価すべきではないと考えている。**企業が実現すべき業務価値と、そのために必要な能力を定め、業務・組織・情報・システムを結び直すこと**が重要になる。

業務価値の対象には、外部顧客への提供だけでなく、社内業務の正確性、経営判断の質、品質保証、事業継続、リスク低減も含む。例えば、社内の品質判断に必要な情報が揃うことや、障害時に業務を再開できることも、企業が守り高める価値である。誰にどの結果が必要かを定め、資源とリスクとの関係から評価する。

ソフトウェアの開発・保守や要件定義を基盤とする私が、今後、IT戦略やシステム企画へ専門性を広げるうえで取り組みたいのも、この設計である。技術的に何が作れるかを踏まえながら、企業が何を実現するためにその技術を使うのかまで考えたい。

以下では、法人向けソフトウェアを継続提供する仮想企業を題材とする。この企業は、顧客の業務改善要求を受け、製品を開発・保守し、利用開始とその後の支援を担う。部門ごとに要望、開発、評価、問い合わせの記録が分かれ、AIによる実装支援を進めても、引継ぎと判断待ちが残っていると仮定する。実在企業の分析や導入成果ではなく、設計判断を具体化するための事例である。

## 1. 作業・成果物・結果・価値を分ける

> **成果物の完成は、価値を確かめる途中の段階である。**

この企業で修正プログラムを作り、テスト報告書を提出したとする。それは、仕事をしたことと成果物を作ったことを示す。しかし、顧客の業務が改善されたかは、その先を見なければ分からない。

<figure class="diagram diagram-static editorial-figure" data-value-diagram="outcomes">
<div class="editorial-wide">
<a class="diagram-light" href="/diagrams/editorial/business-value-outcomes-wide-light.svg" aria-label="作業から価値へつながる条件を拡大表示"><img class="diagram-light" src="/diagrams/editorial/business-value-outcomes-wide-light.svg" width="680" height="220" alt="実装・試験、修正プログラム、顧客の利用、業務継続を順に対応させる。品質、導入と利用、目的への寄与という条件を段階ごとに確かめる。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/editorial/business-value-outcomes-wide-dark.svg" aria-label="作業から価値へつながる条件を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/business-value-outcomes-wide-dark.svg" width="680" height="220" alt="実装・試験、修正プログラム、顧客の利用、業務継続を順に対応させる。品質、導入と利用、目的への寄与という条件を段階ごとに確かめる。" loading="lazy" decoding="async" /></a>
</div>
<div class="editorial-narrow">
<a class="diagram-light" href="/diagrams/editorial/business-value-outcomes-narrow-light.svg" aria-label="作業から価値へつながる条件を拡大表示"><img class="diagram-light" src="/diagrams/editorial/business-value-outcomes-narrow-light.svg" width="300" height="432" alt="実装・試験、修正プログラム、顧客の利用、業務継続を順に対応させる。品質、導入と利用、目的への寄与という条件を段階ごとに確かめる。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/editorial/business-value-outcomes-narrow-dark.svg" aria-label="作業から価値へつながる条件を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/business-value-outcomes-narrow-dark.svg" width="300" height="432" alt="実装・試験、修正プログラム、顧客の利用、業務継続を順に対応させる。品質、導入と利用、目的への寄与という条件を段階ごとに確かめる。" loading="lazy" decoding="async" /></a>
</div>
<figcaption>図1　作業から価値へつながる条件。仮想企業の概念図。</figcaption>
</figure>

<table>
<caption>表1　製品改善における作業・成果物・結果・価値</caption>
<thead><tr><th>見る対象</th><th>仮想企業での具体例</th><th>確かめること</th></tr></thead>
<tbody>
<tr><td>作業の遂行</td><td>要求を確認し、コードを書き、試験する</td><td>何を、どの条件で実施したか</td></tr>
<tr><td>成果物（Output）</td><td>修正プログラム、試験結果、利用手順</td><td>必要な内容と品質を備えているか</td></tr>
<tr><td>業務の結果（Outcome）</td><td>顧客が改善を利用し、対象作業を完了できる</td><td>利用者と業務にどのような変化が起きたか</td></tr>
<tr><td>業務価値（Value）</td><td>顧客の業務継続や正確な処理を支え、提供企業も支援を継続できる</td><td>誰のどの目的に寄与し、負担とリスクに見合うか</td></tr>
</tbody>
</table>

本稿でいう業務価値は、業務の結果が顧客・事業・組織の目的へ寄与する意味を、必要な資源とリスクも含めて評価したものである。成果物から結果、結果から価値への関係には、それぞれ成立条件がある。プログラムが完成しても顧客が導入できなければ結果につながらず、利用されても別工程へ負担を移しただけなら、価値の評価を見直す必要がある。

例えば、入力の手間を減らす機能を追加し、顧客がその作業を短くできたとしても、確認担当者が誤入力の訂正に多くの時間を使うなら、入力者だけを測って改善とは判断できない。誰の作業から誰の作業までを評価するかが、結論を左右する。

業務価値は売上や利益だけではない。品質保証、事業継続、法令遵守、内部統制、顧客の信頼、将来の変更へ対応する能力も含む。障害復旧手順は毎日使われなくても、停止した業務を再開するために必要である。利用回数が少ないという理由だけで廃止すれば、企業が守るべき価値を損なう。

また、顧客は早期の利用開始を望み、品質担当は十分な確認を必要とし、事業側は継続提供できる費用を求める。これらをすべて一つの金額へ換算するより、まず守るべき品質・契約・継続性を満たす案を残し、その中で便益、負担、不確実性を比較する方が判断しやすい。

**何が価値かを決めずに効率化すると、現在測りやすい作業量が、企業の目的の代わりになってしまう。** 私は、この目的と指標の入れ替わりを防ぐことが、設計の出発点だと考える。

## 2. 価値から、必要な業務能力を定める

> **提供する価値を先に定め、必要な能力と実行方法を分けて考える。**

仮想企業の提供価値を「機能を納品すること」と置くか、「顧客が必要な改善を安全に利用し、業務を続けられること」と置くかで、設計対象は変わる。後者なら、実装だけでなく、要求の妥当性、利用条件、品質、導入支援、継続保守までがつながっている必要がある。

ここで使いたいのが、**業務能力**（Business Capability）という見方である。企業が目的を実現するために「何をできる必要があるか」を、現在の部門名や実行手順から分けて捉える。例えば「顧客要求管理」「変更影響評価」「品質保証」「利用開始支援」「継続保守」といった能力である。

「開発部がAIでコードを生成する」は担当と手段を含む具体的な実行方法である。一方、「承認した要求に適合する変更を提供できる」は、複数の方法で実現できる能力の説明になる。この違いを置くことで、現行の組織図や採用製品をそのまま将来構造へ持ち込まずに済む。

業務能力と、**バリューストリーム**も分ける。後者は、利害関係者が価値を得るまでを、必要な状態の変化として捉える見方である。仮想企業なら「課題が理解される」「対応方針に合意できる」「利用可能な変更が得られる」「業務で使い続けられる」という段階を考えられる。担当部署の作業順を描く業務プロセス図とは、注目する対象が異なる。

Business Architecture Guildの公開資料は、価値提供の各段階を業務能力が支え、能力の結果が価値へ寄与する関係を整理している。本稿では、この関係を、どの能力の不足が顧客の価値到達を妨げているかを調べるために用いる。[1：業務能力とバリューストリームの関係（同資料§5.2〜5.3）](#reference-guild)

<figure class="diagram diagram-static editorial-figure">
<div class="editorial-wide">
<a class="diagram-light" href="/diagrams/editorial/business-value-map-wide-light.svg" aria-label="価値と業務能力の関係を拡大表示"><img class="diagram-light" src="/diagrams/editorial/business-value-map-wide-light.svg" width="680" height="362" alt="仮想企業の概念図。顧客が課題を解決し改善を継続利用する価値を、課題の理解、方針への合意、変更の利用、継続利用という段階で捉える。要求管理、品質保証、利用開始支援、継続保守が各段階を支え、プロセス、責任、情報、システムへ具体化する。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/editorial/business-value-map-wide-dark.svg" aria-label="価値と業務能力の関係を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/business-value-map-wide-dark.svg" width="680" height="362" alt="仮想企業の概念図。顧客が課題を解決し改善を継続利用する価値を、課題の理解、方針への合意、変更の利用、継続利用という段階で捉える。要求管理、品質保証、利用開始支援、継続保守が各段階を支え、プロセス、責任、情報、システムへ具体化する。" loading="lazy" decoding="async" /></a>
</div>
<div class="editorial-narrow">
<a class="diagram-light" href="/diagrams/editorial/business-value-map-narrow-light.svg" aria-label="価値と業務能力の関係を拡大表示"><img class="diagram-light" src="/diagrams/editorial/business-value-map-narrow-light.svg" width="300" height="562" alt="仮想企業の概念図。顧客が課題を解決し改善を継続利用する価値を四つの段階で捉え、要求管理、品質保証、利用開始支援、継続保守を対応させる。これらを業務プロセス、責任、情報、システムとして実現する。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/editorial/business-value-map-narrow-dark.svg" aria-label="価値と業務能力の関係を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/business-value-map-narrow-dark.svg" width="300" height="562" alt="仮想企業の概念図。顧客が課題を解決し改善を継続利用する価値を四つの段階で捉え、要求管理、品質保証、利用開始支援、継続保守を対応させる。これらを業務プロセス、責任、情報、システムとして実現する。" loading="lazy" decoding="async" /></a>
</div>
<figcaption>図2　価値の到達段階を業務能力で支え、実行する仕組みへ具体化する。仮想企業の概念図。</figcaption>
</figure>

企業の目的と戦略は、対象顧客、提供する価値、優先する能力を選ぶ基準になる。バリューストリームは価値がどこで途切れるかを示し、業務能力は不足している働きを示す。業務プロセスはその実行順序と条件、組織は責任と権限、情報・データは判断材料、ITシステムやAIは実行を支える手段として具体化する。

これらは一対一の階層ではない。品質保証は新機能の提供と既存不具合の修正の両方を支え、製品・版数・顧客環境の情報は要求管理、影響評価、導入支援で共用される。同じ能力を複数部門が担う場合もある。能力名を部署名へ置き換えるだけでは、この横断関係が見えなくなる。

この見方によれば、仮想企業で先に強化したいのは、コード生成能力とは限らない。「利用条件を含む要求に合意する能力」や「変更後の利用を確認する能力」が弱ければ、実装を増やすより、その不足へ資源を配分する判断が成立する。

## 3. 既存業務を、価値と必要な能力から選び直す

> **AIで処理できるかではなく、何を守り実現する仕事かで存廃を判断する。**

必要な能力を定めたら、現在の業務が何を支えているかを確かめる。「昔から続いている」と「今も必要である」を同一視しない。一方、直接売上を生まないから不要とも判断しない。品質の独立評価や復旧訓練は、継続提供を支える仕事である。

私は、既存業務を廃止・維持・高度化・新設の四つから検討する。仮想企業の二重の進捗報告は廃止候補、独立した品質判断は維持、変更影響評価は高度化、顧客が改善を利用できたかの確認は新設候補になる。判定の根拠は、作業の古さやAIでの代替可能性ではなく、必要な能力と価値への寄与である。

<table>
<caption>表2　仮想企業で見直す業務と判断の条件</caption>
<thead><tr><th>候補</th><th>見直す内容</th><th>判断に必要な確認</th></tr></thead>
<tbody>
<tr><td>廃止</td><td>同じ進捗を複数資料へ転記する</td><td>後続部門が必要とする判断材料を共通記録で取得できるか</td></tr>
<tr><td>維持</td><td>変更リスクに応じた独立の品質評価</td><td>誤りの影響と、開発側の確認だけでは不足する理由</td></tr>
<tr><td>高度化</td><td>要求と利用条件から変更影響を評価する</td><td>参照する製品情報と実装・試験結果の対応を追えるか</td></tr>
<tr><td>新設</td><td>利用開始後の対象業務の変化を確認する</td><td>顧客への確認負担と、次の改善判断に使える情報が釣り合うか</td></tr>
</tbody>
</table>

具体的な手順を見直す道具として、ECRSの排除・結合・再配置・簡素化を使える。作業の目的、場所、順序、担当、手段を問い直す考え方は、ILOの『Introduction to Work Study』でも整理されている。[2：作業方法の問い直し（第4版、第8章）](#reference-ilo)

例えば、同じ要求を営業、開発、支援部門が別々に転記する仕事をまとめる。変更後の条件を導入直前に尋ねる手順を、要求の合意時へ移す。記載が曖昧な入力項目を整理し、必要な情報だけを取得する。ここで必要なのは新しいAIではなく、記録の共通化や手順変更かもしれない。

ただし、二つの確認には異なる責任がある場合もある。要求を理解したかの確認と、安全に提供できるかの承認を、同じ情報を見ているという理由だけで統合してはいけない。仕事を減らす前に、何を守るための工程か、その目的を別の方法でも満たせるかを調べる。

ECRSは、選んだ業務の実施方法を改善するために使う。どの顧客に何を提供する企業であるか、将来どの能力を備えるかという判断まで、四つの問いだけから導けるわけではない。価値と能力を先に考えることで、今ある仕事を上手に処理することから、必要な仕事を選ぶことへ分析を広げられる。

## 4. 部門の生産性から、価値提供を制約する構造へ

> **一工程の高速化だけでなく、顧客の利用までの待ち・手戻り・判断権限を見る。**

仮想企業でAIによる実装が速くなると、評価を待つ変更が増える可能性がある。評価担当がすべてを処理できなければ、未完了の仕事が積み上がる。実装済み件数は増えても、利用可能な改善の提供量は増えない。要求が曖昧なまま実装へ進めば、今度は手戻りが制約になる。

見るべきなのは、最も作業時間が長い工程だけではない。要求受付から顧客の利用までについて、処理能力、待ち、差し戻し、同時に抱える案件、優先順位を確認する。制約がどこへ移ったかを確かめずに前工程だけを加速すると、後工程の判断負担を増やし得る。

<figure class="diagram diagram-static editorial-figure" data-value-diagram="constraints">
<div class="editorial-wide">
<a class="diagram-light" href="/diagrams/editorial/business-value-constraints-wide-light.svg" aria-label="実装の高速化だけでは、待ちが後工程へ移るを拡大表示"><img class="diagram-light" src="/diagrams/editorial/business-value-constraints-wide-light.svg" width="680" height="280" alt="実装が制約の状態と、実装だけを高速化して評価待ちへ移る状態を比較する。点は待ちの存在を示す記号。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/editorial/business-value-constraints-wide-dark.svg" aria-label="実装の高速化だけでは、待ちが後工程へ移るを拡大表示"><img class="diagram-dark" src="/diagrams/editorial/business-value-constraints-wide-dark.svg" width="680" height="280" alt="実装が制約の状態と、実装だけを高速化して評価待ちへ移る状態を比較する。点は待ちの存在を示す記号。" loading="lazy" decoding="async" /></a>
</div>
<div class="editorial-narrow">
<a class="diagram-light" href="/diagrams/editorial/business-value-constraints-narrow-light.svg" aria-label="実装の高速化だけでは、待ちが後工程へ移るを拡大表示"><img class="diagram-light" src="/diagrams/editorial/business-value-constraints-narrow-light.svg" width="300" height="390" alt="実装が制約の状態と、実装だけを高速化して評価待ちへ移る状態を比較する。点は待ちの存在を示す記号。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/editorial/business-value-constraints-narrow-dark.svg" aria-label="実装の高速化だけでは、待ちが後工程へ移るを拡大表示"><img class="diagram-dark" src="/diagrams/editorial/business-value-constraints-narrow-dark.svg" width="300" height="390" alt="実装が制約の状態と、実装だけを高速化して評価待ちへ移る状態を比較する。点は待ちの存在を示す記号。" loading="lazy" decoding="async" /></a>
</div>
<figcaption>図3　実装の高速化だけでは、待ちが後工程へ移る。仮想企業の概念図。</figcaption>
</figure>

### 引継ぎ情報と意思決定権限をつなぐ

この企業では、営業は顧客への約束を把握し、開発は技術的影響を判断し、品質担当は提供リスクを評価し、支援部門は顧客の利用環境を知っているとする。それぞれの情報を集めても、優先順位を変更する人、提供条件を決める人、例外を承認する人が曖昧なら、判断は止まる。

私は、すべての判断を一つの会議へ集めるより、通常案件を進める条件と、部門をまたぐ調整へ戻す条件を定める方がよいと考える。合意済みの範囲を満たす変更は既定の責任者が進め、顧客との約束や品質条件を変える場合には、その権限を持つ関係者で判断する。判断材料と権限を同時に設計する必要がある。

共通記録も、単に全員が閲覧できる台帳では足りない。要求の目的、対象製品と利用条件、受入条件、評価結果、顧客への提供状態を関連付ける。必要な人が、権限内で現在の判断に必要な情報を得られることを要求とする。部署ごとの資料をAIで要約するだけでは、どれが有効な合意かという問題は残る。

### 指標と既存の統制が守るものを調べる

開発部門が実装完了件数だけで評価されれば、後工程で使えない変更でも実装完了へ進める誘因が生まれる。支援部門が問い合わせの即時終了だけを求められれば、継続している顧客課題が見えなくなることもある。部門指標は業務管理に使いつつ、顧客が改善を利用できるまでの結果と併せて評価したい。

一方、品質確認や提供日の調整を単なる抵抗として扱うのも誤りである。顧客の繁忙期を避ける、障害時の復旧要員を確保する、契約上必要な記録を残す、といった合理性がある。速く提供する価値と、安定して使える価値の両方を分析する。

Brynjolfsson、Rock、Syversonの研究は、AIのような汎用技術と補完的な無形投資、そして測定される生産性の関係を論じている。[3：The Productivity J-Curve（2021）](#reference-aea) 私はこの論点を、技術導入と同時に、情報整備、業務変更、学習へ使う資源も評価する根拠の一つと捉える。組織を変えれば必ず成功するという保証ではなく、技術の費用だけでは導入判断が完結しないという示唆である。

## 5. 業務価値を起点にTo-Beを設計する

> **価値・能力・現状の差を、業務・責任・要求・移行の設計へつなぐ。**

To-Beは、望ましい将来の業務・組織・システムの姿である。私なら、仮想企業について、最初から「AI開発基盤を構築する」と決めず、次の判断をつなぐ。情報が足りない場合は、必要な確認へ戻りながら具体化する。

<figure class="diagram diagram-static editorial-figure" data-value-diagram="design">
<div class="editorial-wide">
<a class="diagram-light" href="/diagrams/editorial/business-value-design-wide-light.svg" aria-label="価値から要求・移行・評価へ、判断を具体化するを拡大表示"><img class="diagram-light" src="/diagrams/editorial/business-value-design-wide-light.svg" width="680" height="245" alt="価値と能力、現状との差、業務と責任、要求と移行、評価と改善の順に設計する。不足や条件の変化に応じて判断を見直す。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/editorial/business-value-design-wide-dark.svg" aria-label="価値から要求・移行・評価へ、判断を具体化するを拡大表示"><img class="diagram-dark" src="/diagrams/editorial/business-value-design-wide-dark.svg" width="680" height="245" alt="価値と能力、現状との差、業務と責任、要求と移行、評価と改善の順に設計する。不足や条件の変化に応じて判断を見直す。" loading="lazy" decoding="async" /></a>
</div>
<div class="editorial-narrow">
<a class="diagram-light" href="/diagrams/editorial/business-value-design-narrow-light.svg" aria-label="価値から要求・移行・評価へ、判断を具体化するを拡大表示"><img class="diagram-light" src="/diagrams/editorial/business-value-design-narrow-light.svg" width="300" height="484" alt="価値と能力、現状との差、業務と責任、要求と移行、評価と改善の順に設計する。不足や条件の変化に応じて判断を見直す。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/editorial/business-value-design-narrow-dark.svg" aria-label="価値から要求・移行・評価へ、判断を具体化するを拡大表示"><img class="diagram-dark" src="/diagrams/editorial/business-value-design-narrow-dark.svg" width="300" height="484" alt="価値と能力、現状との差、業務と責任、要求と移行、評価と改善の順に設計する。不足や条件の変化に応じて判断を見直す。" loading="lazy" decoding="async" /></a>
</div>
<figcaption>図4　価値から要求・移行・評価へ、判断を具体化する。仮想企業の概念図。</figcaption>
</figure>

### 価値・能力・現状の差を明らかにする

まず、顧客と事業責任者が期待する結果、守るべき品質、利用条件、投入できる資源を整理する。顧客がすぐに利用したいのか、特定時期まで安定稼働を優先するのかによって、同じ変更の提供方法も異なる。目的が一致していないなら、その相違を関係者が判断できる形にする。

次に、必要な業務能力を定め、現状の実行方法を調べる。顧客要求管理はできていても利用環境の情報が別部門に閉じているのか、品質評価は十分でも優先順位の変更が伝わらないのかを区別する。能力が存在することと、その能力を必要な品質・規模・時間で発揮できることも分ける。

差が分かったら、業務の廃止・維持・高度化・新設を選ぶ。全社共通の能力を新設するほどの問題か、特定製品の受渡し条件を変えれば解決するかも比較する。全体の関係を調べることと、全体を一度に変更することは別である。

### プロセス・責任・情報を先に具体化する

仮想企業の改善案では、要求の合意時に顧客目的、対象条件、受入条件を対応付ける。開発と品質担当は、その合意を参照して変更と評価を行い、支援部門が利用開始の準備と結果を確かめる。工程ごとの成果物には、次の担当者が判断するために必要な情報を持たせる。

責任者は、要求の優先順位、品質上の採否、利用開始の調整という判断ごとに定める。共通の価値提供全体を見る責任も割り当てるが、権限を持たない調整役へ全責任を集中させない。組織再編を行わず、既存責任者の合意と運用変更で成立するなら、その方法を比較に残す。

<figure class="diagram diagram-static editorial-figure">
<div class="editorial-wide">
<a class="diagram-light" href="/diagrams/editorial/business-value-redesign-wide-light.svg" aria-label="業務構造の現状と改善案を拡大表示"><img class="diagram-light" src="/diagrams/editorial/business-value-redesign-wide-light.svg" width="680" height="342" alt="仮想企業の比較図。現状は部門別の要求、実装、評価、支援の記録が分かれ引継ぎ時に再確認する。改善案は顧客目的と受入条件を関連付けた共通記録を各工程が参照し、利用結果を次の要求判断へ戻す。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/editorial/business-value-redesign-wide-dark.svg" aria-label="業務構造の現状と改善案を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/business-value-redesign-wide-dark.svg" width="680" height="342" alt="仮想企業の比較図。現状は部門別の要求、実装、評価、支援の記録が分かれ引継ぎ時に再確認する。改善案は顧客目的と受入条件を関連付けた共通記録を各工程が参照し、利用結果を次の要求判断へ戻す。" loading="lazy" decoding="async" /></a>
</div>
<div class="editorial-narrow">
<a class="diagram-light" href="/diagrams/editorial/business-value-redesign-narrow-light.svg" aria-label="業務構造の現状と改善案を拡大表示"><img class="diagram-light" src="/diagrams/editorial/business-value-redesign-narrow-light.svg" width="300" height="502" alt="仮想企業の比較図。現状の部門別記録と引継ぎ時の再確認に対し、改善案は顧客目的と受入条件を関連付け、要求、実装、評価、支援が共通記録を参照する。利用結果を次の要求判断へ戻す。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/editorial/business-value-redesign-narrow-dark.svg" aria-label="業務構造の現状と改善案を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/business-value-redesign-narrow-dark.svg" width="300" height="502" alt="仮想企業の比較図。現状の部門別記録と引継ぎ時の再確認に対し、改善案は顧客目的と受入条件を関連付け、要求、実装、評価、支援が共通記録を参照する。利用結果を次の要求判断へ戻す。" loading="lazy" decoding="async" /></a>
</div>
<figcaption>図5　部門別の作業記録から、価値提供に必要な判断材料を共有する構造へ。仮想企業の設計案。</figcaption>
</figure>

### 人間・AI・既存システムを選び、要求へ落とす

この案では、AIは要望の整理、関連する仕様や試験項目の候補提示、実装の支援に使える。確定した版の参照、権限管理、正式な状態更新は既存システムが担い、要求の採否、品質上の提供判断、顧客との調整は担当する人が行う。AIを使う範囲は、候補の有用性と確認負担を比較して選ぶ。

<table>
<caption>表3　仮想企業の改善案における責任分担</caption>
<thead><tr><th>担い手</th><th>担う処理・判断</th><th>次へ渡す情報</th></tr></thead>
<tbody>
<tr><td>人間</td><td>要求の採否、品質上の提供判断、顧客との調整</td><td>承認した要求・受入条件・提供条件</td></tr>
<tr><td>AI</td><td>要望の整理、仕様・試験項目の候補提示、実装支援</td><td>根拠と確認対象を伴う候補</td></tr>
<tr><td>既存システム</td><td>確定版の参照、権限管理、正式な状態更新</td><td>要求・版・試験結果・提供状態の対応</td></tr>
</tbody>
</table>

例えば、要求と試験結果を対応付けられない原因が識別子の不統一なら、先に既存台帳の項目と連携を整える。AIによる推測で対応を補うより、必要な関係を確実に記録する方が目的に適する。反対に、自由記述の要望から確認すべき論点を探す仕事には、根拠を示すAI支援を試す余地がある。

システム要求は、こうした業務上の判断から定める。「AIが高精度に答える」だけではなく、例えば「対象要求に対する受入条件、承認した版、試験結果、提供先の利用条件を追跡できる」と具体化する。利用者、必要な情報、許される操作、例外時の担当と、性能・可用性・復旧の条件を詰める。要求の優先順位と技術方式を往復して、維持できる範囲へ絞る。

IPAのデジタルスキル標準も、目的を定め、事業構造やプロセスを設計し、戦略を行動へつなぐ役割を示している。[4：デジタルスキル標準ver.2.0「ビジネスアーキテクト」](#reference-ipa) 私が重視するのは、この接続を、必要な能力、業務条件、システム要求を対応付ける設計判断として具体化することである。

### 移行と価値の確認までを設計する

改善案には、導入・教育・記録の整理・既存業務との併行実施の負担を含める。共通記録を使い始めても旧資料の作成をすべて続ければ、移行中は仕事が増える。どの条件が満たされれば旧手順を止めるか、誰が判断するかを決める。

仮想企業なら、一つの製品と変更種別を選んで、要求から利用確認までを限定して試す。既存の品質条件を満たし、次の担当者が必要な情報を得られることを確認してから範囲を広げる。記録の対応が失われる、判断負担が維持できない、顧客影響が許容範囲を超える場合には切替を止め、従来手順へ戻せるようにする。技術的な試作の成功と、業務として継続できることの両方を確かめたい。

## 6. 何が良くなったかを、企業の目的に照らして評価する

> **生成量より、利用結果・品質・継続負担を調べ、次の判断へ戻す。**

仮想企業で測りたいのは、AI導入件数や生成コード量だけではない。顧客が必要な改善を使えるまでの期間、対象業務を完了できること、提供後の不具合、支援と保守の負担を組み合わせて評価する。AIの利用状況は、方式が定着したか、想定外の使われ方がないかを調べる途中の情報になる。

<table>
<caption>表4　価値・評価材料・判断を対応付ける</caption>
<thead><tr><th>実現したい価値</th><th>評価に使う材料</th><th>結果を受けて変える判断</th></tr></thead>
<tbody>
<tr><td>必要な改善を利用できる</td><td>要求の合意から利用開始までの期間、顧客による対象業務の完了確認</td><td>提供の優先順位、要求の範囲、導入支援</td></tr>
<tr><td>安定して業務を続けられる</td><td>重大度別の不具合、復旧確認、顧客への影響</td><td>提供条件、回帰評価、復旧手順</td></tr>
<tr><td>説明可能な品質判断ができる</td><td>要求・試験結果・承認の対応、判断待ちと差し戻しの理由</td><td>情報の不足、判断権限、確認方法</td></tr>
<tr><td>継続して改善できる</td><td>開発から保守までの負担、専門性の確保、変更時の再利用可能性</td><td>実装範囲、共通化、体制と資源配分</td></tr>
</tbody>
</table>

評価範囲は、作業の開始から成果物の生成までで切らず、顧客が使える状態と継続提供までを目的に応じて含める。工数と経過時間、成果物の品質と利用結果を分ける。案件の難易度、製品、対象顧客、時期が異なる場合には、その違いを確認して比較する。

<figure class="diagram diagram-static editorial-figure" data-value-diagram="learning">
<div class="editorial-wide">
<a class="diagram-light" href="/diagrams/editorial/business-value-learning-wide-light.svg" aria-label="観測した根拠から、設計と資源配分を見直すを拡大表示"><img class="diagram-light" src="/diagrams/editorial/business-value-learning-wide-light.svg" width="680" height="285" alt="価値と守る条件を定め、限定した試行を観測し、便益・負担・リスクを評価する。範囲、責任、資源配分を見直して次の試行へつなぐ。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/editorial/business-value-learning-wide-dark.svg" aria-label="観測した根拠から、設計と資源配分を見直すを拡大表示"><img class="diagram-dark" src="/diagrams/editorial/business-value-learning-wide-dark.svg" width="680" height="285" alt="価値と守る条件を定め、限定した試行を観測し、便益・負担・リスクを評価する。範囲、責任、資源配分を見直して次の試行へつなぐ。" loading="lazy" decoding="async" /></a>
</div>
<div class="editorial-narrow">
<a class="diagram-light" href="/diagrams/editorial/business-value-learning-narrow-light.svg" aria-label="観測した根拠から、設計と資源配分を見直すを拡大表示"><img class="diagram-light" src="/diagrams/editorial/business-value-learning-narrow-light.svg" width="300" height="338" alt="価値と守る条件を定め、限定した試行を観測し、便益・負担・リスクを評価する。範囲、責任、資源配分を見直して次の試行へつなぐ。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/editorial/business-value-learning-narrow-dark.svg" aria-label="観測した根拠から、設計と資源配分を見直すを拡大表示"><img class="diagram-dark" src="/diagrams/editorial/business-value-learning-narrow-dark.svg" width="300" height="338" alt="価値と守る条件を定め、限定した試行を観測し、便益・負担・リスクを評価する。範囲、責任、資源配分を見直して次の試行へつなぐ。" loading="lazy" decoding="async" /></a>
</div>
<figcaption>図6　観測した根拠から、設計と資源配分を見直す。仮想企業の概念図。</figcaption>
</figure>

### 記録がなければ、小さく根拠を作る

古いシステムや部門間業務では、待ち時間のログがなく、導入前の基準値を取れない場合もある。私は、そこで架空の基準値を置くより、何が分かれば次の判断を変えられるかを先に決めるべきだと考える。

仮想企業なら、一定期間の対象案件だけ、受付・合意・評価完了・利用開始の時点と、差し戻し理由を記録する。記録できない工程は、案件票、会議記録、担当者と顧客への確認を突き合わせる。記憶に基づく説明には偏りがあるため、確定した日時と推定を分ける。全面的な計測基盤の開発より、その判断に必要な観測を優先する。

比較対象を確保できない、複数の改善を同時に実施して効果を分離できない場合は、「AIによって改善した」と一因に帰属させない。変更前後の観測、実施した施策、別の原因候補を併記し、施策全体の継続可否を判断する。費用を見積もる場合も、条件ごとの範囲を置き、その幅で採否が変わるなら追加調査を行う。

### 測りやすさだけで価値を選ばない

顧客の安心や将来の変更能力を、一度の調査で単一の値へ表すのは難しい。問い合わせの再発、復旧演習、判断理由の追跡、利用者の具体的な説明などを組み合わせ、価値を支える状態を確認する。満足度の数値だけで業務継続性を保証したり、事故がなかったことだけでリスク低減効果を確定したりはできない。

測定できない価値をゼロとする必要も、重要だから必ず投資すべきとする必要もない。何を守るための活動か、失った場合の影響、代替手段、確認できる根拠、残る不確実性を示して判断する。情報不足の影響が大きければ、限定した試行、既存方式の維持、判断の延期を選べる。

指標は判断に使い、結果から設計へ戻す。利用開始までの期間が短くなっても障害が増えれば提供条件を見直す。支援側へ確認が集中すれば、要求の取得条件や責任配分へ戻る。評価と設計をつなぐことで、測定のための測定を避けられる。

## 7. 全体を考え、変更する範囲は選ぶ

> **前後の関係は広く調べ、変更は価値とリスクに見合う範囲に絞る。**

局所的な効率化だけでも価値は生まれる。品質と受渡し条件が既に整っており、ある作業の処理能力が制約なら、その作業を速くするだけで顧客の待ちを減らせる。私は、すべての改善に全社再設計が必要だとは考えない。前後工程と守る価値を確認し、その範囲で目的を満たせるなら、変更を広げない判断が合理的である。

一方、部門をまたぐ判断や情報の不足が原因なら、作業の自動化だけで解決しようとせず、その構造まで扱う。ただし、全社的な再設計には調整費用、教育、移行負担、稼働中の業務への影響がある。期待する価値が小さく、変更リスクが大きい場合は、既存構造を維持する方がよいこともある。

目的が曖昧なら、精緻な能力マップを先に完成させても判断は進まない。顧客、事業側、現場が重視する結果を具体的な案件で確認し、対立点を明らかにする。価値が競合するなら、必須条件と比較可能な選択肢を分け、権限を持つ責任者が優先順位と許容リスクを決める。その合意も、環境が変われば見直す。

また、業務能力と依存関係を完全に把握できるとは限らない。まず変更対象に関係する範囲を調べ、例外や隠れた依存が見つかるたびに修正する。分析へ費用をかけ続けても判断が変わらないなら、調査を終える条件を置く。全体を考えることを、すべての情報を集め終わるまで着手できない理由にしてはいけない。

AIの利用によって、根拠確認、アクセス制御、回帰評価、監視、モデル更新への対応が増えることもある。新しい能力の便益がその負担に見合わなければ、AIを使わない案や実施範囲の縮小を選ぶ。技術的な能力向上は選択肢を増やすが、採用の結論までは決めない。

**全体の関係を理解したうえで、価値に必要な範囲だけを変える。** これが、構造設計と現実の変更可能性を両立させる姿勢だと考える。

## 価値を生む仕組みを、設計の対象にする

仮想企業の例で問い直したのは、実装を速くする方法だけではなかった。顧客が改善を利用できるという価値を起点に、必要な能力を定め、要求、品質判断、利用開始、保守をつなぎ、記録と権限、評価方法を設計した。その結果として、新しいAIを使う部分、既存システムへ残す部分、手順を変える部分、廃止する仕事が分かれる。

私が目指したいのは、このように業務の目的と技術の成立条件を往復できる設計者である。ソフトウェアを作り、保守し、品質を確認する専門性を基盤に、必要な業務能力、部門間の関係、情報、システム化範囲へ問いを広げたい。

AIは企業が利用できる能力を変える。その能力で何を実現し、何を守り、どこへ資源を配分するかは、企業が判断する。業務改革を個別作業の効率化に閉じず、**企業が価値を生み出し続ける仕組みの設計**として考えることが、私のビジネスアーキテクチャへの問題意識である。

## 参考文献・出典

<ol>
<li id="reference-guild"><a href="https://cdn.ymaws.com/www.businessarchitectureguild.org/resource/resmgr/public_resources/Business_Architecture_Metamo.pdf#page=14">Business Architecture Guild『The Business Architecture Metamodel Guide』（2020年8月）、§5.2〜5.3。</a></li>
<li id="reference-ilo"><a href="https://www.ilo.org/publications/introduction-work-study-4th-revised-edition">ILO『Introduction to Work Study』第4版（1992年）、第8章・印刷頁96。</a></li>
<li id="reference-aea"><a href="https://www.aeaweb.org/articles?id=10.1257/mac.20180386">Brynjolfsson, Rock & Syverson, “The Productivity J-Curve: How Intangibles Complement General Purpose Technologies”（2021年）。</a></li>
<li id="reference-ipa"><a href="https://www.ipa.go.jp/jinzai/skill-standard/dss/rcu1hd000000j76k-att/dss_ver2.0.pdf#page=77">IPA『デジタルスキル標準』ver.2.0（2026年4月）、ビジネスアーキテクト。</a></li>
</ol>

## 関連する論考

- [AI時代のIT投資戦略](/essays/ai-investment-and-organizational-judgment/)：改革を続ける判断能力を、どこへ蓄積するか。
- [AIの進化を、組織の業務能力へつなげる](/essays/ai-capability-and-organization/)：技術の能力を活用できる組織の条件。
- [AIで生まれた時間を、何へ配分するか](/essays/from-ai-efficiency-to-value/)：効率化後の余力を何へ配分するか。
- [AIで作れる時代に、保守できる範囲を設計する](/essays/it-strategy-and-not-building/)：価値と維持責任からシステム化範囲を選ぶ判断。
