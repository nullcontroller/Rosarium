---
summary: "追加質問と文書検索を組み合わせた初期方式をPoCで評価しました。回答正答率72％という結果と、文書を取得できるだけでは回答品質を保証できない課題を示します。"
layer: publication
title: 04. 第1回PoC：初期方式の評価
kind: case
section: cases
status: published
created_at: "2026-09-28"
last_updated: "2026-12-13"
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

例えば、同じ症状が書かれていても、別の製品向けの手順では顧客を案内できません。関連する文書を見つける機能と、その文書で正しく答えられることを分けて検証しました。

<a id="summary-メタデータによる検索対象の絞込みを導入する前の方式を第1回pocで評価し回答正答率72を確認しました適用条件が異なる文書の誤検索を課題として整理しますlayer-publicationtitle-04-第1回poc初期方式の評価kind-casesection-casesstatus-publishedcreated_at-2026-09-28last_updated-2026-11-24entry_points-ai-dxprimarycategory-continuous-valuesecondarycategories-system-transformationtags-poc-ai-evaluation-rag-検索品質published_at-2026-09-28sourcetype-repositoryurl-httpsgithubcomnullcontrollerrosariumseries-customer-support-ai-dxseries_title-生成ai--ragによる顧客サポートdxorder-4" aria-hidden="true"></a>

## 第1回PoCで初期方式を検証する

追加質問で条件を集め、意味の近い製品文書を検索し、その根拠で回答する初期方式を、PoC（試作による方式の検証）で評価しました。この時点では、メタデータによる検索対象の絞込みを導入していません。回答正答率は72％でした。

<div data-case-diagram="support-poc-checks"></div>

<a id="第1回pocで絞込み前の方式を評価する" aria-hidden="true"></a>

## 機能の動作と検索品質を分けて捉える

関連文書を取得できても、対象製品・版数・利用環境が異なれば回答根拠として適用できません。検索が動くことだけでは、顧客へ案内できる品質とは判断できませんでした。

本章は第1回PoCの概要です。同じPoCで確認した検索の問題と設計上の課題分析を[第07章](/cases/customer-support-ai-dx/poc-effect-evaluation/)で詳しく扱い、RAG管理システムの構築とメタデータ整備を経た第2回PoCは[第10章](/cases/customer-support-ai-dx/poc-metadata-improvement/)で説明します。本番環境での検索品質を評価した結果ではありません。
