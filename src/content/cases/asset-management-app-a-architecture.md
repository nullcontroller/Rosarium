---
title: "個人資産管理DX ― Excel管理からAI連携型システムへ"
summary: "表計算で蓄積した業務知識を継承し、ECRSで管理業務を再設計。旧Excel管理の終了、現金と行動判断の支援、Markdownを介した外部AI連携、品質と保守の設計を全7章で扱う個人開発事例。"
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

ExcelやGoogleスプレッドシートで資産管理を継続的に改善し、そこで育てた業務知識を専用システムへ継承しました。本Bookは、その過程を業務再設計、要求分析、責務分離、品質保証の観点から振り返る個人開発事例です。

何を作ったかに加え、旧管理業務をどう終え、何を人に残し、なぜ生成AIを直接内蔵しなかったのかを説明します。実装と著者の運用を根拠とし、実測していない削減効果や投資成果は示しません。

掲載する画面・レポートは、生成AIによる説明用の再現画像です。数値は架空で、実際の画面や計算結果とは異なります。図解も含め、機能や計算精度を証明する資料としては用いません。図1〜図7はBookの掲載順で番号を付け、各図の下に番号・タイトルと、設計上の着眼点や補足を記した注記をまとめています。画像を選択すると元の大きさで確認できます。

## 全7章の構成

1. [継続的な業務改善からDXへ](/cases/asset-management-app-a-architecture/requirements/) — 表計算で育てた管理体系を出発点に、専用システムへ移す目的と対象範囲を整理する。
2. [ECRSによる業務再設計](/cases/asset-management-app-a-architecture/architecture/) — 二重管理を終え、管理対象の統合と人間・システム・外部AIの責務の再配置を行った過程を説明する。
3. [要求分析と意思決定支援](/cases/asset-management-app-a-architecture/cashflow-and-input/) — 現金、予定収支、生活防衛資金、購入計画を結び付け、今後の行動を検討するための要求を整理する。
4. [資産管理体系の継承](/cases/asset-management-app-a-architecture/market-data/) — 表計算で育てた分類・評価・配分・判定をデータと計算へ移し、価格取得の品質と運用を設計する。
5. [AIを内蔵しないという設計判断](/cases/asset-management-app-a-architecture/development-management/) — 決定論的な管理・計算と生成AIの分析を分け、Markdownを手動で外部AIへ渡す連携方式を説明する。
6. [品質保証と継続運用](/cases/asset-management-app-a-architecture/backup-and-recovery/) — データの世代管理、計算と出力の整合性、外部データの失敗、バックアップ・復旧、変更の受入を扱う。
7. [設計の到達点と考察](/cases/asset-management-app-a-architecture/review-and-quality/) — 業務知識の継承、旧業務の終了、AIとの責務分離を振り返り、個人運営と企業適用の条件を区別する。
