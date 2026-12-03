---
summary: "承認済み仕様を基に、GitHub Copilotへ処理全体の構造や関数間の関係、必要なUI情報を共有した。関数だけを切り出すと、入力の前提や後続処理への影響が抜けやすい。ただし、情報を渡したことをもってAIが全体を完全に理解したと"
layer: publication
title: 06. 全体像を共有しながら、コード生成と単体テストを進める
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
canonical: https://zenn.dev/nullcontroller/books/b9a9feaefb4001/view/147fb6
source:
  type: zenn
  original_type: chapter
  slug: 147fb6
  book_slug: b9a9feaefb4001
  chapter_slug: 147fb6
  url: https://zenn.dev/nullcontroller/books/b9a9feaefb4001/view/147fb6
  published_at: null
  publication_month: 2026-08
  topics: ["ソフトウェア設計","生成ai","オーケストレーション","hitl","保守開発"]
  zenn_type: null
  metadata:
    title: 第6章　全体像を共有しながら、コード生成と単体テストを進める
    free: false
series: three-ai-maintenance
series_title: 複数AIを使い分けるレガシー保守
order: 6
---

## 全体像を共有してから、関数単位へ分ける

承認済み仕様を基に、GitHub Copilotへ処理全体の構造や関数間の関係、必要なUI情報を共有した。関数だけを切り出すと、入力の前提や後続処理への影響が抜けやすい。

ただし、情報を渡したことをもってAIが全体を完全に理解したとは扱わなかった。

<div data-case-diagram="maintenance-implementation-cycle"></div>

## 最小限の修正案を、人間が確認する

対象関数の役割と追加するエラー条件を確認し、関数単位で修正案を生成した。人間がコードをレビューし、ビルドと単体テストで確認してから次の関数へ進んだ。問題があれば修正案を見直し、再生成したコードも再度レビュー・試験した。

今回の目的に関係しないリファクタリング、名前の変更、依存関係の変更は広げなかった。正常系を維持し、異常時に必要な位置で止まることを、変更範囲を限定する基準にした。

<figure class="diagram diagram-static" data-visual-enrichment="case-maintenance-implementation"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-maintenance-implementation-mobile-light.svg" width="320" height="426"><img class="diagram-light" src="/assets/visual-enrichment/case-maintenance-implementation-desktop-light.svg" width="800" height="307" alt="承認済み仕様と全体構造を共有し、関数単位の修正案を人間がレビューし、ビルドと単体試験で確認して次へ進んだ。再生成した案も再度レビューと試験を行った。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-maintenance-implementation-mobile-dark.svg" width="320" height="426"><img class="diagram-dark" src="/assets/visual-enrichment/case-maintenance-implementation-desktop-dark.svg" width="800" height="307" alt="承認済み仕様と全体構造を共有し、関数単位の修正案を人間がレビューし、ビルドと単体試験で確認して次へ進んだ。再生成した案も再度レビューと試験を行った。" loading="lazy" decoding="async"></picture><figcaption>小さな修正案を、レビューと試験で次へ進める</figcaption></figure>


## テストの期待結果は、仕様から人間が確かめる

APIの成功・失敗、レジストリ値がない場合、既存の正常動作などを確認した。AIに試験案を出させても、その期待結果が承認済み仕様と合っているかは人間が確認する。コードが生成できたことと、変更を採用できることは分けて扱った。

この反復により、異常系への対応を実装しながら、既存動作への影響と修正範囲を確認した。
