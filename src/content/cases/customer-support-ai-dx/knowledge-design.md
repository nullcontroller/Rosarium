---
summary: "検索品質を支えるRAG管理システムを新規設計・構築。既存の製品情報システム、RAG管理システム、顧客向けQAシステムの責務とデータの流れを分けます。"
layer: publication
title: 08. RAG管理システムのアーキテクチャ
kind: case
section: cases
status: published
last_updated: "2026-12-03"
entry_points: [ai, dx]
primaryCategory: system-transformation
secondaryCategories: []
tags: [RAG, Knowledge Architecture, Context, Grounding]
published_at: "2026-09-28"
source:
  type: repository
  url: https://github.com/nullcontroller/Rosarium
series: customer-support-ai-dx
series_title: 生成AI / RAGによる顧客サポートDX
order: 8
---

<a id="メタデータの管理場所を選ぶ" aria-hidden="true"></a>
<a id="公開範囲は検索適合性と別に守る" aria-hidden="true"></a>
<a id="参照資料を継続して管理する" aria-hidden="true"></a>
<a id="対象に合う文書の中でベクトル検索する" aria-hidden="true"></a>
<a id="文書とメタデータを整備する" aria-hidden="true"></a>
<a id="文書単位と回答項目単位を分ける" aria-hidden="true"></a>
<a id="最低限の登録では対象条件をそろえられない" aria-hidden="true"></a>
<a id="検索対象の適格性と回答許可を分ける" aria-hidden="true"></a>

## 08.1 なぜRAG管理システムを新規構築したのか

第1回PoC（第07章）で見つかった別機種文書の誤検索に対し、検索対象に適合する属性を付けるだけでなく、その属性と原本文書を対応付けて管理する基盤が必要と判断しました。文書の重複・旧版・適用範囲を整理し、検索用データへ反映する責務を持たせるためです。

既存の製品情報システムは原本を管理します。顧客向けQAは対話と回答を担います。両者の間に、原本をRAG向けに整備する**RAG管理システムを新規設計・構築**しました。管理製品は特定せず、公開できる責務と情報の流れを説明します。

## 08.2 三つのシステムの責務を分ける

| システム | 責務 | 境界 |
| --- | --- | --- |
| 既存の製品情報システム | 製品仕様書・FAQ・障害情報の原本と改訂を管理する | QAの検索や回答を直接制御する役割とは分ける |
| 新規RAG管理システム | 原本の取込み、節分割、適用条件の管理、検索用データの生成・反映を設計対象とする | 原本の正当性と回答条件をAIだけで確定しない |
| 顧客向けQAシステム | 不足情報の追加質問、検索対象の絞込み、回答生成、回答許可判定、有人引継ぎ | 参照資料の整備機能を対話処理へ混在させない |

検索品質を改善するため、文書を検索へ渡すまでの管理責任をRAG管理システムへまとめました。

<figure class="diagram diagram-static" data-visual-enrichment="case-support-three-systems"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-three-systems-mobile-light.svg" width="320" height="426"><img class="diagram-light" src="/assets/visual-enrichment/case-support-three-systems-desktop-light.svg" width="800" height="300" alt="既存の製品情報システムが原本と改訂を管理し、新規RAG管理システムが取込み・節分割・属性・検索用データを管理し、QAが対話・検索・回答と有人引継ぎを担う。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-three-systems-mobile-dark.svg" width="320" height="426"><img class="diagram-dark" src="/assets/visual-enrichment/case-support-three-systems-desktop-dark.svg" width="800" height="300" alt="既存の製品情報システムが原本と改訂を管理し、新規RAG管理システムが取込み・節分割・属性・検索用データを管理し、QAが対話・検索・回答と有人引継ぎを担う。" loading="lazy" decoding="async"></picture><figcaption>原本・RAG管理・顧客向けQAを分担する</figcaption></figure>


## 08.3 検索用データへ至る設計上の経路

**原本文書の取込み → 節単位への分割 → メタデータ候補の生成 → 担当者のレビュー・修正・承認 → 検索用データベースへの反映**という管理系の流れを設計しました。候補を生成しただけでは検索用の確定情報にせず、担当者が適用条件を判断する境界を置きます。

<div data-case-diagram="support-rag-management"></div>

生成AIは、原文の節に対応する製品・版数・利用環境のメタデータ候補を出力します。担当者は原文と候補をレビューし、必要に応じて修正して承認する方式です。原本の管理者は文書の内容と改訂を、CS部は回答への利用条件を確認し、RAG管理側が確定した属性と原本・検索用データを対応付けます。

この分担により、生成AIの出力をそのまま適用範囲として採用せず、判断の根拠を原文へ戻って確認できます。

<figure class="diagram diagram-static" data-visual-enrichment="case-support-document-pipeline"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-document-pipeline-mobile-light.svg" width="320" height="530"><img class="diagram-light" src="/assets/visual-enrichment/case-support-document-pipeline-desktop-light.svg" width="800" height="300" alt="原本取込み、節分割、AIのメタデータ候補、担当者のレビュー・修正・承認、検索DB反映という管理系の経路。候補の生成だけでは確定情報にならない。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-document-pipeline-mobile-dark.svg" width="320" height="530"><img class="diagram-dark" src="/assets/visual-enrichment/case-support-document-pipeline-desktop-dark.svg" width="800" height="300" alt="原本取込み、節分割、AIのメタデータ候補、担当者のレビュー・修正・承認、検索DB反映という管理系の経路。候補の生成だけでは確定情報にならない。" loading="lazy" decoding="async"></picture><figcaption>原本と節を対応付け、承認した条件を検索へ反映する</figcaption></figure>


## 08.4 原本管理と検索用管理を分ける判断

既存システムへ属性管理を追加する方式なら原本との管理を集約できます。一方、既存システムの改修と他用途への影響確認が必要です。RAG管理を分離する方式なら原本管理への影響を抑えられますが、同期漏れと二重管理の負担が生じます。

責務を分離する利点と、原本との同期に必要な負担をあわせて考える必要があります。構築した方式では、原本と検索用データの対応関係を維持することが課題になります。

## 08.5 QAシステムの検索へ接続する

**機種特定 → 検索対象制限 → ベクトル検索 → 根拠文書取得 → RAGによる回答**の順に処理します。確認した対象製品・利用環境・対応版数に適用できる文書へ検索対象を限定し、その中から関連情報を取得します。

<div data-case-diagram="support-knowledge-design"></div>

検索対象の適格性と回答許可判定は別です。文書が見つかっても、専門判断が必要な案件へ自動回答は許可しません。管理する属性の粒度と確認・承認は[第09章](/cases/customer-support-ai-dx/stopping-conditions/)で、改善後のPoCは[第10章](/cases/customer-support-ai-dx/poc-metadata-improvement/)で扱います。

参照資料の役割は[指示・参照資料・回答根拠の区別](/knowledge-context/instruction-knowledge-evidence/)と[ナレッジ設計](/ai-design/knowledge-context/)でも整理しています。
