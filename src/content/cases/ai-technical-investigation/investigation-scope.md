---
title: "02. 初期調査範囲の決定"
summary: "Bの潜在不具合とCの更新影響を候補に置き、AIの指摘を自分で評価できるBから調査した判断を説明する。"
layer: publication
kind: case
section: cases
status: published
published_at: "2026-11-26"
last_updated: "2026-12-03"
entry_points:
  - ai
tags:
  - 技術調査
  - 仮説検証
  - 品質保証
  - 責任境界
series: ai-technical-investigation
series_title: "複数のソフトウェアにまたがる障害調査の設計"
order: 2
---

## 観測事実――Cの更新後に発生したクラッシュ

調査開始時点で分かっていたのは、通信ライブラリの更新を含むCの改修後、Bと組み合わせた繰返し評価でクラッシュが発生したことである。どの変更が原因か、Bの呼出し方にも問題があるかは、まだ分からなかった。

## 仮説――更新箇所と、以前から存在する不具合の両方を疑う

私は、Cの更新に起因する不具合と、更新を契機に表面化したBの潜在不具合の両方を考えた。変更後に現象が出たことは、調査対象を絞る手掛かりになる。しかし、変更されたソフトウェアだけに原因があると断定するには足りない。

この仮説は、後から特定された原因を先取りしたものではない。開始時点では、Bの処理、Cの実装、両者の境界のどこを調べるべきかを決めるための候補であった。

## 判断――自分が回答を評価できるBを先に調べる

最初からCのプロジェクトでCopilotを使い、内部コードを調べる選択肢もあった。ただし、私はCの内部構造や実装を知らず、提示された原因候補や修正案を十分に評価できないと考えた。妥当性を確認できない情報を担当者へ断定的に渡すと、調査を誤った方向へ誘導するおそれがある。

そこで、まずBを調べ、Cの担当者の調査に役立つ情報を集めることにした。Bが原因であると決めたからではない。私自身がコードを読んで確かめられる範囲を、最初の調査範囲に選んだのである。後から証拠が増えれば、Cへ調査を広げる余地は残した。

<figure class="diagram diagram-static" id="investigation-figure-2" aria-label="図2 初期調査範囲の比較">
  <a class="diagram-light" href="/diagrams/investigation/scope-light.svg" aria-label="図2を拡大して表示">
    <img class="diagram-light" src="/diagrams/investigation/scope-light.svg" alt="Bを先に調べる案を採用した。Cの直接調査は否定せず、証拠を得てから移行する選択肢として残した。" width="480" height="610" />
  </a>
  <a class="diagram-dark" href="/diagrams/investigation/scope-dark.svg" aria-label="図2をDark配色で拡大して表示">
    <img class="diagram-dark" src="/diagrams/investigation/scope-dark.svg" alt="Bを先に調べる案を採用した。Cの直接調査は否定せず、証拠を得てから移行する選択肢として残した。" width="480" height="610" />
  </a>
  <figcaption>図2　初期調査範囲の比較。Bを先に調べる案を採用した。Cの直接調査は否定せず、証拠を得てから移行する選択肢として残した。 図を選択すると拡大できる。</figcaption>
</figure>

<figure class="diagram diagram-static" data-visual-enrichment="case-investigation-human-evaluation"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-investigation-human-evaluation-mobile-light.svg" width="320" height="375"><img class="diagram-light" src="/assets/visual-enrichment/case-investigation-human-evaluation-desktop-light.svg" width="800" height="300" alt="Bを先に調べた理由は著者がコードを読んでAIの候補を評価できたこと。Bが原因と確定したからではない。証拠が増えればCへ広げる余地を残した。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-investigation-human-evaluation-mobile-dark.svg" width="320" height="375"><img class="diagram-dark" src="/assets/visual-enrichment/case-investigation-human-evaluation-desktop-dark.svg" width="800" height="300" alt="Bを先に調べた理由は著者がコードを読んでAIの候補を評価できたこと。Bが原因と確定したからではない。証拠が増えればCへ広げる余地を残した。" loading="lazy" decoding="async"></picture><figcaption>原因を決めつけず、自分が検証できる範囲から始める</figcaption></figure>


## 実施事項――Bの実装を踏まえた調査方針を求める

Copilotには、Bから見た調査方針と手順の整理を依頼した。何を最初に確認するか、既存の調査結果をどう使うか、担当者へ渡す情報は何かを知るためであった。いきなり原因の断定や修正コードの作成を求めたわけではない。

## 結果と評価――範囲を決めても、調査は始まったばかりである

Bを先に調べる方針によって、AIの回答を自分で確認する足場は定まった。しかし、調査方針を選んだこと自体は障害原因の特定ではない。次章では、一般的な回答から具体的なコード調査へ進むために、入力する情報と依頼する作業を見直した過程を述べる。
