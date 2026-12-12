---
title: "04. 機能設計と品質保証"
seo_title: "機能設計と品質保証 ― 個人資産管理DX"
summary: "配分・現金・長期計画・急落時の判断を支える機能と、計算・保存・保全の品質対策を説明する。"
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
<span id="構成と責務をつなげる" aria-hidden="true"></span>
<span id="資産と配分を同じ情報から確認する" aria-hidden="true"></span>
<span id="現金と将来収支を一つの時間軸で見る" aria-hidden="true"></span>
<span id="急落時の自分の判断に平常時から備える" aria-hidden="true"></span>
<span id="外部aiへはmarkdownを手動で渡す" aria-hidden="true"></span>
<span id="portfolio-figure-5-title" aria-hidden="true"></span>
<span id="portfolio-figure-5-note" aria-hidden="true"></span>
<span id="portfolio-figure-6-title" aria-hidden="true"></span>
<span id="portfolio-figure-6-note" aria-hidden="true"></span>

## 4.1 配分と現金を、行動判断へ結び付ける

資産額だけでは、設定した投資方針に沿っているかを判断できない。そこで、評価額に加えて目標・実績配分、目標との差、価格条件、保有方針を確認する構成とした。図4は、配分差を調整の検討へつなげる表示例である。

<figure class="diagram diagram-static" aria-labelledby="portfolio-figure-2-title" aria-describedby="portfolio-figure-2-note"><a href="/assets/personal-asset-dx/portfolio-02-assets.webp" aria-label="資産配分と個別資産の統合管理を拡大表示"><img src="/assets/personal-asset-dx/portfolio-02-assets.webp" alt="資産配分と個別資産の統合管理。説明用に単純化した再現画像" width="1536" height="1024" loading="lazy" decoding="async" /></a><figcaption class="figure-caption"><p id="portfolio-figure-2-title" class="figure-title"><strong>図4　資産配分と個別資産の統合管理</strong></p><p id="portfolio-figure-2-note" class="figure-note">※ 投資資産だけを分母にした配分と、その差を確認する例です。実際の画面配置をそのまま再現したものではありません。 説明用の再現画像で、数値は架空データです。</p></figcaption></figure>

現金も、現在残高だけを見て投資可能額と判断してはならない。給与、固定費、変動支出、予定入出金を管理し、将来残高を算出する構成とした。これにより、今後の支払いと生活防衛資金を含む資金需要を確認できる。図5は残高と予定収支の関係を示す。アプリ内の振替は両残高と記録をまとめて更新し、所得や消費として二重に計上しない。

<figure class="diagram diagram-static" aria-labelledby="portfolio-figure-3-title" aria-describedby="portfolio-figure-3-note"><a href="/assets/personal-asset-dx/portfolio-03-cash.webp" aria-label="将来収支を把握する現金管理を拡大表示"><img src="/assets/personal-asset-dx/portfolio-03-cash.webp" alt="将来収支を把握する現金管理。説明用に単純化した再現画像" width="1536" height="1024" loading="lazy" decoding="async" /></a><figcaption class="figure-caption"><p id="portfolio-figure-3-title" class="figure-title"><strong>図5　将来収支を把握する現金管理</strong></p><p id="portfolio-figure-3-note" class="figure-note">※ 現在残高に予定収入・支出を反映する例です。生活防衛資金との差額だけで購入可能予算を決めるものではありません。 説明用の再現画像で、数値は架空データです。</p></figcaption></figure>

## 4.2 長期シナリオと、急落時の判断への備え

単一の想定年率だけで将来を見れば、判断がその仮定に依存する。私は、資産別想定年率、目標配分、年間入金計画を使い、複数の成長シナリオを比較できるようにした。情報整理と予測計算はアプリ内で行い、私は提示された違いを評価する。予測は仮定に基づく比較であり、将来の相場を保証するものではない。

急落時には、堅牢な計算があっても、恐怖や焦りから人間がとっさに方針を外れる可能性がある。私はこの判断ミスを重視し、下落後に一から考えるのではなく、平常時から条件と対応を検討する機能を設計した。図6は段階別条件と予算を示す例である。

<figure class="diagram diagram-static" aria-labelledby="portfolio-figure-4-title" aria-describedby="portfolio-figure-4-note"><a href="/assets/personal-asset-dx/portfolio-04-crash.webp" aria-label="市場急落に備えた段階的購入計画を拡大表示"><img src="/assets/personal-asset-dx/portfolio-04-crash.webp" alt="市場急落に備えた段階的購入計画。説明用に単純化した再現画像" width="1536" height="1024" loading="lazy" decoding="async" /></a><figcaption class="figure-caption"><p id="portfolio-figure-4-title" class="figure-title"><strong>図6　市場急落に備えた段階的購入計画</strong></p><p id="portfolio-figure-4-note" class="figure-note">※ 条件と段階別予算を事前に整理する例です。検討予算は例示用の設定であり、現金画面の単純差額とは別です。 説明用の再現画像で、数値は架空データです。</p></figcaption></figure>

下落条件、目標配分との差、利用可能資金、段階別予算を関連付け、複数の商品が条件を満たしても共通の購入可能資金を超過しないよう扱う。平常時の方針と現在の条件を比較できるため、その場の心理状態だけに依存しない判断を支援できると考えた。前提が変われば計画も見直す。これは暴落予測や自動売買ではなく、人間の判断を支える設計であり、判断ミスの完全防止を確認したものではない。

## 4.3 計算・保存・継続運用の品質を確保する

共通計算の結果に対し、元の数量・価格、単位、時点、集計範囲をそろえた独立検算を行う構成とした。回帰検証では、評価・配分・現金・購入計画・レポート・保存と読み戻しを確認する。同じ処理を再利用した値の一致だけを、独立した正確性の確認とはしない。

保存は更新番号で競合を検出し、関連データが整合した状態を確定する。価格取得に失敗したときは最後の有効値を保持し、状態を示して再試行する。自動バックアップと履歴を残し、復旧ではファイルの存在だけでなく、読み戻したデータで計算と表示を再現できるかを確認する工程としている。

これらは、必要以上の機能を削る方針でも残す品質対策である。実装を確認できることと、全金融条件・全非機能要件・全面的な媒体障害復旧を試験済みであることは区別している。
