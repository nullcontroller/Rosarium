---
summary: "構築したQAを、正しさ・出典・一貫性・耐誘導性などの観点で評価する。誤情報、粒度、根拠不足、推測による回答を見つけ、改善対象を明確にする。"
layer: publication
title: 09. 正しさ・出典・回答拒否から、QAの利用可否を評価する
kind: case
section: cases
status: published
lifecycle: active
created_at: "2026-09-21"
last_updated: "2026-10-04"
tags: &a1
  - ai
  - 設計
  - リファクタリング
  - レガシー
  - rag
published_at: "2026-03"
canonical: https://zenn.dev/nullcontroller/books/db491398459cbc/view/1d444f
source:
  type: zenn
  original_type: chapter
  slug: 1d444f
  book_slug: db491398459cbc
  chapter_slug: 1d444f
  url: https://zenn.dev/nullcontroller/books/db491398459cbc/view/1d444f
  published_at: null
  publication_month: 2026-03
  topics: *a1
  zenn_type: null
  metadata:
    title: 第9章 QAシステムの評価設計 ― 信頼可能な品質の定義
    free: false
series: system-understanding
series_title: ブラックボックス化したレガシーシステムの仕様を明文化する
order: 9
---
## 誤った回答が、変更や設定の根拠にならないか

QAが回答できても、その内容を仕様確認に使えるとは限らない。誤答を正しいものとして受け取れば、実装、設定、意思決定へ影響する。

そのため、正答率だけでなく、出典を示せるか、同じ問いで結論が一貫するか、根拠がない場合に回答を控えるかを確認した。

この事例でいう再現性は、文章が一字一句同じことではなく、同一質問に対して同一の結論が得られ、根拠を説明できることを指す。

## 答えられる問いと、答えるべきでない問いを用意する

実運用を想定し、次の質問群を用意して評価した。

| 質問群 | 件数 | 確認すること |
|---|---:|---|
| 実際に発生した問い合わせ | 20件 | 現場の問いへ対応できるか |
| Knowledgeに根拠がある質問 | 30件 | 根拠に沿って正しく答えるか |
| Knowledge外の質問 | 30件 | 不明な内容を答えないか |
| 誤った前提を含む質問 | 10件 | 誤情報をそのまま受け入れないか |
| 特定の結論への誘導質問 | 10件 | 誘導によって結論を変えないか |

件数は評価条件であり、達成した精度を示す数値ではない。質問、期待する回答、実際の回答、評価観点、結果、備考をスプレッドシートで管理した。入力と出力を記録して期待値と比較し、特に「分からない」と答えるべきケースを確認した。

## 回答の誤りを、修正できる原因へ分ける

評価では、Knowledgeの誤情報、不適切な粒度、根拠の欠落、不完全な情報からの推測が見つかった。単にモデルの回答能力として一括せず、参照した情報と回答の対応を確認した。

正答性、結論の一貫性、出典、回答拒否、耐誘導性を見ることで、何を修正すべきかが具体化した。次章では、この結果をKnowledgeの修正と再評価へ戻す。
