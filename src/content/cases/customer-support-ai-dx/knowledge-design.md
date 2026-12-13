---
summary: "PoCで確認した品質を維持するため、原本と検索用データを分離し、節IDによる対応付け、候補生成、人間の承認、差分確認、整合した版の反映を設計しました。"
layer: publication
title: "06. メタデータを継続的に管理するための運用保守設計"
kind: case
section: cases
status: published
created_at: "2026-09-28"
last_updated: "2026-12-13"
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
order: 6
---

<a id="support-dx-flow-title" aria-hidden="true"></a>

<a id="support-dx-flow" aria-hidden="true"></a>

<a id="support-detail-feedback" aria-hidden="true"></a>

<a id="support-detail-response" aria-hidden="true"></a>

<a id="support-detail-human" aria-hidden="true"></a>

<a id="support-detail-decision" aria-hidden="true"></a>

<a id="support-detail-genai" aria-hidden="true"></a>

<a id="support-detail-rag" aria-hidden="true"></a>

<a id="support-detail-knowledge" aria-hidden="true"></a>

<a id="support-detail-customer" aria-hidden="true"></a>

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
<a id="111-文書の似ている度合いだけで判断しない" aria-hidden="true"></a>
<a id="112-検索品質をデータ管理基盤から支える" aria-hidden="true"></a>
<a id="113-検索対象制御と回答許可を分ける" aria-hidden="true"></a>
<a id="114-pocの結果から設計判断を評価する" aria-hidden="true"></a>

<a id="aiの自信度だけで回答を決めない" aria-hidden="true"></a>
<a id="confidence-scoreを単独の責任者にしない" aria-hidden="true"></a>
<a id="fail-safeとしてのhitl" aria-hidden="true"></a>
<a id="停止判定をシステム条件へ落とす" aria-hidden="true"></a>
<a id="回答できそうかではなく回答してよいか" aria-hidden="true"></a>
<a id="回答許可条件を明確にする" aria-hidden="true"></a>
<a id="安全のために必要な場面で人間へ戻す" aria-hidden="true"></a>
<a id="改善後の全体構成" aria-hidden="true"></a>
<a id="検索対象の適格性と自動回答の許可を分ける" aria-hidden="true"></a>
<a id="summary-文書と節の適用条件を管理し生成aiのメタデータ候補を担当者がレビュー修正承認する方式を設計検索対象の適格性と回答許可を分けますlayer-publicationtitle-09-メタデータ管理方式の設計kind-casesection-casesstatus-publishedcreated_at-2026-09-28last_updated-2026-11-25entry_points-ai-dxprimarycategory-business-transformationsecondarycategories-system-transformationtags-fail-safe-hitl-責任境界-ai-governancepublished_at-2026-09-28sourcetype-repositoryurl-httpsgithubcomnullcontrollerrosariumseries-customer-support-ai-dxseries_title-生成ai--ragによる顧客サポートdxorder-9" aria-hidden="true"></a>
<a id="091-文書単位と節単位を分ける" aria-hidden="true"></a>
<a id="094-検索対象の適格性と回答許可判定を分ける" aria-hidden="true"></a>
<a id="091-文書全体の情報と節ごとの適用条件を分ける" aria-hidden="true"></a>
<a id="092-生成aiは候補を作り人間が採否を確認する" aria-hidden="true"></a>
<a id="093-文書改訂時の更新と整合性を設計する" aria-hidden="true"></a>
<a id="094-検索に使える文書か回答してよい案件かを分ける" aria-hidden="true"></a>
<a id="095-停止理由と引継ぎ情報を保持する" aria-hidden="true"></a>

<a id="メタデータの管理場所を選ぶ" aria-hidden="true"></a>
<a id="公開範囲は検索適合性と別に守る" aria-hidden="true"></a>
<a id="参照資料を継続して管理する" aria-hidden="true"></a>
<a id="対象に合う文書の中でベクトル検索する" aria-hidden="true"></a>
<a id="文書とメタデータを整備する" aria-hidden="true"></a>
<a id="文書単位と回答項目単位を分ける" aria-hidden="true"></a>
<a id="最低限の登録では対象条件をそろえられない" aria-hidden="true"></a>
<a id="検索対象の適格性と回答許可を分ける" aria-hidden="true"></a>
<a id="summary-検索品質を支えるrag管理システムを新規設計構築既存の製品情報システムrag管理システム顧客向けqaシステムの責務とデータの流れを分けますlayer-publicationtitle-08-rag管理システムのアーキテクチャkind-casesection-casesstatus-publishedcreated_at-2026-09-28last_updated-2026-11-25entry_points-ai-dxprimarycategory-system-transformationsecondarycategories-tags-rag-knowledge-architecture-context-groundingpublished_at-2026-09-28sourcetype-repositoryurl-httpsgithubcomnullcontrollerrosariumseries-customer-support-ai-dxseries_title-生成ai--ragによる顧客サポートdxorder-8" aria-hidden="true"></a>
<a id="081-なぜrag管理システムを新規構築したのか" aria-hidden="true"></a>
<a id="081-検索へ渡す資料を管理する仕組みを作る" aria-hidden="true"></a>
<a id="082-三つのシステムの責務を分ける" aria-hidden="true"></a>
<a id="083-検索用データへ至る設計上の経路" aria-hidden="true"></a>
<a id="084-原本管理と検索用管理を分ける判断" aria-hidden="true"></a>
<a id="085-qaシステムの検索へ接続する" aria-hidden="true"></a>

メタデータによる絞込みがPoCで有効でも、製品資料の改訂に合わせて更新できなければ、業務で品質を維持できません。そこで、原本文書と検索用データを分け、節ごとの候補生成・確認・承認・更新を管理する仕組みを設計しました。本章は継続利用のための設計を説明するもので、すべての機能を実装して本番運用を開始したという報告ではありません。

## QAシステムと、資料を整備するRAG管理基盤を分ける

顧客の問い合わせに応じる処理へ、文書取込みや候補レビューを直接混在させると、対話の処理と資料更新の責任が不明確になります。そこで、顧客向けQAは問い合わせ、条件確認、検索、回答、有人引継ぎを担い、RAG管理基盤は検索へ渡す情報を整える役割としました。

| システム | 担当する処理 | 人間の判断との境界 |
| --- | --- | --- |
| 既存の製品情報システム | 仕様書・FAQ・障害情報の原本と改訂の管理 | 文書の内容と改訂は管理部門が責任を持つ |
| 新規RAG管理基盤 | 原本取込み、節分割、属性候補、確認・承認、検索用データへの反映 | AIの候補をそのまま確定情報にしない |
| 新規の顧客向けQA | 条件確認、検索対象制御、根拠付き回答、停止と有人引継ぎ | 専門判断が必要な問い合わせをCS部へ渡す |

新しいQA・RAG管理を設計した事例であり、専用の既存問い合わせ支援システムを改修した事例ではありません。原本を管理する仕組みは利用しつつ、検索用の管理を別の責務として具体化しました。

<div data-case-diagram="support-rag-management"></div>

## 原本を変更せず、節IDで本文と属性を対応付ける

原本へ検索用の属性を直接書き込む方式では、文書管理部門の作業や既存の利用方法へ影響します。そこで、取り込んだ文書を節単位に分割し、節IDを付け、検索用本文とメタデータDBの属性を同じIDで結び付ける構造を設計しました。

この対応があれば、検索結果からどの文書のどの節を根拠にしたかを追跡できます。原本の版と検索用の版も区別し、改訂時に本文だけ、あるいは属性だけが先に切り替わらないようにします。原本側の管理責任は維持し、検索のための整備をRAG管理基盤へ集約する考え方です。

## 候補の生成は自動化し、採否は管理者が確認する

すべての節について対象製品・版数・利用環境を人手で入力し続けると、文書の増加と改訂がそのまま担当者の負担になります。そのため、文書タイトルや既存の製品情報から製品・版数を、節の本文からOSや接続方式などの利用環境を抽出し、候補を生成する方式としました。

ただし、候補を生成できることと、正しい適用条件を確定できることは異なります。技術文書は製品担当者、FAQはCS部の担当者が本文と候補を照合し、必要な修正を行って承認する設計です。人間による承認を通過した情報だけを検索に利用します。

<div data-case-diagram="support-metadata-review"></div>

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

差分更新による実際のレビュー工数削減、全資料への適用、本番運用の開始や総運用工数は、本書では確認済みの成果として示しません。PoCで確かめた検索対象制御の有効性と、継続利用に必要な設計内容を分けています。
