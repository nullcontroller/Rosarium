---
title: "05. AI支援開発と品質保証"
summary: "著者とAIの役割、独立検算と回帰検証、整合性管理、データ保全・復旧の責務を整理する。"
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

## 要求と採否の判断は、著者が担う

AIを活用して初期開発を進めましたが、開発を丸ごと任せたわけではありません。私自身が業務要件とシステム要件を定め、設計案の採否を判断し、使って確かめました。

<p><strong>表5　AI支援開発の役割分担</strong></p>

| 担当 | 主な役割 |
| --- | --- |
| 著者 | 業務要件、設計判断、方針、レビュー、最終承認 |
| 設計・レビュー担当AI | 要件整理、設計支援、影響分析、別の視点でのレビュー・検算 |
| 実装担当AI | コーディング、テスト、不具合修正、結果の報告 |

要求整理から設計、実装、テスト、別の視点でのレビュー、利用者評価へ進み、実際に使った結果を次の改善へ戻しました。実装担当のセルフレビューと、別担当による確認、著者の承認は異なる工程です。AIの合格報告だけで、利用者の評価を代用しません。

## 同じ値になることと、正しいことを分ける

金融計算を共通化すれば、画面とレポートの不一致を減らせます。しかし、同じ処理を使うだけでは、その処理の誤りを検出できません。数量・価格・単位・時点・集計範囲をそろえ、元データからの再計算や外部AIを用いた別経路の照合を組み合わせます。

評価額の検算、入力・参照の検査、更新番号による競合検出は実装上の確認対象です。変更時には評価・配分・収支・購入計画・レポート・保存と読み戻しを回帰検証します。共通処理を呼び直しただけの確認を、独立検算とは呼びません。

## 日常運用と、失敗時の復旧を設計する

価格の定期取得に失敗した場合は最後の有効値を残し、取得状態を確認して再試行します。保存では一貫したデータを確定し、自動バックアップと履歴を残します。復旧は、ファイルの存在だけでなく、読み戻したデータで計算と画面が再現できるかを確認する工程です。

保守性のために削るのは、必要性が確認されていない機能や過剰な構成です。整合性検証、データ保全、復旧まで削ることではありません。個人利用に必要な品質とコストを両立し、継続して変更できる規模を保つことを重視しました。

本Bookの実装説明はコード確認と著者の運用説明に基づきます。すべての金融条件の独立検算、全非機能要件の受入、媒体障害からの全面復旧を確認済みとはしていません。開発期間、工数、テスト件数、投資成果を推測で補うこともしません。
