---
title: "03. 生成AIへの情報提供と調査方法の改善"
summary: "要約による情報欠落を疑って元の調査結果を追加し、方針整理からコードの横断検索へ依頼内容を変えた経緯を記録する。"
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
order: 3
---

## 観測事実――初回回答では次の確認箇所を決められなかった

最初の依頼では、障害の背景、テスト手順、クラッシュ時の条件、委託先が既に調べた結果を、私自身の言葉で整理して伝えた。求めたのは、Bの実装を踏まえた調査方針であった。

Copilotからは、再現条件の確認、更新前後の比較、ログの取得など、調査に必要な項目が返された。ただし、初回回答は一般的な確認手順にとどまり、今回の条件から次にどのコードを確認するかを選ぶ材料としては不十分だった。

## 仮説――私の要約が必要な情報を落とした可能性

私は、回答が一般的であることをAIの能力だけに帰さず、自分が調査結果を要約したことで必要な情報を省いた可能性を考えた。これは入力不足が原因だったと証明したわけではない。次の試行として何を変えるべきかを考えるための仮説である。

## 判断と実施事項――説明の言い換えより、判断材料を追加する

依頼文をさらに言い換えるのではなく、委託先の調査結果そのものをスクリーンショットで追加した。私の要約だけでは十分でないかもしれないため、元の結果も判断材料として参照させようとした。

その後、調査の進め方に関する選択肢が示された。私は当初の目的に合う調査方針の整理を選び、進め方を確認した。優先順位付きの提案は得られたが、それでも次に確認するB内の具体的なコード箇所までは決まらなかった。

<figure class="diagram diagram-static" data-visual-enrichment="case-investigation-input"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-investigation-input-mobile-light.svg" width="320" height="426"><img class="diagram-light" src="/assets/visual-enrichment/case-investigation-input-desktop-light.svg" width="800" height="300" alt="著者の要約に加え委託先の調査結果の画像を渡し、当初の目的に合う進め方を確認した。優先順位付きの提案は得られたが、具体的な次のコード箇所までは決まらなかった。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-investigation-input-mobile-dark.svg" width="320" height="426"><img class="diagram-dark" src="/assets/visual-enrichment/case-investigation-input-desktop-dark.svg" width="800" height="300" alt="著者の要約に加え委託先の調査結果の画像を渡し、当初の目的に合う進め方を確認した。優先順位付きの提案は得られたが、具体的な次のコード箇所までは決まらなかった。" loading="lazy" decoding="async"></picture><figcaption>依頼文の言い換えから、元の調査結果の追加へ変える</figcaption></figure>


## 評価――情報を増やすだけでなく、依頼する作業を変える

プロジェクト内には、まだ調べていないコードが残っていた。そこで私は、方針を文章として整える依頼から、関連コードを横断的に探索する依頼へ切り替えた。Copilotにコードを探させ、検索範囲と返ってきた指摘を見ながら、追加調査を続けるかを判断した。

調査中にはCopilotから追加の質問もあった。私はその質問に回答し、処理の所在などを補って調査を進めた。すべての背景を一度に渡して終えるのではなく、コード探索で明らかになった不足情報を対話の中で補ったのである。

<figure class="diagram diagram-static" id="investigation-figure-3" aria-label="図3 情報と依頼作業を見直した過程">
  <a class="diagram-light" href="/diagrams/investigation/input-light.svg" aria-label="図3を拡大して表示">
    <img class="diagram-light" src="/diagrams/investigation/input-light.svg" alt="一般的な回答に対し元情報を追加したが、方針だけでは問題箇所は未特定だった。そこで横断検索へ切り替え、質問に答えながら実装上の不備を発見した。" width="480" height="760" />
  </a>
  <a class="diagram-dark" href="/diagrams/investigation/input-dark.svg" aria-label="図3をDark配色で拡大して表示">
    <img class="diagram-dark" src="/diagrams/investigation/input-dark.svg" alt="一般的な回答に対し元情報を追加したが、方針だけでは問題箇所は未特定だった。そこで横断検索へ切り替え、質問に答えながら実装上の不備を発見した。" width="480" height="760" />
  </a>
  <figcaption>図3　情報と依頼作業を見直した過程。一般的な回答に対し元情報を追加したが、方針だけでは問題箇所は未特定だった。そこで横断検索へ切り替え、質問に答えながら実装上の不備を発見した。 図を選択すると拡大できる。</figcaption>
</figure>

| 段階 | 私が確認した不足 | 次に変えたこと |
| --- | --- | --- |
| 初回回答 | 個別のコード調査につながらない | 元の調査結果を追加した |
| 情報追加後 | 方針は得たが問題箇所は未特定 | Bの横断検索を依頼した |
| コード探索中 | AIが参照すべき処理の確認が必要 | 質問に回答し、探索を続けた |
| 不具合候補の提示後 | 指摘の妥当性が未確認 | 自分で該当コードを読んだ |

この過程で見直したのは、プロンプトの表現だけではない。何を判断材料として渡すかと、AIに何を実行させるかの両方であった。次章では、横断検索で見つかった不具合を、私がどのように評価したかを述べる。

情報の役割は[Instruction・Knowledge・Evidenceの責務分離](/knowledge-context/instruction-knowledge-evidence/)、依頼の整理は[プロンプト設計の基本構造](/knowledge-context/prompt-structure/)でも扱っている。
