---
title: "06. 導入結果と考察"
summary: "導入前後の管理方法、実際の運用、設計上の利点と期待効果、残る制約を区別して評価する。"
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
order: 6
---

<span id="継続的な改善が次の設計の土台になる" aria-hidden="true"></span>
<span id="人間の役割から必要な機能を決める" aria-hidden="true"></span>
<span id="個人の実践としてどこまで言えるか" aria-hidden="true"></span>
<span id="使い込んだ知識が要求になった" aria-hidden="true"></span>
<span id="導入と同時に旧業務の終わりを設計する" aria-hidden="true"></span>
<span id="必要十分な機能を保守し続けられる形で作る" aria-hidden="true"></span>
<span id="個人の実践を企業へ移すときの条件" aria-hidden="true"></span>
<span id="aiのためにシステムを複雑にしない" aria-hidden="true"></span>
<span id="レビュー担当ごとに評価する成果物を変える" aria-hidden="true"></span>
<span id="人間レビューでは動作するシステムを使う" aria-hidden="true"></span>
<span id="業務の理解を要件と設計へつなげる" aria-hidden="true"></span>
<span id="手動管理を減らし判断と決断に集中する" aria-hidden="true"></span>
<span id="作る範囲と維持する範囲を選ぶ" aria-hidden="true"></span>
<span id="短期間の開発でも選ぶべきものを選ぶ" aria-hidden="true"></span>
<span id="利便性と保守性を一つの設計として考える" aria-hidden="true"></span>
<span id="必要な範囲を選び使える仕組みにする" aria-hidden="true"></span>

## 6.1 導入前後で変わった管理作業

導入結果は、第1章で挙げた情報更新、数式の維持、判断前の情報整理という課題へ戻って評価する。従来のExcel管理でも数式による自動計算を使っていた。表2は、従来の管理方法と現在の運用の対応である。

<p><strong>表2　導入前後の管理方法</strong></p>

| 対象 | 導入前 | 導入後 |
| --- | --- | --- |
| 情報更新 | 表計算の更新・維持作業が必要 | 価格は定期取得し、定例収支は登録情報を再利用 |
| 評価・配分 | 管理表の数式・参照関係を維持 | 共通金融計算から画面とレポートへ提示 |
| 現金と長期計画 | 表計算で管理・検討 | 現金予測と複数シナリオをアプリ内で確認 |
| 分析用情報 | 必要に応じて情報を整理 | Markdownへ構造化して出力 |

現在の定常入力は変動するカード額の月1回であり、資金移動の内部記録はワンボタンで更新する。旧Excelでの通常管理は終了した。管理時間や削減率の比較測定は行っていない。

## 6.2 要件達成と設計判断の評価

要求した情報の統合、評価・配分・将来収支、長期シナリオ、事前購入計画、外部AIへの情報出力を、日常利用できる構成へ具体化した。有料APIや追加の有料外部サービスを利用せず、必要十分な自動化を選んだことも運用上の結果である。

一方、独立したデータベースやAI接続を維持しないこと、計算の変更箇所を集約できることは設計上の利点である。保守工数を何割減らしたかまで実測した成果ではない。急落時の判断ミスを抑制する効果も期待であり、投資成果の向上を確認したとはしない。

## 6.3 残存課題と継続運用

月次入力、PC停止時の利用制約、手動のAI提供は残る。私はこれらを個人利用として許容し、必要な機能と品質を維持する方を選んだ。取得元の継続性、計算仕様の変更、バックアップと復旧は、今後も管理する対象である。

必要な範囲を見極め、その理由と引き受ける制約を明確にしたうえで、実利用とレビューを通じて修正を続けている。