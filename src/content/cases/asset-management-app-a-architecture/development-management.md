---
title: "05. AI支援開発と品質保証"
summary: "著者とAIの役割、確認できる開発・レビューの過程、金融計算・保存・保全の品質保証を説明する。"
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

## 著者が要求と採否を決め、AIへ実装を委任する

初期開発は、著者1人がAIを活用して約1週間で進めました。要求と判断基準を既存の管理業務から整理し、無料での情報取得を検討して範囲を決め、AIへ実装を委任しました。著者は実際に使い、操作と計算を確認して改善へ戻しました。

<p><strong>表7　AI支援開発の役割分担</strong></p>

| 担当 | 主な役割 |
| --- | --- |
| 著者 | 業務要件、設計判断、方針、レビュー、最終承認 |
| 設計・レビュー担当AI | 要件整理、設計支援、影響分析、別の視点でのレビュー・検算 |
| 実装担当AI | コーディング、テスト、不具合修正、結果の報告 |


この流れは著者の説明に基づきます。確認できたGit履歴は既存コードの一括取り込み以後であり、初期開発の日別工程や作業時間を証明するものではありません。以下のレビュー・検証記録は継続改修の根拠として扱います。

## 実利用とレビューで、修正範囲を決め直す

継続改修では、外部AI用レポートに対する独立レビューで、購入予算の意味、配分の集計範囲、単位、実績・予定の区別などの指摘が記録されています。指摘を対応表へ整理し、既存の金融計算を無断で変えず、出力の説明と計算本体の問題を分けて扱っています。

架空ケースで分類別集計の重複を見つけた記録もあります。レポート側で値を隠して補正するのではなく、不整合を示し、別の修正判断へ切り分けました。こうした確認を実利用の改善へつなげることが、AIの合格報告を追認するだけにしない開発の進め方です。

## 金融計算と保存を、異なる観点から確かめる

画面とMarkdownは共通金融計算を使います。ただし、共通処理の結果が一致するだけでは正しさを証明できません。元の数量・価格・単位・時点・対象範囲をそろえた再計算や、別経路での独立検算を組み合わせます。回帰検証では評価・配分・収支・購入計画・レポート・保存と読み戻しを確認します。

保存時は読み取った更新番号を照合し、別操作や定期処理による変更との競合を検出します。関連データを世代単位で整合させ、途中の状態を正本として読まない方式です。価格取得に失敗した場合は最後の有効値を保持し、取得状態を示して再試行します。

自動バックアップを行い、復旧はファイルの存在だけでなく、読み戻したデータで計算と画面を再現できるかを確認する工程としています。検査・保全・復旧は、必要以上の機能を削る方針とは別に維持します。

要件として求めた品質、コードで確認できる実装、試験で検証した範囲は区別します。全金融条件の独立検算、全非機能要件の受入、媒体障害からの全面復旧を確認済みとはしていません。
