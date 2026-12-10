---
title: "01. 開発概要"
summary: "個人専用システムの目的、AI支援による約1週間の初期開発、利便性・保守性の方針と表計算からの知識継承を示す。"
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
<span id="何のためのシステムか" aria-hidden="true"></span>
<span id="表計算を使い込んだ知識が要件になった" aria-hidden="true"></span>
<span id="figure-1-title" aria-hidden="true"></span>
<span id="figure-1-caption" aria-hidden="true"></span>

## 投資判断に集中できる仕組みを、自分で設計する

私自身の金融資産、現金、収支、資産配分、投資方針を一元管理する、個人専用の資産管理・投資判断支援システムです。価格を更新し、別の表で計算し直す作業を減らし、必要な情報を見て判断と決断に集中できる環境を目指しました。

<p><strong>表1　開発概要</strong></p>

| 項目 | 内容 |
| --- | --- |
| 開発対象 | 個人資産管理・投資判断支援システム |
| 開発形態 | AI支援による個人開発。開発者は著者1人 |
| 初期開発期間 | 約1週間（著者説明）。以後も継続的に改修 |
| 利用環境 | PC・Android |
| 主要な設計方針 | 利便性・保守性 |
| 構成 | PythonとHTML・CSS・JavaScriptによるローカルサーバー型Webアプリケーション |
| AI活用 | 開発支援と、Markdownを介した外部AIによる分析 |

約1週間は初期開発の期間であり、その後のすべての改修を含む期間ではありません。短期間に機能を増やしたことよりも、何を必要とし、どこまで実装し、どう維持するかを決めた過程を扱います。

## 表計算で蓄積した知識を、要求へ継承する

以前からExcel・Googleスプレッドシートを継続的に改良し、資産配分、評価、売買判定、保有方針、給与、長期シミュレーションを管理していました。数式による自動計算も利用しており、表計算を使いこなせなかったから専用システムへ移ったわけではありません。

<figure class="diagram diagram-static" aria-labelledby="portfolio-figure-1-title" aria-describedby="portfolio-figure-1-note"><a href="/assets/personal-asset-dx/portfolio-01-spreadsheet.webp" aria-label="従来の表計算による資産管理を拡大表示"><img src="/assets/personal-asset-dx/portfolio-01-spreadsheet.webp" alt="従来の表計算による資産管理。説明用に単純化した再現画像" width="1536" height="1024" loading="lazy" decoding="async" /></a><figcaption class="figure-caption"><p id="portfolio-figure-1-title" class="figure-title"><strong>図1　従来の表計算による資産管理</strong></p><p id="portfolio-figure-1-note" class="figure-note">※ 資産区分・目標配分・評価・判断条件の管理を、少数の項目に絞って示しています。 説明用の再現画像で、数値は架空データです。</p></figcaption></figure>

改善を重ねる中で、何を集計し、どの条件で判断するかが明確になりました。一方、情報更新、数式と参照関係の維持、分析用の情報整理には手間が残りました。その知識を業務要件とシステム要件へ整理し、管理と計算をシステムへ移しました。

システムが扱うのは資産情報と判断材料です。金融機関への送金や証券会社への注文は実行しません。必要な品質を守りながら、人間が日常的に行う管理作業を極力減らすことを設計の出発点にしました。
