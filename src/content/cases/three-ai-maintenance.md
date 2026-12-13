---
summary: "要件整理から単体テストまで内製し、外部委託を不要にした保守事例です。要件定義を8人日で実施しました。8人日はプロジェクト全体の工数ではありません。複数AIの調査支援と、人間の仕様・異常系の判断をつなぎました。"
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
cover: /assets/cases/three-ai-maintenance-hero.jpg
show_cover: false
cover_alt: 複数AIを仕様調査・コード探索・実装支援へ分担し、人間がレビューと最終判断を行う保守フロー
---

本書では、CRA対応に伴うセキュリティ要件の強化を契機として、レガシーシステムの暗号処理と異常系を見直した事例を扱う。

## 暗号処理と異常系の見直し

既存システムでは、暗号化したパスワードをレジストリへ保存し、利用時に復号していた。暗号方式をCNG APIおよびDPAPIへ変更したことで、暗号APIのエラー処理が生じた。また、レジストリ値の破損、読出し失敗といった異常系も整理する必要があり、完全化保守を行う事になった。

## 3つのAIの役割分担

そこで、GitHub Copilot、GPT、Microsoft 365 Copilotを役割分担させた。

- GPT：制約条件と要件案の整理、PlantUML作成
- GitHub Copilot：コード調査、実現方法の具体化、コード修正
- Microsoft 365 Copilot：検討結果のExcel仕様書化

## 動的構造の確認と仕様承認

時には、PlantUMLで動的構造を補完するなど、AIの特性を生かした補完を用いた。
サブ審議で承認を得た後、関数単位で実装と単体テストを進めた。

<div data-case-diagram="three-ai-maintenance"></div>

## 要件定義8人日と、単体テストまでの内製化

<dl class="case-outcome">
<div><dt>要件定義の実績工数</dt><dd><strong class="case-metric-value">8<small>人日</small></strong>要件定義に要した工数。プロジェクト全体の工数ではありません。</dd></div>
<div><dt>内製した範囲</dt><dd><strong>要件整理から単体テストまで</strong></dd></div>
<div><dt>外部委託</dt><dd><strong>不要にした</strong></dd></div>
</dl>

その結果、開発工数の兼ね合いから従来委託していた外部委託を不要とし、
要件定義を8人日で実施した。8人日は要件定義の工数であり、プロジェクト全体の工数ではない。

## 人間が前提と判断基準を定める

本書で扱うのは、AIへの丸投げではない。人間が前提と判断基準を定め、AIの出力をリスクに応じて利用しながら、要件検討から仕様化、実装、承認までをつなぐ方法である。
