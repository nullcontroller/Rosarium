---
title: 責任境界・状態モデル
summary: "能力・権限・説明責任を区別し、候補生成・検証・レビュー・承認・実行・監視の状態と確認条件を定義する。版、適用範囲、失敗・失効を含む共通の参照モデル。"
layer: reference
kind: principle
section: evaluation-hitl
status: stable
last_updated: "2026-12-03"
order: 40
tags: [責任境界, HITL]
updated_at: "2026-09-22"
published_at: "2026-09-23"
publication_date_basis: fallback
---

<!-- reference-category: governance; tags: gen-ai -->

<!-- reference-structure: introduction -->

## 責任境界・状態モデル

処理を実施できる能力、実施してよい権限、結果を説明・是正する責任を分ける。以下はRosariumで用いる参照用の語彙であり、全システムに同じ工程数や順序を要求する規格ではない。

<span id="capabilityauthorityaccountability"></span>

<!-- reference-category: governance; tags: gen-ai -->

<!-- reference-structure: note; into: 説明責任（Accountability） -->

### 能力・権限・説明責任

|概念|定義|識別する対象|
|---|---|---|
|<!-- reference-category: governance -->能力（Capability）|所定の条件で処理を行えること|タスク、性能、適用範囲|
|<!-- reference-category: governance -->権限（Authority）|指定した操作を実施・確定することへの許可|操作、対象、条件、期間、上限、取消方法|
|<!-- reference-category: governance -->説明責任（Accountability）|結果の説明と、必要な是正に責任を負うこと|責任主体、説明・是正の範囲|

AIが候補生成や検査を担うことは、業務上の最終責任の移転を意味しない。実装担当、レビュー担当、承認者、実行主体は別々に記録する。同一人物が複数の役割を持つ場合も、どの役割で何を判断したかを区別する。

<!-- reference-category: quality; tags: gen-ai -->

<!-- reference-structure: note; into: 機械検証 -->

### 判断・検証・承認・実行

|行為|確認する問い|得られるもの|
|---|---|---|
|<!-- reference-category: governance -->判断|条件・根拠に照らして何を選ぶか|候補の選択、理由、未解決点|
|<!-- reference-category: quality -->機械検証|定義済みの型・範囲・仕様等を満たすか|対象版、検査項目、結果|
|<!-- reference-category: quality -->内容レビュー|目的・影響・例外に照らして妥当か|確認範囲、指摘、評価|
|<!-- reference-category: governance -->承認|権限者が指定範囲での採用・実行を許可するか|承認主体、対象版、範囲、有効条件|
|<!-- reference-category: operations; tags: quality -->実行|対象システムへ変更が適用されたか|処理結果、反映先、失敗や部分反映の状態|

検証の合格、承認の取得、実行の成功は異なる事実である。テストが通った範囲と業務目的への適合も区別する。形式的な証明検査については[健全性の定義](/reference/glossary/#soundness)と、採用する公理・意味論の範囲を確認する。

<!-- reference-category: quality; tags: gen-ai -->

<!-- reference-structure: note; into: 成果物の状態 -->

### 成果物の状態

状態は、**成果物の特定の版**について、どの確認を終えたかを示す。実行処理の稼働状態とは区別する。

|状態名|意味|確認する記録|
|---|---|---|
|<!-- reference-category: quality; tags: gen-ai -->生成済み<br /><span lang="en">Generated</span>|候補が作られた|入力・作成主体・版・時刻|
|<!-- reference-category: quality; tags: gen-ai -->根拠関連付け済み<br /><span lang="en">Evidence Linked</span>|根拠と由来が対応付いた|資料の版・出典・対象の主張|
|<!-- reference-category: quality -->検証済み<br /><span lang="en">Verified</span>|指定した機械検査に合格した|対象版・検査条件・結果|
|<!-- reference-category: quality -->レビュー済み<br /><span lang="en">Reviewed</span>|指定した担当が内容を確認した|担当・範囲・指摘と処理状況|
|<!-- reference-category: governance -->承認済み<br /><span lang="en">Approved</span>|権限者が指定範囲の利用を許可した|承認対象版・条件・有効期限|
|<!-- reference-category: operations; tags: quality -->実行済み<br /><span lang="en">Executed</span>|指定した反映処理が成功した|対象・結果・反映確認|
|<!-- reference-category: operations; tags: quality -->監視中<br /><span lang="en">Monitored</span>|実行後の結果を所定の方法で観測している|観測対象・期間・逸脱と対応|

根拠の関連付けは、根拠の正しさの確認そのものではない。レビュー済みは指摘の解消や承認を自動的に意味しない。監視中も、過去の全処理が正しかったことを示す状態ではない。

<figure class="diagram diagram-static" data-visual-enrichment="reference-verification-approval"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/reference-verification-approval-mobile-light.svg" width="320" height="515"><img class="diagram-light" src="/assets/visual-enrichment/reference-verification-approval-desktop-light.svg" width="800" height="300" alt="Verifiedは指定機械検査への合格、Reviewedは指定担当の内容確認、Approvedは権限者による特定版と範囲の利用許可。成果物の状態のうち三つの確認を抜き出し、必須の直線的順序や自動承認を表さない。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/reference-verification-approval-mobile-dark.svg" width="320" height="515"><img class="diagram-dark" src="/assets/visual-enrichment/reference-verification-approval-desktop-dark.svg" width="800" height="300" alt="Verifiedは指定機械検査への合格、Reviewedは指定担当の内容確認、Approvedは権限者による特定版と範囲の利用許可。成果物の状態のうち三つの確認を抜き出し、必須の直線的順序や自動承認を表さない。" loading="lazy" decoding="async"></picture><figcaption>機械検証・内容確認・承認は、別の確認を表す</figcaption></figure>


<!-- reference-category: quality; tags: gen-ai -->

<!-- reference-structure: note; into: 状態遷移と失効 -->

### 状態遷移と失効

状態遷移は、対象版の前状態、実施する操作、満たすべき条件、成功後の状態を指定する関係である。入力、成果物、根拠、適用条件が変われば、以前の検証や承認がそのまま有効かを再判定する。

|契機|遷移・記録の意味|
|---|---|
|<!-- reference-category: quality -->検証失敗・レビュー差戻し|不合格や修正待ちを記録。合格・承認へ進めない|
|<!-- reference-category: governance -->権限者の承認|確認済みの対象版と範囲へ承認を結び付ける|
|<!-- reference-category: operations; tags: quality -->実行要求の受付|要求を受け付けた段階。実行成功とは別|
|<!-- reference-category: operations; tags: quality -->実行失敗・部分反映|失敗箇所と反映済み範囲を記録。全体を実行済みにしない|
|<!-- reference-category: governance -->版・前提・権限の変更|既存の検証・承認の有効性を再確認し、失効や再確認待ちを示す|
|<!-- reference-category: operations; tags: quality -->変更取消し・復旧|元の状態へ戻せた範囲と残った影響を記録|

これらは状態の定義であり、実行の原子性、重複防止、完全な復旧を保証するものではない。並列工程がある場合は、確認済み事項の集合と対象版を管理し、一つの直線的な状態名だけで全工程を表さない。

<span id="human-in-the-loopを置く条件"></span>

<!-- reference-category: governance; tags: gen-ai -->

### 人間へ判断を戻す条件

人間への移管は、影響の大きさ・可逆性、根拠不足、権限の境界、自動検査で確認できる範囲、例外の有無に応じて定める。許可した定型処理を自動実行する場合も、適用条件と責任主体を明示する。

移管時の情報は、元入力、候補、根拠、対象版、検証結果、未解決点、必要な判断である。人間レビューを加えた事実だけで品質を保証したと扱わず、その判断に必要な情報と権限が揃っているかを確認する。

責任主体と役割分担の一般的な観点：[NIST AI RMF CoreのGOVERN](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/)。上記の英語状態名と遷移は本サイトの参照モデルであり、NISTの状態規格として引用するものではない。
