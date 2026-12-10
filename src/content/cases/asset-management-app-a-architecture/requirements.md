---
title: "01. 開発概要"
summary: "何をどの条件で開発したかを示し、背景、初期開発期間、費用の範囲、必要な品質と設計条件を整理する。"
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
<span id="投資判断に集中できる仕組みを自分で設計する" aria-hidden="true"></span>
<span id="表計算で蓄積した知識を要求へ継承する" aria-hidden="true"></span>

## 何を、どのような条件で開発したか

私自身の資産管理と投資判断を支える、個人専用のWebアプリケーションを開発しました。システムの利用目的は、合理的な投資判断の支援です。このBookでは、私が要求を定め、実現可能性と代替案を調べ、AIを活用して設計・開発・改善した過程を紹介します。

<p><strong>表1　開発概要</strong></p>

| 項目 | 内容 |
| --- | --- |
| 開発対象 | 個人資産管理・投資判断支援システム |
| 開発形態・開発者 | AI支援による個人開発。著者1人 |
| 初期開発期間 | 約1週間（著者説明）。その後も継続改修 |
| 利用環境 | PC・Android |
| 開発・運用方針 | 利便性と保守性を重視 |
| 外部サービス利用料 | システム運用に追加の有料サービス・有料APIを利用しない |

無料の範囲というのは、資産管理システム自体の外部サービス利用料です。PCの購入費、電気代、AI支援開発環境の費用を含む総保有コストがゼロという意味ではありません。

## 既存の管理知識を、開発の土台にする

従来はExcel・Googleスプレッドシートを継続的に改良し、資産配分、評価、売買判定、保有方針、給与、長期シミュレーションを管理していました。数式や条件判定で高度化してきた管理体系を、今回の要求分析へ継承しました。

<figure class="diagram diagram-static" aria-labelledby="portfolio-figure-1-title" aria-describedby="portfolio-figure-1-note"><a href="/assets/personal-asset-dx/portfolio-01-spreadsheet.webp" aria-label="従来の表計算による資産管理を拡大表示"><img src="/assets/personal-asset-dx/portfolio-01-spreadsheet.webp" alt="従来の表計算による資産管理。説明用に単純化した再現画像" width="1536" height="1024" loading="lazy" decoding="async" /></a><figcaption class="figure-caption"><p id="portfolio-figure-1-title" class="figure-title"><strong>図1　従来の表計算による資産管理</strong></p><p id="portfolio-figure-1-note" class="figure-note">※ 資産区分・目標配分・評価・判断条件の管理を、少数の項目に絞って示しています。 説明用の再現画像で、数値は架空データです。</p></figcaption></figure>

一方、情報更新、数式と参照関係の維持、分析用の情報整理には手間が残っていました。そこで、蓄積した判断基準を活用しながら、日常の手動管理を大きく減らす専用システムを作ることにしました。

## 開発前に、採用する範囲の条件を置く

利便性と保守性を重視し、必要以上に機能を持たせないことを条件にしました。同じ目的を満たすなら実装・検証・保守が容易な方式を優先し、難易度の高い実装や過剰な構成は採用しません。有料APIも利用しません。

金融機関との連携は情報の閲覧・参照に限定します。システムから注文、送金、口座操作、金融機関側のデータ変更は行わず、実際の金融取引は人間が行います。一方、金融計算の正確性、データ整合性、保全・復旧は省略しません。

この条件の下で何を実現するかを次章で整理し、無料での取得や自動化がどこまで可能かを第3章で検討します。
