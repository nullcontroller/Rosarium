---
title: "06. 開発成果と考察"
summary: "要求分析、実現可能性の調査、採用範囲の判断、AI支援開発と実利用によって得た価値を振り返る。"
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
order: 6
---

<span id="継続的な改善が次の設計の土台になる" aria-hidden="true"></span>
<span id="人間の役割から必要な機能を決める" aria-hidden="true"></span>
<span id="個人の実践としてどこまで言えるか" aria-hidden="true"></span>
<span id="使い込んだ知識が要求になった" aria-hidden="true"></span>
<span id="導入と同時に旧業務の終わりを設計する" aria-hidden="true"></span>
<span id="必要十分な機能を保守し続けられる形で作る" aria-hidden="true"></span>
<span id="個人の実践を企業へ移すときの条件" aria-hidden="true"></span>
<span id="aiのためにシステムを複雑にしない" aria-hidden="true"></span>
<span id="レビュー担当ごとに評価する成果物を変える" aria-hidden="true"></span>
<span id="人間レビューでは動作するシステムを使う" aria-hidden="true"></span>
<span id="業務の理解を要件と設計へつなげる" aria-hidden="true"></span>
<span id="手動管理を減らし判断と決断に集中する" aria-hidden="true"></span>
<span id="作る範囲と維持する範囲を選ぶ" aria-hidden="true"></span>
<span id="短期間の開発でも選ぶべきものを選ぶ" aria-hidden="true"></span>
<span id="利便性と保守性を一つの設計として考える" aria-hidden="true"></span>

## 必要な範囲を選び、使える仕組みにする

私は自身の管理業務を理解し、業務要件とシステム要件を設計しました。利便性、保守性、コスト、安全性を条件に、実現可能性を調べ、無料の自動化と月1回の入力を組み合わせています。その範囲をAI支援で実装し、約1週間の初期開発後も利用・レビュー・改善を続けました。

日常の取得・計算・情報整理を減らし、配分、現金、将来計画をアプリ内で確認できるようにしたことが成果です。急落時のとっさの判断ミスにも、平常時の検討を支える機能で備えました。

実装できる機能を増やすより、何が必要で、何を持たなくてよいかを決めました。有料APIや過剰なリアルタイム性に依存せず、金融計算・整合性・保全に必要な品質を守る。その選択を要求から設計・開発へつなげた点が、この実践の中心です。

手動管理の削減は著者の運用に基づく説明です。測定していない工数削減率、経済効果、投資成果や、各判断による開発期間の短縮量は示していません。
