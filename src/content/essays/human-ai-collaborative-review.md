---
title: "AI時代の品質保証 ― 人間とAIによる協働レビューの設計"
summary: "複数AIを置くだけでは検証の独立性を保証できない。テストオラクルの架空計算例から、根拠・判定基準・検証経路・権限を分け、人間とAIが互いの判断を検証するレビュー構造を考える。"
layer: publication
publication_format: essay
kind: essay
section: essays
status: draft
public: false
last_updated: "2026-12-08"
entry_points: [ai]
tags: [品質保証, HITL, AI評価, レビュー]
---

**複数AIによる検証の限界とHuman in the Loopの本質**

実装をAIに任せ、別のAIへレビューを依頼する。これは有用な方法になり得ますが、担当するAIを変えたことだけで、独立した検証が成立するわけではありません。二者が同じ誤った要求や説明を信じていれば、誤りを相互に補強する場合もあります。

私は、人間をAIの承認係にせず、AIを人間の追認係にしないレビューが必要だと考えます。本稿の焦点は、モデルの優劣やテスト数ではなく、**誰が、何を根拠に、どの経路で判定するか**です。AI生成文の信頼と読者の確認負担は[既存の生成コンテンツ論考](/essays/trust-in-ai-generated-content/)で扱います。本稿では、個々の成果物を採用するレビュー経路の設計に絞ります。一般的な受入評価の構成は[コード生成の評価と受入条件](/evaluation-hitl/code-evaluation-acceptance/)、実行時の権限と停止は[責任境界とHITL](/evaluation-hitl/responsibility-and-hitl/)へ委ねます。

## 担当主体の分離と、検証の独立性は異なる

実装担当から距離を置くことで、見落とした境界や別の解釈を発見しやすくなる可能性があります。同じAIによるセルフレビューにも、局所的な不整合、構文上の問題、未確認箇所を見つける価値があります。ただし、いずれも結果を実物や根拠と照合して評価する必要があります。

誤りの相関（Correlated Errors）は、複数の評価主体が同じ問題で似た誤りを起こす関係です。共通原因故障（Common-mode Failure）は、共有する原因によって複数の防御が同時に機能しなくなることを考える観点です。本稿では、誤った仕様、共有した要約、同じ欠落した資料などが、実装と評価へ入り込む構造を説明するために使います。特定のAIモデル間の相関を測定した主張ではありません。

異なるモデルを使うことは多様性の一つですが、両者が同じ誤仕様を正本にしていれば、モデルの違いだけでは解決しません。逆に同じモデルでも、要求から作った期待値、独立した実行手段、原資料へのアクセスを用意することには意味があります。「モデルを何種類使ったか」と「何が独立しているか」を分けます。

## 100を108にする実装は、なぜテストに通るのか

テストオラクル（Test Oracle）は、観測した振る舞いの正否を判断する基準や手続です。その正しい基準をどう得るかがTest Oracle Problemです。Barrらのサーベイは、テスト入力の生成と、出力の正否判定が別の課題であることを整理しています。[The Oracle Problem in Software Testing: A Survey](https://philmcminn.com/publications/barr2015.pdf)

ここでは単純な架空計算を使います。税制や実制度の例ではありません。要求は「入力値に10%を加算する」で、100に対する正しい期待値は110です。ところが実装AIが8%加算と取り違え、結果が108になったとします。

実装を動かして得た108を、そのままテストの期待値に採用すると、「結果は108」というテストは通ります。入力値を変えたテストを何百件生成しても、すべてを同じ誤実装から作れば、10%という要求を確かめたことにはなりません。

<figure class="diagram diagram-static editorial-figure">
<div class="editorial-wide">
<a class="diagram-light" href="/diagrams/ai-design-essays/review-oracle-wide-light.svg" aria-label="正しい期待値は、要求から作るを拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/review-oracle-wide-light.svg" width="680" height="352" alt="架空の10パーセント加算要求では100の期待値は110。誤実装の結果108を期待値へ転記すると一致してしまう。要求からの独立計算110と比較すれば不一致を検出できる。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/review-oracle-wide-dark.svg" aria-label="正しい期待値は、要求から作るを拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/review-oracle-wide-dark.svg" width="680" height="352" alt="架空の10パーセント加算要求では100の期待値は110。誤実装の結果108を期待値へ転記すると一致してしまう。要求からの独立計算110と比較すれば不一致を検出できる。" loading="lazy" decoding="async" /></a>
</div>
<div class="editorial-narrow">
<a class="diagram-light" href="/diagrams/ai-design-essays/review-oracle-narrow-light.svg" aria-label="正しい期待値は、要求から作るを拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/review-oracle-narrow-light.svg" width="280" height="528" alt="架空の10パーセント加算要求では100の期待値は110。誤実装の結果108を期待値へ転記すると一致してしまう。要求からの独立計算110と比較すれば不一致を検出できる。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/review-oracle-narrow-dark.svg" aria-label="正しい期待値は、要求から作るを拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/review-oracle-narrow-dark.svg" width="280" height="528" alt="架空の10パーセント加算要求では100の期待値は110。誤実装の結果108を期待値へ転記すると一致してしまう。要求からの独立計算110と比較すれば不一致を検出できる。" loading="lazy" decoding="async" /></a>
</div>
</figure>

実装とは独立に、要求から計算した期待値110と突き合わせれば、この誤りは検出できます。入力が任意の実数で、丸めや桁数の制限を考えない説明モデルなら、正しい式は $y=x(1+0.10)$ です。$x=100$ を代入すると $110$、誤実装 $x(1+0.08)$ は $108$ です。金額計算へ適用するなら、端数処理や数値型も別に定義する必要があります。

実装から記録した期待値にも、現行挙動を保存する回帰テストという価値があります。ただし、それは現行の振る舞いを固定する目的であり、元の要求への適合を証明するものではありません。要求自体が誤っていれば、手計算も同じ誤りを再現するため、利用目的との照合も必要です。

## VerificationとValidationを別々に問う

Verification（検証）は、仕様や定めた条件に従って成果物が作られたかを確かめることです。Validation（妥当性確認）は、その成果物が利用目的や利用者の必要を満たすかを確かめることです。両者は関連しますが、テスト成功を、そのまま目的達成へ読み替えないことが重要です。

NASAのIV&V（Independent Verification & Validation）は、技術的・管理的・財務的な独立性を区別しています。AIを別のチャットに分けたことは、この制度的な独立性を満たす証明にはなりません。本稿はNASAの認証や実施実績を主張せず、独立性を複数の側面で考える参考として使います。[NASA Software Engineering Handbook, SWE-141](https://swehb.nasa.gov/display/SWEHBVC/SWE-141+-+Software+Independent+Verification+and+Validation)

例えば記事のリンク、数式、HTMLが正しくても、説明が細分化され、読者が全体を理解できない場合があります。逆に読みやすくても、数式の成立条件が落ちていれば採用できません。内容の正確さ、表示、利用目的という異なる対象に、それぞれ確認経路を置きます。

## 独立性を五つの観点で設計する

| 観点 | 分ける対象 | 実際に確かめること |
| --- | --- | --- |
| 主体 | 実装と評価の担当 | 同じ説明を言い換えただけでないか |
| 根拠へのアクセス | 実装者の要約と原資料 | 評価者が要求、原文、実コードを参照できるか |
| 判定基準 | 実装結果と受入条件 | 実装の結果に合わせて期待値を書き換えていないか |
| 検証経路 | 一つの生成結果と別手段 | 手計算、静的解析、実行、画面操作等で何を確認したか |
| 承認権限 | 指摘、修正、最終採用 | 誰が残存リスクを受け入れ、どの版を承認するか |

職務分離（Separation of Duties）は、単独の主体に変更と承認を集中させない統制の考え方です。全変更に同じ人数を置くことを意味しません。影響が小さい修正と、認証や保存データの移行では必要な深さが異なります。高リスクなのに評価者が根拠へアクセスできない場合、人数を増やす前に検証可能性を改善します。

要求追跡可能性（Requirements Traceability）は、要求と設計、検証、結果を結び付けることです。受入条件（Acceptance Criteria）を先に合意し、証拠に基づくレビュー（Evidence-based Review）で、何が確認でき、何が残ったかを示します。「合格」とだけ記した報告より、対象版、入力、期待結果、実結果、適用範囲が追える記録が役立ちます。

## 人間とAIに、同じ実物を見る経路を用意する

Rosariumの制作では、Codexが実装、セルフレビュー、テスト、証跡の用意を担い、セリーヌによるレビューと、著者による実物確認・公開判断を別の工程として扱っています。これはリポジトリの公開手順と著者のレビュー指示で確認できる運用の構成です。すべての過去変更で同じ深さの独立再検証を実施した、という主張ではありません。

本稿自体も、この工程のレビュー候補です。セリーヌが原稿や実装をすでに検証したとは扱いません。以下は、工程ごとに何を確認できる状態にすべきかを示します。

| 担当 | 主に担う作業 | 追認にしないための条件 |
| --- | --- | --- |
| Codex | 実装、セルフレビュー、テスト、証跡提出 | 成功だけでなく失敗、対象外、未確認条件も報告する |
| セリーヌ | 要求・原資料・技術・論理・検証方法の評価 | Codexの結論だけでなく、原稿、図、根拠、対象版を参照する |
| 著者 | 実物、利用目的、実用性、必要性、設計判断、最終受入 | AIの評価前後に自ら確認し、許容できない点を指摘する |

担当は排他的ではありません。著者も技術的な誤りを検証し、AIも目的や機能の必要性を問い直します。双方が同じ結論を出すことを目標とせず、不一致を、要求の解釈や検証範囲の差を調べる入口にします。

<figure class="diagram diagram-static editorial-figure">
<div class="editorial-wide">
<a class="diagram-light" href="/diagrams/ai-design-essays/review-paths-wide-light.svg" aria-label="結論を引き継がず、根拠へ戻るを拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/review-paths-wide-light.svg" width="680" height="354" alt="要求と対象版を共有し、Codexの実装・テスト、セリーヌの根拠・論理の評価、著者の実物・目的の評価を照合する。不一致は根拠と対象版へ戻って確認し、人間が最終判断する。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/review-paths-wide-dark.svg" aria-label="結論を引き継がず、根拠へ戻るを拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/review-paths-wide-dark.svg" width="680" height="354" alt="要求と対象版を共有し、Codexの実装・テスト、セリーヌの根拠・論理の評価、著者の実物・目的の評価を照合する。不一致は根拠と対象版へ戻って確認し、人間が最終判断する。" loading="lazy" decoding="async" /></a>
</div>
<div class="editorial-narrow">
<a class="diagram-light" href="/diagrams/ai-design-essays/review-paths-narrow-light.svg" aria-label="結論を引き継がず、根拠へ戻るを拡大表示"><img class="diagram-light" src="/diagrams/ai-design-essays/review-paths-narrow-light.svg" width="280" height="650" alt="要求と対象版を共有し、Codexの実装・テスト、セリーヌの根拠・論理の評価、著者の実物・目的の評価を照合する。不一致は根拠と対象版へ戻って確認し、人間が最終判断する。" loading="lazy" decoding="async" /></a>
<a class="diagram-dark" href="/diagrams/ai-design-essays/review-paths-narrow-dark.svg" aria-label="結論を引き継がず、根拠へ戻るを拡大表示"><img class="diagram-dark" src="/diagrams/ai-design-essays/review-paths-narrow-dark.svg" width="280" height="650" alt="要求と対象版を共有し、Codexの実装・テスト、セリーヌの根拠・論理の評価、著者の実物・目的の評価を照合する。不一致は根拠と対象版へ戻って確認し、人間が最終判断する。" loading="lazy" decoding="async" /></a>
</div>
</figure>

原稿と画面、ログの対象コミットがずれていると、正しい指摘でも修正版の確認にはなりません。承認対象をコミットなどの不変な版へ結び付け、その後の実質変更では必要な範囲の承認を更新します。レビュー資料をそろえることと、実際に独立レビューを受けたことも区別します。

## Human in the Loopを、形式的承認にしない

Automation Biasは、自動化された推奨を過信して確認を弱める偏りです。Confirmation Biasは、自分の仮説を支持する情報を選びやすい偏りです。Rubber Stampingは、内容を検討せず形式的に承認する状態として用います。人間も誤るため、最終判断を人間に置くだけでは十分ではありません。

NIST AI RMF 1.0の付録Cは、人間とAIの役割・責任を区別し、認知的な偏りや相互作用の限界を扱っています。ここでは一般的なリスク管理の根拠として参照し、複数AIレビューの効果を定量的に証明する資料とは扱いません。[NIST AI RMF Appendix C](https://airc.nist.gov/airmf-resources/airmf/appendices/app-c-ai-risk-management-and-human-ai-interaction/)

Goddardらのシステマティックレビューは、自動化バイアスに関する複数領域の研究を医療の意思決定支援を重視して整理しています。本稿で確認できたのは公開抄録までであり、個別実験の効果量や、開発AIのレビューへ直接当てはまる割合は引用しません。[Automation bias: a systematic review, 2012](https://doi.org/10.1136/amiajnl-2011-000089)

対策として、AIの総合判定を読む前に、著者が目的と主要な懸念を記録する方法が考えられます。AIにも反証と未確認点を求め、指摘には原資料や再現条件を添えます。食い違いは多数決で処理せず、対象版と根拠へ戻して調べます。これは本稿の設計提案であり、効果を測定した手法ではありません。

レビューする時間、必要な専門知識、停止や差戻しの権限も必要です。確認量が処理能力を超えれば、承認が流れ作業になります。リスクに応じて対象を絞り、判断不能を認め、必要なら専門家へ移管します。HITLは「最後に人がクリックした」という実績ではなく、人が判断を変えられる構造として評価すべきです。

## 正確さだけでなく、必要性まで問い直す

Rosariumでは、統合したEssayの内容を保ちながらBookへ再構成した履歴や、動作していたPWA・独自更新ボタンの必要性を再評価して廃止した履歴があります。これらはGitと著者の指示で確認できる設計変更です。テストの合格が、形式や機能をそのまま採用する理由にはならない例として扱えます。協働による品質向上率を示す事例ではありません。

また、RosariumのURL、分類、計測属性を変えたなら、Analytics側への影響は別システムの確認対象です。ここでその整合性がすべて検証済みとは主張しません。成果物の境界を越えた影響を、担当と確認結果付きで扱うことが必要です。

AI時代の品質保証に必要なのは、レビュー担当AIを増やすことだけではありません。異なる視点から実物と根拠へアクセスし、判定基準と検証結果を照合し、互いの見落としを補完できる構造です。最終判断は人間が行いますが、その人間自身も問い、調べ、判断を更新する主体でなければなりません。
