---
summary: "設計方針、GPTとの検討、コード調査、人間が確認した事実は、別々の場所にあった。実装前に、現行仕様と変更後仕様、異常条件、処理内容、影響範囲を同じ基準でレビューできるようにする必要があった。"
layer: publication
title: 04. 分散した検討結果を、レビュー可能な仕様書へ集約する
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
canonical: https://zenn.dev/nullcontroller/books/b9a9feaefb4001/view/40f445
source:
  type: zenn
  original_type: chapter
  slug: 40f445
  book_slug: b9a9feaefb4001
  chapter_slug: 40f445
  url: https://zenn.dev/nullcontroller/books/b9a9feaefb4001/view/40f445
  published_at: null
  publication_month: 2026-08
  topics: ["ソフトウェア設計","生成ai","オーケストレーション","hitl","保守開発"]
  zenn_type: null
  metadata:
    title: 第4章　Microsoft 365 Copilotでレビュー可能な仕様書へ変換する
    free: false
series: three-ai-maintenance
series_title: 複数AIを使い分けるレガシー保守
order: 4
---

## 分散した検討結果を、同じ項目で確認できる形にする

設計方針、GPTとの検討、コード調査、人間が確認した事実は、別々の場所にあった。実装前に、現行仕様と変更後仕様、異常条件、処理内容、影響範囲を同じ基準でレビューできるようにする必要があった。

そこで、保守の前提、承認済みの方針、調査結果、採用する実現方法をMicrosoft 365 Copilotへ渡し、Excel仕様書へ集約した。

<div data-case-diagram="maintenance-specification-review"></div>

## 仕様書には、動作だけでなく判断の根拠も残す

現行・変更後の正常系と異常系、停止条件、利用者の復旧方法、変更範囲、判断理由、試験観点を整理した。処理順序、呼出し関係、読出し・復号のタイミング、外部連携へ進む条件も確認対象にした。

Excelへ並べたことで、検討時には見えにくかった認識の違いも確認できた。

ただし、表に整っていることは、仕様が正しいことを意味しない。コード上の事実、設計方針、承認した内容との整合を人間がレビューした。

<figure class="diagram diagram-static" data-visual-enrichment="case-maintenance-review-evidence"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-maintenance-review-evidence-mobile-light.svg" width="320" height="451"><img class="diagram-light" src="/assets/visual-enrichment/case-maintenance-review-evidence-desktop-light.svg" width="800" height="460" alt="Excel仕様書に正常・異常、停止・復旧、範囲、判断理由、試験観点を整理した。人間がコード、設計方針、承認内容と照合し、表が整っていることだけを正しさの根拠にしなかった。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-maintenance-review-evidence-mobile-dark.svg" width="320" height="451"><img class="diagram-dark" src="/assets/visual-enrichment/case-maintenance-review-evidence-desktop-dark.svg" width="800" height="460" alt="Excel仕様書に正常・異常、停止・復旧、範囲、判断理由、試験観点を整理した。人間がコード、設計方針、承認内容と照合し、表が整っていることだけを正しさの根拠にしなかった。" loading="lazy" decoding="async"></picture><figcaption>仕様の形を整え、事実と方針への整合を確認する</figcaption></figure>


## 誤りを見つけたら、表の修正より先に現行仕様へ戻る

確認では、正常動作を変えていないか、異常時の対応に過不足がないか、影響範囲と試験観点が対応しているかを見た。Excelの認識が現行コードと違う箇所は、その行だけを直すのではなく、処理全体の関係を確認し直す対象とした。

次の工程では、コードを参照できるAIから情報を取り出し、処理構造として確認した内容を文書を扱うAIへ渡して、仕様書へ反映する。
