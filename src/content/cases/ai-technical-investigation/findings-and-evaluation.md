---
title: "08. 障害調査の成果と評価範囲"
summary: "潜在不具合、クラッシュ、残存リークの結果と責務を整理する。著者の稼働工数2人日、残存リークの解消、比較データがなく工数削減効果を評価できない制約を区別する。"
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
order: 8
---

## 確認できた成果を、対象の現象ごとに整理する

本調査では、最初に見つけた不具合を修正すればすべて解決する、という経過にはならなかった。Bの潜在不具合、Cで先に見つかったリーク、クラッシュの直接原因、後から残ったリークを、それぞれの結果で評価する必要があった。

| 対象 | 確認・対応した内容 | 結果と評価 |
| --- | --- | --- |
| Bの潜在不具合 | ロックの所有権を解放せず同期オブジェクトを破棄する経路を確認し、修正を依頼 | 不備は修正されたが、クラッシュは残った |
| Cで先に発見されたリーク | AIの候補を担当チームへ共有し、担当者が不具合として確認・修正 | 修正が必要なバグだったが、今回のクラッシュの直接原因としては確認されなかった |
| 対象クラッシュ | Cの担当者及び委託先が、OSS更新に伴う変数管理・解放処理と既存カスタマイズの不整合を特定・修正 | 対象のクラッシュは解消した |
| 残存メモリリーク | 私が履歴・コード・版間差分から修正候補を絞り、担当者へ依頼 | 担当者の修正・検証と連携し、私の稼働工数2人日で解決に導いた |

この区別によって、当初の仮説が外れた結果にも調査上の意味を持たせられる。修正後も現象が残ったことは、調査が失敗したという一言で終えるのではなく、次の対象と必要な証拠を選び直す材料となった。

<figure class="diagram diagram-static" data-visual-enrichment="case-investigation-phenomena"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-investigation-phenomena-mobile-light.svg" width="320" height="515"><img class="diagram-light" src="/assets/visual-enrichment/case-investigation-phenomena-desktop-light.svg" width="800" height="300" alt="Bの潜在不具合とCの先行リークを直してもクラッシュの直接解決とはならず、担当チームのクラッシュ修正後にも残存リークの調査が必要だった。各修正を、対象現象の再評価で判定する。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-investigation-phenomena-mobile-dark.svg" width="320" height="515"><img class="diagram-dark" src="/assets/visual-enrichment/case-investigation-phenomena-desktop-dark.svg" width="800" height="300" alt="Bの潜在不具合とCの先行リークを直してもクラッシュの直接解決とはならず、担当チームのクラッシュ修正後にも残存リークの調査が必要だった。各修正を、対象現象の再評価で判定する。" loading="lazy" decoding="async"></picture><figcaption>見つかった不具合と、対象障害の結果を対応付ける</figcaption></figure>


## 私・生成AI・関係担当者が担ったこと

| 主体 | 実際に担った作業 | 他の主体に委ねたこと |
| --- | --- | --- |
| 私 | 調査範囲の選択、入力情報の見直し、関連コード確認、観測と仮説の整理、候補の採否と修正依頼 | 担当外コードの最終的な修正判断、実装、環境上の効果検証 |
| Copilot | コード探索、差分の調査、情報整理、原因候補と修正案の提示 | 現象の解消を確定する実環境での検証と責任ある採用判断 |
| 委託先・Cの担当者 | 自分の担当実装の調査、修正の採否判断、修正、効果確認 | 私の担当領域で行った情報収集と候補整理 |

引継ぎ後の約2週間、私は追加調査や修正作業に関与していない。クラッシュの最終原因の特定・修正に、私が直接参加したとは述べない。一方、残存リークでは、自分が確認できる差分へ範囲を絞り、根拠付きで修正候補を渡したことが、解決へつながる私の技術的な貢献であった。

## 私の稼働工数2人日と、定量評価の限界

残存メモリリークの解消は確認済みの成果であり、その対応における私自身の稼働工数が2人日であった。対象は残存リークの調査開始から担当者による修正後の効果確認までの対応である。2人日は私の稼働分を示し、担当者の修正・検証工数、待ち時間、先行するクラッシュ調査を含む経過期間を表さない。総工数や解決までの経過日数は、この値から算出しない。

生成AIを利用しなかった場合との比較データや、同等の障害に対する従来の調査工数はない。したがって、工数削減効果は不明であり、期間短縮率も算出できない。2人日を人時に換算せず、私、AI、関係担当者の貢献を数値で配分しない。

比較評価ができないことは、確認済みの解決を否定する理由にはならない。評価できるのは、どの情報を使い、どの候補を確認し、誰の修正と検証につないだかという経緯と、対象のリークが解決した結果である。

<figure class="diagram diagram-static" data-visual-enrichment="case-investigation-effort"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-investigation-effort-mobile-light.svg" width="320" height="515"><img class="diagram-light" src="/assets/visual-enrichment/case-investigation-effort-desktop-light.svg" width="800" height="300" alt="著者の残存リーク対応の稼働は2人日。担当者の修正・検証工数や待ち時間、先行クラッシュ調査を含む経過期間はこの値から算出しない。AI不使用との比較効果は不明。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-investigation-effort-mobile-dark.svg" width="320" height="515"><img class="diagram-dark" src="/assets/visual-enrichment/case-investigation-effort-desktop-dark.svg" width="800" height="300" alt="著者の残存リーク対応の稼働は2人日。担当者の修正・検証工数や待ち時間、先行クラッシュ調査を含む経過期間はこの値から算出しない。AI不使用との比較効果は不明。" loading="lazy" decoding="async"></picture><figcaption>2人日は、著者が稼働した工数を表す</figcaption></figure>


## 残る確認範囲

本稿には、最終修正の内部差分、全テスト条件、メモリ測定の時系列を掲載していない。そのため、読者が同一条件で再現するための実験報告としては限界がある。技術者がどのように調査を進め、確認範囲を管理したかを追う実務記録として、事実と判断を残すものである。

次章では、この経験から再利用できる考え方と、今後の記録・検証方法の改善案を分けて整理する。
