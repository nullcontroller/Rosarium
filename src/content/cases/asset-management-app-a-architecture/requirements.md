---
title: "01. システム概要と開発目的"
summary: "個人専用の資産管理・資産形成支援システムの目的と対象を示し、表計算で蓄積した知識が要件定義につながった経緯を説明する。"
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
order: 1
---

<span id="表計算で育ててきた管理体系" aria-hidden="true"></span>
<span id="管理体系の高度化が次の課題を生んだ" aria-hidden="true"></span>
<span id="記録する道具から判断を支える仕組みへ" aria-hidden="true"></span>
<span id="引き受ける範囲を決める" aria-hidden="true"></span>
<span id="従来の資産管理" aria-hidden="true"></span>
<span id="機能要求" aria-hidden="true"></span>
<span id="table-1-title" aria-hidden="true"></span>
## 何のためのシステムか

このシステムは、私自身の金融資産、現金、収支、資産配分、投資方針を一元管理し、将来の資産形成を検討するための個人専用Webアプリケーションです。現在の評価額を記録するだけでなく、リバランスの要否、将来の資金余力、市場急落時の対応を判断する材料を提示します。

目的は、合理的な投資判断と決断に集中できる環境を作ることです。価格を更新し、情報を集め、計算し直す日常の管理作業を大きく減らすために、情報の取得、計算、予測、判断材料の提示をシステムへ移しました。

管理の対象は資産と資金の情報、条件に基づく計算、投資方針と履歴です。金融機関での送金や証券会社への注文を実行するシステムではありません。何をするかを決めるのは、利用者である私自身です。

## 表計算を使い込んだ知識が、要件になった

もともとはExcelやGoogleスプレッドシートを継続的に改良し、資産配分、評価額、売買判定、保有方針、給与管理、長期シミュレーションを組み合わせていました。数式による自動計算や条件判定も、専用システムを作る前から利用していました。

<figure class="diagram diagram-static" aria-labelledby="figure-1-title" aria-describedby="figure-1-caption">
  <a href="/assets/personal-asset-dx/01-spreadsheet.jpg" aria-label="従来の表計算による資産管理表を拡大表示"><img src="/assets/personal-asset-dx/01-spreadsheet.jpg" alt="従来の表計算による資産管理表。説明用の再現画像で、数値は架空" width="1280" height="720" loading="lazy" decoding="async" /></a>
  <figcaption class="figure-caption">
    <p id="figure-1-title" class="figure-title"><strong>図1　従来の表計算による資産管理</strong></p>
    <p id="figure-1-caption" class="figure-note">※ 表計算で育てた管理体系を示す再現画像。個別損益の合計とサマリーの損益が一致せず、数値の修正が必要です。掲載用の架空データを使用しています。</p>
  </figcaption>
</figure>

表計算を使いこなせなかったから、別の道具へ移ったわけではありません。使い込み、改善する中で、資産をどう分類し、何を比較し、どの条件を判断に使うかという知識が蓄積されました。その知識を、新システムの業務要件、データ構造、計算ロジックへ継承しています。

一方、管理体系の高度化とともに、データ更新、数式や参照関係の維持、整合性確認、分析用の情報整理が必要になりました。そこで、既存の表をそのまま画面へ置き換える前に、実現したい業務とシステムへ求める条件を整理しました。次の2章では、この設計の出発点を説明します。
