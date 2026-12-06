---
title: "06. 業務知識とコンテキストを継承する"
summary: "第Ⅱ部。正本、更新、権限とRAGを含む知識の設計を扱います。"
layer: publication
publication_format: book
kind: guide
section: essays
status: published
public: true
lifecycle: active
primaryCategory: value-design
secondaryCategories: [selection-retirement]
entry_points: [ai, dx]
tags: [IT投資戦略, 業務改革, 組織能力]
published_at: "2026-12-06"
last_updated: "2026-12-06"
series: ai-investment-strategy
series_title: "AI時代のIT投資戦略 ― 企業が蓄積すべきは技術ではなく判断力である"
order: 6
---

## 業務知識とコンテキストを、更新・継承できる形にする

担当者の「この場合は一度確認する」という暗黙知を、理由、適用条件、反例とともに整理します。ただし、文書化しにくい経験もあり、形式知へ変換した時点で業務をすべて表現できたとはしません。実際の例外と突き合わせて更新することが、ナレッジマネジメントの一部です。

仮想例なら、規程、申請書の記入例、例外の判断記録が候補です。文書には所有者、対象業務、有効期間、版、公開範囲を付け、古い規程が検索される条件を減らします。判断根拠は追跡できても、閲覧権限を越えて共有してはいけません。

<figure class="diagram diagram-static editorial-figure">
  <div class="editorial-wide">
    <a class="diagram-light" href="/diagrams/editorial/operational-reform-knowledge-wide-light.svg" aria-label="業務知識の正本と二つの利用経路を拡大表示"><img class="diagram-light" src="/diagrams/editorial/operational-reform-knowledge-wide-light.svg" alt="版・有効期間・権限を管理する規程と判断記録を、検索を経てAIへ渡す一方、人間も正本と根拠を確認する。例外の評価を人間が記録へ反映する。検索やAIの出力だけを正本にしない。" width="680" height="365" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/operational-reform-knowledge-wide-dark.svg" aria-label="業務知識の正本と二つの利用経路を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/operational-reform-knowledge-wide-dark.svg" alt="版・有効期間・権限を管理する規程と判断記録を、検索を経てAIへ渡す一方、人間も正本と根拠を確認する。例外の評価を人間が記録へ反映する。検索やAIの出力だけを正本にしない。" width="680" height="365" loading="lazy" decoding="async" /></a>
  </div>
  <div class="editorial-narrow">
    <a class="diagram-light" href="/diagrams/editorial/operational-reform-knowledge-narrow-light.svg" aria-label="業務知識の正本と二つの利用経路を拡大表示"><img class="diagram-light" src="/diagrams/editorial/operational-reform-knowledge-narrow-light.svg" alt="版・有効期間・権限を管理する規程と判断記録を、検索を経てAIへ渡す一方、人間も正本と根拠を確認する。例外の評価を人間が記録へ反映する。検索やAIの出力だけを正本にしない。" width="280" height="650" loading="lazy" decoding="async" /></a>
    <a class="diagram-dark" href="/diagrams/editorial/operational-reform-knowledge-narrow-dark.svg" aria-label="業務知識の正本と二つの利用経路を拡大表示"><img class="diagram-dark" src="/diagrams/editorial/operational-reform-knowledge-narrow-dark.svg" alt="版・有効期間・権限を管理する規程と判断記録を、検索を経てAIへ渡す一方、人間も正本と根拠を確認する。例外の評価を人間が記録へ反映する。検索やAIの出力だけを正本にしない。" width="280" height="650" loading="lazy" decoding="async" /></a>
  </div>
</figure>

**コンテキストエンジニアリング**は、AIの推論時に渡す指示、関連情報、履歴、ツール情報などを選び、組み立て、更新する設計です。Anthropicの[文脈設計の説明](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)を参照しつつ、本書では業務条件と情報管理に焦点を置きます。資料を大量に渡すことと、必要な根拠を過不足なく渡すことは異なります。

**RAG**（Retrieval-Augmented Generation：検索拡張生成）は、検索した情報をモデル入力へ加えて生成する方式です。[Microsoftの公式説明](https://learn.microsoft.com/en-us/azure/foundry/concepts/retrieval-augmented-generation?view=foundry-classic)も検索、情報追加、生成の関係を示しています。RAGを使っても、情報の正しさや回答の根拠との一致が保証されるわけではありません。

申請種別ごとの規程が検索されるか、失効した版が混じらないか、条項の分割で条件が欠けないか、権限外の文書が出ないかを確認します。検索品質と生成品質は分けて測定します。ここでいう**AI Ready**は、用途に対して品質、形式、更新、権限、追跡性を整え、実際に利用可能か検証した状態を指す説明上の表現です。

AI向けの検索データだけに知識を閉じ込めず、人間が正本と判断記録へ到達できるようにします。担当者交代時に理由を説明できることと、AIが必要な情報を取り出せることを両立させます。情報環境を選ぶ実務上の判断は[コンテキストに基づくAIと調査経路の選択](/knowledge-context/context-before-model-performance/)、指示・知識・根拠の具体的な組み立ては[業務プロンプトの設計](/knowledge-context/prompt-structure/)で扱います。

<span id="小さく試し結果から設計へ戻る" aria-hidden="true"></span>
<span id="精度利用業務成果を分けて評価する" aria-hidden="true"></span>
