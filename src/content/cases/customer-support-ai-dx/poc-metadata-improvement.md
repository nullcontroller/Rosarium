---
summary: "検索対象制御を導入した第2回PoCで、自動回答可と評価された割合は72％から96％へ改善しました。安全側の有人振分け、確認範囲、本番効果の未確認事項を区別します。"
layer: publication
title: "09. 設計改善の効果を確認する ― 第2回PoC"
kind: case
section: cases
status: published
created_at: "2026-10-19"
last_updated: "2026-12-13"
entry_points: [ai, dx]
primaryCategory: continuous-value
secondaryCategories: [system-transformation]
tags: [PoC, AI Evaluation, RAG, 業務成立性]
published_at: "2026-10-19"
source:
  type: repository
  url: https://github.com/nullcontroller/Rosarium
series: customer-support-ai-dx
series_title: 生成AI / RAGによる顧客サポートDX
order: 9
---

<a id="101-再設計した検索対象制御と回答許可を反映する" aria-hidden="true"></a>
<a id="102-poc再実施で検索品質と有人振り分けの目標を達成する" aria-hidden="true"></a>
<a id="102-再評価と掲載する数値の範囲" aria-hidden="true"></a>
<a id="103-月750件への適用から業務改善の見込みを判断する" aria-hidden="true"></a>
<a id="summary-rag管理システムとメタデータによる検索対象制御を導入し第2回pocで回答正答率96と目標達成を確認残る4は自動回答できる案件を保守的に有人へ回したケースですlayer-publicationtitle-10-第2回poc改善方式の評価kind-casesection-casesstatus-publishedcreated_at-2026-10-19last_updated-2026-11-25entry_points-ai-dxprimarycategory-continuous-valuesecondarycategories-system-transformationtags-poc-ai-evaluation-rag-業務成立性published_at-2026-10-19sourcetype-repositoryurl-httpsgithubcomnullcontrollerrosariumseries-customer-support-ai-dxseries_title-生成ai--ragによる顧客サポートdxorder-10" aria-hidden="true"></a>
<a id="102-検索適合率は72から96へ" aria-hidden="true"></a>
<a id="101-rag管理システムを経て検索方式を改善する" aria-hidden="true"></a>
<a id="101-検索する資料の範囲を限定して再評価する" aria-hidden="true"></a>
<a id="102-回答正答率は72から96へ" aria-hidden="true"></a>
<a id="103-回答と有人振り分けは独立した指標である" aria-hidden="true"></a>
<a id="104-月750件への適用から業務改善の見込みを判断する" aria-hidden="true"></a>

第2回PoCでは、メタデータによる検索対象制御を反映し、改善した方式を再評価しました。自動回答可と評価された割合は72％から96％へ改善しました。この結果は設計改善の有効性を確認したもので、全製品への適用や本番での工数削減を確認したという意味ではありません。

<figure class="poc-results" aria-label="第1回と第2回PoCの評価結果の比較">
<dl class="case-outcome">
<div><dt>第1回PoC</dt><dd><strong class="case-metric-value">72％</strong>目標未達</dd></div>
<div><dt>原因分析・設計改善</dt><dd class="poc-change"><span class="poc-arrow" aria-hidden="true"></span><span><span class="poc-change-line">メタデータによる検索対象制御</span><strong class="poc-change-line">目標：80％以上</strong></span><span class="poc-arrow" aria-hidden="true"></span></dd></div>
<div><dt>第2回PoC</dt><dd><strong class="case-metric-value">96％</strong>改善方式の有効性を確認</dd></div>
</dl>
<p><strong class="case-metric-value">＋24<small>ポイント</small></strong></p>
<figcaption>自動回答してよい問い合わせへの回答のうち、CS部がそのまま顧客へ自動回答できると判断した割合。24ポイントは比率の差であり、24％の相対改善ではありません。本番での自動化率や業務工数の実削減率を示す値ではありません。</figcaption>
</figure>


評価対象は、自動回答してよい問い合わせへの回答です。そのうち、CS部担当者がそのまま顧客へ自動回答できると判断した割合を評価指標とし、80％以上を目標にしました。業務目標は月400時間から300時間以下への削減でしたが、このPoCの割合を業務工数の削減率へ換算することはできません。

## 検索へ渡す根拠を変え、改善効果を確かめる

第1回PoCと異なるのは、対象条件を制限せずに意味の近い文書を探す方式から、製品・版数・利用環境に適合する節へ検索対象を絞る方式へ見直したことです。文書の適用条件を管理し、その条件を検索へ反映した上で、問い合わせへの回答・対応結果を評価しました。

| 比較する内容 | 第1回PoC | 第2回PoC |
| --- | --- | --- |
| 検索対象の制御 | メタデータによる絞込みを未導入 | 製品・版数・利用環境に適合する範囲へ限定 |
| 設計上の位置付け | 初期方式では目標未達 | 改善方式の有効性を確認 |

改善幅は24パーセントポイントです。これは検索文書だけの適合率とは区別します。製品文書を取得できた割合と、問い合わせへ適切に回答・対応できた割合は、同じ指標ではありません。

## 業務上そのまま使えるかという観点で結果を読む

評価では、文章の流暢さだけでは不十分です。回答根拠が製品・版数・利用環境に適合し、その説明を顧客へ提示できるかを確認する必要があります。CS部の業務知識に基づく回答評価と、検索処理の技術的な確認を混同しないことが重要でした。

検証対象の文書数、質問数、実施日程、参加人数の詳細は未確認です。別の製品群や運用環境で同じ品質を得られるかは検証していません。

## 残る4％は、安全側に有人対応へ回したもの

残る4％は、本来自動回答できる問い合わせを保守的に判断して有人対応へ回したケースです。誤った回答を顧客へ提示したケースではありません。専門判断が必要な問い合わせは、予定した有人対応へ引き継ぎます。

今回はPoCの目標を達成したため、この4％について追加改善は行いませんでした。自動回答の範囲を広げれば必ず改善になるわけではなく、誤回答を避ける条件との両立を考える必要があります。

引継ぎ情報の受渡し成功率や、有人対応後の品質も、96％だけでは保証できません。

## 業務目標への寄与は試算と実測を分ける

定型問い合わせは750件／月、平均対応時間は10分／件です。実測の問い合わせ件数720件／月を自己解決の対象とし、その全件が自己解決すると仮定すれば、720件 × 10分 ÷ 60分 ＝ 120時間／月の対応工数が不要となり、400時間から280時間となる計算です。

750件 × 10分 ÷ 60分 ＝ 125時間／月、その96％が120時間／月という計算でも一致します。ただし、この96％は720件を自己解決と仮定した試算上の割合であり、PoCの自動回答可と評価された割合96％とは別の前提です。自己解決件数はこの試算の仮定であり、PoCの評価値から算出したものではありません。

これは自己解決件数や削減後工数の実測ではなく、残る問い合わせの対応時間が変わらない条件の試算です。資料整備、担当者による確認、保守、再問い合わせの増加工数は含みません。人員配置を変更できたことや、総運用工数を削減できたことの実証ではありません。

## 確認できたのは方式の有効性であり、本番成果は別に評価する

第2回PoCで確認したのは、検索対象制御を加えた改善方式が回答品質の向上に有効だったことです。本番での回答品質と業務削減効果は確認していません。全製品への適用、運用保守機能全体の品質、実運用での応答性能は未確認です。

次に必要となったのは、PoCで整えた適用条件を文書改訂後も維持する仕組みです。最初の登録時に正しい属性を付けても、本文が改訂されて条件が変われば、回答品質を保てません。
