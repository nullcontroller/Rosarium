---
title: "01. 対象システムと障害調査の背景"
summary: "ソフトウェアA・B・Cの責務と私の担当範囲、通信ライブラリ更新後のクラッシュ、調査目的と制約を示す。"
layer: publication
kind: case
section: cases
status: published
published_at: "2026-10-29"
last_updated: "2026-12-03"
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
series_title: "複数のソフトウェアにまたがる障害調査の設計"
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
  <figcaption>図1　構成と担当範囲を説明する概念図。Aは上位アプリケーション、Bは私の担当する通信インターフェース、Cは別担当のデバイス通信処理である。Cは通信ライブラリを利用する。 図を選択すると拡大できる。</figcaption>
</figure>

### 更新前後で何が変わったか

通信ライブラリの更新と、それを取り込むCの改修後、Bへの組込み評価中にクラッシュが発生した。原資料では、更新前のCでは当該クラッシュが再現しないことが報告されていた。ただし、この結果をもって更新前の実装全体に問題がないと判断したわけではない。

再現試験では、通信方式の異なる初期化、デバイス情報を扱う処理、終了処理を繰り返していた。クラッシュは繰返し実行の途中で発生した。単発の呼出し結果だけでなく、初期化・終了をまたぐ状態の変化が調査の手掛かりとなった。個別の回数や内部の版番号は、製品固有の情報として掲載しない。

更新の背景には製品側の対応があったが、本稿はその制度や製品仕様を解説するものではない。ここで重要なのは、通信ライブラリとCの変更を含む組合せで、従来と異なる現象が観測されたことである。

## 調査目的と、自分が確認できる範囲

私の主担当はBであり、Cのプロジェクトの中身を調べた経験はなかった。Bなら、呼出し方や終了処理を自分で読み、Copilotの指摘を評価できる。一方、Cの内部実装や、修正が他の機能へ与える影響は、担当者による確認が必要だった。

生成AIが広範なコードを探索できても、私の知識、変更権限、検証環境の制約がなくなるわけではない。そこで、私が行う調査と、Cの担当者へ委ねる修正・効果検証を分けた。調査の目的は、説明らしい回答を得ることではなく、障害の解決に必要な証拠と、根拠付きの候補を得ることであった。

<p id="copilotを使い回答ではなく調査の前進を求める">人間が調査するときに持っている前提条件をCopilotにも渡し、得られた回答をコードや観測結果と照合する。Copilotが人間と同じ理解に到達したことは別の問題であり、情報を渡しただけで検証済みとは扱わない。</p>

本稿の名称と構成図は、実務経験を公開用に一般化したものである。社内のコード、ダンプ、対話原文、製品名、非公開の版情報は掲載しない。

<figure class="diagram diagram-static" data-visual-enrichment="case-investigation-scope"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-investigation-scope-mobile-light.svg" width="320" height="375"><img class="diagram-light" src="/assets/visual-enrichment/case-investigation-scope-desktop-light.svg" width="800" height="300" alt="著者の主担当Bではコードと終了処理を自分で確認できた。Cの内部実装と影響確認は担当者に委ね、AIの候補を断定的な修正指示として扱わなかった。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-investigation-scope-mobile-dark.svg" width="320" height="375"><img class="diagram-dark" src="/assets/visual-enrichment/case-investigation-scope-desktop-dark.svg" width="800" height="300" alt="著者の主担当Bではコードと終了処理を自分で確認できた。Cの内部実装と影響確認は担当者に委ね、AIの候補を断定的な修正指示として扱わなかった。" loading="lazy" decoding="async"></picture><figcaption>読めるコードと、権限・検証環境の境界を意識する</figcaption></figure>


<span id="調査に役立つ情報を集めcopilotにも渡す"></span>
