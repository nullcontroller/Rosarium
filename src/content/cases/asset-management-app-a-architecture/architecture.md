---
title: "04. ECRSによる資産管理の再設計"
summary: "業務要件とシステム要件を踏まえ、手動管理を減らすために実施した排除・結合・再配置・簡素化を説明する。"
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
order: 4
---

<span id="道具を替える前に仕事を選び直す" aria-hidden="true"></span>
<span id="ecrsを実際の仕事の変更に使う" aria-hidden="true"></span>
<span id="画面を移す前に仕事の流れを変える" aria-hidden="true"></span>
<span id="四つの問いを同じ管理業務へ適用する" aria-hidden="true"></span>
<span id="二重管理をやめても確認はなくさない" aria-hidden="true"></span>
<span id="改善をどう評価するか" aria-hidden="true"></span>
## 手動管理を減らすために、業務の流れを変える

要件を整理したうえで、既存の表をそのままWeb画面へ置き換える方法は選びませんでした。合理的な投資判断に集中するために、情報を準備する仕事をどこまで仕組みへ移せるかを考えました。

As-Is（従来の業務）では、表計算を改良しながら、データ更新、数式の維持、必要に応じた情報整理を行っていました。To-Be（目指す業務）では、取得・計算・予測・情報提示をシステムへ移し、人間は情報を評価して判断と決断を担います。

<figure class="diagram diagram-static" aria-labelledby="figure-2-title" aria-describedby="figure-2-caption">
  <a href="/assets/personal-asset-dx/02-development-and-redesign.jpg" aria-label="個人資産管理の発展とDXへの道筋を拡大表示"><img src="/assets/personal-asset-dx/02-development-and-redesign.jpg" alt="個人資産管理の発展とDXへの道筋。説明用の再現画像で、数値は架空" width="1280" height="720" loading="lazy" decoding="async" /></a>
  <figcaption class="figure-caption">
    <p id="figure-2-title" class="figure-title"><strong>図2　継続的な業務改善からDXへの発展</strong></p>
    <p id="figure-2-caption" class="figure-note">※ 表計算の改善から、手動管理を減らす業務再設計への流れ。旧管理にも数式による自動計算があり、現在の定常的な手入力はカード支払額のみです。説明用の再現画像で、掲載用の架空データを使用しています。</p>
  </figcaption>
</figure>

## ECRSを、具体的な仕事の変更へつなげる

- **排除**：不要になった手動更新や情報整理を減らし、移行後は旧Excelでの通常管理を終了しました。
- **結合**：資産、現金、給与、収支、投資計画を統合し、判断に使う情報を同じ流れで扱います。
- **再配置**：管理・計算・予測をシステムへ移し、人間は投資判断と決断を担います。外部AIの考察も、その判断を支える材料です。
- **簡素化**：価格の自動取得、定例収支の再利用、ワンボタンでの資金移動記録によって、日常の操作を減らしました。

毎月の定常的な手入力は、変動するカード支払額のみです。必要な情報はアプリ内にまとめ、別途Excelを開いて集計する運用を前提にしません。

旧Excelとの二重管理を終えたことは、この変更の一部です。主要な変化は、日常の手動管理を大きく減らし、判断の前の準備をシステムで引き受けたことにあります。道具の導入と、従来の仕事をどう変えるかを一体で設計しました。
