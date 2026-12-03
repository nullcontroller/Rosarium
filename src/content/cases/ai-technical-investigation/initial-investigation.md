---
title: "04. 潜在不具合の発見と修正後の検証"
summary: "正常・異常終了経路の違いからBのロック解放漏れを確認し、委託先へ修正を依頼した。修正後もクラッシュが残った結果から仮説を更新する。"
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
order: 4
---

<p id="一般的な初回回答に対し元の調査情報を追加した">前章では、一般的な初回回答に対して元の調査情報を追加し、Bの横断検索へ進んだ。ここでは、その探索で見つかった不具合の確認と修正後の評価を述べる。</p>

## 同期制御の解放順序の不備を、コードで確認した

### 観測事実とAIの指摘

Copilotは、Bの終了処理における排他制御の扱いを問題として指摘した。私は該当コードを読み、正常終了と異常終了の経路を比較した。異常終了の経路にはロックの所有権を解放する処理があったが、正常終了の経路ではその処理を行わないまま同期オブジェクトを破棄していた。

### 判断――所有権の解放とオブジェクトの破棄を区別する

ロックを取得して保護された処理を実行することと、そのロックに使うオブジェクト自体を破棄することは別の操作である。私は、取得に対応する所有権の解放が必要な経路に存在するかを確認し、実際に存在する実装上のバグと判断した。

この時点で確認できたのは、Bの終了処理に不備があることだった。その不備が今回のクラッシュの直接原因であることまでは、まだ確認できていなかった。コード上の不備の存在と、対象現象を説明できるかを分けて考えた。

<figure class="diagram diagram-static" id="investigation-figure-4" aria-label="図4 正常終了と異常終了の経路比較（概念図）">
  <a class="diagram-light" href="/diagrams/investigation/lock-paths-light.svg" aria-label="図4を拡大して表示">
    <img class="diagram-light" src="/diagrams/investigation/lock-paths-light.svg" alt="修正前の正常経路では所有権の解放を欠いたまま破棄へ進んでいた。修正案は正常経路でも解放してから破棄する。実際のコードは掲載していない。" width="480" height="710" />
  </a>
  <a class="diagram-dark" href="/diagrams/investigation/lock-paths-dark.svg" aria-label="図4をDark配色で拡大して表示">
    <img class="diagram-dark" src="/diagrams/investigation/lock-paths-dark.svg" alt="修正前の正常経路では所有権の解放を欠いたまま破棄へ進んでいた。修正案は正常経路でも解放してから破棄する。実際のコードは掲載していない。" width="480" height="710" />
  </a>
  <figcaption>図4　正常終了と異常終了の経路比較（概念図）。修正前の正常経路では所有権の解放を欠いたまま破棄へ進んでいた。修正案は正常経路でも解放してから破棄する。実際のコードは掲載していない。 図を選択すると拡大できる。</figcaption>
</figure>

### 実施事項――修正内容と理由を確認してから依頼した

私はCopilotに、修正方法とその修正が必要な理由を説明させた。変更箇所を示すだけでなく、不具合と修正がどう対応するかを理解し、委託先へ理由を説明できる状態にするためであった。

修正は、正常終了経路にもロックの所有権を解放する処理を入れ、その後に同期オブジェクトを破棄するというものであった。私は委託先へ修正と動作確認を依頼した。実装の変更と修正後の評価は、委託先・担当者が行った。

### 結果と評価――実在するバグを直しても対象障害は残った

修正は実施されたが、対象のクラッシュは解消しなかった。**実在するバグの発見・修正と、当初のクラッシュの解決は別の成果だった。** 私は、Bの不備だけで対象のクラッシュを説明する仮説を維持せず、残る現象について追加調査が必要だと判断した。

この結果から、B全体に問題がないと証明されたわけではない。今回直した不備が、残存するクラッシュの直接原因とは確認できなかったということである。修正箇所が妥当であることだけで障害を解決済みとせず、対象現象の再評価を判断の基準にした。

<figure class="diagram diagram-static" data-visual-enrichment="case-investigation-retest"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-investigation-retest-mobile-light.svg" width="320" height="426"><img class="diagram-light" src="/assets/visual-enrichment/case-investigation-retest-desktop-light.svg" width="800" height="300" alt="Bの不備は実在し修正されたが、対象クラッシュは残った。この不備だけでクラッシュを説明する仮説を維持せず、追加調査へ進んだ。B全体が無欠陥と分かったわけではない。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-investigation-retest-mobile-dark.svg" width="320" height="426"><img class="diagram-dark" src="/assets/visual-enrichment/case-investigation-retest-desktop-dark.svg" width="800" height="300" alt="Bの不備は実在し修正されたが、対象クラッシュは残った。この不備だけでクラッシュを説明する仮説を維持せず、追加調査へ進んだ。B全体が無欠陥と分かったわけではない。" loading="lazy" decoding="async"></picture><figcaption>不備の修正後も、対象の現象を確かめる</figcaption></figure>


## 実行時の証拠を集め、引き継ぎ情報を作った

<span id="investigation-crash-flow-caption"></span>

コードから得た候補の修正で現象が残ったため、私はクラッシュ時の実行情報を集める方向へ進んだ。次章では、観測された状態と原因候補を照合し、BからCへ調査を移した過程を述べる。

ここで扱ったのはロックの所有権の解放漏れであり、メモリリークの確認とは区別する。一般的なAPI契約については、[Microsoftの同期オブジェクト破棄の説明](https://learn.microsoft.com/en-us/windows/win32/api/synchapi/nf-synchapi-deletecriticalsection)も参照できる。対象コードを読む判断は、[終了処理の順序に着目した調査の記録](/software-engineering/engineering-judgment-in-ai-code-review/)でも考察している。

<span id="回答の形式より次のコード調査へ進めるかを見た"></span>
<span id="調査方針を得る依頼と原因を断定させる依頼を分けた"></span>
