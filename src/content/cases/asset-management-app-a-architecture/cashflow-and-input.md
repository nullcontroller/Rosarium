---
title: "04. 人間の判断ミスに備える"
summary: "市場急落時のとっさの判断ミスを考慮し、現金余力と対応方針を平常時から検討できる仕組みを紹介する。"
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

<span id="残高が分かるだけでは使える金額は決まらない" aria-hidden="true"></span>
<span id="実績と予定を混ぜない" aria-hidden="true"></span>
<span id="市場の下落に備え行動条件を整理する" aria-hidden="true"></span>
<span id="長期シミュレーションを予言にしない" aria-hidden="true"></span>
## 急落してから、初めて対応を考えない

私は、投資判断を行う際に、人間自身の判断ミスを重視しています。データ取得や計算、整合性検証を堅牢に設計しても、最終的に判断するのは人間です。市場が急落した際には、恐怖や不安、焦りから、平常時の方針を外れた判断をとっさに下す可能性があります。

そこで、市場の下落を事前に想定し、そのときにどう対応するかを平常時から検討できる機能を設けました。暴落を予測することが目的ではありません。暴落が発生したときに、自分自身が判断を誤らないよう備えることが目的です。

## 行動の条件を、現金の条件と結び付ける

購入計画は、価格が下がったらいくら買うかだけでは決まりません。今後の支払い、生活に必要な資金、実際に使える現金を合わせて考える必要があります。システムでは、現金・預金、給与・賞与、予定収支、生活防衛資金を同じ時間軸で確認できるようにしました。

<figure class="diagram diagram-static" aria-labelledby="figure-3-title" aria-describedby="figure-3-caption">
  <a href="/assets/personal-asset-dx/03-cash-management.jpg" aria-label="現金管理と将来収支の確認画面を拡大表示"><img src="/assets/personal-asset-dx/03-cash-management.jpg" alt="現金管理と将来収支の確認画面。説明用の再現画像で、数値は架空" width="1280" height="720" loading="lazy" decoding="async" /></a>
  <figcaption class="figure-caption">
    <p id="figure-3-title" class="figure-title"><strong>図4　将来収支と投資余力を把握する現金管理</strong></p>
    <p id="figure-3-caption" class="figure-note">※ 予定収支と残高推移を資金条件とともに確認する画面。現金・生活防衛資金・投資余力の表示には不整合があります。説明用の再現画像で、掲載用の架空データを使用しています。</p>
  </figcaption>
</figure>

図4で確認する残高予測を、図5の段階的な購入計画へつなげます。下落条件、段階ごとの購入予定、対象資産への配分を、現金余力と生活防衛資金に照らし合わせます。将来の予定資金を使う場合は、使用可能になる時点も含めて検討します。

<figure class="diagram diagram-static" aria-labelledby="figure-4-title" aria-describedby="figure-4-caption">
  <a href="/assets/personal-asset-dx/05-purchase-planning.jpg" aria-label="暴落時の段階的な購入計画画面を拡大表示"><img src="/assets/personal-asset-dx/05-purchase-planning.jpg" alt="暴落時の段階的な購入計画画面。説明用の再現画像で、数値は架空" width="1280" height="720" loading="lazy" decoding="async" /></a>
  <figcaption class="figure-caption">
    <p id="figure-4-title" class="figure-title"><strong>図5　市場急落に備えた段階的購入計画</strong></p>
    <p id="figure-4-caption" class="figure-note">※ 下落条件ごとの購入予定と資金制約を、平常時から検討する画面。相場予測・自動売買ではありません。説明用の再現画像で、掲載用の架空データを使用しています。</p>
  </figcaption>
</figure>

## 人間が落ち着いて判断できる環境を設計する

これは、人間の判断特性を考慮するヒューマンファクターの視点を、具体的な要求へ落としたものです。想定する状況と対応を比べるシナリオ分析を、別の資料で行う準備作業ではなく、日常的に見直せる意思決定支援へ組み込みました。

事前に考えた方針があれば、その場の感情だけに依存せず、何を前提として計画したかを振り返れます。収支や必要資金、前提が変われば計画も見直します。計画への機械的な服従や自動売買を目的とせず、提示された情報を使って人が判断し、決断するための仕組みです。

シミュレーションは、判断ミスを完全に防ぐものでも、投資成果を保証するものでもありません。それでも、人間を判断から外すのではなく、人間がより合理的に判断できる環境を作ることに価値があると考えています。
