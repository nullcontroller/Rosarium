---
summary: "業務要件を実現する手段として生成AIとRAGを選び、初期方式をPoCで評価しました。回答正答率72％と目標未達を受け、検索方式の課題を分析へつなげます。"
layer: publication
title: "03. 生成AIによる自動回答を検証する ― 第1回PoC"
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
order: 3
---

<a id="本格開発前に3機能の実現可能性を確認する" aria-hidden="true"></a>
<a id="確認した3機能" aria-hidden="true"></a>
<a id="summary-メタデータによる検索対象の絞込みを導入する前の方式を第1回pocで評価し回答正答率72を確認しました適用条件が異なる文書の誤検索を課題として整理しますlayer-publicationtitle-04-第1回poc初期方式の評価kind-casesection-casesstatus-publishedcreated_at-2026-09-28last_updated-2026-11-24entry_points-ai-dxprimarycategory-continuous-valuesecondarycategories-system-transformationtags-poc-ai-evaluation-rag-検索品質published_at-2026-09-28sourcetype-repositoryurl-httpsgithubcomnullcontrollerrosariumseries-customer-support-ai-dxseries_title-生成ai--ragによる顧客サポートdxorder-4" aria-hidden="true"></a>
<a id="第1回pocで絞込み前の方式を評価する" aria-hidden="true"></a>
<a id="第1回pocで初期方式を検証する" aria-hidden="true"></a>
<a id="機能の動作と検索品質を分けて捉える" aria-hidden="true"></a>

第1回PoCでは、製品文書を検索して生成AIへ渡す初期方式を評価しました。回答正答率は72％で、目標を達成できませんでした。関連文書を取得する機能が動くことと、その顧客へ適用できる根拠で回答できることを分けて考える必要がありました。

## 自然な問い合わせを受け取り、製品文書を根拠に回答する

顧客は、製品内部の分類を知っているとは限りません。同じ問題を異なる言葉で説明するため、固定した質問と回答だけでは対応しにくい場面があります。生成AIは自然文の問い合わせに応じて回答文を作れるため、業務要件を実現する手段として採用しました。

ただし、生成AIが一般的に持っている知識から製品固有の仕様を回答させることはできません。回答根拠は、製品仕様書、FAQ、障害情報などの既存資料から取得する必要があります。文書を検索して、その内容を生成AIへ与えて回答させる方式がRAGです。

検索には、表現が完全に一致しなくても意味の近い情報を見つけられるベクトル検索を使いました。例えば、顧客の症状の表現とマニュアルの用語が異なる場合でも、関連する説明へ到達することを期待した方式です。この例は方式の説明であり、実際の問い合わせの再現ではありません。

## 初期方式の評価では、文章の自然さだけを見ない

検証の問いは、問い合わせに関連する文章を生成できるかだけではありません。取得した文書が顧客の対象条件に合い、その根拠で適切な回答を提示できるかを確認する必要がありました。

<div data-case-diagram="support-poc-checks"></div>

評価を捉える観点として、問い合わせの対象条件、検索された回答根拠、生成された回答、有人判断の必要性を区別します。自然な文章であっても、別製品や異なる版数にしか適用できなければ、その顧客への回答としては適切ではありません。

本書では、対象文書数、質問数、実施日程、参加人数を確定した検証条件として示していません。実際に確認した回答正答率72％と、条件の詳細が未確認の事項を分けて扱います。また、業務目標である月600件以上の自己解決を実現したことを示す値でもありません。

私は、回答文の言い回しや指示文の調整だけで対処するのではなく、どの情報を回答根拠として取得させるべきかという検索設計へ問題を戻しました。次章では、意味の近さと業務上の適合性を分け、CS部の判断条件を検索条件へ変換した過程を説明します。
