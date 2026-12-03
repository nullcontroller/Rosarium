---
title: "07. レビュー方式と品質保証"
summary: "AIにはレビューZIP、人間には動作するシステムを提供し、修正・再検証と受入判断を進める。設計・開発事例全体を総括する。"
layer: "publication"
kind: "case"
section: "cases"
case_context: "personal"
case_specialty: "システム方式設計・システムアーキテクチャ"
status: "published"
public: true
lifecycle: "active"
published_at: "2026-11-28"
last_updated: "2026-12-03"
entry_points: ["ai"]
tags: ["個人開発", "システム方式設計", "運用設計"]
series: "asset-management-app-a-architecture"
series_title: "個人資産管理Webアプリの設計と開発 ― 低コスト・低保守負担を目指したシステム構築"
order: 7
---

## この章の問い

AIと人間に、それぞれの評価に適した成果物を渡すことで、品質確認と受入判断をどう進めたか。

## レビュー担当ごとに、評価する成果物を変える

Codexは実装結果、変更差分、テスト結果等をZIP形式にまとめる。ChatGPTはレビューZIPで要求との整合性、設計、実装内容、品質、検証結果を確認し、必要に応じて修正指示を作成する。

修正が必要な場合はCodexが再実装・再検証し、その結果を再びレビューへ渡す。実装した内容と検証した結果を対応付けて確認できることを重視した。

## 人間レビューでは動作するシステムを使う

私はステージング上で動作するシステムを実際に操作し、要求を満たしているか、操作性や実用性に問題がないかを確認した。最終的な受入判断は私が行う。

AIには実装と検証の証跡を、人間には操作できるシステムを提供する。異なる役割に同じ確認作業を要求するより、それぞれが評価する内容に適した成果物を用意した。

<figure class="diagram diagram-static">
  <img class="diagram-light" src="/diagrams/asset-management-app-a-architecture/development-cycle-light.svg" alt="人間の課題発見・改善要求から、ChatGPTの要求整理・実装指示、Codexの実装・テストへ進む。左列のAIレビューはレビューZIP、右列の人間レビューはステージングを評価し、結果を統合する。人間の最終承認後に本番反映・実利用へ進む。修正時は実装工程へ戻る" width="440" height="1035" loading="lazy" />
  <img class="diagram-dark" src="/diagrams/asset-management-app-a-architecture/development-cycle-dark.svg" alt="人間の課題発見・改善要求から、ChatGPTの要求整理・実装指示、Codexの実装・テストへ進む。左列のAIレビューはレビューZIP、右列の人間レビューはステージングを評価し、結果を統合する。人間の最終承認後に本番反映・実利用へ進む。修正時は実装工程へ戻る" width="440" height="1035" loading="lazy" />
  <figcaption>レビューを含む開発サイクル。確認対象の異なる二つのレビュー結果を一つに統合する。戻り経路は下部の注記にまとめている。</figcaption>
</figure>

双方のレビュー結果を改善判断と修正指示へつなぎ、受入れ後は実利用へ戻る。新たな課題が生じれば、次の開発サイクルへ進む。

<figure class="diagram diagram-static" data-visual-enrichment="asset-review-evidence"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/asset-review-evidence-mobile-light.svg" width="320" height="515"><img class="diagram-light" src="/assets/visual-enrichment/asset-review-evidence-desktop-light.svg" width="800" height="300" alt="ChatGPTには実装と検証のレビューZIP、人間にはステージング上で操作できるシステムを渡す。双方のレビューを改善へ戻し、最終受入は本人が行う。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/asset-review-evidence-mobile-dark.svg" width="320" height="515"><img class="diagram-dark" src="/assets/visual-enrichment/asset-review-evidence-desktop-dark.svg" width="800" height="300" alt="ChatGPTには実装と検証のレビューZIP、人間にはステージング上で操作できるシステムを渡す。双方のレビューを改善へ戻し、最終受入は本人が行う。" loading="lazy" decoding="async"></picture><figcaption>同じ変更を、異なる成果物から評価する</figcaption></figure>


## 目的に必要な方式を選び、実現する

本事例では、実装を始める前にシステム化する範囲と対象外の範囲を決めた。費用、保守性、セキュリティを考慮し、個人の資産管理に必要十分な方式を選ぶことを重視した。

日常の繰り返し処理は自動化し、変動する情報の入力や重要な判断を人間に残した。資産管理のためにシステムの管理へ時間を費やしすぎないよう、機能と運用を一緒に設計した。

その実現を支えたのが、生成AIへの開発管理の委任と、役割に応じたレビューである。人間が目的と最終承認を担い、AIと短い改善サイクルを回すことで、必要な仕組みを作り、実利用から改善を続ける構成とした。
