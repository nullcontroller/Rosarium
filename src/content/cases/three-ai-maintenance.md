---
summary: "複数AIを活用し、要件定義から実装・単体テスト評価までを内製した保守事例です。要件定義を8人日で実施し、外部委託の範囲を評価工程のみに限定しました。"
publication_format: book
layer: publication
title: 複数AIを使い分けるレガシー保守
kind: case
section: cases
status: published
created_at: "2026-09-21"
last_updated: "2026-12-13"
entry_points:
  - ai
  - dx
primaryCategory: system-transformation
secondaryCategories: []
tags:
  - ソフトウェア設計
  - 生成AI
  - オーケストレーション
  - hitl
  - 保守開発
published_at: "2026-07"
updated_at: "2026-10-19"
canonical: https://zenn.dev/nullcontroller/books/b9a9feaefb4001
source:
  type: zenn
  original_type: book
  slug: b9a9feaefb4001
  book_slug: b9a9feaefb4001
  chapter_slug: null
  url: https://zenn.dev/nullcontroller/books/b9a9feaefb4001
  published_at: null
  publication_month: 2026-07
  topics: ["ソフトウェア設計","生成ai","オーケストレーション","hitl","保守開発"]
  zenn_type: null
  metadata:
    title: 3つのAIをオーケストレーションしたレガシー保守
    summary: |-
      本書では、CRA対応に伴うセキュリティ要件の強化を契機として、レガシーシステムの暗号処理と異常系を見直した事例を扱う。

      既存システムでは、暗号化したパスワードをレジストリへ保存し、利用時に復号していた。暗号方式をCNG APIおよびDPAPIへ変更したことで、暗号APIのエラー処理が生じた。また、レジストリ値の破損、読出し失敗といった異常系も整理する必要があり、完全化保守を行う事になった。

      そこで、GitHub Copilot、GPT、Microsoft 365 Copilotを役割分担させた。

      GPT：制約条件と要件案の整理、処理構造の図作成
      GitHub Copilot：コード調査、実現方法の具体化、コード修正
      Microsoft 365 Copilot：検討結果のExcel仕様書化

      時には、処理構造の図で動的構造を補完するなど、AIの特性を生かした補完を用いた。
      サブ審議で承認を得た後、関数単位で実装と単体テストを進めた。

      その結果、開発工数の兼ね合いから従来委託していた外部委託を不要とし、
      想定開発期間も7割短縮できた。

      本書で扱うのは、AIへの丸投げではない。人間が前提と判断基準を定め、AIの出力をリスクに応じて利用しながら、要件検討から仕様化、実装、承認までをつなぐ方法である。
    topics: ["ソフトウェア設計","生成ai","オーケストレーション","hitl","保守開発"]
    published: true
    price: 0
    toc_depth: 2
    chapters:
      - c90225
      - e68b04
      - "49e444"
      - 40f445
      - b2b1c6
      - 147fb6
      - c8af5c
series: three-ai-maintenance
series_title: 複数AIを使い分けるレガシー保守
order: 0
show_cover: false
cover_alt: 複数AIを仕様調査・コード探索・実装支援へ分担し、人間がレビューと最終判断を行う保守フロー
---

<figure class="diagram diagram-static editorial-figure portfolio-concept" data-portfolio-concept="maintenance-cover" data-essay-visual="maintenance-cover">
<div class="editorial-wide">
<img class="diagram-light" src="/assets/portfolio-concepts/maintenance-cover-wide-light.svg" width="660" height="256" alt="三つのAIの担当、人間の判断、要件定義8人日、UT評価までの内製と評価工程のみの委託を表す概念イラスト。" />
<img class="diagram-dark" src="/assets/portfolio-concepts/maintenance-cover-wide-dark.svg" width="660" height="256" alt="三つのAIの担当、人間の判断、要件定義8人日、UT評価までの内製と評価工程のみの委託を表す概念イラスト。" />
</div>
<div class="editorial-narrow">
<img class="diagram-light" src="/assets/portfolio-concepts/maintenance-cover-narrow-light.svg" width="280" height="438" alt="三つのAIの担当、人間の判断、要件定義8人日、UT評価までの内製と評価工程のみの委託を表す概念イラスト。" />
<img class="diagram-dark" src="/assets/portfolio-concepts/maintenance-cover-narrow-dark.svg" width="280" height="438" alt="三つのAIの担当、人間の判断、要件定義8人日、UT評価までの内製と評価工程のみの委託を表す概念イラスト。" />
</div>
<figcaption>複数AIの役割分担と、人間による判断・品質確認（概念図）</figcaption></figure>

本書では、CRA対応に伴うセキュリティ要件の強化を契機として、レガシーシステムの暗号処理と異常系を見直した事例を扱う。

## 暗号処理と異常系の見直し

既存システムでは、暗号化したパスワードをレジストリへ保存し、利用時に復号していた。暗号方式をCNG APIおよびDPAPIへ変更したことで、暗号APIのエラー処理が生じた。また、レジストリ値の破損、読出し失敗といった異常系も整理する必要があり、完全化保守を行う事になった。

## 3つのAIの役割分担

そこで、GitHub Copilot、GPT、Microsoft 365 Copilotを役割分担させた。

- GPT：制約条件の整理、要件検討、設計方針の検討、PlantUML作成
- GitHub Copilot：ソースコード調査、実装設計、実装コード生成、UTコード生成
- Microsoft 365 Copilot：Excel仕様書の作成

## 動的構造の確認と仕様承認

時には、PlantUMLで動的構造を補完するなど、AIの特性を生かした補完を用いた。
人間が設計判断と成果物のレビューを行い、サブ審議で仕様承認を得た後、関数単位で実装と単体テストを進めた。単体テストの実施と結果の評価までを内製し、外部委託先には評価工程のみを担当させた。

<figure class="diagram diagram-static" aria-labelledby="maintenance-scope-caption"><a href="/diagrams/expression/maintenance-scope-wide-light.svg" aria-label="内製した工程と外部委託した評価工程を拡大表示"><img src="/diagrams/expression/maintenance-scope-wide-light.svg" width="640" height="462" alt="要件定義8人日。GPTによる要件・方針検討、人間の方針承認、GitHub Copilotのコード調査、Microsoft 365 CopilotのExcel仕様書作成、人間の仕様承認を経て、実装とUTコードを作成し、単体テスト実施・評価まで内製した。外部委託は評価工程のみ。" loading="lazy" decoding="async" /></a><figcaption id="maintenance-scope-caption"><strong>内製した開発工程と、委託先が担当した評価工程</strong><p>人間が設計判断・レビュー・承認と単体テスト結果の評価を担当した。外部委託先は評価工程のみを担当した。</p></figcaption></figure>

## 要件定義8人日と、単体テスト評価までの内製化

<dl class="case-outcome">
<div><dt>要件定義の実績工数</dt><dd><strong class="case-metric-value">8<small>人日</small></strong></dd></div>
<div><dt>内製した範囲</dt><dd><strong>要件定義から実装・単体テスト評価まで</strong></dd></div>
<div><dt>単体テストの実施・評価</dt><dd><strong>完了</strong></dd></div>
<div><dt>外部委託の範囲</dt><dd><strong>評価工程のみ</strong></dd></div>
</dl>

要件定義を**8人日**で実施し、AIを活用して実装コードとUTコードを作成した。要件定義から単体テストの実施・評価までを内製し、外部委託の範囲を評価工程のみに限定した。

## 人間が前提と判断基準を定める

本書で扱うのは、AIへの丸投げではない。人間が前提と判断基準を定め、AIの出力をリスクに応じて利用しながら、要件検討から仕様化、実装、承認までをつなぐ方法である。
