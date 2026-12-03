---
summary: "企画部門からの業務改善提案を受け、システムアーキテクトとして初期要件と機能分担を整理し、第1回PoCからRAG管理基盤の構築・第2回PoCへ進む流れを示します。"
layer: publication
title: "01. 顧客サポートの課題と設計範囲"
kind: case
section: cases
status: published
last_updated: "2026-12-03"
entry_points: [ai, dx]
primaryCategory: business-transformation
secondaryCategories: []
tags: [Applied AI, DX, RAG, HITL, System Architecture]
published_at: "2026-09-28"
source:
  type: repository
  url: https://github.com/nullcontroller/Rosarium
series: customer-support-ai-dx
series_title: 生成AI / RAGによる顧客サポートDX
order: 1
---

## 担当範囲と事例の主題

企画部門から業務改善の提案を受け、システムアーキテクトとして、要件、機能分担、処理方式、責任境界、評価条件を具体化しました。本書は実務に基づく再構成であり、業務・設計・開発・PoC・改善・再評価に携わった経験を扱います。数値の位置付けは[Book紹介](/cases/customer-support-ai-dx/)にまとめます。

現行は、専用の問い合わせ支援システムがなく、担当者が仕様書・FAQ・障害情報を調べ、顧客への追加確認と回答を行う業務です。
不足情報の追加確認と、対象に適合する回答根拠の判断に人間が介在するため、顧客だけでは定型問い合わせを完結できません。

<div data-case-diagram="support-executive-summary"></div>

回答可能ならQAシステムが顧客へ回答し、根拠不足・原因未特定・専門判断が必要なら、収集した情報と調査結果をサポート担当者へ引き継ぎます。
担当者は未解決事項から専門調査を続け、顧客へ回答します。
一次調査の続きを引き受けるため、有人対応も自動回答と並ぶ通常の処理経路として設計します。

顧客向けQAを新規開発する方式として、要件分析と初期方式の開発、第1回PoCでの検索課題の確認、RAG管理システムの新規設計・構築、節単位のメタデータ管理と検索対象制御の導入、第2回PoCでの評価へ進みました。検索の確認値と、他工程の見積もり・業務効果の試算は分けて示します。
既存の製品資料は、QAが回答に使う参照資料として整備します。

以下は、業務目標を受けて定めた初期構想です。構想した機能を実現できることと、業務上の振り分けが十分に機能することは、段階を分けて確認します。

<figure class="diagram diagram-static" data-visual-enrichment="case-support-owner"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-owner-mobile-light.svg" width="320" height="426"><img class="diagram-light" src="/assets/visual-enrichment/case-support-owner-desktop-light.svg" width="800" height="300" alt="企画部門からの業務改善要求を受け、著者はシステムアーキテクトとして要件、機能分担、処理方式、責任境界、評価条件を具体化した。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-owner-mobile-dark.svg" width="320" height="426"><img class="diagram-dark" src="/assets/visual-enrichment/case-support-owner-desktop-dark.svg" width="800" height="300" alt="企画部門からの業務改善要求を受け、著者はシステムアーキテクトとして要件、機能分担、処理方式、責任境界、評価条件を具体化した。" loading="lazy" decoding="async"></picture><figcaption>企画からの要求を、方式と評価へ具体化した</figcaption></figure>


## 何を設計したケースか

| 必要な機能 | 方式と責務 |
| --- | --- |
| 顧客が直接問い合わせる | Web QAで自然言語の問い合わせを受ける |
| 不足情報を集める | 生成AIが顧客の回答に応じて追加質問する |
| 関連する根拠を探す | ベクトル検索で製品仕様書・FAQ・障害情報を取得する |
| 根拠から回答する | 取得文書を与えたRAGで回答を生成する |
| 自動対応を続けない条件を扱う | 根拠不足・原因未特定・専門判断では人間へ引き継ぐ |
| 方式を確認する | 初期方式を評価し、管理基盤の改善後に再評価する |

## 方式設計の判断

**追加質問・文書検索・根拠付き回答を組み合わせ、定型回答と人間による専門対応を分担します。** 自動回答できない問い合わせは、途中で得た情報を担当者へ渡して対応を続ける構想です。

## 設計と評価の進め方

業務要求と初期の役割分担を整理して、第1回PoCで絞込み前の方式を評価しました。[第07章](/cases/customer-support-ai-dx/poc-effect-evaluation/)でその課題を分析し、第08・09章でRAG管理システムとメタデータ管理を整えた後、[第10章](/cases/customer-support-ai-dx/poc-metadata-improvement/)で第2回PoCと業務効果の見込みを示します。

<figure class="diagram diagram-static" data-visual-enrichment="case-support-design-cycle"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-design-cycle-mobile-light.svg" width="320" height="530"><img class="diagram-light" src="/assets/visual-enrichment/case-support-design-cycle-desktop-light.svg" width="800" height="300" alt="第1回PoCで絞込み前の検索課題を分析し、RAG管理システムと節単位メタデータを整え、第2回PoCで再評価した経緯。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-support-design-cycle-mobile-dark.svg" width="320" height="530"><img class="diagram-dark" src="/assets/visual-enrichment/case-support-design-cycle-desktop-dark.svg" width="800" height="300" alt="第1回PoCで絞込み前の検索課題を分析し、RAG管理システムと節単位メタデータを整え、第2回PoCで再評価した経緯。" loading="lazy" decoding="async"></picture><figcaption>初期方式の評価から、管理基盤の改善へ進む</figcaption></figure>

