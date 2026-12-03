---
title: "複数のソフトウェアにまたがる障害調査の設計"
summary: "私の稼働工数：2人日。最終成果：残存メモリリークの解消。工数削減効果は不明（比較データなし）。生成AIを活用した仮説検証と技術判断、関係担当者の修正・検証を全9章で追う。"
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
publication_format: book
publication_status: published
order: 0
---

*生成AIを活用した仮説検証と技術判断*

## 本事例の成果と評価範囲

本事例は、複数のソフトウェアにまたがるクラッシュ及びメモリリークに対し、生成AIを活用しながら仮説検証と原因調査を進め、私自身の稼働工数2人日で、残存メモリリークの解決に導いた実務事例である。私が調査・技術判断・修正依頼を行い、関係担当者が修正・検証を実施した。

| 項目 | 確認できた内容 |
| --- | --- |
| 私自身の稼働工数 | 2人日 |
| 最終成果 | 残存メモリリークの解消 |
| 工数削減効果 | 不明（比較データなし） |

**生成AIを利用しなかった場合との比較データはなく、工数削減効果は不明である。** 2人日は私自身の稼働工数であり、解決までの経過日数でも、関係担当者を含めた総工数でもない。人時への換算、工数削減率・期間短縮率、AI単独の貢献度や費用対効果の算出は行わない。

本事例では、生成AIによる工数削減効果を定量的に評価するのではなく、私がどのような情報を基に仮説を立て、何を判断し、どのような調査を実施し、その結果を次の判断へつなげたのかを詳述する。

私は、通信インターフェースを担当する立場から、自分が指摘を評価できる範囲を選んだ。一般的なAI回答に対して情報と依頼作業を見直し、静的なコード確認と実行時の証拠を照合した。担当外の修正は、その実装と検証環境を持つ担当者へ委ねた。

<figure class="diagram diagram-static" data-visual-enrichment="case-investigation-evidence"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-investigation-evidence-mobile-light.svg" width="320" height="515"><img class="diagram-light" src="/assets/visual-enrichment/case-investigation-evidence-desktop-light.svg" width="800" height="300" alt="残存リークの解消は確認済み。著者は調査と技術判断と修正依頼、担当者は修正・検証を実施した。2人日は著者の稼働工数で、経過日数やチーム総工数ではない。比較データがない工数削減率は示さない。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-investigation-evidence-mobile-dark.svg" width="320" height="515"><img class="diagram-dark" src="/assets/visual-enrichment/case-investigation-evidence-desktop-dark.svg" width="800" height="300" alt="残存リークの解消は確認済み。著者は調査と技術判断と修正依頼、担当者は修正・検証を実施した。2人日は著者の稼働工数で、経過日数やチーム総工数ではない。比較データがない工数削減率は示さない。" loading="lazy" decoding="async"></picture><figcaption>確認できた解決と、測っていない比較効果を分ける</figcaption></figure>


## 調査の三段階と担当範囲

1. 私が初期調査を行い、観測された証拠・原因候補・確認依頼をソフトウェアCの担当者へ引き継いだ。
2. 引継ぎ後の約2週間、私は追加調査や修正作業に関与しなかった。Cの担当者及び委託先がクラッシュの原因を特定し、修正した。
3. クラッシュ修正後も別に残存したメモリリークについて、私が蓄積された情報と正常版・異常版の差分を使って再調査し、修正案を提案した。担当者側が発生箇所を確認し、修正・検証した。

約2週間は引継ぎ後に私が追加調査へ関与しなかった経過期間であり、残存リークへの私自身の稼働工数2人日とは異なる。担当者側の継続調査を、私が継続して実施した仕事としては扱わない。第6章のスイムレーンと第7章の順序図で、主体と時間の違いを示す。

<figure class="diagram diagram-static" data-visual-enrichment="case-investigation-stages"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-investigation-stages-mobile-light.svg" width="320" height="426"><img class="diagram-light" src="/assets/visual-enrichment/case-investigation-stages-desktop-light.svg" width="800" height="307" alt="著者が初期調査をして引き継いだ後、C担当者と委託先がクラッシュを修正した。著者はその約2週間は追加調査・修正に関与せず、残存リークを後から再調査し、担当者の修正と検証へつないだ。図の幅は期間や工数に比例しない。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-investigation-stages-mobile-dark.svg" width="320" height="426"><img class="diagram-dark" src="/assets/visual-enrichment/case-investigation-stages-desktop-dark.svg" width="800" height="307" alt="著者が初期調査をして引き継いだ後、C担当者と委託先がクラッシュを修正した。著者はその約2週間は追加調査・修正に関与せず、残存リークを後から再調査し、担当者の修正と検証へつないだ。図の幅は期間や工数に比例しない。" loading="lazy" decoding="async"></picture><figcaption>初期調査・担当チームの修正・残存リーク再調査を分ける</figcaption></figure>


## このBookで扱う判断

- 更新された側を最初から調べる方法と、自分が評価できる側から調べる方法をどう選んだか。
- なぜ調査結果を追加し、さらにコードの横断検索へ依頼を変えたか。
- 実在するバグを直してもクラッシュが残った結果をどう評価したか。
- 観測された異常、AIの原因候補、担当者が確認した原因をどう区別したか。
- 残存リークの履歴と版間差分から、どこまで自分で確かめて修正依頼へつないだか。

全9章で、観測事実、仮説、判断と理由、実施事項、結果、評価を追う。同じ実務経験を別の事例として追加したものではなく、従来の技術調査Bookを再構成した改訂である。

名称はソフトウェアA・B・Cに一般化した。図は記録に基づく再構成又は概念図であり、社内のソースコード、実ダンプ、対話原文、画面、非公開の版情報を掲載しない。内部の正確な修正差分や全評価条件を再現できる資料ではない点は、各章の確認範囲として示す。
