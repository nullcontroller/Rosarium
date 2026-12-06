---
title: "05. 人間・AI・システムの役割と責任"
summary: "第Ⅱ部。委任方式、責任分界、例外・停止条件を設計します。"
layer: publication
publication_format: book
kind: guide
section: essays
status: published
public: true
lifecycle: active
primaryCategory: value-design
secondaryCategories: [selection-retirement]
entry_points: [ai, dx]
tags: [IT投資戦略, 業務改革, 組織能力]
published_at: "2026-12-06"
last_updated: "2026-12-06"
series: ai-investment-strategy
series_title: "AI時代のIT投資戦略 ― 企業が蓄積すべきは技術ではなく判断力である"
order: 5
---

## 人間・AI・システムへ、何を任せるか

「申請業務全体をAIへ任せる」では粗すぎます。仕事を、入力確認、規程照合、説明案の作成、承認、記録、例外対応へ分け、選択肢を比較します。

| 選択肢 | 向く条件と、確認する制約 |
| --- | --- |
| 業務の廃止 | 成果物の必要性がなく、法令・契約・統制にも反しない。残るリスクを確認する。 |
| 人間による実行 | 曖昧な利害調整や説明責任を伴う判断。処理能力、ばらつき、引継ぎも設計する。 |
| ルールベース処理 | 必須項目、型、既知の明確な条件。条件変更と例外への対応を管理する。 |
| RPA（Robotic Process Automation） | 既存画面を通じた定型操作。画面変更や実行権限の影響を調べ、API等の代替も比較する。 |
| 生成AIによる支援 | 自由記述の整理や説明案。誤生成を前提に根拠と採否の確認を置く。 |
| AIを組み込んだワークフロー | 決めた経路の一部でAIを使う。分岐、再試行、停止、承認を定義する。 |
| 自律型AIエージェント | 状況に応じた手順やツール選択が必要。権限、探索範囲、上限、観測・評価可能性を確認する。 |

Anthropicの[ワークフローとエージェントの区別](https://www.anthropic.com/research/building-effective-agents)は、事前に定めた経路と、モデルが動的に処理やツールを選ぶ構成の違いを説明しています。本書でも両者を同一視せず、複雑性を増やす理由を問います。これは一つの設計上の整理であり、統一された製品分類ではありません。

実行経路と権限の具体化は[複数AIの役割分担と工程設計](/software-engineering/multi-ai-orchestration/)で扱います。

起動が定時かイベントか、手順が固定か動的か、実行できる権限はどこまでかは別の軸です。自動起動だから高い自律性があるとも、複数ツールを使うから承認権限まであるとも言えません。

仮想例では、必須項目確認はルール、自由記述の要点整理と根拠候補の提示はAI、承認は権限者、と分担する候補を置きます。文脈依存性、例外頻度、誤りの影響、可逆性と検証負担を比較し、より簡単な方式で要求を満たせるならそれを選びます。

**デリゲーション**は、目標と条件を定めて作業や一定範囲の判断・実行を委ねることです。AIへ作業を任せても、組織と人間の説明・是正責任がAIへ移るわけではありません。

仮想例では、次の境界を置く設計候補を考えます。

- 参照情報：その申請と、利用者の権限内にある有効な規程だけ。別申請の個人情報へアクセスさせない。
- AIの範囲：要点整理、根拠候補、確認事項の案。承認・却下を確定しない。
- 操作権限：候補欄へ保存できても、正式な承認記録は書き換えない。
- 人間の承認：根拠と例外を確認できる権限者が確定する。承認前に外部送信を行わない。
- 停止条件：規程が見つからない、資料同士が矛盾する、権限外の情報を要求する、試行上限に達する場合。
- フォールバック：AIを停止して手動処理へ引き継ぎ、未確定の候補が正式データと混ざらないようにする。

<figure class="diagram diagram-static editorial-figure">
  <div class="editorial-wide">
    <a class="diagram-light" href="/diagrams/editorial/operational-reform-delegation-wide-light.svg" aria-label="候補の生成と、承認・実行の境界を拡大表示"><img class="diagram-light" src="/diagrams/editorial/operational-reform-delegation-wide-light.svg" alt="権限内の申請と有効規程からAIが候補を作り、人間が根拠と例外を確認して承認し、正式記録へ反映する。根拠不足や例外なら止めて人間へ引き継ぐ。AIが承認を代行しない仮想設計。" width="680" height="360" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/operational-reform-delegation-wide-dark.svg" aria-label="候補の生成と、承認・実行の境界を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/operational-reform-delegation-wide-dark.svg" alt="権限内の申請と有効規程からAIが候補を作り、人間が根拠と例外を確認して承認し、正式記録へ反映する。根拠不足や例外なら止めて人間へ引き継ぐ。AIが承認を代行しない仮想設計。" width="680" height="360" loading="lazy" decoding="async" /></a>
  </div>
  <div class="editorial-narrow">
    <a class="diagram-light" href="/diagrams/editorial/operational-reform-delegation-narrow-light.svg" aria-label="候補の生成と、承認・実行の境界を拡大表示"><img class="diagram-light" src="/diagrams/editorial/operational-reform-delegation-narrow-light.svg" alt="権限内の申請と有効規程からAIが候補を作り、人間が根拠と例外を確認して承認し、正式記録へ反映する。根拠不足や例外なら止めて人間へ引き継ぐ。AIが承認を代行しない仮想設計。" width="280" height="610" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/operational-reform-delegation-narrow-dark.svg" aria-label="候補の生成と、承認・実行の境界を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/operational-reform-delegation-narrow-dark.svg" alt="権限内の申請と有効規程からAIが候補を作り、人間が根拠と例外を確認して承認し、正式記録へ反映する。根拠不足や例外なら止めて人間へ引き継ぐ。AIが承認を代行しない仮想設計。" width="280" height="610" loading="lazy" decoding="async" /></a>
  </div>
</figure>

**HITL**（Human-in-the-Loop）は、必要な時点で人間へ判断・制御を戻す構成です。人を最後に置くだけでは足りません。申請原文、参照規程と版、AIの提案、判断できない点を示し、確認に使える時間と権限を確保します。理由を確認せず押される承認ボタンは、想定した統制として機能しているか再評価が必要です。

再試行による二重処理を防ぐ識別、承認した内容と実行対象の一致、失敗時の再開位置も技術者と詰めます。監査ログには、誰が何を参照・変更・承認したかを追える情報を残し、個人情報を必要以上に記録しない保存・アクセス方針を定めます。詳細な状態と権限の設計は[AI出力の責任境界とHITL](/evaluation-hitl/responsibility-and-hitl/)へ接続します。

<span id="業務知識をaiと組織の両方で使える形にする" aria-hidden="true"></span>
