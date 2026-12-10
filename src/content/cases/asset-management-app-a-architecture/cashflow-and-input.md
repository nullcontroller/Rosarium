---
title: "05. 投資判断を支える機能設計"
summary: "配分・現金・長期シミュレーション・購入計画を要求に結び付け、人間の判断と急落時の事前の備えを支える機能を説明する。"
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
order: 5
---

<span id="急落してから初めて対応を考えない" aria-hidden="true"></span>
<span id="行動の条件を現金の条件と結び付ける" aria-hidden="true"></span>
<span id="人間が落ち着いて判断できる環境を設計する" aria-hidden="true"></span>
<span id="残高が分かるだけでは使える金額は決まらない" aria-hidden="true"></span>
<span id="実績と予定を混ぜない" aria-hidden="true"></span>
<span id="市場の下落に備え行動条件を整理する" aria-hidden="true"></span>
<span id="長期シミュレーションを予言にしない" aria-hidden="true"></span>
## 配分の調整要否を判断できるようにする

配分管理とリバランス支援という業務要件に対し、目標配分、実績配分、評価額、価格条件を並べて確認できる機能を設計しました。条件に該当したことを示す計算と、実際に売買するかを決める判断を分けています。

<figure class="diagram diagram-static" aria-labelledby="figure-5-title" aria-describedby="figure-5-caption">
  <a href="/assets/personal-asset-dx/04-asset-management.jpg" aria-label="個別資産と配分の管理画面を拡大表示"><img src="/assets/personal-asset-dx/04-asset-management.jpg" alt="個別資産と配分の管理画面。説明用の再現画像で、数値は架空" width="1280" height="721" loading="lazy" decoding="async" /></a>
  <figcaption class="figure-caption">
    <p id="figure-5-title" class="figure-title"><strong>図3　資産配分と個別資産の統合管理</strong></p>
    <p id="figure-5-caption" class="figure-note">※ 配分と個別資産を確認する画面の再現画像。配分差分・損益・集計範囲の表示に不整合があり、数値の修正が必要です。掲載用の架空データを使用しています。</p>
  </figcaption>
</figure>

図3では、全体の配分と個別資産を同じ管理体系で扱います。表計算で育てた資産区分、保有方針、価格条件を継承し、資産配分の不足や偏りを、その後の行動を検討する材料へつなげました。

## 現金と将来収支を、一つの時間軸で見る

現金・流動性管理には、現在の残高だけでなく、今後の給与や支払い、月末の予測残高が必要です。登録済みの給与・定例収支を再利用し、月ごとに変動するカード支払額を入力すれば、システムが将来の残高を計算する構造にしました。

<figure class="diagram diagram-static" aria-labelledby="figure-3-title" aria-describedby="figure-3-caption">
  <a href="/assets/personal-asset-dx/03-cash-management.jpg" aria-label="現金管理と将来収支の確認画面を拡大表示"><img src="/assets/personal-asset-dx/03-cash-management.jpg" alt="現金管理と将来収支の確認画面。説明用の再現画像で、数値は架空" width="1280" height="720" loading="lazy" decoding="async" /></a>
  <figcaption class="figure-caption">
    <p id="figure-3-title" class="figure-title"><strong>図4　将来収支と投資余力を把握する現金管理</strong></p>
    <p id="figure-3-caption" class="figure-note">※ 予定収支と残高を確認する画面の再現画像。残高と防衛資金の大小に反して「確保済み」と表示し、投資余力も計算と一致していないため修正が必要です。掲載用の架空データを使用しています。</p>
  </figcaption>
</figure>

図4の残高予測を、生活防衛資金や投資余力と合わせて確認します。資金移動はワンボタンでアプリ内の振替記録と両残高をまとめて更新し、移動を所得や消費として重ねて計上しません。人は移動の要否を決め、記録の更新をシステムへ任せます。

価格情報も前日基準で自動取得し、日常の資産評価に必要な鮮度を確保します。確認したいのは常に最速の価格ではなく、判断の目的に合う情報です。

## 長期の計画を、アプリ内で比較する

長期資産形成には、複数の成長シナリオ、資産別の想定年率、目標配分、年間入金計画を使うシミュレーションを用意しました。条件を変えた場合の違いをアプリ内で検討し、人が別の表で計算し直す準備を減らします。将来の見通しは仮定に基づく比較であり、相場の予言ではありません。

## 暴落を予測するのではなく、自分の判断に備える

私は、投資判断では人間自身の判断ミスを重視しています。データ取得や計算を堅牢にしても、市場が急落したときの恐怖や焦りから、平常時の方針を外れた判断をとっさに下す可能性は残ります。

そこで、市場が下がってから初めて対応を考えるのではなく、平常時から下落を想定し、どの条件で何をするかを検討できる機能を設けました。

<figure class="diagram diagram-static" aria-labelledby="figure-4-title" aria-describedby="figure-4-caption">
  <a href="/assets/personal-asset-dx/05-purchase-planning.jpg" aria-label="暴落時の段階的な購入計画画面を拡大表示"><img src="/assets/personal-asset-dx/05-purchase-planning.jpg" alt="暴落時の段階的な購入計画画面。説明用の再現画像で、数値は架空" width="1280" height="720" loading="lazy" decoding="async" /></a>
  <figcaption class="figure-caption">
    <p id="figure-4-title" class="figure-title"><strong>図5　市場急落に備えた段階的購入計画</strong></p>
    <p id="figure-4-caption" class="figure-note">※ 平常時に段階別の購入予定を検討する画面の再現画像。平均取得単価の算出前提と連携元資金の整合を確認できず、修正が必要です。相場予測・自動売買ではなく、掲載用の架空データを使用しています。</p>
  </figcaption>
</figure>

図5の段階別購入計画では、購入条件、目標配分に対する不足額、利用可能資金、段階別の購入予算を関連付けます。配分だけを見て資金制約を忘れたり、価格の下落だけを理由に行動したりせず、計画の前提をまとめて確認するためです。

これは、人間の判断特性を考えるヒューマンファクターの視点を、具体的な要求へ落とした意思決定支援です。複数の状況を事前に検討するシナリオ分析を、日常的に見直せる画面へ組み込みました。前提が変われば計画も見直し、その時点の状況を評価して人が決断します。判断ミスの完全な防止や投資成果の保証を目的とするものではありません。
