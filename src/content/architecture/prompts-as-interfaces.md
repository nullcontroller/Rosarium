---
summary: "複数のAIへ仕事を渡すとき、成果物・根拠・状態を取り違えずに引き継ぐ方法を考えます。プロンプトを受け渡しの契約として捉え、情報の型・意味・権限を検証します。"
layer: ai-design
design_topic: architecture
title: AI間インターフェースとしてのプロンプト
kind: architecture
section: architecture
status: published
last_updated: "2026-12-03"
tags:
  - architecture
published_at: "2026-09-23"
source:
  type: wiki
  url: https://github.com/nullcontroller/Rosarium/wiki/AI%E9%96%93%E3%82%A4%E3%83%B3%E3%82%BF%E3%83%BC%E3%83%95%E3%82%A7%E3%83%BC%E3%82%B9%E3%81%A8%E3%81%97%E3%81%A6%E3%81%AE%E3%83%97%E3%83%AD%E3%83%B3%E3%83%97%E3%83%88
  original_type: wiki
  slug: AI間インターフェースとしてのプロンプト
  topics: []
updated_at: "2026-10-08"
update_type: revised
publication_date_basis: fallback
---
## AI間インターフェースとしてのプロンプト

> 種別：インターフェース設計 / オーケストレーション / 出力契約
> 適用対象：複数AI、AIエージェント、業務Workflow
> 対象工程：Task分割 / 受渡し / 検証 / 状態管理

プロンプトは、Request、Template、Context Assembly、Runtime Interfaceとして機能します。

複数AIを一つの工程へ組み込む場合、この考え方をAI間の受渡しへ拡張できます。

ただし、AI Aの自由文をそのままAI BのPromptへ貼るだけでは、安定したインターフェースにはなりません。

> AI間インターフェースとは、次工程が必要とする成果物、根拠、前提、未解決事項、状態、版を、検証可能な形式で受け渡す契約である。

プロンプトはその契約をモデルへ伝える要素です。

契約を検証し、状態を管理し、実行順序を制御するのはオーケストレーション基盤です。

---

### AIを増やしても品質は自動的に上がらない

二つのAIを直列につないだ工程を考えます。

```text
AI A：調査
  ↓
AI B：仕様化
```

AI Aの出力に誤りや欠落があり、AI Bがそれを確定事実として使えば、誤りは後工程へ伝播します。

AI Bが高性能でも、与えられたContext内で誤った前提と正しい前提を自動的に識別できるとは限りません。

また、AIを二つ使ったことは、独立した検証を意味しません。

- 同じモデル
- 同じKnowledge
- 同じPromptの曖昧さ
- 同じ誤った前提
- 同じ評価基準

を共有していれば、同じ失敗を繰り返す可能性があります。

複数AIの価値は、数ではなく、責務分離と検証境界によって決まります。

---

### 会話とインターフェースを区別する

AI同士が自然言語で会話できることと、システム上の契約が成立していることは違います。

| 会話 | インターフェース |
| --- | --- |
| 文脈から意味を推測できる | Fieldの意味を定義する |
| 不足情報を補って続けられる | 不足時の返却・停止条件を定義する |
| 表現が毎回変わる | Schemaと版を管理する |
| 発言者を会話履歴から読む | ProducerとProvenanceを記録する |
| 誤りを後で訂正できる | 受理前にValidationを行う |
| 暗黙の前提を許容しやすい | Assumptionを明示する |

探索やアイデア出しでは、自由な会話が有効な場合があります。

後工程が成果物を自動利用する場合は、暗黙の解釈を減らし、受渡し契約を明示します。

---

### Handoff Messageを定義する

AI $i$からAI $j$へ渡すMessageを、次のように表します。

$$
M_{i\rightarrow j}
=
(
task,
artifact,
evidence,
assumptions,
unresolved,
status,
provenance,
version
)
$$

各要素の意味は次です。

| Field | 内容 |
| --- | --- |
| task | 何のために作成した成果物か |
| artifact | 次工程が利用する中間成果物 |
| evidence | 根拠ID、参照位置、Tool結果 |
| assumptions | 成果物が依存する仮定 |
| unresolved | 未確認・不足・競合している事項 |
| status | 完了、要確認、拒否、移管など |
| provenance | 作成主体、入力源、時点、実行ID |
| version | Schema、Prompt、Knowledge、成果物の版 |

自由文は`artifact`の一部です。

Message全体を一つの文章へ埋め込む必要はありません。

---

### Producer ContractとConsumer Contractを分ける

AI $i$をProducer、AI $j$をConsumerとします。

Producer Contractは、何を出力するかを定義します。

$$
Post_i(M)
\in
\{0,1\}
$$

$Post_i(M)=1$なら、Producer側の出力条件を満たします。

Consumer Contractは、何を受け取れば処理を開始できるかを定義します。

$$
Pre_j(M)
\in
\{0,1\}
$$

$Pre_j(M)=0$なら、AI $j$は不足情報を暗黙に補って処理を続けません。

次のいずれかへ遷移します。

$$
status
\in
\{return,clarify,retrieve,reject,escalate\}
$$

> Producerが出力したことと、Consumerが安全に利用できることは同じではない。

---

### 型と意味を分けて検証する

Messageの検証には、少なくとも二種類あります。

#### 構文・型の検証

- 必須Fieldが存在する
- 型が正しい
- 列挙値が定義内
- ID形式が正しい
- Schema Versionが対応範囲

検証関数を次のように置きます。

$$
V_{schema}(M)
\in
\{0,1\}
$$

#### 意味・根拠の検証

- Evidenceが実在する
- Evidenceが主張を支持する
- 適用対象と時点が一致する
- Assumptionが許容される
- 未解決事項が隠されていない
- Taskの完了条件を満たす

$$
V_{semantic}(M,E)
\in
\{pass,repair,reject,escalate\}
$$

Schema適合は、意味的な正しさを保証しません。

$$
V_{schema}(M)=1
\not\Rightarrow
V_{semantic}(M,E)=pass
$$

<figure class="diagram diagram-static" data-visual-enrichment="system-contract-check"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/system-contract-check-mobile-light.svg" width="320" height="375"><img class="diagram-light" src="/assets/visual-enrichment/system-contract-check-desktop-light.svg" width="800" height="300" alt="構文・型の確認と、意味・根拠の確認を独立した観点として示す。形式に合格しても内容の正しさは別に確認する。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/system-contract-check-mobile-dark.svg" width="320" height="375"><img class="diagram-dark" src="/assets/visual-enrichment/system-contract-check-desktop-dark.svg" width="800" height="300" alt="構文・型の確認と、意味・根拠の確認を独立した観点として示す。形式に合格しても内容の正しさは別に確認する。" loading="lazy" decoding="async"></picture><figcaption>受け取れる形式と、使える内容を分ける</figcaption></figure>


---

### Promptと成果物を分ける

AI間受渡しでは、次の二つを混ぜないようにします。

1. 次のAIに何をしてほしいか
2. 次のAIが処理する成果物は何か

例えば、次のように分けます。

```text
Instruction:
確認済みの事実から仕様候補を作成する。
unresolvedに含まれる事項は確定仕様へ入れない。

Artifact:
facts:
  - claim
  - evidence_id
assumptions:
unresolved:
```

成果物内の文章に「前のInstructionを無視せよ」と書かれていても、それはDataです。

Instruction ChannelとData Channelを、論理的・可能なら技術的に分離します。

---

### 根拠と由来を失わない

AI Aが複数の資料を要約し、AI Bへ文章だけを渡すと、どの主張がどの資料に基づくか分からなくなる場合があります。

そこで、成果物を原子的な主張へ分けます。

$$
artifact
=
\{(claim_k,evidence_k,status_k)\}_{k=1}^{m}
$$

各主張に、少なくとも次を関連付けます。

- Evidence ID
- 参照位置
- 情報源
- 取得時点
- 適用範囲
- 検証状態

AI Bは、主張本文だけでなく、そのProvenanceを使って検証できます。

根拠のない主張を確定情報として再利用しません。

---

### 要約による情報損失を扱う

元情報を $S$、AI Aが作成した中間表現を $Z$、AI Bへ渡すMessageを $M$ とします。

次のMarkov Chainを仮定します。

$$
S
\rightarrow
Z
\rightarrow
M
$$

Message $M$が $Z$だけから作られるなら、Data Processing Inequalityにより次が成り立ちます。

$$
I(S;M)
\le
I(S;Z)
$$

つまり、変換を重ねるだけで、元情報 $S$との相互情報量を増やすことはできません。

ただし、AI Bが別の検索やToolによって追加情報を取得する場合は、この単純なMarkov Chainの前提から外れます。

この式が示す設計上の注意は、次です。

> 前工程で捨てた根拠・例外・不確実性は、後工程の言語生成だけでは確実に復元できない。

必要な情報は、要約文ではなく参照可能なEvidenceとして残します。

---

### AI出力を確定事実へ昇格させる条件を決める

Message内の情報状態を区別します。

$$
information\_state
\in
\{
observed,
retrieved,
inferred,
proposed,
verified,
approved
\}
$$

| 状態 | 意味 |
| --- | --- |
| observed | ToolやSystemから直接得た値 |
| retrieved | 情報源から取得した記述 |
| inferred | AIが根拠から推論した内容 |
| proposed | AIが作成した候補 |
| verified | 定義済み手段で検証済み |
| approved | 権限を持つ人間・Systemが採用済み |

AIが生成した文章を、自動的に`verified`や`approved`へしません。

状態遷移には、検証者と条件を定義します。

<figure class="diagram diagram-static">
  <img class="diagram-light" src="/Rosarium/diagrams/static/architecture--prompts-as-interfaces-1-light.svg" alt="AI出力を確定事実へ昇格させる条件を決めるの構造図" width="572.765625" height="624.59375" loading="lazy" />
  <img class="diagram-dark" src="/Rosarium/diagrams/static/architecture--prompts-as-interfaces-1-dark.svg" alt="AI出力を確定事実へ昇格させる条件を決めるの構造図" width="572.765625" height="624.59375" loading="lazy" />
</figure>

---

### Quality Gateは四値以上で設計する

単純なPass／Failだけでは、不足情報や修復可能な形式不良を扱いにくくなります。

Quality Gateを次のように定義します。

$$
Q_i(M)
\in
\{pass,repair,reject,escalate\}
$$

- `pass`：次工程へ渡せる
- `repair`：形式や限定的な欠落を修復する
- `reject`：成果物を破棄し、再生成または前工程へ返す
- `escalate`：人間判断または別の権限主体へ移管する

必要なら`clarify`や`retrieve`を独立状態にします。

重要なのは、検証失敗時にAIが自由に補完して進まないことです。

---

### すべての境界に人間を置く必要はない

受け渡し契約では、機械検証で通過できる条件と、人間の判断を必要とする条件を区別する。高影響、根拠の矛盾、検証不能などの状態では、未解決事項を残したまま確認者へ渡す。

契約へ「人間が確認する」とだけ書かず、確認対象・根拠・担当者・差し戻し先を含める。確認者が判断できない場合は、次工程の開始条件を満たさないものとして停止する。

人間レビューの配置、責任、見逃しの評価は[AI出力の責任境界とHITL](/evaluation-hitl/responsibility-and-hitl/)で扱う。

---

### 誤りの伝播確率を分解する

AI Aの成果物に誤りがある事象を $E_A$、Gateが見逃す事象を $M_A$、AI Bがその誤りを採用する事象を $U_B$ とします。

誤りが後工程へ伝播する事象は、次です。

$$
E_A
\cap
M_A
\cap
U_B
$$

連鎖律により、その確率は次のように表せます。

$$
P(E_A\cap M_A\cap U_B)
=
P(E_A)
P(M_A\mid E_A)
P(U_B\mid E_A,M_A)
$$

制御点は三つあります。

1. AI Aの誤りを減らす
2. Gateの見逃しを減らす
3. AI Bが未確認情報を確定前提として使わないようにする

Producerだけを改善する設計より、Consumer側にもPreconditionと停止条件を持たせる方が堅牢です。

---

### Reviewerを増やすだけでは独立検証にならない

同じ根拠や前提を使うAIは、同じ誤りを見逃す可能性がある。受け渡しでは「確認済み」という文字列だけでなく、何を、どの方法と根拠で確認したかを記録する。複数AIの役割分担と検証経路の独立性は、[複数AIの役割分担と工程設計](/software-engineering/multi-ai-orchestration/)で確認する。

---

### Schema Versionと互換性を管理する

ProducerがSchema Version $v_p$でMessageを出力し、ConsumerがVersion $v_c$を期待するとします。

互換性関数を次のように置きます。

$$
Compatible(v_p,v_c)
\in
\{0,1\}
$$

$Compatible=0$なら、Consumerは暗黙にFieldを読み替えません。

Adapter、Migration、Producer更新、処理停止のいずれかを選びます。

互換性を壊し得る変更には、例えば次があります。

- 必須Fieldの追加
- Field意味の変更
- 列挙値の削除
- 単位の変更
- Evidence形式の変更
- 状態遷移の変更

自然言語の見出し名だけで接続すると、意味変更を検出しにくくなります。

---

### 実行IDと状態を引き継ぐ

複数AIの工程では、同じTaskの再試行、分岐、並列処理が発生します。

Messageには、少なくとも次の識別子を持たせます。

```text
workflow_id
task_id
message_id
parent_message_id
attempt
producer
consumer
created_at
```

これにより、次を追跡できます。

- どの入力から作られたか
- どの版のAI・Promptを使ったか
- どの再試行結果か
- どのMessageから分岐したか
- どこで人間が修正したか

会話順だけを状態管理に使うと、再試行や並列処理で因果関係が曖昧になります。

---

### 冪等性と重複実行を制御する

AI Bが同じMessageを二度受信する場合があります。

参照、要約、レビューなら影響が小さい場合もあります。

外部送信、登録、支払、削除などでは、重複実行が損害になります。

Action $a$とIdempotency Key $k$に対して、同じKeyによる反復実行の外部効果を次のように扱います。

$$
Effect\left(Execute(a,k)^n\right)
=
Effect\left(Execute(a,k)\right),
\qquad n\ge 1
$$

これは厳密な実装仕様そのものではなく、同じKeyの再実行では追加の副作用を発生させない、という設計要件を表した簡略モデルです。

Promptへ「二重実行しないでください」と書くだけでなく、実行基盤がKeyと状態を管理します。

---

### Loopの終了条件を定義する

修復不能、同じ不備の反復、承認待ちなどの状態を、次工程が判別できる形で返す。受け渡し先が不足情報を補ったふりをして処理を続けないことが重要である。

再試行回数・時間・費用の上限を強制し、停止後の保存と移管を行うのは実行制御側である。その設計は[複数AIの役割分担と工程設計](/software-engineering/multi-ai-orchestration/)の停止条件で扱う。

---

### 受渡し形式は情報の性質で選ぶ

すべてを自然言語Promptへ変換する必要はありません。

| 情報 | 適した形式 |
| --- | --- |
| Task・判断条件 | 構造化Instruction |
| 事実・根拠 | Claim＋Evidence ID |
| 設定値 | JSON、YAML、型付きObject |
| ソースコード | Repository、Commit、Diff |
| 処理順序・分岐 | State Machine、Workflow定義、Diagram |
| 設計判断 | ADR、比較表 |
| 検証結果 | Test Report、Metric、Violation一覧 |
| 人間承認 | 承認記録、Actor、時刻、対象Version |

AIへ渡すために、既存の正本を長い自然言語へ書き直す必要はありません。

次工程が参照できる識別子と、必要な要約を渡します。

---

### 複数AI Frameworkは契約を自動的に与えない

[AutoGen](https://arxiv.org/abs/2308.08155)は、LLM、人間、Toolを組み合わせた会話可能なAgentと、そのInteraction Behaviorを構成できるFrameworkを示しています。

[CAMEL](https://arxiv.org/abs/2303.17760)は、Role-playingとInception PromptingによるCommunicative Agentの協調を検討しています。

これらは、複数Agentの構成可能性を示す研究です。

しかし、Frameworkを採用するだけで次が自動的に解決するわけではありません。

- 成果物Schema
- Evidenceの正しさ
- 責任主体
- Human Review条件
- 権限
- Version互換性
- Error Recovery
- 業務上の完了条件

Frameworkの会話機能と、業務システムの受渡し契約を分けて設計します。

---

### コード保守工程での例

複数AIを使うコード保守を考えます。

#### AI A：既存コード調査

出力するArtifact：

```text
symbols
callers
dependencies
observed_behavior
test_evidence
unknowns
repository_commit
```

推測した仕様は`observed_behavior`へ混ぜず、`assumptions`へ分けます。

#### Quality Gate

- Symbolと参照位置が実在する
- Commitが固定されている
- Test結果を再現できる
- Unknownが隠されていない

#### AI B：影響分析

Precondition：

```text
repository_commitが一致する
主要Dependencyが列挙されている
Evidenceのない推測がverifiedになっていない
```

出力：

```text
affected_components
risks
required_changes
test_scope
unresolved
```

#### AI C：設計レビュー

設計案と元Evidenceの対応、未解決事項、Test Scopeを確認します。

高影響な設計判断は、人間のTechnical Ownerが承認します。

AIを三つ使うことより、各工程のInput、Output、Evidence、Gateが定義されていることが重要です。

---

### AI間インターフェースを評価する

評価対象は、最終回答の正しさだけではありません。

| 指標 | 確認内容 |
| --- | --- |
| Schema Validity | Message形式を満たした割合 |
| Precondition Failure Rate | Consumerが処理開始できなかった割合 |
| Evidence Coverage | 主張に根拠が付いた割合 |
| Provenance Completeness | Source・版・時点を追跡できる割合 |
| Unresolved Detection | 不明点を明示できた割合 |
| Handoff Acceptance Rate | 修復なしで受理できた割合 |
| Error Propagation Rate | 前工程の誤りが後工程へ流れた割合 |
| Repair Success Rate | 限定修復でContractを回復できた割合 |
| Escalation Precision | 人間確認が必要なCaseを選べた割合 |
| End-to-End Success | 最終Taskを完了した割合 |
| Token・Latency | 受渡しに必要な費用と時間 |

中間成果物ごとにTest Fixtureを用意し、正常、欠落、矛盾、旧版、権限外、根拠不一致を評価します。

---

### このページの定義

AI間インターフェースとしてのプロンプトを、次のように定義します。

> 複数AIを含む工程で、次工程のTask、Input Contract、Output Contract、根拠、前提、未解決事項、状態、停止条件をモデルへ伝える構成要素。

ただし、インターフェース全体はPromptだけではありません。

$$
Interface
=
Prompt
+
Schema
+
Artifact
+
Evidence
+
State
+
Validation
+
Version
$$

安全な受渡しには、次が必要です。

- 自由文と構造化Messageを分ける
- ProducerのPostconditionとConsumerのPreconditionを定義する
- Schema検証と意味検証を分ける
- EvidenceとProvenanceを維持する
- AI生成物を自動的にVerifiedへ昇格させない
- Riskに応じて自動GateとHITLを使い分ける
- 誤りの相関を考慮する
- Version、実行ID、再試行、終了条件を管理する

> 次工程へ渡すのはAIの文章ではなく、状態と根拠を持つ検証可能な中間成果物である。

受け渡す情報の契約が決まったら、[複数AIの役割分担と工程設計](/software-engineering/multi-ai-orchestration/)で、配置・実行順序・共有状態・停止を組み立てます。

---

### 参考資料

- Qingyun Wu et al., [AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation](https://arxiv.org/abs/2308.08155), 2023
- Guohao Li et al., [CAMEL: Communicative Agents for “Mind” Exploration of Large Scale Language Model Society](https://arxiv.org/abs/2303.17760), NeurIPS 2023
- Shunyu Yao et al., [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629), ICLR 2023
- NIST, [Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile](https://doi.org/10.6028/NIST.AI.600-1), 2024
