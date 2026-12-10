---
title: "04. 保守性を重視したアーキテクチャ"
seo_title: "システムアーキテクチャ ― 個人資産管理DX"
summary: "必要十分な機能と構成、JSON正本、共通計算、保存競合検出、手動Markdown連携を選んだ判断を説明する。"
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

<span id="情報を作る仕事から情報を評価する仕事へ" aria-hidden="true"></span>
<span id="日常的な入力を絞り判断材料をまとめる" aria-hidden="true"></span>
<span id="管理の知識をデータと規則へ移す" aria-hidden="true"></span>
<span id="評価の前提をそろえる" aria-hidden="true"></span>
<span id="価格の即時性より必要な運用品質を選ぶ" aria-hidden="true"></span>
<span id="自動取得にも維持する仕事が残る" aria-hidden="true"></span>
<span id="figure-5-title" aria-hidden="true"></span>
<span id="figure-5-caption" aria-hidden="true"></span>
<span id="table-1-title" aria-hidden="true"></span>
<span id="要件を責務の分かれた構造へ落とす" aria-hidden="true"></span>
<span id="table-3-title" aria-hidden="true"></span>
<span id="正本データと計算結果を分ける" aria-hidden="true"></span>
<span id="revisionで更新の衝突を検出する" aria-hidden="true"></span>
<span id="更新番号で更新の衝突を検出する" aria-hidden="true"></span>

## 利用規模に合う方式を選ぶ

[第2章の自動化範囲の検討](/cases/asset-management-app-a-architecture/business-requirements/#設計制約から採用する方式を絞る)を踏まえ、月1回の入力を残しても十分な利便性を得られる構成を選びました。ここでは、その範囲を継続して維持するための方式を説明します。

<p><strong>表4　採用方式と設計判断</strong></p>

| 設計対象 | 採用した方式 | 判断の理由 |
| --- | --- | --- |
| データ保存 | JSONによる正本管理 | 個人利用の管理規模に合わせ、保存対象を明確にする |
| システム基盤 | ローカルサーバー | 利用環境に合わせ、維持する基盤を限定する |
| クライアント | Webアプリケーション | PC・Androidで同じ仕組みを利用する |
| 価格取得 | 無料で利用できる方式による定期取得 | 有料APIを使わず、利用条件・継続性を考慮して必要十分な鮮度を確保する |
| 金融計算 | 共通計算ロジック | 画面・予測・レポートの計算の一貫性を保つ |
| データ整合性 | 更新番号（revision）と保存競合検出 | 古い画面からの上書きを検出する |
| AI連携 | Markdown出力 | 特定AIのAPI・モデルへ直接依存しない |
| データ保全 | 自動バックアップ | 日常の保全作業を減らし、復旧に備える |

Python側が計算と保存を、ブラウザ側が表示と操作を担います。資産管理アプリ側ではPWAによる利用にも対応しています。個人専用の利用に対し、大規模クラウドやマルチテナントの基盤を前提にせず、管理できる規模を選びました。

## 責務を分け、変更の影響を限定する

論理的には、プレゼンテーション層が表示、アプリケーション層が処理の調整、ドメイン層が金融計算、データ層が保存を担います。外部取得はインテグレーション層、Markdown出力はレポート層、検査・検算はバリデーション層、定期処理と復旧はオペレーション層として整理しています。8つの独立サービスを配置したという意味ではありません。

保有数量、価格、予定収支、方針と、それらから求める評価・配分・予測を分けます。商品を識別する情報と、投資方針上の役割を示す分類も分離しました。画面ごとに別の計算を持つのではなく、同じ正本から共通の計算結果を得る構造です。

保存時には読み取った更新番号を照合し、別操作や定期処理との競合を検出します。関連データを世代単位で整合させ、途中の状態を正本として読まない方式にしました。こうした品質のための複雑性は、単純化を理由に削りません。

## 生成AIを内蔵せず、外部で活用する

生成AIの分析機能を直接内蔵すると、API、認証、料金、モデル変更、出力品質、障害対応も維持対象になります。そこで、資産・収支・方針・計画・予測・整合性検証結果をMarkdownへまとめ、必要に応じて外部AIへ手動で渡す構成を選びました。

<figure class="diagram diagram-static" aria-labelledby="portfolio-figure-5-title" aria-describedby="portfolio-figure-5-note"><a href="/assets/personal-asset-dx/portfolio-05-markdown.webp" aria-label="外部AIへの情報提供に用いるMarkdownレポートを拡大表示"><img src="/assets/personal-asset-dx/portfolio-05-markdown.webp" alt="外部AIへの情報提供に用いるMarkdownレポート。説明用に単純化した再現画像" width="1536" height="1024" loading="lazy" decoding="async" /></a><figcaption class="figure-caption"><p id="portfolio-figure-5-title" class="figure-title"><strong>図5　外部AIへの情報提供に用いるMarkdownレポート</strong></p><p id="portfolio-figure-5-note" class="figure-note">※ 出力項目の一部を短く示した例です。表示プレビュー機能ではなく、共有前に内容と範囲を確認するための構造化テキストです。 説明用の再現画像で、数値は架空データです。</p></figcaption></figure>

<figure class="diagram diagram-static" aria-labelledby="portfolio-figure-6-title" aria-describedby="portfolio-figure-6-note"><a href="/assets/personal-asset-dx/portfolio-06-responsibilities.webp" aria-label="システム・外部AI・人間の責務分離を拡大表示"><img src="/assets/personal-asset-dx/portfolio-06-responsibilities.webp" alt="システム・外部AI・人間の責務分離。説明用に単純化した再現画像" width="1536" height="1024" loading="lazy" decoding="async" /></a><figcaption class="figure-caption"><p id="portfolio-figure-6-title" class="figure-title"><strong>図6　システム・外部AI・人間の責務分離</strong></p><p id="portfolio-figure-6-note" class="figure-note">※ 金融計算、外部AIによる考察、人間の検証と意思決定を分けます。外部AIへの受け渡しは手動で行います。 説明用の再現画像で、数値は架空データです。</p></figcaption></figure>

金融計算をAIの応答に依存させず、モデルを替えても計算機能へ変更を直結させない疎結合を重視しました。出力仕様、共有情報の機密性、AIの分析結果の検証は引き続き管理します。MCP連携は試験段階であり、ここで示す運用は自動API連携ではありません。

自動売買やリアルタイム取引など、目的に不要な機能は持たせませんでした。機能を増やすほど仕様、依存関係、テスト、障害対応も増えます。必要な機能に限定することは、機能数を競うよりも継続運用に合った選択でした。
