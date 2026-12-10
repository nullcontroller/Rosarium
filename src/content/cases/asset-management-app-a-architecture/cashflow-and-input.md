---
title: "03. 利便性を重視した機能設計"
summary: "日常入力の最小化、現金と将来収支、配分、長期予測、急落時の事前の備えを利用場面から説明する。"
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
order: 3
---

<span id="急落してから初めて対応を考えない" aria-hidden="true"></span>
<span id="行動の条件を現金の条件と結び付ける" aria-hidden="true"></span>
<span id="人間が落ち着いて判断できる環境を設計する" aria-hidden="true"></span>
<span id="残高が分かるだけでは使える金額は決まらない" aria-hidden="true"></span>
<span id="実績と予定を混ぜない" aria-hidden="true"></span>
<span id="市場の下落に備え行動条件を整理する" aria-hidden="true"></span>
<span id="長期シミュレーションを予言にしない" aria-hidden="true"></span>
<span id="配分の調整要否を判断できるようにする" aria-hidden="true"></span>
<span id="figure-5-title" aria-hidden="true"></span>
<span id="figure-5-caption" aria-hidden="true"></span>
<span id="現金と将来収支を一つの時間軸で見る" aria-hidden="true"></span>
<span id="figure-3-title" aria-hidden="true"></span>
<span id="figure-3-caption" aria-hidden="true"></span>
<span id="長期の計画をアプリ内で比較する" aria-hidden="true"></span>
<span id="暴落を予測するのではなく自分の判断に備える" aria-hidden="true"></span>
<span id="figure-4-title" aria-hidden="true"></span>
<span id="figure-4-caption" aria-hidden="true"></span>

## 日々の確認を、同じ情報から行う

資産を確認するときは、評価額だけでなく、目標配分との差と保有方針を並べて見ます。表計算で育てた資産区分と判断基準を継承し、調整する必要があるかを考えられる構造にしました。

<figure class="diagram diagram-static" aria-labelledby="portfolio-figure-2-title" aria-describedby="portfolio-figure-2-note"><a href="/assets/personal-asset-dx/portfolio-02-assets.webp" aria-label="資産配分と個別資産の統合管理を拡大表示"><img src="/assets/personal-asset-dx/portfolio-02-assets.webp" alt="資産配分と個別資産の統合管理。説明用に単純化した再現画像" width="1536" height="1024" loading="lazy" decoding="async" /></a><figcaption class="figure-caption"><p id="portfolio-figure-2-title" class="figure-title"><strong>図2　資産配分と個別資産の統合管理</strong></p><p id="portfolio-figure-2-note" class="figure-note">※ 投資資産だけを分母にした配分と、その差を確認する例です。実際の画面配置をそのまま再現したものではありません。 説明用の再現画像で、数値は架空データです。</p></figcaption></figure>

価格情報は一日遅れを基本として自動取得します。日常の資産管理には、常に最速の価格を取り続けることよりも、必要な鮮度で一貫して評価できることを優先しました。前日基準は、休場日にも必ず前日付の価格があるという意味ではなく、基準日と取得状態を確認して使います。

## 現金と将来収支を、手作業で組み直さない

登録した給与・定例収支を再利用し、毎月の定常的な手入力は変動するカード支払額のみとしています。システムが今後の入出金と残高を計算するため、別の表で集計し直す必要を極力なくしました。

<figure class="diagram diagram-static" aria-labelledby="portfolio-figure-3-title" aria-describedby="portfolio-figure-3-note"><a href="/assets/personal-asset-dx/portfolio-03-cash.webp" aria-label="将来収支を把握する現金管理を拡大表示"><img src="/assets/personal-asset-dx/portfolio-03-cash.webp" alt="将来収支を把握する現金管理。説明用に単純化した再現画像" width="1536" height="1024" loading="lazy" decoding="async" /></a><figcaption class="figure-caption"><p id="portfolio-figure-3-title" class="figure-title"><strong>図3　将来収支を把握する現金管理</strong></p><p id="portfolio-figure-3-note" class="figure-note">※ 現在残高に予定収入・支出を反映する例です。生活防衛資金との差額だけで購入可能予算を決めるものではありません。 説明用の再現画像で、数値は架空データです。</p></figcaption></figure>

資金移動はワンボタンで、アプリ内の振替記録と両残高をまとめて更新します。銀行送金とは別の処理です。外部金融情報は読み取り・参照に限定し、金融機関への注文、口座操作、送金、データ変更は行いません。実際の金融取引は人間が行います。人は移動を決断し、記録更新はシステムへ任せます。内部振替を収入や支出として重ねて計上しないことも、使いやすさと計算の正確さを両立する条件です。

長期資産形成では、資産別の想定年率、目標配分、年間入金計画を使い、複数の成長シナリオをアプリ内で比較します。予測値は仮定に基づく判断材料であり、人間が別途計算を準備することを前提にしていません。

## 急落を予測するのではなく、自分の判断に備える

私は、投資判断における人間自身の判断ミスを重視しています。計算とデータ管理を堅牢にしても、市場急落時の恐怖や焦りから、とっさに普段の方針を外れた決断をする可能性があるからです。

そこで、急落してから対応を考えるのではなく、平常時から状況と対応方針を検討する機能を設けました。購入条件、目標配分に対する不足額、利用可能資金、段階別の購入予算を関連付け、価格だけを見て行動しないための情報を提示します。

<figure class="diagram diagram-static" aria-labelledby="portfolio-figure-4-title" aria-describedby="portfolio-figure-4-note"><a href="/assets/personal-asset-dx/portfolio-04-crash.webp" aria-label="市場急落に備えた段階的購入計画を拡大表示"><img src="/assets/personal-asset-dx/portfolio-04-crash.webp" alt="市場急落に備えた段階的購入計画。説明用に単純化した再現画像" width="1536" height="1024" loading="lazy" decoding="async" /></a><figcaption class="figure-caption"><p id="portfolio-figure-4-title" class="figure-title"><strong>図4　市場急落に備えた段階的購入計画</strong></p><p id="portfolio-figure-4-note" class="figure-note">※ 条件と段階別予算を事前に整理する例です。検討予算は例示用の設定であり、現金画面の単純差額とは別です。 説明用の再現画像で、数値は架空データです。</p></figcaption></figure>

これは暴落を当てる仕組みではなく、自分が落ち着いて判断する環境の設計です。前提が変われば計画を見直します。判断ミスを完全に防ぐことや、投資成果の向上を保証するものではありません。
