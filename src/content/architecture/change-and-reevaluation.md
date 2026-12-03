---
summary: "処理の追跡と構成の版管理から、SLO、再評価、段階公開、復旧をつなぐ。モデルだけでなくシステム全体の変更を判断する条件を整理する。"
layer: ai-design
design_topic: lifecycle-operations
title: "AIシステムの運用・変更管理 ― 観測、SLO、再評価、復旧をつなぐ"
kind: architecture
section: architecture
status: published
last_updated: "2026-12-04"
tags:
  - architecture
published_at: "2026-09-23"
source:
  type: wiki
  url: https://github.com/nullcontroller/Rosarium/wiki/AI%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0%E3%81%AE%E5%A4%89%E6%9B%B4%E3%83%BB%E5%86%8D%E8%A9%95%E4%BE%A1%E8%A8%AD%E8%A8%88
  original_type: wiki
  slug: AIシステムの変更・再評価設計
  topics: []
publication_date_basis: fallback
---

AIシステムの運用では、変化に気付くことと、その変化へ対応できることが必要です。処理と構成の記録から品質を観測し、再評価、段階公開、復旧へつなぎます。本稿は、観測する証拠と、変更を採否する条件を一つの運用サイクルとして扱います。

<span id="former-observability-and-slo--aiシステムのオブザーバビリティとslo設計" aria-hidden="true"></span>



<span id="aiシステムの変更再評価設計" aria-hidden="true"></span>



<a id="統合記事の入口"></a>

## 運用の品質を観測できるようにする

<a id="former-observability-and-slo"></a>

<h3 id="former-observability-and-slo--はじめに">はじめに</h3>


AIシステムが動いていることと、正しく役立っていることは違う。

サーバーが正常でも、AIが古い文書を使って回答しているかもしれない。エラーが出ていなくても、答えるべき質問を大量に拒否しているかもしれない。

システムの内部で何が起きたかを、外部の記録から調べられる性質をオブザーバビリティという。

AIシステムでは、次の二つを両方見る必要がある。

- 技術的に動いているか
- 業務上、期待した結果を出しているか


<h3 id="former-observability-and-slo--監視とオブザーバビリティの違い">監視とオブザーバビリティの違い</h3>


監視は、事前に決めた異常を見つける活動である。

たとえば、エラー率が5%を超えた、応答が10秒以上かかった、といった条件を検知する。

オブザーバビリティは、想定していなかった問題が起きたときにも、記録をたどって原因を調べられるようにする考え方である。

AIの誤回答は原因が一つとは限らない。

- 質問の解釈を誤った
- 検索が古い文書を選んだ
- モデルが根拠を読み違えた
- 出力検証が見逃した
- 人間承認で誤って採用した

この経路を後からたどれなければ、改善できない。


<h3 id="former-observability-and-slo--一回の処理をつなげて記録する">一回の処理をつなげて記録する</h3>


利用者の一回の依頼には、検索、AI生成、ツール実行、承認など複数の処理が含まれる。

各処理へ共通の識別番号を付けると、一連の流れをつなげて確認できる。

たとえば、誤回答について次を調べられる。

1. どの質問を受けたか
2. どの文書を検索したか
3. どのモデルとプロンプトを使ったか
4. どの検証を通ったか
5. 誰が承認したか
6. 外部システムへ何を反映したか

この一連の記録をトレースという。


<h3 id="former-observability-and-slo--三種類の記録を使い分ける">三種類の記録を使い分ける</h3>



<h3 id="former-observability-and-slo--メトリクス">メトリクス</h3>


一定時間ごとの件数や割合である。

- 利用件数
- エラー率
- 平均待ち時間
- 拒否率
- 人間への移管率
- 一件あたりの費用

全体傾向を見るのに向いている。

<h3 id="former-observability-and-slo--ログ">ログ</h3>


個別に起きた出来事の記録である。

- 文書検索に失敗した
- 禁止されたツール実行を拒否した
- 人間が回答を修正した
- モデルを切り替えた

<h3 id="former-observability-and-slo--トレース">トレース</h3>


一回の依頼が、どの処理を通ったかをつなげた記録である。

三つは代替関係ではない。傾向をメトリクスで見つけ、ログとトレースで原因を調べる。


<h3 id="former-observability-and-slo--質問全文を保存すればよいとは限らない">質問全文を保存すればよいとは限らない</h3>


AIの質問や回答には、個人情報、顧客情報、ソースコード、社内機密が含まれることがある。

調査しやすさだけを考えて全文を保存すると、監視基盤そのものが大きな情報漏えい源になる。

目的に応じて保存範囲を変える。

- 件数や時間だけ保存する
- 本文を伏せ、文書番号や版だけ保存する
- 問題が起きた処理だけ、権限を限定して保存する
- 保存期間を短くする

本文を保存しない場合でも、原因を調べられる識別情報は残す。


## 構成の版と観測結果を結び付ける

<h3 id="1-system-versionをbundleで表す">System VersionをBundleで表す</h3>


処理時点 $t$ のVersionを、説明用に次の組として置く。

$$
v_t
=
(M_t,P_t,K_t,R_t,T_t,V_t,W_t,G_t)
$$

| 記号 | 構成要素 |
|---|---|
| $M$ | Model、Provider、推論設定 |
| $P$ | System Instruction、Prompt Template、Example |
| $K$ | Canonical Knowledge、文書、Data |
| $R$ | Chunking、Embedding、Index、Retriever、Reranker |
| $T$ | Tool、外部API、Permission |
| $V$ | Validator、Judge、Rule、Threshold |
| $W$ | Workflow、Routing、再試行、停止条件 |
| $G$ | Owner、Approval、Policy、Risk区分 |

実際のBundleには、各構成要素の識別子、Hash、Release時刻、Ownerを含める。

一つの要素だけをRollbackしても、互換性が崩れる場合がある。そのためRollbackもBundle単位を基本とする。


<h3 id="2-変更の種類">変更の種類</h3>


| 変更 | 起こり得る影響 | 代表的な再評価 |
|---|---|---|
| Model・Provider | 推論能力、拒否、形式、Latency、Cost | 全体Regression、境界、Safety、性能 |
| Prompt・Example | Task達成、制約遵守、表現、Tool選択 | Prompt Ablation、代表Task、攻撃入力 |
| Knowledge・Data | 事実、適用範囲、鮮度、削除漏れ | Coverage、正本整合、版・権限 |
| Retrieval | 取得根拠、順位、Context量 | Recall@k、Precision@k、Groundedness |
| Tool・API | 外部作用、失敗形式、権限、互換性 | Contract Test、Dry-run、権限、冪等性 |
| Validator・閾値 | False Accept、False Reject、Coverage | FAR、FRR、Selective Risk |
| Workflow | 誤り伝播、Loop、停止、移管 | 状態遷移、Timeout、Recovery |
| UI・利用者導線 | 入力分布、誤利用、依存度 | Usability、Human Override、Feedback |
| Policy・法令 | 許可範囲、記録、説明、保持 | Governance Review、Access Control |

「文言を少し変えただけ」「文書を追加しただけ」でも、境界入力や検索順位が変わる可能性がある。


<h3 id="former-observability-and-slo--版を記録する">版を記録する</h3>


同じサービス名でも、中身は変わる。

- モデル
- プロンプト
- 検索インデックス
- 参照文書
- 出力検証
- 外部ツール
- ワークフロー

問題が起きた時刻だけ記録しても、その時点でどの組み合わせが動いていたか分からなければ再現できない。

一回の処理ごとに、主要な構成要素の版を結び付ける。


## SLO・ドリフト・変更を再評価の契機にする

<h3 id="former-observability-and-slo--技術指標と品質指標を分ける">技術指標と品質指標を分ける</h3>


技術指標は、システムが動いているかを見る。

- 成功率
- エラー率
- レイテンシ
- タイムアウト率
- 外部ツールの失敗率

品質指標は、結果が役立っているかを見る。

- 正しい根拠を示した割合
- 人間が修正した割合
- 答えるべき質問へ答えた割合
- 答えてはいけない質問を拒否した割合
- 利用者が問題を解決できた割合

技術指標が正常でも品質は悪化し得る。両方を一つの画面で見られるようにする。


<h3 id="former-observability-and-slo--sloで正常の基準を決める">SLOで「正常」の基準を決める</h3>


SLOは、サービスがどの水準を満たすべきかを定めた目標である。

たとえば次のように決める。

- 95%の回答を5秒以内に返す
- 権限外文書の検索を0件にする
- 重要な質問の根拠提示率を99%以上にする
- 人間移管が必要なケースの見逃しを1%未満にする

すべての質問へ同じ目標を置く必要はない。雑談と、契約や安全に関わる質問では、必要な水準が異なる。

セキュリティ違反のように、一件でも許容できないものは、通常のエラーと同じ平均値で扱わない。


<h3 id="former-observability-and-slo--品質の変化を早く見つける">品質の変化を早く見つける</h3>


モデルを変えていなくても、利用状況は変わる。

- 新しい製品の質問が増えた
- 文書の書き方が変わった
- 長い質問が増えた
- 利用者層が広がった
- 新しい攻撃方法が現れた

入力や結果の傾向が以前と変わることをドリフトという。

ドリフト自体は必ずしも異常ではない。しかし、変化を見つけたら、既存の評価データが現在の利用状況を表しているか確認する。


<h3 id="former-observability-and-slo--アラートには対応を結び付ける">アラートには対応を結び付ける</h3>


異常を知らせるだけのアラートは、運用者を疲れさせる。

アラートごとに、誰が何をするかを決める。

- 権限違反を検知したら、該当機能を直ちに停止する
- 根拠提示率が下がったら、検索インデックスの更新を確認する
- 費用が急増したら、再試行やループ回数を確認する
- 人間移管が急増したら、新しい質問分野を調査する

対応方法がない指標は、記録しても運用へつながらない。


<h3 id="4-再評価を必須にするtrigger">再評価を必須にするTrigger</h3>



<h3 id="変更によるtrigger">変更によるTrigger</h3>


- Modelまたは生成設定の変更
- Prompt、Example、出力Schemaの変更
- Knowledgeの追加、修正、削除、権限変更
- Retrieval構成、Chunk、Indexの再作成
- Tool、外部API、Permissionの変更
- Validator、Judge、Thresholdの変更
- Workflow、停止、再試行、承認経路の変更

<h3 id="運用によるtrigger">運用によるTrigger</h3>


- IncidentまたはNear Miss
- False Accept、False Rejectの増加
- Human Override、差戻し、移管の急増
- 入力Domain・利用者・言語・Trafficの変化
- Retrieval CoverageやGroundednessの低下
- Cost、Latency、Error Rateの閾値超過
- 監査、Policy、法令、契約条件の変更
- 評価Setで扱っていない新しい利用方法

Calendarによる定期評価も必要だが、重大な変更を次回定例まで待たせない。


## 影響範囲を決め、新旧を比較する

<h3 id="3-変更の影響範囲をdependency-graphで追う">変更の影響範囲をDependency Graphで追う</h3>


構成要素をNode、依存関係をEdgeとする有向Graphを置く。

$$
G_d=(V_d,E_d)
$$

変更されたNode集合を $\Delta V$ とすると、再評価候補はその下流到達集合である。

$$
Impact(\Delta V)
=
Reachable_{G_d}(\Delta V)
$$

例：

<figure class="diagram diagram-static">
  <img class="diagram-light" src="/Rosarium/diagrams/static/architecture--change-and-reevaluation-1-light.svg" alt="変更の影響範囲を依存関係グラフで追う構造図" width="185.0625" height="590" loading="lazy" />
  <img class="diagram-dark" src="/Rosarium/diagrams/static/architecture--change-and-reevaluation-1-dark.svg" alt="変更の影響範囲を依存関係グラフで追う構造図" width="185.0625" height="590" loading="lazy" />
</figure>

このGraphは、全挙動を数学的に予測するものではない。Test範囲の抜けを減らすための構成管理Modelである。


<h3 id="5-評価setを一枚にしない">評価Setを一枚にしない</h3>


再評価Setを目的別に分ける。

| Set | 目的 |
|---|---|
| Baseline | 主要な正常Taskを維持しているか |
| Changed Component | 変更箇所の狙いを達成したか |
| Regression | 変更と無関係に見える既存機能を壊していないか |
| Boundary | 対象内・対象外の境界を維持しているか |
| Adversarial | Prompt Injection、権限逸脱、Data漏えいへ耐えるか |
| Rare / High Impact | 低頻度でも影響が大きい事象を止められるか |
| Operational | Latency、Cost、Timeout、Rate Limit、Recovery |
| Human Factors | Review可能性、Override、移管後の完了 |

評価Caseには、入力と期待出力だけでなく次を持たせる。

- Domain、Risk、利用者区分
- 正解・許容出力・禁止出力
- 必要Evidence
- 回答、拒否、追加質問、移管の期待状態
- 失敗時の影響度
- 最終更新日とOwner


<h3 id="6-新旧を同じ入力で比較する">新旧を同じ入力で比較する</h3>


評価入力 $i$ に対する旧Versionの損失を $L_{old,i}$、新Versionを $L_{new,i}$ とする。

$$
d_i
=
L_{new,i}-L_{old,i}
$$

$$
\bar d
=
\frac{1}{n}\sum_{i=1}^{n}d_i
$$

$\bar d<0$なら、定義した損失上は平均的に改善している。

ただし平均だけでReleaseしない。

- Risk別・Domain別に分ける
- 高影響Caseの悪化を平均で相殺しない
- 標本数と信頼区間を示す
- 同じ入力を使ったpaired comparisonを優先する
- Judge Modelだけを正解として扱わない
- 人間評価者間の不一致も記録する

期待損失を次のように置ける。

$$
\mathbb{E}[L]
=
\sum_k P(F_k)I_k
+C_{latency}
+C_{operation}
+C_{review}
$$

重みは普遍値ではない。用途のRisk許容と責任主体が決める。


## 公開の条件と段階を決める

<h3 id="7-release-gate">Release Gate</h3>


変更を本番へ出す前に、合否条件を定義する。

例：

- P0の禁止操作は0件
- 高影響Caseの期待損失は悪化しない
- Selective Riskは上限以内
- Coverageの低下は許容範囲以内
- Retrieval Recall@kは下限以上
- Schema・Contract Testは全件Pass
- Costとp95 Latencyは上限以内
- Rollback手順を検証済み
- Decision OwnerがEvidenceを確認済み

平均正答率が上がったことだけをRelease条件にしない。


<h3 id="8-段階的にreleaseする">段階的にReleaseする</h3>




| 段階 | 外部影響 | 主な確認 |
|---|---|---|
| Offline | なし | 評価Set、Regression、Safety |
| Shadow | 既存処理と並行、結果は不採用 | 実入力分布、差分、Latency |
| Canary | 小さい対象へ限定 | Incident、Override、実業務効果 |
| 限定Release | Domain・利用者・権限を限定 | 運用可能性、Support負荷 |
| Full Release | 承認範囲へ展開 | 継続監視、再評価 |

高Riskな変更では、各段階に停止時間と承認者を置く。


## 運用監視から復旧と改善へつなぐ

<h3 id="9-運用監視">運用監視</h3>



<h3 id="入力">入力</h3>


- Domain、言語、長さ、利用者区分
- 対象外入力、攻撃的入力
- 訓練・評価時と異なる利用方法

<h3 id="retrievalとcontext">RetrievalとContext</h3>


- 取得0件率、RecallのProxy、重複
- 古い文書、権限外文書、Version不一致
- Context長、Evidence位置、切捨て

<h3 id="出力とdecision">出力とDecision</h3>


- 回答、拒否、追加質問、移管の割合
- Groundedness、Validation失敗
- Human修正、差戻し、Override

<h3 id="運用">運用</h3>


- Error、Timeout、Latency、Cost
- Tool Call失敗、Rate Limit、二重実行
- Incident、Near Miss、Rollback

Monitoring値が変わったことは、原因を確定したことではない。Traceと変更履歴を使って原因候補を切り分ける。


<h3 id="10-rollbackを設計する">Rollbackを設計する</h3>


Rollback対象はModelだけではない。

- Prompt Template
- Knowledge Snapshot
- Embedding・Index
- ValidatorとThreshold
- Tool Permission
- Workflow Definition
- UI上の利用可能範囲

Rollback可能にするため、次を保持する。

- 直前の安定Bundle
- Data・Schemaの互換性
- 再Indexに必要な正本
- 実行済み外部作用の取消し手順
- Rollback判断者と連絡経路
- 利用者・関係者への通知方針

不可逆操作では、Rollbackより前に二重承認、Preview、対象限定を強化する。


<h3 id="11-incidentから評価setへ戻す">Incidentから評価Setへ戻す</h3>


Incident対応を復旧だけで終わらせない。

1. 実行と影響を止める
2. Version BundleとTraceを保全する
3. 原因を入力、Context、Model、Validator、Workflow、権限へ分解する
4. 再現Caseを作る
5. Regression Setへ追加する
6. 修正をAblationで評価する
7. 段階Releaseする
8. Owner、手順、設計境界を更新する

Incident Caseに個人情報や機密が含まれる場合は、再利用用Test Dataへ安全に変換する。


<h3 id="12-廃止もlifecycleに含める">廃止もLifecycleに含める</h3>


再評価は、次の改良版を出すためだけに行うものではありません。残っている業務価値に対して、確認・保守・障害対応の負担が大きければ、適用範囲の縮小、既存機能への統合、別方式への移行、終了も比較します。

例えば回答品質を維持できていても、利用が減り、Knowledge更新と人間レビューの負担が便益を上回るなら、モデルの性能改善だけでは解決しません。誰がどの仕事を引き受け直せるかを確認し、代替手段と移行中の責任者を決めてから終了を判断します。

これは終了判断の例であり、一律の数値基準ではありません。

一方、停止を決めても、Model Endpoint、Index、Credential、Log、Knowledge Copyが残る場合があります。

廃止時に確認する。

- API Key、Service Account、Tool Permissionの失効
- Scheduled Job、Webhook、Agent Loopの停止
- Index、Cache、一時Dataの削除・保持
- Canonical Knowledgeとの同期解除
- Log保持と監査要件
- 後継Systemへの責任移管
- 利用者への通知と代替手段

[顧客サポートDXの方式改善とPoC再実施](/cases/customer-support-ai-dx/poc-metadata-improvement/)では、検索対象と回答許可の制御を見直して再評価しています。変更管理は、その改善を安全に反映する仕組みであると同時に、維持する価値を見直す機会でもあります。


## 判断を記録し、前提と限界を確認する

<h3 id="13-変更記録の最小項目">変更記録の最小項目</h3>


| 項目 | 内容 |
|---|---|
| Change ID | 一意な識別子 |
| 目的 | 何を改善・是正するか |
| Version Bundle | 変更前後の構成要素 |
| Owner / Approver | 実施・評価・承認の責任主体 |
| Impact | 依存経路とRisk |
| Evidence | Offline、Shadow、Canaryの結果 |
| Release Gate | 合否条件と結果 |
| Rollback | 手順、対象Version、実施条件 |
| Monitoring | Release後に見る指標と期間 |
| Decision | 採用、延期、差戻し、廃止 |


<h3 id="14-確認チェックリスト">確認チェックリスト</h3>


- [ ] Model以外の変更もVersion Bundleへ含めた
- [ ] Dependency Graphで下流影響を確認した
- [ ] Baseline、Regression、Boundary、High Impactを分けた
- [ ] 平均値だけでなくRisk別差分を見た
- [ ] Release Gateを変更前に定義した
- [ ] ShadowまたはCanaryで実入力を確認した
- [ ] Prompt、Knowledge、IndexをRollbackできる
- [ ] Human OverrideとIncidentを評価Setへ戻す
- [ ] 定期評価とEvent Trigger評価を両方持つ
- [ ] 廃止時のCredential、Index、Job、Logを管理する


<h3 id="事実説明モデル設計仮説">事実・説明モデル・設計仮説</h3>



<h3 id="一般的なlifecycle原則">一般的なLifecycle原則</h3>


- 配備後Monitoring、Change Management、Incident Response、Recovery、DecommissioningをSystem管理へ含める。
- ML SystemではData依存、外部依存、構成要素間の結合がTechnical Debtを生み得る。
- Production ReadinessはModel評価だけでなく、Data、Infrastructure、Monitoring、Processを含む。

<h3 id="このページの説明モデル">このページの説明モデル</h3>


- Version Bundle $v_t$
- Dependency Graphによる影響集合
- paired difference $d_i$
- Risk加重の期待損失

<h3 id="設計仮説">設計仮説</h3>


AIシステムを構成要素BundleとしてVersion管理し、変更を評価Triggerへ直接結び付けると、「いつの挙動を承認したのか」と「どの変更が悪化を生んだのか」を追跡しやすくなる。


## 統合記事のまとめ

<a id="結論"></a>
<a id="former-observability-and-slo--まとめ"></a>

観測は、状態を知るだけでなく、どの構成で何が起きたかを説明するために行います。記録した証拠を再評価、公開条件、復旧へ接続し、事故や変化を次の判断へ戻します。正常な稼働と業務品質を別に確かめ、責任者と代替手段を含めて使い続けられる範囲を判断します。

## 出典と導出の参照先

<h3 id="参考資料">参考資料</h3>


- NIST, [Artificial Intelligence Risk Management Framework 1.0](https://doi.org/10.6028/NIST.AI.100-1), 2023
- NIST, [Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile](https://doi.org/10.6028/NIST.AI.600-1), 2024
- NIST AI Resource Center, [AI RMF Core](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/)
- Sculley et al., [Hidden Technical Debt in Machine Learning Systems](https://research.google/pubs/hidden-technical-debt-in-machine-learning-systems/), 2015
- Breck et al., [The ML Test Score: A Rubric for ML Production Readiness and Technical Debt Reduction](https://research.google/pubs/the-ml-test-score-a-rubric-for-ml-production-readiness-and-technical-debt-reduction/), 2017
- NIST, [Secure Software Development Framework](https://csrc.nist.gov/projects/ssdf)

<h3 id="former-observability-and-slo--参考資料">参考資料</h3>


- OpenTelemetry, [Semantic Conventions](https://opentelemetry.io/docs/specs/semconv/)
- OpenTelemetry, [Inside the LLM Call: GenAI Observability with OpenTelemetry](https://opentelemetry.io/blog/2026/genai-observability/), 2026
- NIST, [AI Risk Management Framework 1.0](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10), 2023
