---
title: "個人資産管理DX ― Excel管理からAI連携型システムへ"
summary: "表計算で育てた知識から管理業務を再設計し、旧Excel管理を終了。判断と決断への集中、人間の判断ミスへの備え、必要十分な実装と外部AI活用を全7章で振り返るDX実践事例。"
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

ExcelやGoogleスプレッドシートで資産管理を継続的に改善し、そこで育てた業務知識を専用システムへ継承しました。何を作ったかだけでなく、なぜ業務を変え、どの作業を終え、何を人間の役割として残したかを振り返る個人開発の実践事例です。

中心にあるのは、日常の管理作業を減らし、人間が判断と決断に集中できる環境を設計することです。人間自身の判断ミスへの備え、必要十分な機能の選定、生成AIを内蔵せずに活用する方式も、この目的からつながっています。

掲載する7枚は説明用の再現画像です。架空データを使用し、数値の不整合や実装と異なる表示を含むため、実際の資産状況や計算精度の証拠には用いません。注記を添え、掲載順に図1〜図7として示します。画像を選択すると元の大きさで確認できます。

## 全7章の構成

1. [継続的な業務改善からDXへ](/cases/asset-management-app-a-architecture/requirements/) — 表計算を使い込んで蓄積した業務知識を、管理業務の再設計と専用システムの要求へつなげた経緯を紹介する。
2. [管理業務そのものを再設計する](/cases/asset-management-app-a-architecture/architecture/) — 旧Excel管理を終了し、管理対象の統合、役割の再配置、日常操作の簡素化へつなげたECRSの実践を説明する。
3. [人間は判断と決断に集中する](/cases/asset-management-app-a-architecture/market-data/) — 価格取得・資産評価・現金と将来収支の管理をシステムへ移し、日常入力を絞って判断材料をアプリ内に提示する設計を説明する。
4. [人間の判断ミスに備える](/cases/asset-management-app-a-architecture/cashflow-and-input/) — 市場急落時のとっさの判断ミスを考慮し、現金余力と対応方針を平常時から検討できる仕組みを紹介する。
5. [必要なものだけを作る](/cases/asset-management-app-a-architecture/backup-and-recovery/) — 必要十分な機能と運用品質を選び、共通の計算・整合性検証・データ保全によって長期的な保守性を支える判断を説明する。
6. [AIを内蔵せずに活用する](/cases/asset-management-app-a-architecture/development-management/) — Markdownを介して外部AIの分析を活用し、計算と考察を分離することで保守範囲を限定したアーキテクチャ上の判断を説明する。
7. [個人資産管理DXを通じて得た知見](/cases/asset-management-app-a-architecture/review-and-quality/) — 業務改善で育てた知識から、旧業務の終了、人間の判断支援、必要十分な実装、外部AI活用へつながった設計判断を振り返る。
