---
summary: "対象製品・版数・利用環境を節単位で管理し、適合する情報を検索する条件と自動回答を許可する条件を分けます。採用しなかった停止方式と理由も示します。"
layer: publication
title: "08. 節単位のメタデータで検索対象と回答許可を制御する"
kind: case
section: cases
status: published
created_at: "2026-09-28"
last_updated: "2026-12-13"
entry_points: [ai, dx]
primaryCategory: business-transformation
secondaryCategories: [system-transformation]
tags: [Fail Safe, HITL, 責任境界, AI Governance]
published_at: "2026-09-28"
source:
  type: repository
  url: https://github.com/nullcontroller/Rosarium
series: customer-support-ai-dx
series_title: 生成AI / RAGによる顧客サポートDX
order: 8
---

第1回PoCの原因分析を受け、製品・版数・利用環境に適合する情報へ検索対象を限定する方式を具体化しました。本章では、適用条件を管理する粒度と、回答を許可・停止する条件を区別します。メタデータが初期PoC前から整備されていたという説明にはしません。


<a id="aiの自信度だけで回答を決めない" aria-hidden="true"></a>
<a id="confidence-scoreを単独の責任者にしない" aria-hidden="true"></a>
<a id="fail-safeとしてのhitl" aria-hidden="true"></a>
<a id="停止判定をシステム条件へ落とす" aria-hidden="true"></a>
<a id="回答できそうかではなく回答してよいか" aria-hidden="true"></a>
<a id="回答許可条件を明確にする" aria-hidden="true"></a>
<a id="安全のために必要な場面で人間へ戻す" aria-hidden="true"></a>
<a id="改善後の全体構成" aria-hidden="true"></a>
<a id="検索対象の適格性と自動回答の許可を分ける" aria-hidden="true"></a>

一冊のマニュアルには、異なる接続方法や版数向けの説明が含まれます。文書全体へ同じ条件を付けるだけでは、問い合わせに使えない節まで検索へ入るおそれがあります。そこで、原本文書の情報と、節ごとに使える条件を分けて管理します。

<a id="summary-文書と節の適用条件を管理し生成aiのメタデータ候補を担当者がレビュー修正承認する方式を設計検索対象の適格性と回答許可を分けますlayer-publicationtitle-09-メタデータ管理方式の設計kind-casesection-casesstatus-publishedcreated_at-2026-09-28last_updated-2026-11-25entry_points-ai-dxprimarycategory-business-transformationsecondarycategories-system-transformationtags-fail-safe-hitl-責任境界-ai-governancepublished_at-2026-09-28sourcetype-repositoryurl-httpsgithubcomnullcontrollerrosariumseries-customer-support-ai-dxseries_title-生成ai--ragによる顧客サポートdxorder-9" aria-hidden="true"></a>

<figure class="diagram diagram-static" aria-labelledby="qa-retrieval-change-caption"><a href="/diagrams/support-explanation/retrieval-change-wide-light.svg" aria-label="初期の意味検索と、対象条件を扱う改善方式の違いを拡大表示"><img src="/diagrams/support-explanation/retrieval-change-wide-light.svg" width="640" height="320" alt="初期の意味検索と、対象条件を扱う改善方式の違い。第1回PoCの後に、製品・版数・利用環境による検索対象制御を追加した関係を示します。メタデータが最初から完成していたという意味ではありません。" loading="lazy" decoding="async" /></a><figcaption id="qa-retrieval-change-caption"><strong>初期の意味検索と、対象条件を扱う改善方式の違い</strong><p>第1回PoCの後に、製品・版数・利用環境による検索対象制御を追加した関係を示します。メタデータが最初から完成していたという意味ではありません。</p></figcaption></figure>

## 文書全体の情報と、節ごとの適用条件を分ける

文書全体が同じ条件へ適用できるとは限りません。原本ID・原本の版・出典・公開範囲は文書単位で管理し、対象製品・版数・利用環境が節によって異なる場合は、その節や検索用の分割単位に適用範囲を持たせる設計です。

| 管理単位 | 管理する情報 | 避けたい誤り |
| --- | --- | --- |
| 原本文書 | 原本ID、版、出典、公開範囲 | 旧版や出典不明の資料を有効な根拠として扱う |
| 節・検索用の分割単位 | 対象製品、対応版数、利用環境、原本との対応 | 文書全体の属性を一律に継承し、適用範囲を広げる |
| 回答項目 | 自動回答の可否、回答の適用条件、専門判断の必要性 | 適合する文書があるだけで自動回答を許可する |

版数は対応範囲や例外も表現する必要があります。条件が不明な節を全製品向けと解釈せず、確認まで検索対象から保留する設計とします。本文と属性が食い違えば、属性があるだけでは検索品質を維持できません。

<a id="091-文書単位と節単位を分ける" aria-hidden="true"></a>

## 検索に使える文書か、回答してよい案件かを分ける

| 判定 | 確認すること | 条件を満たさない場合 |
| --- | --- | --- |
| 判定A：検索対象の適格性 | 対象機種・利用環境・対応版数に適用できる文書か | 不足条件を追加質問し、解消しなければ停止する |
| 判定B：自動回答の許可 | 回答項目が自動回答可能で、適用条件を満たし、専門判断を必要としないか | CS部へ調査結果を渡す |

回答項目の条件はCS部と協議して定めます。未承認、条件不明、競合する許可は自動回答不可とする設計です。個別の資料の適用可否や回答内容に人間の判断が必要ならCS部へ振り分けます。回答許可と停止条件を強化することは、検索適合率の改善とは別の設計です。

**AIの自己評価と、検索結果の類似度は異なる情報です。スコアの高さだけでは、回答の正しさや自動回答の許可を保証できません。** 機種・環境・版数と、回答項目の許可・適用条件を確認し、条件を満たさなければCS部が専門調査と判断を引き継ぎます。

<div data-support-dx-diagram></div>

<a id="094-検索対象の適格性と回答許可判定を分ける" aria-hidden="true"></a>

## 停止理由と引継ぎ情報を保持する

停止条件には、根拠不足、対象の特定不能、専門判断、高影響な操作、非公開情報、文書間の矛盾を含めます。

| 段階 | 確認すること | 停止時に残す理由と情報 |
| --- | --- | --- |
| 問い合わせ内容の確認 | 対象機種・環境・版数・症状を特定できたか | 未確認の対象条件 |
| 参照資料の検索 | 適合する有効な根拠があるか | 検索条件と根拠不足の理由 |
| 回答根拠の確認 | 対象・版数・手順が矛盾しないか | 食い違う資料と該当箇所 |
| 自動回答の可否判定 | 回答項目の許可条件を満たすか | 回答不可の理由 |
| 専門判断の必要性確認 | 個別判断や高影響な操作を含まないか | 人間の判断が必要な範囲 |
| 回答内容の確認 | 根拠が各説明を裏付けているか | 裏付けられない説明 |

<div data-case-diagram="support-stopping-conditions"></div>

有人対応は正常な処理経路の一つです。受渡しと調査再開の詳細は[有人引継ぎの章](/cases/customer-support-ai-dx/human-handoff/)で説明します。

## 検索対象の適格性と、自動回答の許可を分ける

適合する文書があっても、顧客業務への影響など専門判断が必要な場合には自動回答できません。そこで、回答根拠を取得する条件と、自動回答してよい案件かという判定を分けました。

検討した案の一つは、検索結果に自動回答不可の情報が一つでも含まれていれば、すべて有人へ回す方式です。しかし、関連資料に専門的な情報が含まれるだけで、定型的な手順案内まで除外するおそれがあります。安全性のために自動化可能な範囲を失えば、業務目標との両立が難しくなります。

そのため、問い合わせの内容から有人判断の要否を確認し、自動回答可能な範囲の文書に限定して検索する方式としました。専門判断が必要、根拠が不足、条件を確定できない場合は、無理に答えずCS部へ引き継ぎます。判断が難しい場合は安全側へ倒す設計です。

<div data-case-diagram="support-stopping-conditions"></div>
