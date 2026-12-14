---
summary: "業務分析から第1回PoCの目標未達、原因分析とメタデータ設計、第2回PoCによる72％から96％への改善、継続利用のための運用保守設計までを示す実務事例です。"
publication_format: book
layer: publication
title: 生成AI / RAGによる顧客サポートDX
kind: case
section: cases
status: published
created_at: "2026-09-28"
last_updated: "2026-12-13"
entry_points:
  - ai
  - dx
primaryCategory: business-transformation
secondaryCategories: [continuous-value]
tags: &topics
  - Applied AI
  - DX
  - RAG
  - Knowledge Architecture
  - AI Evaluation
  - HITL
  - UX
  - System Architecture
published_at: "2026-09-28"
publication_status: published
source:
  type: repository
  url: https://github.com/nullcontroller/Rosarium
  topics: *topics
series: customer-support-ai-dx
series_title: 生成AI / RAGによる顧客サポートDX
order: 0
show_cover: false
cover_alt: 顧客問い合わせから参照資料の検索、RAG、生成AI、人間レビュー、回答、評価・改善までの顧客サポートDX全体フロー
---

<figure class="diagram diagram-static editorial-figure portfolio-concept" data-portfolio-concept="support-cover" data-essay-visual="support-cover">
<div class="editorial-wide">
<img class="diagram-light" src="/assets/portfolio-concepts/support-cover-wide-light.svg" width="660" height="256" alt="業務分析・PoC・原因分析・検索方式の改善・運用保守設計の関係を表す概念イラスト。" />
<img class="diagram-dark" src="/assets/portfolio-concepts/support-cover-wide-dark.svg" width="660" height="256" alt="業務分析・PoC・原因分析・検索方式の改善・運用保守設計の関係を表す概念イラスト。" />
</div>
<div class="editorial-narrow">
<img class="diagram-light" src="/assets/portfolio-concepts/support-cover-narrow-light.svg" width="280" height="374" alt="業務分析・PoC・原因分析・検索方式の改善・運用保守設計の関係を表す概念イラスト。" />
<img class="diagram-dark" src="/assets/portfolio-concepts/support-cover-narrow-dark.svg" width="280" height="374" alt="業務分析・PoC・原因分析・検索方式の改善・運用保守設計の関係を表す概念イラスト。" />
</div>
<figcaption>業務の課題から、検証と設計改善を経て品質を維持する仕組みへ（概念図）</figcaption></figure>

<a id="業務課題と制約" aria-hidden="true"></a>
<a id="このbookで検討する設計判断" aria-hidden="true"></a>
<a id="シナリオの評価と効果試算" aria-hidden="true"></a>
<a id="評価の見積もりと効果試算" aria-hidden="true"></a>
<a id="pocの確認結果と業務効果の試算" aria-hidden="true"></a>

<p class="lead">業務要件の分析からPoC・設計改善・運用保守まで</p>

企画部から顧客サポート業務の改善について相談を受け、業務要件の決定、初期方式の検証、原因分析、検索設計の改善、継続利用のための運用保守設計へ進めた実務事例です。

## 業務課題と、私が担当したこと

複合機・プリンタのCS部では、8人が月1,500件の問い合わせに月**400時間**を要していました。企画部からは体制見直しと残業抑制を踏まえ、月**300時間以下**にする要求がありました。私はCS部の業務を分析し、定型問い合わせの自動回答と、人間が担う専門対応の境界を具体化しました。

システムアーキテクトとして、業務分析・要件整理、生成AIと製品文書を用いる方式の検証、検索対象を制御する設計、QAとRAG管理の役割分担、情報の生成・承認・更新管理を担当しました。業務目標は企画部が定め、回答の評価はCS部、製品文書の確認は製品担当者が担いました。

## 第1回PoCの目標未達から、原因を分析して設計を変えた

生成AIへ製品文書を検索させる初期方式の自動回答可と評価された割合は72％で、目標の80％以上に届きませんでした。意味が近い情報でも、製品・版数・利用環境が異なれば顧客の回答には使えないことが課題でした。

そこで、CS部が回答根拠を選ぶ条件を、検索に使う属性情報であるメタデータへ変換しました。節ごとに適用条件を管理し、条件に合う範囲で意味的に関連する情報を探す方式へ見直しました。また、根拠があっても専門判断が必要な問い合わせは自動回答せず、CS部へ引き継ぐ設計としました。

<figure class="poc-results" aria-label="第1回と第2回PoCの評価結果の比較">
<dl class="case-outcome">
<div><dt>第1回PoC</dt><dd><strong class="case-metric-value">72％</strong>目標未達</dd></div>
<div><dt>原因分析・設計改善</dt><dd class="poc-change"><span class="poc-arrow" aria-hidden="true"></span><span><span class="poc-change-line">メタデータによる検索対象制御</span><strong class="poc-change-line">目標：80％以上</strong></span><span class="poc-arrow" aria-hidden="true"></span></dd></div>
<div><dt>第2回PoC</dt><dd><strong class="case-metric-value">96％</strong>改善方式の有効性を確認</dd></div>
</dl>
<p><strong class="case-metric-value">＋24<small>ポイント</small></strong></p>
<figcaption>自動回答してよい問い合わせへの回答のうち、CS部がそのまま顧客へ自動回答できると判断した割合。PoCの評価結果。改善幅は24パーセントポイント。</figcaption>
</figure>

<div data-case-diagram="support-executive-summary"></div>

## 第2回PoCで、設計改善の有効性を確認した

第2回PoCの自動回答可と評価された割合は96％となり、改善幅は24パーセントポイントでした。残る4％は、自動回答できる問い合わせを安全側に判断して有人対応へ回したものです。誤った回答を顧客へ提示したケースではなく、今回は追加改善を行っていません。

## 継続利用のため、メタデータの運用保守まで設計した

文書が改訂されれば、検索用の属性も更新する必要があります。PoCで正しく回答できても、その品質を維持できなければ業務システムとして続けられません。そこで、新しいQA・RAG管理を設計し、原本文書と検索用データを分け、節IDによる対応付け、候補の自動生成、人間の確認・承認、差分と影響範囲の再確認、本文と属性の整合した反映を具体化しました。

メタデータ候補生成、確認・承認、差分更新、本文と属性の同版切替などの管理機能を実装しました。実運用は行っていません。業務上の条件を技術要件へ変換し、検証結果から方式を改善して、継続的に管理する仕組みを設計しました。
