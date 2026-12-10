---
title: "02. 管理業務そのものを再設計する"
summary: "旧Excel管理を終了し、管理対象の統合、役割の再配置、日常操作の簡素化へつなげたECRSの実践を説明する。"
layer: "publication"
kind: "case"
section: "cases"
case_context: "personal"
case_specialty: "業務再設計・要求分析・システムアーキテクチャ"
status: "published"
public: true
lifecycle: "active"
published_at: "2026-11-28"
last_updated: "2026-12-10"
entry_points: ["ai"]
tags: ["個人開発", "DX", "IT戦略・企画", "業務再設計", "ECRS", "システム方式設計", "運用設計"]
series: "asset-management-app-a-architecture"
series_title: "個人資産管理DX ― Excel管理からAI連携型システムへ"
order: 2
---

<span id="画面を移す前に仕事の流れを変える" aria-hidden="true"></span>
<span id="四つの問いを同じ管理業務へ適用する" aria-hidden="true"></span>
<span id="二重管理をやめても確認はなくさない" aria-hidden="true"></span>
<span id="改善をどう評価するか" aria-hidden="true"></span>
## 道具を替える前に、仕事を選び直す

表計算からWebアプリへ移しても、両方を更新し続ければ管理対象が増えます。私は、何をシステムへ移すかと同時に、従来のどの作業を終えるかを決めました。As-Is（従来の業務）とTo-Be（目指す業務）を、使う道具ではなく、人が何をするかで比較したのです。

従来は、管理表を更新し、必要に応じて情報を整理してAIへ渡していました。移行後は専用システムを日常管理の正本とし、取得・計算した情報を画面とレポートへ供給します。人が同じ情報を別々に更新する流れを残さないことを重視しました。

<figure class="diagram diagram-static" aria-labelledby="figure-2-title" aria-describedby="figure-2-caption">
  <a href="/assets/personal-asset-dx/02-development-and-redesign.jpg" aria-label="個人資産管理の発展とDXへの道筋を拡大表示"><img src="/assets/personal-asset-dx/02-development-and-redesign.jpg" alt="個人資産管理の発展とDXへの道筋。説明用の再現画像で、数値は架空" width="1280" height="720" loading="lazy" decoding="async" /></a>
  <figcaption class="figure-caption">
    <p id="figure-2-title" class="figure-title"><strong>図2　継続的な業務改善からDXへの発展</strong></p>
    <p id="figure-2-caption" class="figure-note">※ 表計算の改善から業務再設計・専用システムへの移行を示す概念図。旧管理にも自動計算があり、移行後も人による入力・確認は残ります。説明用の再現画像で、掲載用の架空データを使用しています。</p>
  </figcaption>
</figure>

## ECRSを、実際の仕事の変更に使う

- **排除**：新システムへの移行後、旧Excelでの通常管理を終了し、二重更新をなくしました。
- **結合**：資産、現金、給与、予定収支、投資計画を共通データで扱い、判断に必要な情報をまとめました。
- **再配置**：管理・計算・予測をシステムへ移し、外部AIには考察を求め、人は判断と決断を担う構造にしました。
- **簡素化**：価格の自動取得、登録済み収支の再利用、ワンボタンでの資金移動処理によって、日常の操作を減らしました。

毎月の定常的な手入力は、変動するカード支払額のみです。資金移動の記録と残高更新も、同じ情報を複数箇所へ書き直す作業にはしていません。

重要だったのは、ECRSの四原則を形式的に当てはめることではありません。何を人が担い、何を仕組みへ移せば、判断に集中できるかを具体的に決めることでした。新システムの導入と旧管理業務の終了を一体で設計した点に、今回の業務改革があります。
