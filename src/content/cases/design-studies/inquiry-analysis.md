---
title: 問い合わせ履歴から自動化対象と業務要件を決める
summary: 問い合わせ履歴をCS担当者と読み直し、操作案内だけで済む質問と、人の判断が必要な質問を分けます。自動化する件数から月100時間の削減見込みを計算する仮想ケースです。
layer: publication
publication_format: article
kind: case
section: cases
status: published
public: true
last_updated: "2026-12-03"
published_at: "2026-11-25"
entry_points: [ai, dx]
primaryCategory: value-design
tags: [仮想設計, 業務要件, 問い合わせ分析, 効果試算]
---

実務経験をもとに、追加の条件を設定して検討した仮想設計ケーススタディです。

<a id="このテーマを考えた理由" aria-hidden="true"></a>
<a id="設計課題" aria-hidden="true"></a>
<a id="このケースで解決する問題" aria-hidden="true"></a>

## AIに任せる問い合わせを、対応の中身から決める

例えば、「プリンタの無線LAN設定方法を教えてほしい」なら、マニュアルの手順を案内できるかもしれません。一方、「稼働中のネットワーク設定を変えても、ほかの業務に影響しないか」には、手順書だけでは答えられません。接続先の機器や業務を確認し、CS担当者が影響を判断する必要があります。

この二つを一緒に自動化しないために、過去の問い合わせで誰が何を判断したかを読み直します。企画部へ渡すのは、質問の多さの順位ではなく、自動化する範囲と削減できそうな工数です。

対象のCS業務は、8人で年間18,000件、月間1,500件に月400時間を使う想定です。6人の体制でも対応できるよう、企画部が月300時間以下、すなわち100時間の削減目標を置いた場面です。まず自動化できる仕事を分類し、その件数を対応時間へ換算して、目標に届くかを考えます。

実務事例で定型対応と人の判断を分けた経験から、「記録が曖昧な問い合わせをどう分類するか」という問いを広げました。本ケースでは360件の判定保留を置き、CS担当者と基準を作る過程を追います。

<figure class="diagram diagram-static" data-visual-enrichment="case-virtual-work-classification"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-virtual-work-classification-mobile-light.svg" width="320" height="426"><img class="diagram-light" src="/assets/visual-enrichment/case-virtual-work-classification-desktop-light.svg" width="800" height="300" alt="仮想設計事例。問い合わせ記録で誰がどの判断をしたかを調べ、自動化範囲と工数の見込みを企画へ渡す。頻出語だけで自動化を決めず、不明な記録は保留して基準を作る。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-virtual-work-classification-mobile-dark.svg" width="320" height="426"><img class="diagram-dark" src="/assets/visual-enrichment/case-virtual-work-classification-desktop-dark.svg" width="800" height="300" alt="仮想設計事例。問い合わせ記録で誰がどの判断をしたかを調べ、自動化範囲と工数の見込みを企画へ渡す。頻出語だけで自動化を決めず、不明な記録は保留して基準を作る。" loading="lazy" decoding="async"></picture><figcaption>仮想設計：件数より、誰が何を判断するかを見る</figcaption></figure>


<a id="背景と制約" aria-hidden="true"></a>
<a id="具体的な業務・データの例" aria-hidden="true"></a>
<a id="具体的な業務データの例" aria-hidden="true"></a>

## 同じ接続設定の質問を、どう分類するか

分析担当者は問い合わせ支援システムから、質問、回答、対応経緯、対象製品・利用条件、参照文書、実作業時間を取り出します。一つの問い合わせに対する一連の対応を分析単位とし、追加連絡を二重計上しません。顧客の返事待ちを除き、担当者の実作業時間を集計します。不要な顧客識別情報は除き、記録を参照する担当者を限定します。次の二つは、同じ問い合わせから分かれる例です。

| 確認すること | 例A：操作案内で完結 | 例B：影響判断が必要 |
| --- | --- | --- |
| 問い合わせ本文 | プリンタの接続設定を変更したい | プリンタの接続設定を変更したい |
| 追加で確認する情報 | 製品・版・現在の接続方式、変更先、利用範囲 | 同じ情報に加え、共有機器・ネットワーク・業務への影響 |
| 回答と対応経緯 | 適用する文書の操作手順だけを案内 | 手順はあるが、他機器や業務への影響を担当者が検討 |
| 分類 | 定型 | 要判断 |
| 自動化の扱い | 回答品質の検証対象にできる | CSの判断を残す |

<a id="採用する設計方式" aria-hidden="true"></a>
<a id="システム全体の処理フロー" aria-hidden="true"></a>
<a id="曖昧な履歴を現場の判断で具体化する" aria-hidden="true"></a>
<a id="保留案件から分類基準を具体化する" aria-hidden="true"></a>

## 保留360件を、CSの判断で分類し直す

1. 年間18,000件から問い合わせ・回答・対応経緯・実作業時間を抽出する。
2. 適用できる回答根拠の有無と、専門判断の要否で初期分類する。
3. 360件は、手順だけで終えたのか、影響を判断したのかが質問文から分からないため保留する。代表例をCS担当者と読み、例Aと例Bを分ける条件を確認する。
4. 「手順の案内だけで完結」「ほかの機器や業務への影響を検討」という条件を回答と対応経緯へ当てはめ、336件を再分類する。残る24件は記録だけでは決められないため、CS担当者に個別確認を依頼する。
5. 個別確認まで終え、保留360件を定型300件、要判断60件へ振り分ける。分類理由と確認者を残し、企画部へ件数・工数・削減見込みを渡す。

| 分類 | 初期分類（年件数） | 再分類による増減 | 最終分類（年件数） |
| --- | --- | --- | --- |
| 定型 | 8,700 | +300 | 9,000 |
| 要判断 | 7,140 | +60 | 7,200 |
| 開発確認 | 1,800 | 0 | 1,800 |
| 保留 | 360 | -360 | 0 |
| 合計 | 18,000 | 0 | 18,000 |

<a id="設計上の選択肢" aria-hidden="true"></a>
<a id="設計上の問題と採用方式" aria-hidden="true"></a>
<a id="重要な設計判断" aria-hidden="true"></a>
<a id="根拠の存在と自動化の許可を分ける" aria-hidden="true"></a>
<a id="回答根拠と専門判断を別の条件にする" aria-hidden="true"></a>

## 回答文書があるだけでは自動化しない

分類条件は次の三つです。記録が足りなければ、このどれかへ無理に入れず保留にします。

- **定型**：適用できる根拠があり、手順の案内だけで完結する。
- **要判断**：手順はあっても、顧客の業務や他機器への影響を確認する必要がある。
- **開発確認**：根拠が不足し、製品側への確認が必要になる。

件数の多い質問だけを選ぶと、接続設定の例Aと例Bを一緒にしてしまいます。回答文書の有無だけでも、例Bの影響判断が抜けます。そこで、根拠と専門判断の要否を別々に確認します。AIで仮分類する場合も、分類理由と保留理由を残し、現場で判断できる形にします。

代表例から明文化した基準をほかの履歴へ適用することで、CS担当者の結論だけでなく、判断理由を再利用できます。システム要件にも、根拠を検索する機能と、要判断・開発確認を人へ残す条件を分けて書きます。

<figure class="diagram diagram-static" data-visual-enrichment="case-virtual-answer-qualification"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-virtual-answer-qualification-mobile-light.svg" width="320" height="515"><img class="diagram-light" src="/assets/visual-enrichment/case-virtual-answer-qualification-desktop-light.svg" width="800" height="300" alt="仮想設計事例。定型は適合根拠があり手順案内で完結、要判断は業務や他機器への影響を人が確認、開発確認は根拠が不足する場合。記録不足はどれかへ無理に分類せず保留する。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-virtual-answer-qualification-mobile-dark.svg" width="320" height="515"><img class="diagram-dark" src="/assets/visual-enrichment/case-virtual-answer-qualification-desktop-dark.svg" width="800" height="300" alt="仮想設計事例。定型は適合根拠があり手順案内で完結、要判断は業務や他機器への影響を人が確認、開発確認は根拠が不足する場合。記録不足はどれかへ無理に分類せず保留する。" loading="lazy" decoding="async"></picture><figcaption>仮想設計：根拠と専門判断の要否で分類する</figcaption></figure>


<a id="件数ではなく工数と追加負担から効果を見積もる" aria-hidden="true"></a>
<a id="件数を工数へ変換し、必要な自動化量を求める" aria-hidden="true"></a>
<a id="件数を工数へ変換し必要な自動化量を求める" aria-hidden="true"></a>
<a id="追加負担を引いた見込みを示す" aria-hidden="true"></a>
<a id="補足集計と試算の確認条件" aria-hidden="true"></a>

## 月100時間を減らすには、何件を任せるか

最終分類を月平均へ換算した想定は次のとおりです。開発確認の平均70分は、想定工数175時間と150件から算出しています。

| 分類 | 月平均件数 | 平均対応時間 | 月間工数 |
| --- | --- | --- | --- |
| 定型 | 750 | 10分 | 125時間 |
| 要判断 | 600 | 10分 | 100時間 |
| 開発確認 | 150 | 70分 | 175時間 |
| 合計 | 1,500 | — | 400時間 |

平均10分の定型問い合わせを600件自動完結できれば、従来の対応工数を月100時間減らせます。600件は定型750件の80％であり、追加負担を考慮する前の必要量です。

文書整備、回答確認、差戻し、再問い合わせ、運用保守などの工数が新たに発生すれば、実質的な削減時間は100時間未満になります。これらの負担を差し引き、季節差や長時間案件の偏りも確認して、月100時間の削減目標に届くかを判断します。

<a id="評価・確認方法" aria-hidden="true"></a>
<a id="評価確認方法" aria-hidden="true"></a>

## 分類と工数見込みをどう確かめるか

「接続設定を変更したい」の履歴を使い、本文だけなら保留、操作案内だけで済んだ記録なら定型、影響検討の記録があれば要判断になるかを確認します。基準を作った案件とは別の履歴で試し、CS担当者同士の判定差と保留理由を見直す計画です。

<a id="設計から得られる知見" aria-hidden="true"></a>

## まとめ

自動化対象は、質問の多さよりも「どんな判断をして解決したか」から決めます。曖昧な履歴をCSと確認し、分類した件数を工数へ換算することで、任せられる範囲と目標達成に必要な量を区別できます。
