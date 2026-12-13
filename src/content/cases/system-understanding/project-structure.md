---
summary: "フォルダ・ファイル・クラスの役割をMarkdownで整理し、分析対象の役割と配置を整理する。AIが構造の仮説を出し、人間がコードで検証する初動の進め方を示す。"
layer: publication
title: 03. 調査の起点を作るため、ファイルとクラスの役割を整理する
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
canonical: https://zenn.dev/nullcontroller/books/db491398459cbc/view/147cdb
source:
  type: zenn
  original_type: chapter
  slug: 147cdb
  book_slug: db491398459cbc
  chapter_slug: 147cdb
  url: https://zenn.dev/nullcontroller/books/db491398459cbc/view/147cdb
  published_at: null
  publication_month: 2026-03
  topics: *a1
  zenn_type: null
  metadata:
    title: 第3章 プロジェクト構造の整理 ― 理解のための地図を作る
    free: false
series: system-understanding
series_title: ブラックボックス化したレガシーシステムの仕様を明文化する
order: 3
---
## フォルダ・ファイル・クラスの構成を整理する

プロジェクトを開いても、多数のファイルやフォルダが並ぶだけでは、重要な処理や未使用コードを区別できない。いきなりすべての実装を読むのではなく、まずファイルの配置と、各構成要素の役割を整理した。

フォルダ構成、ファイル一覧、クラスの役割、機能単位の分類をMarkdownへ整理した。軽量なテキストで構造を表せるため、後の調査で分かったことも更新しやすい。

<figure class="diagram diagram-static" aria-labelledby="analysis-top-down-caption"><a href="/diagrams/legacy-analysis/top-down-wide-light.svg" aria-label="プロジェクト全体から詳細へ分析するを拡大表示"><img src="/diagrams/legacy-analysis/top-down-wide-light.svg" width="640" height="252" alt="プロジェクト全体から詳細へ分析する。プロジェクト構成からフォルダ・ファイル、ソースコードへ分析を進め、ユースケースごとの処理内容と合わせて仕様文書に整理する概念図。全体構成の把握を強調している。" loading="lazy" decoding="async" /></a><figcaption id="analysis-top-down-caption"><strong>プロジェクト全体から詳細へ分析する</strong><p>プロジェクト構成からフォルダ・ファイル、ソースコードへ分析を進め、ユースケースごとの処理内容と合わせて仕様文書に整理する概念図。全体構成の把握を強調している。</p></figcaption></figure>

## 名前から得られる仮説と、コード上の事実を分ける

構造情報をGPTへ渡し、ディレクトリ名や命名規則から役割の仮説を出させた。例えば、次のような構成なら、層ごとの分担を調べる起点になる。

<figure class="diagram diagram-static"><a href="/diagrams/expression/directory-names-wide-light.svg" aria-label="ディレクトリ名の構成例を拡大表示"><img src="/diagrams/expression/directory-names-wide-light.svg" width="640" height="158" alt="src、api、service、repository、configという名称を手掛かりにコードを調べる。名称から実際の責務や包含関係を確定しない。" loading="lazy" decoding="async" /></a><figcaption>ディレクトリ名の構成例</figcaption></figure>

これは構成例であり、名前だけで実際の設計を確定できるわけではない。controller、service、repositoryという名称があっても、その責務は実コードで確認する必要がある。

AIは探索の候補を整理し、人間はコードで検証する。この順序により、仮説を完成した仕様と取り違えずに、どこから調べるかを絞れた。

## 確認した役割をプロジェクト構成情報へ反映する

この段階で得られるのは、プロジェクト全体の位置関係と、調査の起点である。各クラスの実際の処理、呼出し関係、未使用かどうかは、次のコード調査で確かめる。

位置と確認済みの役割を一つずつ対応させることで、調査結果が次の探索にも使える。

## 構成情報を更新し、保守時の調査へ利用する

整理した項目は、フォルダ構成、ファイル一覧、クラスの役割、機能単位の分類である。Markdownを選んだのは、軽量なテキストで階層を表せ、調査中に分かったことを継続して更新できるためだった。ファイルの所在だけでなく、確認済みの役割をプロジェクト構成情報へ反映していく。

構造をAIへ渡して得たのは、命名規則や一般的な設計パターンに基づく仮説である。例えばレイヤード構造に見えても、その構成例が対象システムの実態を証明するわけではない。人間がコードを確認して役割を確かめることで、仮説を使って探索先を絞りながら、未確認の推測を仕様へ混ぜない進め方とした。

