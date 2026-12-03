---
title: "05. 実行時情報の取得とソフトウェアCへの調査移行"
summary: "クラッシュ時の例外・呼出し履歴・不正な変数状態を手掛かりにCへ調査を広げ、原因候補と修正方針の決定を分離して担当者へ引き継ぐ。"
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
order: 5
---

## 観測事実――Bの修正後もクラッシュした

Bのロック解放漏れを修正しても、繰返し評価中のクラッシュは残った。私は、コードを静的に読むだけでなく、障害が発生した実行時の状態を確認する必要があると判断した。

取得した情報には、アクセス違反の例外、コールスタック、C内の処理へ入った時点で不正な値となっているメンバが含まれていた。停止した箇所や不正な状態は観測できたが、どの処理がその状態を作ったかまでは確定できなかった。

## 判断と実施事項――別のコードベースへ調査文脈を渡す

私は、それまでの経緯をC側の開発環境でも利用できるよう、Copilotに引き継ぎ用プロンプトを作成させた。新しい対話が過去の調査を知っているとは想定しなかった。Bで調べたことを繰り返すだけの調査にしないため、確認済みの結果と残る問いを一緒に渡した。

| 引き継いだ情報 | 調査での用途 |
| --- | --- |
| 更新後に起きる現象と再現条件 | 対象障害と、比較すべき条件を共有する |
| Bの修正と、修正後も残るクラッシュ | 修正済みの不備をそのまま直接原因としない |
| 例外・コールスタック・変数状態 | コード上の仮説を実行時の観測と照合する |
| 未確定の原因候補 | 確認済みの事実と分けて、追加調査へ使う |

<figure class="diagram diagram-static" id="investigation-figure-5" aria-label="図5 BからCへの調査文脈の引継ぎ">
  <a class="diagram-light" href="/diagrams/investigation/handoff-light.svg" aria-label="図5を拡大して表示">
    <img class="diagram-light" src="/diagrams/investigation/handoff-light.svg" alt="Bでの確認結果と実行時の証拠をCの開発環境へ渡す。AIは候補を提示し、私が確認事項を整理して担当者へ引き継ぐ。" width="480" height="660" />
  </a>
  <a class="diagram-dark" href="/diagrams/investigation/handoff-dark.svg" aria-label="図5をDark配色で拡大して表示">
    <img class="diagram-dark" src="/diagrams/investigation/handoff-dark.svg" alt="Bでの確認結果と実行時の証拠をCの開発環境へ渡す。AIは候補を提示し、私が確認事項を整理して担当者へ引き継ぐ。" width="480" height="660" />
  </a>
  <figcaption>図5　BからCへの調査文脈の引継ぎ。Bでの確認結果と実行時の証拠をCの開発環境へ渡す。AIは候補を提示し、私が確認事項を整理して担当者へ引き継ぐ。 図を選択すると拡大できる。</figcaption>
</figure>

## 詳細な回答が返っても、自分が評価できるとは限らなかった

C側では、更新前後の差分、初期化と終了処理の対応、障害に近い呼出し経路などを横断的に調べさせた。Copilotからは、状態の保持や解放、初期化・終了の対応に関する具体的な候補と対応案が返された。

しかし、私はCの内部実装に詳しくなかった。回答が技術的に詳細でも、修正案の正しさや他機能への影響を独力で評価できるとは限らない。そこで、まずCopilotに問題点と原因候補を整理させ、追加で確認すべき事項を見極めることにした。

## 証拠と仮説を照合し、担当チームの判断につなぐ

### 仮説――C側のメモリ管理と呼出し境界を候補とする

Copilotが示したC側のメモリ管理上の問題は、原因候補であった。不正なポインタ状態は観測された事実だが、その原因や、指摘された問題とクラッシュとの因果関係までは確定できなかった。私自身もCの更新との関係を疑っていたが、AIの説明をそのまま確定原因にはしなかった。

### 判断――発生箇所の候補と、採用する修正を分ける

私は、観測された証拠、確認済みの結果、原因候補、担当者へ確認してほしい事項を整理した。更新箇所と前提条件、B/C境界の整合、異常な状態が作られた起点を、担当者が調べるための参考情報として提示した。原因候補は修正指示ではなく、追加調査の材料であった。

<figure class="diagram diagram-static" data-visual-enrichment="case-investigation-candidate"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-investigation-candidate-mobile-light.svg" width="320" height="515"><img class="diagram-light" src="/assets/visual-enrichment/case-investigation-candidate-desktop-light.svg" width="800" height="300" alt="観測事実、確認済み結果、原因候補、確認依頼を分け、更新箇所や前提、B/C境界、異常状態の起点を担当者へ共有した。候補の提示は修正指示や原因の確定とは別。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-investigation-candidate-mobile-dark.svg" width="320" height="515"><img class="diagram-dark" src="/assets/visual-enrichment/case-investigation-candidate-desktop-dark.svg" width="800" height="300" alt="観測事実、確認済み結果、原因候補、確認依頼を分け、更新箇所や前提、B/C境界、異常状態の起点を担当者へ共有した。候補の提示は修正指示や原因の確定とは別。" loading="lazy" decoding="async"></picture><figcaption>原因候補は、担当者が確かめるための材料として渡す</figcaption></figure>


### 結果と評価――候補は確認されても、クラッシュとの因果は別である

クラッシュダンプ、コールスタック、確認事項を担当チームへ渡し、私の担当範囲でのクラッシュ調査はいったん区切った。引継ぎ後の約2週間、私は追加調査や修正作業に関与せず、Cの担当者及び委託先からの報告を待った。その後、Copilotが指摘した問題は、実在するメモリリークのバグとして確認され、修正された。ただし、そのバグは、今回のクラッシュの直接原因としては確認されなかった。

発見時点では未確定だった候補と、その後の確認・修正結果を区別する必要がある。修正すべき問題が見つかったことは成果であるが、別の現象の原因特定まで済んだことにはならない。役割分担の一般的な整理は、[AI出力の責任境界とHITL](/evaluation-hitl/responsibility-and-hitl/)でも扱っている。

<span id="不正な状態の観測とその発生原因を分けた"></span>
<span id="初期化終了処理と版間差分を横断して調べた"></span>
