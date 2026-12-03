---
summary: "文書と節の適用条件を管理し、生成AIのメタデータ候補を担当者がレビュー・修正・承認する方式を設計。検索対象の適格性と回答許可を分けます。"
layer: publication
title: 09. メタデータ管理方式の設計
kind: case
section: cases
status: published
last_updated: "2026-12-03"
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
order: 9
---

<a id="aiの自信度だけで回答を決めない" aria-hidden="true"></a>
<a id="confidence-scoreを単独の責任者にしない" aria-hidden="true"></a>
<a id="fail-safeとしてのhitl" aria-hidden="true"></a>
<a id="停止判定をシステム条件へ落とす" aria-hidden="true"></a>
<a id="回答できそうかではなく回答してよいか" aria-hidden="true"></a>
<a id="回答許可条件を明確にする" aria-hidden="true"></a>
<a id="安全のために必要な場面で人間へ戻す" aria-hidden="true"></a>
<a id="改善後の全体構成" aria-hidden="true"></a>
<a id="検索対象の適格性と自動回答の許可を分ける" aria-hidden="true"></a>

## 09.1 文書単位と節単位を分ける

文書全体が同じ条件へ適用できるとは限りません。原本ID・原本の版・出典・公開範囲は文書単位で管理し、対象製品・版数・利用環境が節によって異なる場合は、その節や検索用の分割単位に適用範囲を持たせる設計です。

| 管理単位 | 管理する情報 | 避けたい誤り |
| --- | --- | --- |
| 原本文書 | 原本ID、版、出典、公開範囲 | 旧版や出典不明の資料を有効な根拠として扱う |
| 節・検索用の分割単位 | 対象製品、対応版数、利用環境、原本との対応 | 文書全体の属性を一律に継承し、適用範囲を広げる |
| 回答項目 | 自動回答の可否、回答の適用条件、専門判断の必要性 | 適合する文書があるだけで自動回答を許可する |

版数は対応範囲や例外も表現する必要があります。条件が不明な節を全製品向けと解釈せず、確認まで検索対象から保留する設計とします。本文と属性が食い違えば、属性があるだけでは検索品質を維持できません。

<figure class="diagram diagram-static" data-visual-enrichment="case-support-metadata-scopes"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-metadata-scopes-mobile-light.svg" width="320" height="515"><img class="diagram-light" src="/assets/visual-enrichment/case-support-metadata-scopes-desktop-light.svg" width="800" height="300" alt="文書はID・原本版・出典・公開範囲、節や検索用分割単位は製品・対応版・環境と原本との対応、回答項目は自動回答可否と適用条件と専門判断を管理する。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-metadata-scopes-mobile-dark.svg" width="320" height="515"><img class="diagram-dark" src="/assets/visual-enrichment/case-support-metadata-scopes-desktop-dark.svg" width="800" height="300" alt="文書はID・原本版・出典・公開範囲、節や検索用分割単位は製品・対応版・環境と原本との対応、回答項目は自動回答可否と適用条件と専門判断を管理する。" loading="lazy" decoding="async"></picture><figcaption>管理する単位ごとに、持たせる条件を分ける</figcaption></figure>


## 09.2 生成AIは候補を作り、人間が採否を確認する

メタデータ候補は生成AIが出力し、担当者が確定する方式を設計しました。対象製品・版数・環境をAIの推測だけで確定させません。候補を原文の節と対応付け、担当者が内容をレビューし、必要に応じて修正・承認した情報を検索DBへ反映する責任分担です。

<div data-case-diagram="support-metadata-review"></div>

生成AIは候補を作成し、担当者が原文への適合性を判断して確定します。候補の生成と、業務で使える情報としての承認を分ける設計です。

<figure class="diagram diagram-static" data-visual-enrichment="case-support-metadata-approval"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-metadata-approval-mobile-light.svg" width="320" height="426"><img class="diagram-light" src="/assets/visual-enrichment/case-support-metadata-approval-desktop-light.svg" width="800" height="300" alt="AIがメタデータ候補を作成し、担当者が原文の節に照らして修正・承認し、確定情報を検索DBへ反映する。AIの推測だけで対象条件を確定しない。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-metadata-approval-mobile-dark.svg" width="320" height="426"><img class="diagram-dark" src="/assets/visual-enrichment/case-support-metadata-approval-desktop-dark.svg" width="800" height="300" alt="AIがメタデータ候補を作成し、担当者が原文の節に照らして修正・承認し、確定情報を検索DBへ反映する。AIの推測だけで対象条件を確定しない。" loading="lazy" decoding="async"></picture><figcaption>原文に対応した候補を、担当者が確認してから使う</figcaption></figure>


## 09.3 文書改訂時の更新と整合性を設計する

差分更新では、変更した原文の節と対応する属性・検索データを追跡し、本文とメタデータの版をそろえる必要があります。承認前の候補と承認済み情報を分け、新旧が混在した場合は対象を保留し、直前の整合した版へ戻せることを設計要件とします。廃止文書は検索対象やキャッシュから無効化する必要があります。

差分更新でも、新しく生成した候補は人間の承認後に有効化する設計です。変更した本文と属性の対応を保つことで、改訂前の条件が残ることや、未承認の情報が検索へ混ざることを避けます。

## 09.4 検索対象の適格性と回答許可判定を分ける

| 判定 | 確認すること | 条件を満たさない場合 |
| --- | --- | --- |
| 判定A：検索対象の適格性 | 対象機種・利用環境・対応版数に適用できる文書か | 不足条件を追加質問し、解消しなければ停止する |
| 判定B：自動回答の許可 | 回答項目が自動回答可能で、適用条件を満たし、専門判断を必要としないか | CS部へ調査結果を渡す |

回答項目の条件はCS部と協議して定めます。未承認、条件不明、競合する許可は自動回答不可とする設計です。個別の資料の適用可否や回答内容に人間の判断が必要ならCS部へ振り分けます。回答許可と停止条件を強化することは、検索適合率の改善とは別の設計です。

**AIの自己評価と、検索結果の類似度は異なる情報です。スコアの高さだけでは、回答の正しさや自動回答の許可を保証できません。** 機種・環境・版数と、回答項目の許可・適用条件を確認し、条件を満たさなければCS部が専門調査と判断を引き継ぎます。

<div data-support-dx-diagram></div>

## 09.5 停止理由と引継ぎ情報を保持する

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

有人対応は正常な処理経路の一つです。受渡しと調査再開の詳細は[第05章](/cases/customer-support-ai-dx/human-handoff/)を、処理の責任分界は[責任境界と状態遷移](/reference/responsibility-state-model/)を参照してください。
