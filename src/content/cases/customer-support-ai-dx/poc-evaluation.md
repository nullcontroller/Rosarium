---
summary: "メタデータによる検索対象の絞込みを導入する前の方式を第1回PoCで評価し、回答正答率72％を確認しました。適用条件が異なる文書の誤検索を課題として整理します。"
layer: publication
title: 04. 第1回PoC：初期方式の評価
kind: case
section: cases
status: published
last_updated: "2026-12-03"
entry_points: [ai, dx]
primaryCategory: continuous-value
secondaryCategories: [system-transformation]
tags: [PoC, AI Evaluation, RAG, 検索品質]
published_at: "2026-09-28"
source:
  type: repository
  url: https://github.com/nullcontroller/Rosarium
series: customer-support-ai-dx
series_title: 生成AI / RAGによる顧客サポートDX
order: 4
---

<a id="本格開発前に3機能の実現可能性を確認する" aria-hidden="true"></a>
<a id="確認した3機能" aria-hidden="true"></a>

## 第1回PoCで絞込み前の方式を評価する

逆質問、ベクトル検索、RAGによる根拠付き回答生成を組み合わせた初期方式を評価しました。この時点では、メタデータによる検索対象の絞込みを導入していません。回答正答率は72％でした。

<div data-case-diagram="support-poc-checks"></div>

<figure class="diagram diagram-static" data-visual-enrichment="case-support-first-poc"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-first-poc-mobile-light.svg" width="320" height="426"><img class="diagram-light" src="/assets/visual-enrichment/case-support-first-poc-desktop-light.svg" width="800" height="300" alt="逆質問、ベクトル検索、RAG生成を組み合わせた初期方式。対象条件のメタデータ絞込みは未導入で、PoC回答正答率は72％。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-first-poc-mobile-dark.svg" width="320" height="426"><img class="diagram-dark" src="/assets/visual-enrichment/case-support-first-poc-desktop-dark.svg" width="800" height="300" alt="逆質問、ベクトル検索、RAG生成を組み合わせた初期方式。対象条件のメタデータ絞込みは未導入で、PoC回答正答率は72％。" loading="lazy" decoding="async"></picture><figcaption>第1回PoCでは、メタデータ絞込み前の方式を評価した</figcaption></figure>


## 機能の動作と検索品質を分けて捉える

関連文書を取得できても、対象製品・版数・利用環境が異なれば回答根拠として適用できません。検索が動くことだけでは、顧客へ案内できる品質とは判断できませんでした。

本章は第1回PoCの概要です。同じPoCで確認した検索の問題と設計上の課題分析を[第07章](/cases/customer-support-ai-dx/poc-effect-evaluation/)で詳しく扱い、RAG管理システムの構築とメタデータ整備を経た第2回PoCは[第10章](/cases/customer-support-ai-dx/poc-metadata-improvement/)で説明します。本番環境での検索品質を評価した結果ではありません。

<figure class="diagram diagram-static" data-visual-enrichment="case-support-function-quality"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-function-quality-mobile-light.svg" width="320" height="375"><img class="diagram-light" src="/assets/visual-enrichment/case-support-function-quality-desktop-light.svg" width="800" height="300" alt="第1回PoCでは検索の動作と、製品・版数・利用環境に合う根拠を得る品質を別に確認した。本番環境の品質評価ではない。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-function-quality-mobile-dark.svg" width="320" height="375"><img class="diagram-dark" src="/assets/visual-enrichment/case-support-function-quality-desktop-dark.svg" width="800" height="300" alt="第1回PoCでは検索の動作と、製品・版数・利用環境に合う根拠を得る品質を別に確認した。本番環境の品質評価ではない。" loading="lazy" decoding="async"></picture><figcaption>検索できることと、今回の根拠に使えることを分ける</figcaption></figure>

