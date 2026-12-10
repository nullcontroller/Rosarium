---
title: "03. 技術調査と設計判断"
summary: "無料での自動化を検討した結果と代替案、技術選定、実装範囲を限定した判断を比較表で説明する。"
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
<span id="日々の確認を同じ情報から行う" aria-hidden="true"></span>
<span id="portfolio-figure-2-title" aria-hidden="true"></span>
<span id="portfolio-figure-2-note" aria-hidden="true"></span>
<span id="現金と将来収支を手作業で組み直さない" aria-hidden="true"></span>
<span id="portfolio-figure-3-title" aria-hidden="true"></span>
<span id="portfolio-figure-3-note" aria-hidden="true"></span>
<span id="急落を予測するのではなく自分の判断に備える" aria-hidden="true"></span>
<span id="portfolio-figure-4-title" aria-hidden="true"></span>
<span id="portfolio-figure-4-note" aria-hidden="true"></span>

## 自動化の可能性を調べ、採用する範囲を決める

開発当初は、銀行口座、株価、クレジットカードの支払情報を可能な限り自動取得することを検討しました。私が調べた無料の取得方式では、全面的な自動化は実現できませんでした。

<p><strong>表4　検討結果と採用方式</strong></p>

| 検討対象 | 検討した範囲での結果 | 採用した方式 |
| --- | --- | --- |
| 銀行口座情報の自動取得 | 無料方式では実現できなかった | アプリ内で残高・収支を管理 |
| 場中の株価取得 | 無料方式では実現できなかった | 一日遅れを基本に自動取得 |
| カード支払額の自動取得 | 無料方式では実現できなかった | 変動額を月1回入力 |
| 固定費・定例収支 | 登録済み情報を再利用できる | 定例処理で反映 |
| 資産評価・金融計算・予測 | システム内で処理できる | 自動計算して判断材料を提示 |

すべての金融機関やサービスで無料取得が不可能だとする一般論ではありません。今回検討した範囲で、有料API等による完全自動化に継続費用を負担するほどの必要性はないと判断しました。

そこで、無料で実現できる自動化と、月1回の入力メンテナンスを組み合わせました。本システムは有料APIや追加の有料サービスを利用せず、既存の有料API契約も使っていません。取得元の利用条件と継続性も考慮します。

## 使い続けられる構成を選ぶ

<p><strong>表5　方式選定と判断理由</strong></p>

| 設計対象 | 採用方式 | 判断理由 |
| --- | --- | --- |
| データ保存 | JSONによる正本管理 | 個人利用の管理規模に合う保存方式を選ぶ |
| システム基盤 | ローカルWebサーバー | 既存環境を使い、維持する基盤を限定する |
| クライアント | Webアプリケーション | PC・Androidで共通利用する |
| 金融計算 | 共通計算ロジック | 画面・予測・レポートの一貫性と変更管理 |
| 整合性 | 更新番号（revision）による競合検出 | 古い画面による上書きを防ぐ |
| AI連携 | Markdown出力 | モデルやAPIへ直接依存せず外部で分析する |
| 保全 | 自動バックアップ | 日常の作業を減らし、復旧に備える |

生成AIの分析を内蔵すれば、API・認証・料金・モデル変更・出力品質の管理も維持対象になります。分析に必要な情報をMarkdownで渡せれば目的を満たせるため、直接内蔵は選びませんでした。計算とAIの考察を分けることで、モデル変更を金融計算の変更へ直結させない構成にしています。

## 実装しないことも、設計判断に含める

必要以上の機能を持たせないことが、難易度を制御する方針の本質です。十分な利便性を得られるなら、有料APIでの全面自動化や必要以上のリアルタイム性は追求しません。金融機関への操作、AIの直接内蔵、大規模クラウドや過剰なアーキテクチャも採用しませんでした。

実装できる範囲を広げるより、必要性、費用、外部依存、検証・保守の負担を比較して範囲を決めました。金融計算・整合性・保全に必要な品質は削りません。この採用範囲を、次章のシステムと日常操作へ具体化しました。
