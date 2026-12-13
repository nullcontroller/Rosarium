---
summary: "ソースコードからクラス・ファイルの役割と連携を読み解き、仕様と構造を整理する。実行フローや不要コードも確認し、人間が理解して変更できる基盤を作る。"
layer: publication
title: 04. コードから仕様と依存関係を復元する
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
canonical: https://zenn.dev/nullcontroller/books/db491398459cbc/view/a02dc3
source:
  type: zenn
  original_type: chapter
  slug: a02dc3
  book_slug: db491398459cbc
  chapter_slug: a02dc3
  url: https://zenn.dev/nullcontroller/books/db491398459cbc/view/a02dc3
  published_at: null
  publication_month: 2026-03
  topics: *a1
  zenn_type: null
  metadata:
    title: 第4章 ソースコードから構造を復元する ― 役割と関係の特定
    free: false
series: system-understanding
series_title: ブラックボックス化したレガシーシステムの仕様を明文化する
order: 4
---
## ファイルの所在から、機能の役割へ進む

<figure class="diagram diagram-static"><a href="/diagrams/legacy-analysis/classes-wide-light.svg" aria-label="フォルダ・ソースファイルの役割を分析するを拡大表示"><img src="/diagrams/legacy-analysis/classes-wide-light.svg" width="640" height="252" alt="フォルダ・ソースファイルの役割を分析する。共通の分析工程のうち、フォルダとソースファイルの配置・役割を確認する段階を強調した概念図。" loading="lazy" decoding="async" /></a><figcaption><strong>フォルダ・ソースファイルの役割を分析する</strong><p>共通の分析工程のうち、フォルダとソースファイルの配置・役割を確認する段階を強調した概念図。</p></figcaption></figure>

プロジェクト構成情報だけでは、各機能がどこに実装されているかは説明できない。そこで、主要なクラスやモジュールについて、役割、主なメソッド、他モジュールとの関係を整理した。

すべての行を同じ深さで読むのではなく、「何のために存在し、どの機能を担い、何と連携するか」を起点にした。データ取得、業務処理、UIとの連携といった役割を短く説明できるようにし、位置関係へ意味を加えた。

<figure class="diagram diagram-static" aria-labelledby="analysis-two-views-caption"><a href="/diagrams/legacy-analysis/two-views-wide-light.svg" aria-label="構造とユースケースを照合するを拡大表示"><img src="/diagrams/legacy-analysis/two-views-wide-light.svg" width="640" height="372" alt="構造とユースケースを照合する。既存のC#プロジェクトを構造分析とユースケース分析の二つの視点から調べ、プロジェクト構成、ソースコードの役割、ユースケースごとの処理内容をMarkdown仕様文書に整理する概念図。" loading="lazy" decoding="async" /></a><figcaption id="analysis-two-views-caption"><strong>構造とユースケースを照合する</strong><p>既存のC#プロジェクトを構造分析とユースケース分析の二つの視点から調べ、プロジェクト構成、ソースコードの役割、ユースケースごとの処理内容をMarkdown仕様文書に整理する概念図。</p></figcaption></figure>

## AIの説明を、実コードと実行結果で確かめる

GPTへ対象コードを渡して日本語の説明を生成させ、その内容を実際のコードと実行結果で検証した。処理の意図やデータの流れを整理する支援には使えるが、生成された説明を正しい仕様とはみなさない。

コードを読む作業と並行し、ソフトウェアをデバッグ実行して処理を追った。UI操作から呼び出されるクラス・メソッド、条件分岐で選ばれる経路を確認し、静的に読んだ構造と実際に動く構造の差を確かめた。

この照合により、AIが示した役割の候補を、人間が確認した説明へ変えていった。

## 実行されない処理を、現行機能と混ぜない

調査では、呼び出されないメソッド、到達しない処理、参照されないクラスも特定した。現行の構造理解を妨げていたデッドコードを明確に識別し、削除した。

ファイルの存在を、そのまま現行機能の存在と扱わないことが重要だった。プロジェクト構造、クラスの役割、実行フロー、不要コードの整理を合わせ、ソースコードと現在のシステム構造を対応させた。

## 静的な役割整理と、デバッグ実行の照合を組み合わせる

主要なクラスについて、役割、主なメソッド、他モジュールとの関係を記録した。データ取得を行う要素、業務処理を担う要素、UIと連携する要素を区別し、ファイルの位置へ機能上の意味を加えた。

確認は、対象コードの説明をGPTに生成させ、実コードを読み、UI操作を行いながらデバッグ実行して呼出し先と分岐を追う順序で進めた。読んだ構造と実際に動く構造を照合することで、名前から推定した役割と、実際の処理との違いを確認した。

未使用かどうかもファイル名だけでは決めない。呼び出されないメソッド、到達しない処理、参照されないクラスを識別し、デッドコードとして整理した。ここで作った成果物は、プロジェクト構造、クラスの役割、実行フローを現在のコードへ対応付けた情報であり、対象の全経路を網羅的に検証し終えたという主張ではない。

ただし、要素の役割だけでは処理の順序や分岐を一目で追えない。
