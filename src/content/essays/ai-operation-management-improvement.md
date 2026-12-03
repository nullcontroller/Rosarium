---
title: "AIを使うことと、成果を生むことはなぜ違うのか"
summary: "AI活用を操作・運用・改善の三段階から考え、システムの完成と業務改善の成果を区別する。改善目的を起点に、操作と運用を見直す循環を論じる。"
layer: publication
publication_format: essay
kind: essay
section: essays
status: published
public: true
primaryCategory: continuous-value
entry_points: [ai, dx]
tags: [AI活用, 業務設計, 効果検証, 継続改善]
last_updated: "2026-12-03"
published_at: "2026-11-25"
series: ai-essence
series_title: "AI活用の本質を問う"
order: 1
---

AI活用を「操作・運用・改善」の三段階から考える

## はじめに｜AIを使えるだけでは、成果は生まれない

AIを使えば、資料を作成できる。ソースコードを書ける。大量の文書から情報を探すこともできる。

しかし、AIを使えるようになれば、業務も自動的に改善されるのだろうか。

例えば、問い合わせ対応にAIを導入し、回答案を短時間で作成できるようになったとする。

それでも、回答の確認に時間がかかったり、誤回答による再問い合わせが増えたりすれば、業務全体が改善されたとは限らない。

AIを使えることと、AIによって成果を生み出すことは異なる。

この違いを理解するために、本稿ではAI活用を「操作・運用・改善」の三段階に整理する。

なお、これは本稿独自の分析枠組みであり、公的な成熟度モデルや、組織が必ず順番に進む発展段階を示すものではない。

## 1. AI活用の三段階

AI活用には、異なる三つの能力がある。

| 段階 | 問い | 役割 |
| --- | --- | --- |
| 操作 | どう使うか | AIで作業を実行する |
| 運用 | どう使い続けるか | AIを業務に組み込む |
| 改善 | 何がよくなったか | 成果を検証し、仕組みを変える |

### 操作｜AIを使って作業する

担当者がAIに問い合わせ内容を入力し、回答案を作成する。

これは「操作」である。

より適切な回答を得るために、指示の内容を工夫することも操作能力に含まれる。

ただし、回答案を作れることと、問い合わせ対応が改善されたことは同じではない。

### 運用｜AIを業務に組み込む

次に、AIが回答できる範囲や、人間が確認する条件を定める。

情報の更新方法や、AIでは対応できない場合の引き継ぎ手順も整える。

このようにAIを継続的な業務の一部として利用できる状態にすることが「運用」である。

しかし、仕組みが完成し、利用が定着したとしても、それだけでは改善を証明できない。

### 改善｜結果を確かめ、仕組みを変える

AIを導入する前後で、問い合わせ対応の時間や品質を比較する。

回答作成が速くなっても、確認工数や再問い合わせが増えていれば、運用を見直す必要がある。

場合によっては、AIが回答する範囲を減らした方がよいかもしれない。

これが「改善」である。

操作は作業を実行する能力、運用は仕組みを成立させる能力、改善は成果を高めるために仕組みを見直す能力である。

<figure class="diagram diagram-static" data-visual-enrichment="dx-three-capabilities"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/dx-three-capabilities-mobile-light.svg" width="320" height="515"><img class="diagram-light" src="/assets/visual-enrichment/dx-three-capabilities-desktop-light.svg" width="800" height="300" alt="操作はAIを使うこと、運用は仕事へ組み込むこと、改善は変えるべき業務を定めること。順番に自動昇格する段階ではない。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/dx-three-capabilities-mobile-dark.svg" width="320" height="515"><img class="diagram-dark" src="/assets/visual-enrichment/dx-three-capabilities-desktop-dark.svg" width="800" height="300" alt="操作はAIを使うこと、運用は仕事へ組み込むこと、改善は変えるべき業務を定めること。順番に自動昇格する段階ではない。" loading="lazy" decoding="async"></picture><figcaption>操作・運用・改善は、異なる能力</figcaption></figure>


## 2. AIシステムを作ることが目的になっていないか

私の周囲では、AI活用というと、AIを利用したシステム開発に関心が集まる場面がある。

AIエージェントやRAGを利用したQAシステムなどが、その例である。

もちろん、専用システムの開発が必要な業務もある。

しかし、システムを作ることが先に決まり、何を解決するのかという目的が後回しになっていないだろうか。

例えば、大規模なQAシステムを考えてみたい。

私が見聞きした事例には、大量の文書を登録しながら、メタデータすら付与されていないものも少なくない（メタデータの是非は本論の対象外とする）。

ここで問いたいのは、検索技術の優劣ではない。

そのシステムは、何を改善するために作られるのか。

問い合わせへの回答時間を短縮するためなのか。回答品質を安定させるためなのか。それとも、必要な情報を探す負担を減らすためなのか。

目的が違えば、必要な仕組みも変わる。

既存のAIツールで十分な場合もあれば、業務手順を見直すだけで解決できる場合もある。

高度なAIシステムを開発できることと、そのシステムが必要だと判断できることは、別の能力である。

システムの完成を、業務改善の成果と取り違えてはならない。

## 3. 改善を起点に、操作と運用を設計する

「操作・運用・改善」は、必ずしも操作から順番に進むものではない。

むしろ、何を改善したいのかを先に定義し、その目的に応じて必要な操作と運用を設計することが重要である。

例えば、問い合わせ対応の負担を減らしたい場合、まず確認するべきなのは「どのAIを使うか」ではない。

何が負担になっているのか。そして、どのような変化を改善と判断するのかである。

そのうえで必要な手段を選び、業務で利用し、結果を検証する。

期待した成果が得られなければ、AIの使い方だけでなく、業務手順やシステム構成そのものを変更する。

必要がなければ、AIを使わない判断もあり得る。

改善の目的が操作と運用を方向づけ、運用の結果が次の改善につながる。

この循環を成立させることが重要である。

<figure class="diagram diagram-static" data-visual-enrichment="dx-improvement-origin"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/dx-improvement-origin-mobile-light.svg" width="320" height="426"><img class="diagram-light" src="/assets/visual-enrichment/dx-improvement-origin-desktop-light.svg" width="800" height="300" alt="改善したい業務を定め、その目的に応じて必要な操作と運用を設計する。システムを作ること自体を成果にしない。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/dx-improvement-origin-mobile-dark.svg" width="320" height="426"><img class="diagram-dark" src="/assets/visual-enrichment/dx-improvement-origin-desktop-dark.svg" width="800" height="300" alt="改善したい業務を定め、その目的に応じて必要な操作と運用を設計する。システムを作ること自体を成果にしない。" loading="lazy" decoding="async"></picture><figcaption>改善の目的から、利用と運用を考える</figcaption></figure>


## おわりに｜AI活用の成果は、何で判断するのか

AIを使う能力は重要である。

AIを業務に組み込み、継続的に利用する能力にも価値がある。

しかし、どちらも業務改善を保証するものではない。

大切なのは、解決するべき問題を明確にし、必要な手段を選び、その結果を確かめることである。

AI活用の成熟とは、AIを巧みに操作することだけではなく、AIを含む仕事の仕組みを継続的に改善できるようになることである。

私たちは、AIを使ったことを評価しているのだろうか。

それとも、AIによって仕事の仕組みが改善されたことを評価しているのだろうか。
