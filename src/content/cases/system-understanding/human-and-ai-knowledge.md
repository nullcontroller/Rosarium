---
summary: "人がシステムの全体像を理解する図と、AIが必要な根拠を探す資料を分けます。図とMarkdownを使い、文脈を残しながら、RAGが取得する情報の範囲を整理します。"
layer: publication
title: 06. 人が読む仕様とAIが使うKnowledgeを分ける
kind: case
section: cases
status: published
lifecycle: active
created_at: "2026-09-21"
last_updated: "2026-12-13"
tags: &a1
  - ai
  - 設計
  - リファクタリング
  - レガシー
  - rag
published_at: "2026-03"
canonical: https://zenn.dev/nullcontroller/books/db491398459cbc/view/720ca8
source:
  type: zenn
  original_type: chapter
  slug: 720ca8
  book_slug: db491398459cbc
  chapter_slug: 720ca8
  url: https://zenn.dev/nullcontroller/books/db491398459cbc/view/720ca8
  published_at: null
  publication_month: 2026-03
  topics: *a1
  zenn_type: null
  metadata:
    title: 第6章 人間用とAI用の分離設計 ― 図とMarkdownの役割分担
    free: false
series: system-understanding
series_title: ブラックボックス化したレガシーシステムの仕様を明文化する
order: 6
---
## 確認した仕様を、誰がどう使うか

復元した構造とフローを、そのまま一つの資料形式ですべての用途へ使うことは難しかった。人が全体を理解するときには図や関係性が役立つ。

一方、QAチャットには質問に必要な条件や例外を検索し、回答へ渡せる文書が必要になる。

この事例では、人向けには構造や流れを示す視覚情報を、AI向けにはMarkdownを中心とするKnowledgeを用意した。別々の仕様を作るのではなく、確認した同じ仕様情報について、利用主体に適した表現を選ぶ分離である。

<div data-case-diagram="legacy-information-views"></div>

## 図の役割と、検索対象の役割を混ぜない

処理構造の図は流れ・分岐・関係を俯瞰するために使った。しかし、図の構造だけでは、自然言語の問いに必要な情報を意味単位で取り出し、回答文へ使う用途に合わせにくい。

Markdownでは条件、例外、詳細情報を文書として整理し、検索対象にした。図で全体を確認する用途と、文書から根拠を取得する用途を、一つの形式へ無理に押し込まなかった。

| 利用する側 | 用意した表現 | 確認すること |
|---|---|---|
| 人間 | 構造・フローの図と説明 | 全体構造、処理の順序、関係 |
| AI / QA | 構造化したMarkdown | 質問に必要な条件、例外、詳細 |

## 分離するのは表現であり、仕様そのものではない

同じ説明を大量に複製することは目的ではない。人向けの図と検索用文書が異なる現行仕様を表してしまえば、理解や回答の根拠が崩れる。

この分担によって、人は全体を確認し、AIは必要な知識を取得できる構成へ整理した。AIが図や文脈を一切扱えないという一般論ではなく、このQAで必要な取得単位と、人の理解しやすさを両立させるための選択だった。

## PlantUMLとMarkdownに、異なる取得単位を持たせる

PlantUMLには、順序、分岐、呼出し関係を一度に俯瞰する役割を持たせた。一方、当時のQAチャットでは、図をそのまま検索対象にしても、質問に必要な条件や例外を意味単位で取り出し、回答文へ組み込みにくい問題があった。

そこで、AIが参照するKnowledgeはMarkdownへ整理した。条件、例外、詳細情報を自然言語として分割し、検索された内容を回答根拠へ渡しやすくするためである。人間用の図へ全詳細を詰め込まず、検索用の文章へ全体の関係図を無理に押し込まない分担とした。これは当時の取得方式に対する設計判断であり、AI一般が図を扱えないという断定ではない。

次章では、内部の知識をUI操作と接続し、利用者の問いから現行の処理へ到達できるようにする。
