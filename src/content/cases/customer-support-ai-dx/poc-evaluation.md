---
summary: "業務要件を実現する手段として生成AIとRAGを選び、初期方式をPoCで評価しました。自動回答可と評価された割合72％と目標未達を受け、検索方式の課題を分析へつなげます。"
layer: publication
title: "06. 生成AIによる自動回答を検証する ― 第1回PoC"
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
order: 6
---

<a id="本格開発前に3機能の実現可能性を確認する" aria-hidden="true"></a>
<a id="確認した3機能" aria-hidden="true"></a>
<a id="summary-メタデータによる検索対象の絞込みを導入する前の方式を第1回pocで評価し回答正答率72を確認しました適用条件が異なる文書の誤検索を課題として整理しますlayer-publicationtitle-04-第1回poc初期方式の評価kind-casesection-casesstatus-publishedcreated_at-2026-09-28last_updated-2026-11-24entry_points-ai-dxprimarycategory-continuous-valuesecondarycategories-system-transformationtags-poc-ai-evaluation-rag-検索品質published_at-2026-09-28sourcetype-repositoryurl-httpsgithubcomnullcontrollerrosariumseries-customer-support-ai-dxseries_title-生成ai--ragによる顧客サポートdxorder-4" aria-hidden="true"></a>
<a id="第1回pocで絞込み前の方式を評価する" aria-hidden="true"></a>
<a id="第1回pocで初期方式を検証する" aria-hidden="true"></a>
<a id="機能の動作と検索品質を分けて捉える" aria-hidden="true"></a>

第1回PoCでは、製品文書を検索して生成AIへ渡す初期方式を評価しました。自動回答可と評価された割合は72％で、目標を達成できませんでした。関連文書を取得する機能が動くことと、その顧客へ適用できる根拠で回答できることを分けて考える必要がありました。

評価対象は、自動回答してよい問い合わせへの回答です。そのうち、CS部担当者がそのまま顧客へ自動回答できると判断した割合を評価指標とし、80％以上を目標にしました。

## 自然な問い合わせを受け取り、製品文書を根拠に回答する

顧客は、製品内部の分類を知っているとは限りません。同じ問題を異なる言葉で説明するため、固定した質問と回答だけでは対応しにくい場面があります。生成AIは自然文の問い合わせに応じて回答文を作れるため、業務要件を実現する手段として採用しました。

ただし、生成AIが一般的に持っている知識から製品固有の仕様を回答させることはできません。回答根拠は、製品仕様書、FAQ、障害情報などの既存資料から取得する必要があります。文書を検索して、その内容を生成AIへ与えて回答させる方式がRAGです。

検索には、表現が完全に一致しなくても意味の近い情報を見つけられるベクトル検索を使いました。例えば、顧客の症状の表現とマニュアルの用語が異なる場合でも、関連する説明へ到達することを期待した方式です。

## AI以外の選択肢も比較する

顧客が解決へ進むために必要な確認と作業を基準に、方式を選びました。

| 選択肢 | 改善できること | 残る課題 | このケースでの位置づけ |
|---|---|---|---|
| FAQの整理 | 既知の質問へ短く回答できる | 利用者が適切なFAQを選ぶ必要があり、症状からの切分けは残る | 回答できる範囲の参照資料として活用する |
| 検索機能の改善 | 担当者が資料を探す時間を短縮できる | 受付、追加質問、判断、回答は有人のまま残る | 担当者支援には有効だが、自己解決だけでは不十分 |
| 固定フォームとルール | 対象が限定されれば再現可能に処理できる | 分岐が増えるほど保守が難しく、利用者に分類知識を求めやすい | 機種選択や高影響操作など、確定的な処理へ使う |
| 生成AI + RAG + 有人移行 | 自然な表現から不足情報を集め、根拠を用いて回答か引継ぎへ進める | 回答と有人対応の振り分けを具体化し、評価する必要がある | **自己解決と専門対応をつなぐ方式として採用** |

問い合わせの入口で顧客へ内部分類を要求せず、確認済み情報を保持したまま、回答と有人対応のどちらにも進める点にあります。

## 初期方式の評価では、文章の自然さだけを見ない

検証の問いは、問い合わせに関連する文章を生成できるかだけではありません。取得した文書が顧客の対象条件に合い、その根拠で適切な回答を提示できるかを確認する必要がありました。

<div data-case-diagram="support-poc-checks"></div>

システム部は、問い合わせに対する検索と回答生成が動作することを技術的に確認しました。CS部は、問い合わせの対象条件と回答根拠を照らし合わせ、生成された回答をそのまま顧客へ案内できるか評価しました。初期方式では、製品・版数・利用環境の異なる文書を回答根拠に用いる問題が残りました。

私は、回答文の言い回しや指示文の調整だけで対処するのではなく、どの情報を回答根拠として取得させるべきかという検索設計へ問題を戻しました。
