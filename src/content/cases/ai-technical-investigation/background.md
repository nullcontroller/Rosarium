---
title: "01. 対象システムと障害調査の背景"
summary: "ソフトウェアA・B・Cの責務と私の担当範囲、通信ライブラリ更新後のクラッシュ、調査目的と制約を示す。"
layer: publication
kind: case
section: cases
status: published
published_at: "2026-10-29"
created_at: "2026-10-29"
last_updated: "2026-11-26"
updated_at: "2026-10-29"
entry_points:
  - ai
tags:
  - 技術調査
  - 仮説検証
  - 情報設計
  - 責任境界
  - HITL
series: ai-technical-investigation
series_title: "生成AIを活用した障害調査の設計 ― 複数ソフトウェアにまたがるクラッシュ・メモリリークの原因追跡"
order: 1
---

## 結合評価中のクラッシュと、私が担当していた範囲

私は、既存ソフトウェアの開発・保守に関わり、上位アプリケーションから呼び出される通信インターフェースを担当していた。上位側をソフトウェアA、私が担当するインターフェースをソフトウェアB、その先でデバイスとの通信処理を担うものをソフトウェアCと呼ぶ。CはOSSの通信ライブラリを利用していた。

本事例の課題は、この複数のソフトウェアを組み合わせた状態で発生するクラッシュを調査し、必要な修正と検証へつなげることであった。調査の途中では潜在不具合も見つかり、クラッシュの解消後には別のメモリリークが残った。私は、それらを一つの原因にまとめず、確認結果に応じて対象を切り替えた。

<figure class="diagram diagram-static" id="investigation-architecture-caption" aria-label="図1 構成と担当範囲を説明する概念図">
  <a class="diagram-light" href="/diagrams/investigation/architecture-light.svg" aria-label="図1を拡大して表示">
    <img class="diagram-light" src="/diagrams/investigation/architecture-light.svg" alt="Aは上位アプリケーション、Bは私の担当する通信インターフェース、Cは別担当のデバイス通信処理である。Cは通信ライブラリを利用する。" width="480" height="630" />
  </a>
  <a class="diagram-dark" href="/diagrams/investigation/architecture-dark.svg" aria-label="図1をDark配色で拡大して表示">
    <img class="diagram-dark" src="/diagrams/investigation/architecture-dark.svg" alt="Aは上位アプリケーション、Bは私の担当する通信インターフェース、Cは別担当のデバイス通信処理である。Cは通信ライブラリを利用する。" width="480" height="630" />
  </a>
  <figcaption>図1　構成と担当範囲（概念図）。</figcaption>
</figure>

### 更新前後で何が変わったか

通信ライブラリの更新と、それを取り込むCの改修後、Bへの組込み評価中にクラッシュが発生した。原資料では、更新前のCでは当該クラッシュが再現しないことが報告されていた。

再現試験では、通信方式の異なる初期化、デバイス情報を扱う処理、終了処理を繰り返していた。クラッシュは繰返し実行の途中で発生した。単発の呼出し結果だけでなく、初期化・終了をまたぐ状態の変化が調査の手掛かりとなった。

通信ライブラリとCの変更を含む組合せで、従来と異なる現象が観測された。私は、変更箇所とBからの呼出しの関係を調べる必要があると考えた。

## 調査目的と、自分が確認できる範囲

私の主担当はBであり、Cのプロジェクトの中身を調べた経験はなかった。Bなら、呼出し方や終了処理を自分で読み、Copilotの指摘を評価できる。一方、Cの内部実装や、修正が他の機能へ与える影響は、担当者による確認が必要だった。

生成AIが広範なコードを探索できても、私の知識、変更権限、検証環境の制約がなくなるわけではない。そこで、私が行う調査と、Cの担当者へ委ねる修正・効果検証を分けた。調査の目的は、説明らしい回答を得ることではなく、障害の解決に必要な証拠と、根拠付きの候補を得ることであった。

<p id="copilotを使い回答ではなく調査の前進を求める">人間が調査するときに持っている前提条件をCopilotにも渡し、得られた回答をコードや観測結果と照合する。Copilotが人間と同じ理解に到達したことは別の問題であり、情報を渡しただけで検証済みとは扱わない。</p>

ソフトウェアA・B・Cという名称を用い、対象の構成と調査経緯を一般化して示した。

<span id="調査に役立つ情報を集めcopilotにも渡す"></span>
