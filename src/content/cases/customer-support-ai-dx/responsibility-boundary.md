---
summary: "問い合わせの性質を分け、対話と根拠検索はAIへ、資料の適用可否や回答候補の採否は人間へ残す初期の責任分担を整理します。"
layer: publication
title: 03. 何をAIに任せ、何を人間に残したか
kind: case
section: cases
status: published
last_updated: "2026-12-03"
entry_points: [ai, dx]
primaryCategory: business-transformation
secondaryCategories: [system-transformation]
tags: [Applied AI, HITL, 責任境界, 業務設計]
published_at: "2026-09-28"
source:
  type: repository
  url: https://github.com/nullcontroller/Rosarium
series: customer-support-ai-dx
series_title: 生成AI / RAGによる顧客サポートDX
order: 3
---

**定型問い合わせはAIで自動回答し、専門判断・個別調査は人間が担当する。** この分担を初期要件とし、顧客向けWeb QAを新規開発する構想を立てます。

初期構想には、自動回答できない問い合わせを担当者へ引き継ぐ方針があります。ただし、方針を決めることと、システムが正しく振り分けられることは別です。初期システムの判定不足は[第07章](/cases/customer-support-ai-dx/poc-effect-evaluation/)で評価します。

## システムの全体構成

顧客がWeb QAへ問い合わせ、生成AIが不足情報を追加質問します。ベクトル検索で関連文書を取得し、その文書を根拠にRAGで回答を生成します。定型問い合わせは自動回答し、自動回答できない場合は収集した情報とともに担当者へ引き継ぐ構想です。

## システム要件と機能分担

| システム機能 | 初期構想で採用する方式 | 次の機能へ渡す情報 |
| --- | --- | --- |
| 問い合わせ受付 | 顧客向けWeb QA | 顧客の問い合わせ |
| 不足情報の収集 | 生成AIによる追加質問 | 機種・利用環境・症状などの回答 |
| 関連文書の取得 | ベクトル検索 | 製品仕様書・FAQ・障害情報の検索結果 |
| 根拠付き回答の生成 | RAG | 取得文書に基づく回答 |
| 自動回答できない場合の対応 | 担当者への引継ぎ | 問い合わせ、確認済み情報、参照文書、未解決事項 |

生成AIの内部知識だけで製品固有の回答を確定せず、関連文書の取得と、その根拠に基づく回答生成を組み合わせます。

既存の製品情報システムは原本の保管・改訂を担い、QAシステムは参照用データの取込み、対話状態、検索と回答の制御、引継ぎを担う責務分担を設計しました。特定の管理製品や連携APIの詳細は公開しません。初期構想では資料を登録する段階にとどめ、検索品質の課題を受けてRAG管理システムを新規構築した経緯は第08章で説明します。

生成AIは質問や回答候補を生成しますが、採用する条件と業務上の責任を定める主体ではありません。業務側が回答対象を定め、開発側がその条件をシステムへ具体化する要件です。

## 問い合わせを一律に自動化しない

問い合わせの性質を、次の三つに分けます。

1. 既存文書を基に定型回答できる問い合わせ
2. 文書に根拠があっても、個別の適用可否や回答候補の妥当性を人間が判断する必要がある問い合わせ
3. 個別調査や開発部門への確認が必要な問い合わせ

**AIの自動回答対象は1とし、2と3は人間が担当します。** 判断の具体的な範囲は[第02章の問い合わせ分類](/cases/customer-support-ai-dx/why-ai/#問い合わせ三分類と工数構造)で定めます。 自動化率を上げるために専門判断までAIへ任せる構想にはしません。

<figure class="diagram diagram-static" data-visual-enrichment="case-support-automation-boundary"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-automation-boundary-mobile-light.svg" width="320" height="515"><img class="diagram-light" src="/assets/visual-enrichment/case-support-automation-boundary-desktop-light.svg" width="800" height="300" alt="定型で自動回答条件を満たす案件だけをQAの自動回答対象とする。根拠があっても専門判断が必要な案件、根拠不足で追加調査が必要な案件は人間へ渡す。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-automation-boundary-mobile-dark.svg" width="320" height="515"><img class="diagram-dark" src="/assets/visual-enrichment/case-support-automation-boundary-desktop-dark.svg" width="800" height="300" alt="定型で自動回答条件を満たす案件だけをQAの自動回答対象とする。根拠があっても専門判断が必要な案件、根拠不足で追加調査が必要な案件は人間へ渡す。" loading="lazy" decoding="async"></picture><figcaption>自動回答できる条件と、人が判断する条件を分ける</figcaption></figure>


<span id="responsibility-boundary"></span>

## AI・QAシステム、人間、知識基盤の役割

<div data-case-diagram="support-responsibility-boundary"></div>

### 新規開発で整備するもの

- 顧客向けWeb QAと、生成AIによる追加質問。
- 製品仕様書・FAQ・障害情報の検索対象への登録、ベクトル検索、RAGによる回答生成。
- 自動回答できない場合に、問い合わせと調査情報を担当者へ引き継ぐ経路。

<figure class="diagram diagram-static" data-visual-enrichment="case-support-responsibilities"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-responsibilities-mobile-light.svg" width="320" height="515"><img class="diagram-light" src="/assets/visual-enrichment/case-support-responsibilities-desktop-light.svg" width="800" height="300" alt="第1回PoC前の初期構想における分担。AI・QAは質問・検索・候補生成、担当者は適用や採否と追加調査、製品資料は外部根拠という役割。判定の十分性は開発後の評価対象。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-responsibilities-mobile-dark.svg" width="320" height="515"><img class="diagram-dark" src="/assets/visual-enrichment/case-support-responsibilities-desktop-dark.svg" width="800" height="300" alt="第1回PoC前の初期構想における分担。AI・QAは質問・検索・候補生成、担当者は適用や採否と追加調査、製品資料は外部根拠という役割。判定の十分性は開発後の評価対象。" loading="lazy" decoding="async"></picture><figcaption>候補を作る機能と、専門判断を担う人を分ける</figcaption></figure>


## 問い合わせごとに回答の責任を分ける

| 問い合わせ | AI・QAシステムが担うこと | 人間が担うこと |
| --- | --- | --- |
| 定型回答できる | 不足情報を集め、関連文書を検索して根拠付き回答を生成する | 原則として個別の回答作成には介在しない |
| 専門判断が必要 | 問い合わせと収集した情報を担当者へ渡す | 取得文書の適用可否と回答候補の妥当性を判断し、必要な調査・確認を経て顧客へ回答する |
| 回答根拠が不足 | 自動回答できない内容と確認済み情報を担当者へ渡す | 追加調査や開発部門への確認を行い、顧客へ回答する |

## 採用しなかった境界

全件をAIへ任せる方式では、人間が担うべき専門判断まで自動回答の対象になります。一方、すべての回答を人間が作成・承認する方式では、定型問い合わせを顧客自身で解決できる業務へ移せません。

初期構想では、定型回答を自動化しつつ、専門判断と個別調査は人間へ残す分担を選びます。責任分担の一般的な考え方は[AIと人間の責任境界](/ai-design/responsibility-control/)で整理しています。

## 委任レベルを変える

定型問い合わせでは対話・検索・回答生成をAIへ任せ、専門判断や個別調査が必要なら、情報収集と担当者への引継ぎまでを担わせます。

この方針を実装する判定の具体化と強化は、[第08章：RAG管理システムのアーキテクチャ](/cases/customer-support-ai-dx/knowledge-design/)と[第09章：メタデータ管理方式の設計](/cases/customer-support-ai-dx/stopping-conditions/)で扱います。

次章では、メタデータによる検索対象制御を導入する前の方式を評価した第1回PoCを説明します。
