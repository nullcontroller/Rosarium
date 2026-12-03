---
summary: "RAG管理システムとメタデータによる検索対象制御を導入し、第2回PoCで回答正答率96％と目標達成を確認。残る4％は、自動回答できる案件を保守的に有人へ回したケースです。"
layer: publication
title: 10. 第2回PoC：改善方式の評価
kind: case
section: cases
status: published
last_updated: "2026-12-03"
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
order: 10
---

<a id="101-再設計した検索対象制御と回答許可を反映する" aria-hidden="true"></a>
<a id="102-poc再実施で検索品質と有人振り分けの目標を達成する" aria-hidden="true"></a>
<a id="102-再評価と掲載する数値の範囲" aria-hidden="true"></a>
<a id="103-月750件への適用から業務改善の見込みを判断する" aria-hidden="true"></a>

## 10.1 RAG管理システムを経て検索方式を改善する

[第08章](/cases/customer-support-ai-dx/knowledge-design/)のRAG管理システムを新規設計・構築し、[第09章](/cases/customer-support-ai-dx/stopping-conditions/)で扱う製品・版数・利用環境のメタデータを使って検索対象を限定しました。その方式を第2回PoCで評価しました。

この経緯は、検索時の指示文だけを変えた話ではありません。原本文書と適用条件を管理し、検索へ渡すデータを整える設計へ見直した点にあります。

<a id="102-検索適合率は72から96へ" aria-hidden="true"></a>

## 10.2 回答正答率は72％から96％へ

| 評価項目 | 第1回PoC | 第2回PoC | 変化 |
| --- | --- | --- | --- |
| 回答正答率 | 72％ | **96％** | **24パーセントポイント** |

メタデータによる検索対象制御を導入した結果、第2回PoCの回答正答率は72％から96％へ改善し、設定した目標を達成しました。この値は問い合わせへの回答・対応結果を評価したもので、検索文書だけの適合率とは区別します。

残る4％は、本来自動回答できる問い合わせを保守的に有人対応へエスカレーションしたケースです。誤った回答を顧客へ提示したケースではありません。また、有人判断が必要な問い合わせを適切に有人対応へ回した処理は、失敗には含めません。

この4％は今後の見直し対象となり得ますが、今回はPoCの目標を達成したため、追加改善は行いませんでした。96％は本番運用の成果ではありません。

<figure class="diagram diagram-static" data-visual-enrichment="case-support-poc-bars"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-poc-bars-mobile-light.svg" width="320" height="440"><img class="diagram-light" src="/assets/visual-enrichment/case-support-poc-bars-desktop-light.svg" width="800" height="440" alt="第1回PoC72％、第2回PoC96％という既存報告値。RAG管理システムとメタデータによる検索対象制御の導入後に再評価した。検索文書だけの適合率や本番効果の実測ではない。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-poc-bars-mobile-dark.svg" width="320" height="440"><img class="diagram-dark" src="/assets/visual-enrichment/case-support-poc-bars-desktop-dark.svg" width="800" height="440" alt="第1回PoC72％、第2回PoC96％という既存報告値。RAG管理システムとメタデータによる検索対象制御の導入後に再評価した。検索文書だけの適合率や本番効果の実測ではない。" loading="lazy" decoding="async"></picture><figcaption>PoC回答正答率の報告値を比較する</figcaption></figure>


## 10.3 回答と有人振り分けは独立した指標である

回答正答率と、有人判断が必要な案件を適切に振り分ける割合は別の評価です。従来の有人振り分け94％から100％は別指標の見積もりとして扱い、今回のPoCで測定した回答正答率とは混在させません。

引継ぎ情報の受渡し成功率や引継ぎ後の対応品質も、回答正答率96％だけで保証されるものではありません。

<figure class="diagram diagram-static" data-visual-enrichment="case-support-separate-metrics"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-separate-metrics-mobile-light.svg" width="320" height="515"><img class="diagram-light" src="/assets/visual-enrichment/case-support-separate-metrics-desktop-light.svg" width="800" height="300" alt="PoCで測った回答正答率と、別指標である有人振分けの見積もりを混同しない。引継ぎ成功や対応品質も独立して確認する。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-separate-metrics-mobile-dark.svg" width="320" height="515"><img class="diagram-dark" src="/assets/visual-enrichment/case-support-separate-metrics-desktop-dark.svg" width="800" height="300" alt="PoCで測った回答正答率と、別指標である有人振分けの見積もりを混同しない。引継ぎ成功や対応品質も独立して確認する。" loading="lazy" decoding="async"></picture><figcaption>回答正答率と、有人判断への振分けを分ける</figcaption></figure>


## 10.4 月750件への適用から業務改善の見込みを判断する

実測の業務量は月間1,500件、定型問い合わせは**750件／月**です。実測の問い合わせ件数**720件／月**を自己解決の対象とし、そのすべてが自己解決すると、720件／月 ÷ 750件／月 ＝ **96％**です。この96％は実測の自己解決率ではなく、PoCの回答正答率96％とは別の試算前提です。数値が同じでも、検索結果から自己解決件数を導いたものではありません。

従来の定型対応工数は750件／月 × 10分／件 ＝ 7,500分／月 ＝ **125時間／月**です。125時間／月 × 0.96 ＝ **120時間／月**、件数からも720件／月 × 10分／件 ＝ 7,200分／月 ＝ **120時間／月**となります。

したがって、400時間／月 − 120時間／月 ＝ **280時間／月**と試算できます。720件の対応10分／件が不要となり、残る問い合わせの対応時間が変わらない条件です。資料整備、確認、保守、再問い合わせ等の増加工数は含まず、総運用工数や人員削減の実証ではありません。

本番での回答品質と業務削減効果は確認していません。**自己解決を月720件と想定した場合、上記条件での対応工数は月400時間から280時間となる見込みです。**
