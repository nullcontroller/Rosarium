---
summary: "文書改訂時の差分と影響範囲を再判定し、修正候補も修正不要の判定も人間が確認して、本文と属性を同じ版で反映する設計を説明します。"
layer: publication
title: "11. 文書改訂後も本文とメタデータの整合性を維持する"
kind: case
section: cases
status: published
created_at: "2026-09-28"
last_updated: "2026-12-13"
entry_points: [ai, dx]
primaryCategory: business-transformation
secondaryCategories: []
tags: [Applied AI, DX, Design Principles, System Architecture]
published_at: "2026-09-28"
source:
  type: repository
  url: https://github.com/nullcontroller/Rosarium
series: customer-support-ai-dx
series_title: 生成AI / RAGによる顧客サポートDX
order: 11
---

<a id="1-aiから始めず価値と業務課題から始める" aria-hidden="true"></a>
<a id="10-技術導入ではなく業務変革として評価する" aria-hidden="true"></a>
<a id="2-全自動化を目的にしない" aria-hidden="true"></a>
<a id="3-aiqaシステム人間knowledgeの責任を分ける" aria-hidden="true"></a>
<a id="3-aiqaシステム人間参照資料の責任を分ける" aria-hidden="true"></a>
<a id="3-ai人間既存システムの責任境界を設計する" aria-hidden="true"></a>
<a id="4-semantic-similarityだけでknowledgeを選ばない" aria-hidden="true"></a>
<a id="4-意味の近さだけで回答根拠を選ばない" aria-hidden="true"></a>
<a id="5-aiには停止条件が必要である" aria-hidden="true"></a>
<a id="6-hitlでは情報を失わずに引き継ぐ" aria-hidden="true"></a>
<a id="6-人間へ判断を委ねるときも情報を引き継ぐ" aria-hidden="true"></a>
<a id="7-フィージビリティ確認と業務上の評価を分ける" aria-hidden="true"></a>
<a id="8-uxは利用者に内部構造を理解させない" aria-hidden="true"></a>
<a id="8-利用者に内部構造の理解を求めない" aria-hidden="true"></a>
<a id="9-導入後のevaluation-loopまで設計する" aria-hidden="true"></a>
<a id="9-評価で見つかった問題を方式改善へ戻す" aria-hidden="true"></a>
<a id="summary-第1回pocの課題をrag管理システムの設計へつなぎ第2回pocで目標を達成した事例からデータ管理と人間による判断の役割を整理しますlayer-publicationtitle-11-検索対象制御と回答許可の設計判断kind-casesection-casesstatus-publishedcreated_at-2026-09-28last_updated-2026-11-27entry_points-ai-dxprimarycategory-business-transformationsecondarycategories-tags-applied-ai-dx-design-principles-system-architecturepublished_at-2026-09-28sourcetype-repositoryurl-httpsgithubcomnullcontrollerrosariumseries-customer-support-ai-dxseries_title-生成ai--ragによる顧客サポートdxorder-11" aria-hidden="true"></a>
<a id="111-意味の近さと適用条件を分ける" aria-hidden="true"></a>
<a id="114-pocの確認範囲と本番適用を分ける" aria-hidden="true"></a>
<a id="115-本番適用前に残る課題" aria-hidden="true"></a>

文書の一部を更新しただけで全節の属性を確認し直す方式では、更新負担が大きくなり、必要な改訂が滞るおそれがあります。私は、差分と影響範囲を基に確認対象を絞り、本文とメタデータを整合した状態で反映する運用保守の仕組みを設計しました。差分更新などの管理機能は実装しましたが、実運用は行っていません。業務での確認負担の軽減や、継続的な品質維持の効果はまだ測定していません。

## 全節の再確認を避け、変更箇所と影響範囲へ確認を絞る

新規登録時に正しい属性を作れても、資料の一部を更新するたびに全節を確認し直す方式では、管理が続かなくなるおそれがあります。そこで、改訂前後の差分から変更した節を特定し、影響する範囲に対してメタデータの再判定を行う設計にしました。

変更のない節は、適用条件も変わらないことを前提に承認済みの情報を再利用します。ただし、本文が同じでも、文書全体の対象版数などが変われば影響する節は再確認が必要です。本文の差分だけを見て、条件が変わっていないと決めつけないことが重要です。

再判定した結果、メタデータの修正が必要なら、変更本文と修正候補を担当者へ提示します。担当者は文書全体を読み直す代わりに、変更箇所、影響範囲、候補の妥当性を確認します。レビューをなくすためではなく、判断に必要な情報を絞って示すための仕組みです。

## 修正不要という判定も、承認を省略しない

システムが属性の修正は不要と判断しても、その判定が誤っていれば本文と適用条件が食い違います。そのため、修正不要の場合も、改訂前後の差分と判定結果を担当者へ提示し、確認・承認後に更新する設計としました。

候補を修正した場合だけ人間が確認し、変更なしと判定した場合は無条件で反映する、という非対称な処理にはしません。確認対象を減らしつつ、生成AIの判断を業務上の承認と同一視しないことを重視しました。

## 承認した本文とメタデータを、整合した版として反映する

本文だけを先に新しくすると、旧版の属性で新しい手順を検索する可能性があります。逆に属性だけを先に変えると、条件に対応しない旧本文を取得するおそれがあります。本文とメタデータを同じ版として管理し、承認と登録がそろってから検索対象を切り替える設計にしました。

未承認の新版や更新途中のデータを自動回答へ混ぜません。更新が完了しない場合は、新版の反映を保留し、整合した既存データを維持します。旧版を利用する顧客への回答と、更新途中の新版を誤って使うことは区別する必要があります。

一方、原本自体が正しく改訂されなければ、検索用データの同期だけでは誤りを検知できません。仕様変更を原本へ反映する責任は文書の管理部門に残ります。システム側で確認できる整合性と、業務側で保証する内容の正しさの境界です。

## 設計の到達点と、未確認の運用効果

この設計では、AIの候補生成、担当者による承認、本文と属性の対応、改訂時の差分確認を一つの管理の流れとして扱いました。回答品質の改善を一回のPoCだけで終わらせず、改訂後も維持できる条件を具体化した点が、運用保守を設計した意味です。

差分更新による実際のレビュー工数削減、全資料への適用、本番運用の開始や総運用工数は、本書では確認済みの成果として示しません。管理機能の実装と、実運用での品質・負担の確認を区別しています。PoCで確かめた検索対象制御の有効性と、継続利用に必要な設計内容を分けています。
