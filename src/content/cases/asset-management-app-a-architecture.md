---
title: "個人資産管理DX ― Excel管理からAI連携型システムへ"
summary: "利便性と保守性を優先し、無料の外部サービスと必要十分な自動化を選んだ個人開発事例。要求分析、方式選定、品質保証、AI支援開発と導入後の運用を示す。"
layer: "publication"
kind: "case"
section: "cases"
case_context: "personal"
case_specialty: "業務再設計・要求分析・システムアーキテクチャ"
status: "published"
public: true
lifecycle: "active"
published_at: "2026-11-28"
created_at: "2026-11-28"
last_updated: "2026-12-13"
entry_points: ["ai"]
tags: ["個人開発", "DX", "IT戦略・企画", "業務再設計", "ECRS", "システム方式設計", "運用設計"]
series: "asset-management-app-a-architecture"
series_title: "個人資産管理DX ― Excel管理からAI連携型システムへ"
order: 0
---

<span id="このbookで扱うこと" aria-hidden="true"></span>

## 要旨

表計算による個人資産管理を継続的に高度化する中で、情報更新、数式の維持、判断材料の整理に負担が残った。私は合理的な投資判断を支援するため、業務要件とシステム要件を定め、利便性と保守性を優先して専用システムを設計した。

無料で利用できる外部サービスの範囲に運用を限定し、前日基準の価格取得、定例情報の再利用、月1回のカード額入力を組み合わせた。取引実行と生成AIの直接内蔵を対象外にし、必要な金融計算・整合性・保全を維持した。AI支援で**一人・約1週間の初期開発**を行い、その後も実利用と改善を継続している。運用では、手動管理を減らす利便性と、無料サービスの利用条件・前日基準の価格という制約を両立させた。

掲載図は単純化した説明用の再現画像であり、架空データを使用する。実際の画面配置、個人の資産状況、計算精度の証拠ではない。画像は選択して拡大できる。

<span id="全7章の構成" aria-hidden="true"></span>
<span id="全9章の構成" aria-hidden="true"></span>

## 全6章の構成

1. [個人資産管理の概要と課題](/cases/asset-management-app-a-architecture/requirements/)
2. [要求分析と要件定義](/cases/asset-management-app-a-architecture/business-requirements/)
3. [システム方式の比較検討と設計判断](/cases/asset-management-app-a-architecture/cashflow-and-input/)
4. [機能設計と品質保証](/cases/asset-management-app-a-architecture/market-data/)
5. [AI支援による開発](/cases/asset-management-app-a-architecture/development-management/)
6. [導入結果と考察](/cases/asset-management-app-a-architecture/review-and-quality/)
