---
title: "07. AI連携と開発体制"
summary: "Markdownを介した外部AIの活用と、利用者・設計レビュー・実装テストの役割を分けた開発プロセスを説明する。"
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
order: 7
---

<span id="分析能力を使うために内蔵する必要はない" aria-hidden="true"></span>
<span id="計算と考察を分け変更の影響を限定する" aria-hidden="true"></span>
<span id="出力の根拠を分析へ引き渡す" aria-hidden="true"></span>
<span id="分析機能をどこまで自分で維持するか" aria-hidden="true"></span>
<span id="計算と考察を異なる責務として扱う" aria-hidden="true"></span>
<span id="markdownにも出力仕様と品質が必要になる" aria-hidden="true"></span>
<span id="人を最後に押印する係にしない" aria-hidden="true"></span>
<span id="開発管理を委任する目的" aria-hidden="true"></span>
<span id="人間chatgptcodexの責任分界" aria-hidden="true"></span>
<span id="人間の判断がボトルネックになる構造" aria-hidden="true"></span>
<span id="実利用を起点とする短い改善サイクル" aria-hidden="true"></span>
## AIを内蔵せず、分析能力を活用する

外部AIによる分析・独立検算を活用したいという業務要件に対し、生成AIの分析機能を直接内蔵する方法は選びませんでした。包括的なMarkdownレポートを出力し、必要な情報を構造化して外部AIへ渡す方式です。

内蔵すれば、API・認証情報・料金、モデル変更、プロンプト、出力品質、障害対応も維持対象になります。私は、情報の管理と計算を行うシステムの責務を限定し、特定モデルやサービスへの直接依存を避けることを重視しました。

<figure class="diagram diagram-static" aria-labelledby="figure-6-title" aria-describedby="figure-6-caption">
  <a href="/assets/personal-asset-dx/06-markdown-report.jpg" aria-label="外部AIへ提供するMarkdownレポートを拡大表示"><img src="/assets/personal-asset-dx/06-markdown-report.jpg" alt="外部AIへ提供するMarkdownレポート。説明用の再現画像で、数値は架空" width="1280" height="721" loading="lazy" decoding="async" /></a>
  <figcaption class="figure-caption">
    <p id="figure-6-title" class="figure-title"><strong>図6　外部AIへの情報提供に用いるMarkdownレポート</strong></p>
    <p id="figure-6-caption" class="figure-note">※ 左はMarkdownの記述例、右は説明用の表示例で、実装済みプレビューではありません。前日比・配分差分・投資余力に不整合があり、数値の修正が必要です。掲載用の架空データを用いた再現画像です。</p>
  </figcaption>
</figure>

レポートには、資産、収支、保有方針、投資計画、長期予測、整合性検証結果などをまとめます。画面と共通する計算結果を、一貫したデータの世代から組み立て、実績・予定・取得状態も分析の前提として渡します。内容と共有範囲を確認し、外部AIへは手動で提供します。

## 金融計算、考察、投資判断を分ける

<figure class="diagram diagram-static" aria-labelledby="figure-7-title" aria-describedby="figure-7-caption">
  <a href="/assets/personal-asset-dx/07-ai-responsibilities.jpg" aria-label="資産管理システムと外部AIと人間の責務分離を拡大表示"><img src="/assets/personal-asset-dx/07-ai-responsibilities.jpg" alt="資産管理システムと外部AIと人間の責務分離。説明用の再現画像で、数値は架空" width="1280" height="721" loading="lazy" decoding="async" /></a>
  <figcaption class="figure-caption">
    <p id="figure-7-title" class="figure-title"><strong>図7　システム・外部AI・人間の責務分離</strong></p>
    <p id="figure-7-caption" class="figure-note">※ システムの計算、外部AIの考察、人間の判断を分ける構成。矢印には手動の受け渡しを含み、図中のAIコメントは実際の検証結果ではありません。説明用の再現画像で、掲載用の架空データを使用しています。</p>
  </figcaption>
</figure>

システムが取得・管理・金融計算と判断材料の提示を行い、Markdownが外部へ渡す情報を構造化します。外部AIには分析、評価、戦略の検討、別の計算経路からの照合を求め、人間は根拠を評価して最終的な投資判断と決断を担います。

この関心の分離によって、決定論的な金融計算を生成AIの応答へ依存させず、モデル変更を計算機能の変更へ直結させない疎結合な構造にしました。外部AIへの共有条件を確認し、分析結果をそのまま採用せず、前提と根拠を確かめる役割は残ります。

## AI支援開発を、利用者の評価へ戻す

開発でも役割を分けています。利用者が目的と要求、採用する範囲を定め、設計・レビュー担当AIが要求や方式を検討し、実装・テスト担当AIがコードと検証を担当します。実装担当のセルフレビューと、別の視点で行うレビューは区別します。

要求定義から設計、実装、テスト、独立レビュー、利用者評価へ進み、実際に使った結果を要求の見直しへ戻します。AIの合格報告だけで利用者の評価を置き換えず、操作や運用を確かめて改善する流れです。

MCP連携は試験段階です。ここで説明する現行の外部AI活用はMarkdownの手動受け渡しであり、MCPを実運用済みの機能としては扱いません。
