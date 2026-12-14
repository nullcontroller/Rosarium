---
summary: "生成AIを活用したシステム分析と知識の可視化。システム全体から詳細へ段階的に分析し、ユースケースに沿って処理を確認して、現行仕様を明文化した実務事例です。"
publication_format: book
layer: publication
title: ブラックボックス化したレガシーシステムの仕様を明文化する
kind: case
section: cases
status: published
lifecycle: active
created_at: "2026-09-21"
last_updated: "2026-12-13"
entry_points:
  - ai
  - dx
primaryCategory: system-transformation
secondaryCategories: []
tags: &a1
  - ai
  - 設計
  - リファクタリング
  - レガシー
  - rag
published_at: "2026-02"
updated_at: "2026-09-22"
publication_status: published
canonical: https://zenn.dev/nullcontroller/books/db491398459cbc
source:
  type: zenn
  original_type: book
  slug: db491398459cbc
  book_slug: db491398459cbc
  chapter_slug: null
  url: https://zenn.dev/nullcontroller/books/db491398459cbc
  published_at: null
  publication_month: 2026-02
  topics: *a1
  zenn_type: null
  metadata:
    title: レガシーシステムを「理解可能な状態」にする設計手法
    summary: |-
      レガシーシステムのモダナイゼーションでは、新しい技術へ置き換える前に、まず現在のシステムを理解できる状態にすることが重要です。

      しかし、長期間運用されてきたシステムでは、仕様書が残っていない、当時の担当者がいない、設計意図が分からない、実装されたソースコードだけが残っている、といった状況も珍しくありません。

      このようなシステムを変更するには、まずソースコードから現在の仕様や構造を読み解き、人間が理解・確認できる形へ再構築する必要があります。

      本書では、そのための一連の手法を、

      レガシーコード
      → 仕様復元
      → 構造化・可視化
      → 知識として再利用
      → RAG / QAシステムへ展開

      という流れで整理します。

      単にAIへコードを読ませて説明させるのではありません。

      ソースコードから何を抽出するのか、どのような形式で構造を表現するのか、どこを人間が確認するのか、そして復元した知識をその後の調査や保守へどう再利用するのか。

      「コードしか残っていないシステム」を「人間とAIが利用できる知識」に変換する設計手法を、実務で利用できる形でまとめています。

      対象読者

      ・レガシーシステムの調査・保守を担当するエンジニア
      ・モダナイゼーションを進める設計者・アーキテクト
      ・仕様書が不足したシステムの構造を復元したい人
      ・生成AIやRAGをソフトウェア保守へ活用したい技術者

      本書の目的は、AIにレガシーシステムを理解させることではありません。

      人間がシステムを理解し、判断できる状態を再構築すること。

      そのためにAIをどこで使い、どこを人間が確認するべきかを含めて整理します。
    topics: *a1
    published: true
    price: 0
    toc_depth: 1
    chapters:
      - "175772"
      - 4f03c8
      - 147cdb
      - a02dc3
      - cf471a
      - 720ca8
      - 7da717
      - cd6a40
      - 1d444f
      - 28501b
      - 6dcbe1
      - a490bc
series: system-understanding
series_title: ブラックボックス化したレガシーシステムの仕様を明文化する
order: 0
show_cover: false
cover_alt: 分散したコード・資料・既存システムを解析し、現行仕様の文書へ整理する流れ
---
<figure class="diagram diagram-static editorial-figure portfolio-concept" data-portfolio-concept="system-cover" data-essay-visual="system-cover">
<div class="editorial-wide">
<img class="diagram-light" src="/assets/portfolio-concepts/system-cover-wide-light.svg" width="660" height="256" alt="既存C#プロジェクトを構造とユースケースの両面から分析しMarkdown仕様文書へ整理する関係を表す概念イラスト。" />
<img class="diagram-dark" src="/assets/portfolio-concepts/system-cover-wide-dark.svg" width="660" height="256" alt="既存C#プロジェクトを構造とユースケースの両面から分析しMarkdown仕様文書へ整理する関係を表す概念イラスト。" />
</div>
<div class="editorial-narrow">
<img class="diagram-light" src="/assets/portfolio-concepts/system-cover-narrow-light.svg" width="280" height="374" alt="既存C#プロジェクトを構造とユースケースの両面から分析しMarkdown仕様文書へ整理する関係を表す概念イラスト。" />
<img class="diagram-dark" src="/assets/portfolio-concepts/system-cover-narrow-dark.svg" width="280" height="374" alt="既存C#プロジェクトを構造とユースケースの両面から分析しMarkdown仕様文書へ整理する関係を表す概念イラスト。" />
</div>
<figcaption>既存コードを二つの視点から分析し、現行仕様を文書化する（概念図）</figcaption></figure>

<p class="lead">生成AIを活用したシステム分析と知識の可視化</p>

## 使い続けるために、まず現行仕様へ到達できるようにする

対象は約20年前に当社の中心的なソフトウェアとして開発された、多機能なシステムだった。終了を検討したこともあったが、長年の利用者・愛用者が多く、単純には廃止できなかった。

ところが、問い合わせに答えるための情報が十分に共有されていなかった。

仕様書は存在したが、UIの説明が中心で内部仕様はほとんどなく、古い記述も更新されていなかった。現在の担当者も詳細を把握できず、長期間担当している委託作業者だけが知る情報もあった。

使い続ける以上、調査のたびに動作を確認し直す状態を変える必要がある。新規開発や全面刷新に先立ち、現行システムを理解し、何を変更できるか検討するための情報を再構成した。

## 仕様書の整理だけでは、問い合わせに答えられない

既存仕様書を読み直しても、実際にはソフトウェアを動かさなければ挙動を確かめられなかった。記載を整えるだけでは、欠けている内部仕様や処理の関係は埋まらない。仕様書が存在することと、仕様が管理されていることは同じではなかった。

そこで、資料を現行仕様の正本とはみなさず、ソースコードを起点にUI、実際の動作、既存文書、担当者の知識を横断して確認した。

AIにはコードの説明や構造の仮説を出させ、人間が実コードと実行結果を照合した。もっともらしい説明を、そのまま仕様として確定する工程にはしなかった。

## 構造分析とユースケース分析から、現行仕様を明文化する

まず、フォルダ・ファイル・クラスの役割を整理し、システム全体の構成と各要素の役割を文書へ整理した。次に、主要なクラスやモジュールの役割、呼出し関係、条件分岐へ分析を進めた。

さらに、ユースケースごとに、利用者の操作から内部処理と結果を追った。コード上の構造と実際の動作を照合し、確認した処理・条件・依存関係を現行仕様として明文化した。生成AIは説明や構造の仮説を整理する支援に使い、正確性の確認と判断は人間が担った。

<span id="復元した仕様を人とaiが使える情報へつなぐ"></span>

## 分析結果を、変更判断に使える情報へまとめる

構造分析では、全体から詳細へ段階的に構成要素と役割を把握した。ユースケース分析では、ユースケースごとに関連する内部処理、呼出し関係、条件分岐と結果を追った。両方の分析結果を統合し、現行仕様の明文化と、その後の調査・変更判断へ利用できる情報の整備につなげた。全体の構成は次のとおりである。

<figure class="diagram diagram-static" aria-labelledby="analysis-before-after-caption"><a href="/diagrams/legacy-analysis/before-after-wide-light.svg" aria-label="分析結果をMarkdown仕様文書へ整理するを拡大表示"><img src="/diagrams/legacy-analysis/before-after-wide-light.svg" width="640" height="272" alt="分析結果をMarkdown仕様文書へ整理する。同じソースコードを分析し、プロジェクト構成、ソースコードの役割、ユースケースごとの処理内容を文書に整理した変化を示す概念図。" loading="lazy" decoding="async" /></a><figcaption id="analysis-before-after-caption"><strong>分析結果をMarkdown仕様文書へ整理する</strong><p>同じソースコードを分析し、プロジェクト構成、ソースコードの役割、ユースケースごとの処理内容を文書に整理した変化を示す概念図。</p></figcaption></figure>

<figure class="diagram diagram-static" aria-labelledby="analysis-two-methods-caption"><a href="/diagrams/legacy-analysis/two-views-wide-light.svg" aria-label="構造とユースケースを照合するを拡大表示"><img src="/diagrams/legacy-analysis/two-views-wide-light.svg" width="640" height="372" alt="構造とユースケースを照合する。既存のC#プロジェクトを構造分析とユースケース分析の二つの視点から調べ、プロジェクト構成、ソースコードの役割、ユースケースごとの処理内容をMarkdown仕様文書に整理する概念図。" loading="lazy" decoding="async" /></a><figcaption id="analysis-two-methods-caption"><strong>構造とユースケースを照合する</strong><p>既存のC#プロジェクトを構造分析とユースケース分析の二つの視点から調べ、プロジェクト構成、ソースコードの役割、ユースケースごとの処理内容をMarkdown仕様文書に整理する概念図。</p></figcaption></figure>

処理の流れ、要素間やシステム間の関係、運用手順は、自然言語だけでは追いにくい。図で確認できることに加え、仕様変更に合わせて更新できることも必要だった。

手作業で図を保守する方法ではなく、テキストから生成・更新できる処理構造の図を利用した。

一方、図をそのまま検索用の資料にするだけでは、質問に必要な根拠へ到達しにくい。

人向けには視覚的な構造を、AI向けには検索可能な文書中心の仕様情報を用意した。

別々の仕様を持つのではなく、同じ仕様情報を、利用主体に合う表現へ分ける考え方である。

## QAは答えを決める仕組みではなく、根拠へ戻る入口にする

復元した知識はRAG / QAへ接続した。内部のクラス名だけでなく、UI操作や「何をしたいか」という問いから参照できるようにし、回答範囲を対象システムの仕様情報へ限定した。

情報がない場合まで推測で補わせないことを重視した。

仕様、過去の背景、判断軸、制約はAIへ渡せる。

しかし、今回その変更を行うか、どの方針を選ぶかは、その時点の状況によって変わる。AIは材料を整理・提示し、人間が内容と現在の条件を確認して最終決定する。

QAによる参照支援を、変更の自動承認にはつなげなかった。

## 一回の調査を、後続の保守へ使える知識に変えた

既存仕様書だけでは説明できなかった処理と依存関係を、確認・参照できる情報へ整理した。調査結果をその場限りにせず、人向け資料と検索用仕様情報として残し、仕様確認、QA、継続的な保守へ再利用した。

詳細章では、コードの調査、処理フローの復元、QAの評価、仕様情報の修正と更新を扱う。

使い続けるシステムの現行仕様を明文化し、保守・改修を検討するための資料を整えた。

## この事例から得たこと

このシステムでは、古さだけでなく、現行仕様へ到達しにくいことが保守を難しくしていた。資料の有無を確認するだけでは足りず、コード・操作・動作をつないで説明できる状態が必要だった。

また、知識を残す形式は一つに固定できなかった。人が全体を理解する図と、AIが必要な根拠を検索する文書は用途が異なる。ただし、どちらも同じ現行仕様を表していなければならない。

判断材料を仕様情報化することは、最終決定を自動化することでもない。背景と制約を参照できるようにしても、変更の採否は現在の状況を踏まえて人間が決める。この境界が、知識の再利用と判断責任を両立させた。

<span id="system-understanding-note"></span>

## 当時の技術環境

本事例の実施当時は、現在のCodexのようなコードベースを横断的に調査できるAI開発エージェントは利用できず、GPT-4を用いて分析を進めました。

システム全体の構造から段階的に詳細部分へ分析を進め、ユースケースに沿って処理を追跡することで、既存システムの理解と現行仕様の明文化に取り組みました。

現在ではAIによるコード調査の効率化が期待できますが、システムの構造や業務上の意味を理解し、分析結果の正確性を確認する必要性は変わりません。
