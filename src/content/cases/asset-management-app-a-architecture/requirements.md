---
title: "01. 継続的な業務改善からDXへ"
summary: "表計算を使い込んで蓄積した業務知識を、管理業務の再設計と専用システムの要求へつなげた経緯を紹介する。"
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

<span id="記録する道具から判断を支える仕組みへ" aria-hidden="true"></span>
<span id="引き受ける範囲を決める" aria-hidden="true"></span>
<span id="従来の資産管理" aria-hidden="true"></span>
<span id="機能要求" aria-hidden="true"></span>
<span id="table-1-title" aria-hidden="true"></span>
## 表計算で育ててきた管理体系

私の資産管理は、ExcelやGoogleスプレッドシートを継続的に改良するところから始まりました。資産配分、評価額、売買判定、保有方針、給与管理、長期シミュレーションを組み合わせ、記録するだけの表から、今後の行動を考えるための管理体系へ育ててきました。

数式による自動計算や条件に応じた判定も、専用システムを作る前から利用していました。表計算を使いこなせなかったから、別の道具へ移ったわけではありません。使い込み、何度も改善したからこそ、何を管理し、どの情報を判断に使うのかが明確になりました。

<figure class="diagram diagram-static" aria-labelledby="figure-1-title" aria-describedby="figure-1-caption">
  <a href="/assets/personal-asset-dx/01-spreadsheet.jpg" aria-label="従来の表計算による資産管理表を拡大表示"><img src="/assets/personal-asset-dx/01-spreadsheet.jpg" alt="従来の表計算による資産管理表。説明用の再現画像で、数値は架空" width="1280" height="720" loading="lazy" decoding="async" /></a>
  <figcaption class="figure-caption">
    <p id="figure-1-title" class="figure-title"><strong>図1　従来の表計算による資産管理</strong></p>
    <p id="figure-1-caption" class="figure-note">※ 目標と実績、個別資産を表計算で管理していた構成。ここで育てた分類・計算・判断基準を新システムへ継承しました。説明用の再現画像で、掲載用の架空データを使用しています。</p>
  </figcaption>
</figure>

図1で引き継ぎたかったのは、表の見た目以上に、その中で育てた知識です。資産をどう分類するか、目標と実績をどう比較するか、生活に必要な現金と投資に使える資金をどう分けるか。これらは、新しいシステムのデータ構造と計算、画面に求める条件になりました。

## 管理体系の高度化が、次の課題を生んだ

管理の内容が充実するほど、データの更新、数式や参照関係の維持、整合性の確認、外部AIへ渡す情報の整理など、仕組みを使い続けるための作業も生まれます。私が減らしたかったのは、この管理作業です。資産について考えるための仕組みに、その準備のための手間をかけ続ける状態を見直しました。

そこで、既存の表をそのままWeb画面へ置き換えるのではなく、管理業務そのものを再設計しました。情報の取得、計算、予測、判断材料の提示を可能な限りシステムへ移し、人間は評価と判断、決断に集中する。これを、今回の個人資産管理DXの目的に据えました。

業務プロセスを組み直すBPRは、本件ではこの具体的な変更を指します。表計算で蓄積した知識を捨てるのではなく、その知識を使って、次に維持する仕組みと人の仕事を選び直したのです。

具体的な役割分担は、[第3章の表1](/cases/asset-management-app-a-architecture/market-data/#table-1-title)で整理します。
