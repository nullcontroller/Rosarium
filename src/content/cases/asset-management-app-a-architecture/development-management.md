---
title: "05. AI支援による開発"
summary: "著者とAIの責務、初期開発の範囲、実利用と独立レビューによる継続改善を論じる。"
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
order: 5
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
<span id="aiを内蔵せず分析能力を活用する" aria-hidden="true"></span>
<span id="figure-6-title" aria-hidden="true"></span>
<span id="figure-6-caption" aria-hidden="true"></span>
<span id="金融計算考察投資判断を分ける" aria-hidden="true"></span>
<span id="figure-7-title" aria-hidden="true"></span>
<span id="figure-7-caption" aria-hidden="true"></span>
<span id="ai支援開発を利用者の評価へ戻す" aria-hidden="true"></span>
<span id="要求と採否の判断は著者が担う" aria-hidden="true"></span>
<span id="同じ値になることと正しいことを分ける" aria-hidden="true"></span>
<span id="日常運用と失敗時の復旧を設計する" aria-hidden="true"></span>
<span id="著者が要求と採否を決めaiへ実装を委任する" aria-hidden="true"></span>
<span id="実利用とレビューで修正範囲を決め直す" aria-hidden="true"></span>
<span id="金融計算と保存を異なる観点から確かめる" aria-hidden="true"></span>

## 5.1 要求と採否を著者が担う開発体制

私は、業務要件とシステム要件、設計条件を定め、設計案の採否、実際の利用と評価、最終承認を担った。設計・レビュー担当AIには要件整理、方式の検討、影響分析、別の視点からのレビューと検算を求めた。実装担当AIにはコード作成、テスト、不具合修正を委任した。

AIの合格報告を追認する方式ではなく、要求をどこまで実現するかを私が決め、動く成果物を使って確認する方式である。設計支援と実装支援を分けることで、要求とコードの両側から確認できるようにした。

## 5.2 範囲の決定から実装・実利用へ

初期開発では、従来の管理体系を要求へ整理し、無料での情報取得を調べ、採用範囲を決めてAIへ実装を委任した。全面自動化や取引実行を含めず、既存の管理知識と必要な品質を前提にしたため、作る対象と確認すべき責務を限定できた。私は実際に使い、計算と操作を確認し、必要な修正を次の要求へ戻した。

一人・約1週間という期間は著者自身の初期開発の説明に基づく。その後の継続改修を含む期間ではない。AI支援と範囲の限定が短期開発を支える判断であったとは考察できるが、各要因で何日を短縮したかは測定していない。Git履歴は既存コードの一括取り込み以後であり、確認できた記録から初期開発の日別工程や作業別工数は確定できない。

## 5.3 独立レビューと継続改善

継続改修の記録には、外部AI用レポートの独立レビューで、購入予算の意味、配分の分母、単位、実績と予定の区別を指摘された例がある。私は、出力の説明を直す問題と、計算本体を変える必要がある問題を切り分ける進め方を採った。

架空ケースで分類集計の重複を見つけた記録では、レポート側で黙って数値を補正せず、不整合を示して別の修正判断へ渡している。実装担当のセルフレビュー、別視点からの確認、利用者としての承認は同じ工程ではない。この区別を保ち、実利用から継続改善へ戻すことを開発に含めた。
