---
summary: "ユースケースを起点に、関連する構成要素、処理経路、呼出し関係、条件分岐及び処理結果を分析する。構造分析の結果と合わせ、システムの振る舞いを現行仕様として明文化する。"
layer: publication
title: 07. ユースケースごとの処理を確認する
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
canonical: https://zenn.dev/nullcontroller/books/db491398459cbc/view/7da717
source:
  type: zenn
  original_type: chapter
  slug: 7da717
  book_slug: db491398459cbc
  chapter_slug: 7da717
  url: https://zenn.dev/nullcontroller/books/db491398459cbc/view/7da717
  published_at: null
  publication_month: 2026-03
  topics: *a1
  zenn_type: null
  metadata:
    title: 第7章 UIと内部構造の接続 ― 利用可能な状態への変換
    free: false
series: system-understanding
series_title: ブラックボックス化したレガシーシステムの仕様を明文化する
order: 7
---
## 構造だけでなく、ユースケースごとの振る舞いを把握する

構造分析では、システム全体から主要な構成要素、クラス、関数へ段階的に分析し、それぞれの役割と依存関係を整理した。しかし、構成要素の一覧だけでは、ある機能を利用したときに何がどの順序で実行されるかまでは分からない。

そこで、ユースケース分析として、利用者が実現したいことを起点に、関連する構成要素、処理経路、呼出し関係、条件分岐及び処理結果を確認した。画面上の操作はユースケースを具体的に追うための入口であり、画面操作の調査だけを目的としたものではない。

<figure class="diagram diagram-static" aria-labelledby="analysis-use-case-caption"><a href="/diagrams/legacy-analysis/use-case-wide-light.svg" aria-label="開始から終了まで追い、確認内容を仕様文書へ整理するを拡大表示"><img src="/diagrams/legacy-analysis/use-case-wide-light.svg" width="640" height="320" alt="開始から終了まで追い、確認内容を仕様文書へ整理する。入力条件で処理を実行する説明用ユースケースです。①受付→②条件確認→③実行→④結果表示、条件に不適合なら⑤不備通知で終了します。番号と矢印を追い、下段の同じ番号で仕様書に記録する情報を確認できます。実システムの実装を再現した図ではありません。" loading="lazy" decoding="async" /></a><figcaption id="analysis-use-case-caption"><strong>開始から終了まで追い、確認内容を仕様文書へ整理する</strong><p>入力条件で処理を実行する説明用ユースケースです。①受付→②条件確認→③実行→④結果表示、条件に不適合なら⑤不備通知で終了します。番号と矢印を追い、下段の同じ番号で仕様書に記録する情報を確認できます。実システムの実装を再現した図ではありません。</p></figcaption></figure>

## 関連する内部処理を追い、コードと実動作を照合する

ユースケースごとに、操作を受けるイベントや関数から、呼び出されるクラス・関数、内部の処理、出力へと経路を追った。処理順序だけでなく、条件によって呼出し先や結果が変わる箇所も確認した。起動方法ごとの前処理と共通処理は区別し、一つの巨大な図へすべてを詰め込まないようにした。

コードから読み取った関係は、実際のソフトウェアの動作とも照合した。AIが整理した説明をそのまま仕様として確定せず、人間がコードと動作の対応を確認した。利用者からの問いと、内部で何が起きるかという技術的な説明を結び付けるためである。

## 構造分析とユースケース分析の結果を、現行仕様へ統合する

構造分析で把握した構成要素と役割へ、ユースケース分析で確認した処理の順序、呼出し関係、条件、結果を重ねた。これにより、コードの所在だけでなく、どの利用場面でその処理が使われるかも確認できる仕様情報として整理した。

この対応を仕様情報へ組み込み、RAGで参照できる形にした。利用者が内部のクラス名を知らなくても、実現したいことや具体的な操作に関する質問から、必要な現行仕様へ到達できる構成である。内部処理から関連する利用場面を逆に確認することも含め、構造と振る舞いを別々の説明にしないことを重視した。
