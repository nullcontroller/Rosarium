---
title: "04. システム構成と実現した機能"
seo_title: "システムアーキテクチャ ― 個人資産管理DX"
summary: "PC・Androidからローカルサーバー、金融計算、JSON正本、手動の外部AI連携へつながる構成と機能を示す。"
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
<span id="利用規模に合う方式を選ぶ" aria-hidden="true"></span>
<span id="責務を分け変更の影響を限定する" aria-hidden="true"></span>
<span id="生成aiを内蔵せず外部で活用する" aria-hidden="true"></span>

## 構成と責務をつなげる

PC・Androidのブラウザから、ローカルWebサーバー上の資産管理アプリを利用します。Pythonが管理処理と金融計算、HTML・CSS・JavaScriptが表示と操作を担い、アプリ側ではPWA利用にも対応しています。

<p><strong>表6　システム全体の構成</strong></p>

| 接続・構成 | 担うこと |
| --- | --- |
| PC・Android → ローカルWebサーバー | 画面表示と利用者の操作 |
| アプリ ↔ JSON正本 | 資産・現金・予定・方針・履歴の保存と読み出し |
| 外部金融情報 → アプリ | 価格等の読み取り。金融機関への操作・書き込みはしない |
| 正本 → 共通金融計算 → 画面・Markdown | 評価、配分、収支、予測、判断材料の提示 |
| Markdown → 利用者 → 外部AI | 共有範囲を確認して手動で提供 |
| 外部AI → 人間 | 考察を検証し、人間が判断・決断・実取引を行う |

保存する事実と計算結果を分け、商品識別と投資方針上の分類も分離しています。表示、処理調整、計算、保存、外部取得、出力、検証、運用は論理的に責務を分けますが、8個の独立サービスを配置した構成ではありません。保存や競合の確認は第5章で説明します。

## 資産と配分を、同じ情報から確認する

評価額、目標・実績配分、価格条件、保有方針を並べ、調整の要否を考えられるようにしました。

<figure class="diagram diagram-static" aria-labelledby="portfolio-figure-2-title" aria-describedby="portfolio-figure-2-note"><a href="/assets/personal-asset-dx/portfolio-02-assets.webp" aria-label="資産配分と個別資産の統合管理を拡大表示"><img src="/assets/personal-asset-dx/portfolio-02-assets.webp" alt="資産配分と個別資産の統合管理。説明用に単純化した再現画像" width="1536" height="1024" loading="lazy" decoding="async" /></a><figcaption class="figure-caption"><p id="portfolio-figure-2-title" class="figure-title"><strong>図2　資産配分と個別資産の統合管理</strong></p><p id="portfolio-figure-2-note" class="figure-note">※ 投資資産だけを分母にした配分と、その差を確認する例です。実際の画面配置をそのまま再現したものではありません。 説明用の再現画像で、数値は架空データです。</p></figcaption></figure>

価格は一日遅れを基本に自動取得します。休場日や公表時点の違いがあるため、取得日だけでなく価格の基準日と取得状態を確認します。

## 現金と将来収支を、一つの時間軸で見る

登録した給与・固定費・予定入出金を再利用し、現在残高から将来残高を計算します。毎月の定常入力は、変動するカード支払額のみです。内部の資金移動記録と両残高はワンボタンで更新し、振替を所得や消費として二重計上しません。銀行送金を実行する機能ではありません。

<figure class="diagram diagram-static" aria-labelledby="portfolio-figure-3-title" aria-describedby="portfolio-figure-3-note"><a href="/assets/personal-asset-dx/portfolio-03-cash.webp" aria-label="将来収支を把握する現金管理を拡大表示"><img src="/assets/personal-asset-dx/portfolio-03-cash.webp" alt="将来収支を把握する現金管理。説明用に単純化した再現画像" width="1536" height="1024" loading="lazy" decoding="async" /></a><figcaption class="figure-caption"><p id="portfolio-figure-3-title" class="figure-title"><strong>図3　将来収支を把握する現金管理</strong></p><p id="portfolio-figure-3-note" class="figure-note">※ 現在残高に予定収入・支出を反映する例です。生活防衛資金との差額だけで購入可能予算を決めるものではありません。 説明用の再現画像で、数値は架空データです。</p></figcaption></figure>

長期資産形成では、想定年率、目標配分、年間入金計画を使い、複数の成長シナリオをアプリ内で比較します。人が別の表で情報を整理し直す準備を減らします。

## 急落時の自分の判断に、平常時から備える

私は、投資判断における人間自身の判断ミスを重視しています。計算を堅牢にしても、恐怖や焦りからとっさに方針を外れる可能性は残ります。そこで、急落後に初めて考えるのではなく、平常時から購入条件、配分不足、利用可能資金、段階別予算を検討できる機能を設けました。

<figure class="diagram diagram-static" aria-labelledby="portfolio-figure-4-title" aria-describedby="portfolio-figure-4-note"><a href="/assets/personal-asset-dx/portfolio-04-crash.webp" aria-label="市場急落に備えた段階的購入計画を拡大表示"><img src="/assets/personal-asset-dx/portfolio-04-crash.webp" alt="市場急落に備えた段階的購入計画。説明用に単純化した再現画像" width="1536" height="1024" loading="lazy" decoding="async" /></a><figcaption class="figure-caption"><p id="portfolio-figure-4-title" class="figure-title"><strong>図4　市場急落に備えた段階的購入計画</strong></p><p id="portfolio-figure-4-note" class="figure-note">※ 条件と段階別予算を事前に整理する例です。検討予算は例示用の設定であり、現金画面の単純差額とは別です。 説明用の再現画像で、数値は架空データです。</p></figcaption></figure>

目的は暴落予測ではなく、判断を誤らないための事前の備えです。前提が変われば計画を見直します。予測と計画は仮定に基づく判断材料であり、判断ミスの完全防止や投資成果の保証ではありません。

## 外部AIへは、Markdownを手動で渡す

資産・収支・方針・計画・予測・整合性検証結果をMarkdownへまとめます。利用者が内容と共有範囲を確認して手動で外部AIへ渡し、分析・評価・考察を求めます。

<figure class="diagram diagram-static" aria-labelledby="portfolio-figure-5-title" aria-describedby="portfolio-figure-5-note"><a href="/assets/personal-asset-dx/portfolio-05-markdown.webp" aria-label="外部AIへの情報提供に用いるMarkdownレポートを拡大表示"><img src="/assets/personal-asset-dx/portfolio-05-markdown.webp" alt="外部AIへの情報提供に用いるMarkdownレポート。説明用に単純化した再現画像" width="1536" height="1024" loading="lazy" decoding="async" /></a><figcaption class="figure-caption"><p id="portfolio-figure-5-title" class="figure-title"><strong>図5　外部AIへの情報提供に用いるMarkdownレポート</strong></p><p id="portfolio-figure-5-note" class="figure-note">※ 出力項目の一部を短く示した例です。表示プレビュー機能ではなく、共有前に内容と範囲を確認するための構造化テキストです。 説明用の再現画像で、数値は架空データです。</p></figcaption></figure>

<figure class="diagram diagram-static" aria-labelledby="portfolio-figure-6-title" aria-describedby="portfolio-figure-6-note"><a href="/assets/personal-asset-dx/portfolio-06-responsibilities.webp" aria-label="システム・外部AI・人間の責務分離を拡大表示"><img src="/assets/personal-asset-dx/portfolio-06-responsibilities.webp" alt="システム・外部AI・人間の責務分離。説明用に単純化した再現画像" width="1536" height="1024" loading="lazy" decoding="async" /></a><figcaption class="figure-caption"><p id="portfolio-figure-6-title" class="figure-title"><strong>図6　システム・外部AI・人間の責務分離</strong></p><p id="portfolio-figure-6-note" class="figure-note">※ 金融計算、外部AIによる考察、人間の検証と意思決定を分けます。外部AIへの受け渡しは手動で行います。 説明用の再現画像で、数値は架空データです。</p></figcaption></figure>

AIの分析結果を検証し、最終判断と実際の金融取引は人間が行います。MCP連携は試験段階であり、この運用を自動API連携として説明するものではありません。
