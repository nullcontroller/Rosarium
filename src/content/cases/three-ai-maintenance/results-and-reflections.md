---
summary: "今回の変更では、異常条件と停止位置、再インストールの案内、OS側の問題との責務分界を整理し、正常系への変更を限定した。コード上の事実、処理構造、Excel仕様書を合わせ、承認済み仕様に基づく修正と単体テストまで実施した。"
layer: publication
title: "07. 内製化の成果と保守手法の適用条件"
kind: case
section: cases
status: published
last_updated: "2026-12-03"
tags:
  - ソフトウェア設計
  - 生成AI
  - オーケストレーション
  - hitl
  - 保守開発
published_at: "2026-08"
canonical: https://zenn.dev/nullcontroller/books/b9a9feaefb4001/view/c8af5c
source:
  type: zenn
  original_type: chapter
  slug: c8af5c
  book_slug: b9a9feaefb4001
  chapter_slug: c8af5c
  url: https://zenn.dev/nullcontroller/books/b9a9feaefb4001/view/c8af5c
  published_at: null
  publication_month: 2026-08
  topics: ["ソフトウェア設計","生成ai","オーケストレーション","hitl","保守開発"]
  zenn_type: null
  metadata:
    title: 第7章　成果と考察
    free: false
series: three-ai-maintenance
series_title: 複数AIを使い分けるレガシー保守
order: 7
---

## 内製化と期間短縮は、保守工程をつないだ結果だった

今回の変更では、異常条件と停止位置、再インストールの案内、OS側の問題との責務分界を整理し、正常系への変更を限定した。コード上の事実、処理構造、Excel仕様書を合わせ、承認済み仕様に基づく修正と単体テストまで実施した。

外部委託を不要にし、従来想定していた工期に対して約7割の期間短縮となった。委託時に必要となる見積・日程調整・受入確認・意図の伝達も、内製で進めることで省けた。

約7割という値は今回の想定工期との比較であり、各AIの効果を分離して測定した値ではない。

<div data-case-diagram="maintenance-delivery-flow"></div>

<figure class="diagram diagram-static" data-visual-enrichment="case-maintenance-results"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-maintenance-results-mobile-light.svg" width="320" height="515"><img class="diagram-light" src="/assets/visual-enrichment/case-maintenance-results-desktop-light.svg" width="800" height="300" alt="要件から実装・単体試験を内製し外部委託を不要にした。約7割短縮は当初想定工期との比較で、各AIの単独効果を分離した測定ではない。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-maintenance-results-mobile-dark.svg" width="320" height="515"><img class="diagram-dark" src="/assets/visual-enrichment/case-maintenance-results-desktop-dark.svg" width="800" height="300" alt="要件から実装・単体試験を内製し外部委託を不要にした。約7割短縮は当初想定工期との比較で、各AIの単独効果を分離した測定ではない。" loading="lazy" decoding="async"></picture><figcaption>内製化した工程と、期間比較の条件を示す</figcaption></figure>


## 一つのAIでは届かなかった情報を、工程としてつなぐ

コード調査と実装だけでなく、仕様検討、変更影響分析、過去背景の確認、文書化までAIを使える範囲が広がった。

AIの数を増やしたことより、異なるContextへアクセスできることと、確認した成果物を次の工程へ渡せたことが成立条件だった。

仕様検討には必要に応じて複数AIを用い、回答が食い違えば、その問いに適したContextへ戻った。情報を統合して採否を決める役割は人間に残した。

## 成果物の影響に応じて、確認の強さを変える

すべての出力を同じ深さで確認したわけではない。次工程でコードと照合できるプロンプトは、確認して修正不要ならそのまま使った。

一方、仕様案、処理構造、Excel、実装案、試験観点は設計へ影響するため、内容の確認を行った。最終コードのレビューと試験も省かなかった。

自然言語、コード、処理構造の図、Excelは、それぞれ問い・実装・順序と分岐・判断理由や試験項目を伝える媒体として使い分けた。形式の変換自体を成果とせず、人間が確認できる情報を次の作業へつなぐために利用した。

## この結果を、そのまま別の保守へ当てはめない

今回は変更範囲を限定できる異常系対応だった。

複数モジュールの大規模変更、アーキテクチャや業務フローの変更、多数の関係者との調整、コードと資料の大きな乖離では、同じ進め方で済むとは限らない。AIの情報アクセスが制約される場合や、高可用性・自動復旧を求める場合も、前提が変わる。

適用条件を見極め、必要なContextとレビューの境界を設計することが、今回の保守から他の仕事へ持ち出せる考え方である。
