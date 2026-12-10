---
title: "個人資産管理DX ― Excel管理からAI連携型システムへ"
summary: "合理的な投資判断を目的に、表計算で育てた知識から業務要件・システム要件を整理。管理作業の削減、機能・アーキテクチャ設計、外部AI活用、品質と運用を全9章で説明する個人開発事例。"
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
order: 0
---

## このBookで扱うこと

個人専用の資産管理・資産形成支援システムを、システム概要、業務要件、システム要件から順に説明します。そのうえで、要件が業務再設計、機能、アーキテクチャ、品質保証と運用へどうつながったかを振り返ります。

目的は合理的な投資判断です。日常の手動管理を大きく減らし、人間が判断と決断に集中できる環境を、表計算で蓄積した知識を使って設計しました。人間自身の判断ミスへの備え、必要十分な実装、外部AIの活用も、この目的に結び付いています。

掲載する7枚は説明用の再現画像です。架空データを使用し、数値の不整合や実装と異なる表示を含むため、実際の資産状況や計算精度の証拠には用いません。注記を添え、掲載順に図1〜図7として示します。画像を選択すると元の大きさで確認できます。

**図1・図3〜図6には、計算・集計範囲・算出前提に修正が必要な箇所があります。画像は未修正のレビュー用であり、数値の妥当性を示す例としては扱いません。**

<span id="全7章の構成" aria-hidden="true"></span>

## 全9章の構成

1. [システム概要と開発目的](/cases/asset-management-app-a-architecture/requirements/) — 個人専用の資産管理・資産形成支援システムの目的と対象を示し、表計算で蓄積した知識が要件定義につながった経緯を説明する。
2. [業務要件](/cases/asset-management-app-a-architecture/business-requirements/) — 投資判断のために実現したい12の業務上の要求を、具体的な技術や実装方法と分けて整理する。
3. [システム要件](/cases/asset-management-app-a-architecture/system-requirements/) — 業務要件を機能・金融計算・非機能の要求へ具体化し、個人利用に適した技術構成と確認範囲を整理する。
4. [ECRSによる資産管理の再設計](/cases/asset-management-app-a-architecture/architecture/) — 業務要件とシステム要件を踏まえ、手動管理を減らすために実施した排除・結合・再配置・簡素化を説明する。
5. [投資判断を支える機能設計](/cases/asset-management-app-a-architecture/cashflow-and-input/) — 配分・現金・長期シミュレーション・購入計画を要求に結び付け、人間の判断と急落時の事前の備えを支える機能を説明する。
6. [システムアーキテクチャ](/cases/asset-management-app-a-architecture/market-data/) — 正本データと共通金融計算を中心に、論理的な責務分離、更新番号、保存競合、商品と戦略分類の分離を説明する。
7. [AI連携と開発体制](/cases/asset-management-app-a-architecture/development-management/) — Markdownを介した外部AIの活用と、利用者・設計レビュー・実装テストの役割を分けた開発プロセスを説明する。
8. [品質保証と継続運用](/cases/asset-management-app-a-architecture/backup-and-recovery/) — 金融計算の検証、更新番号と競合検出、定期取得、バックアップ・復旧を個人利用に適した品質水準で継続する設計を説明する。
9. [個人資産管理DXの到達点](/cases/asset-management-app-a-architecture/review-and-quality/) — 要件定義から業務再設計、手動管理の削減、判断支援、AI活用、保守へつながった著者の設計判断を振り返る。
