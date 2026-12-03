---
summary: "AIへ仕事を任せても、人間の判断や責任は残ります。必要な情報、確認の手間、例外対応を含めて、AI・人間・既存システムの仕事をどう分けるか考える連載です。"
layer: publication
publication_format: series
title: 『生成AIを業務へ組み込む設計原則 ― AI・人間・既存システムの責任をどう分けるか』
kind: principle
section: foundations
status: published
last_updated: "2026-12-03"
entry_points:
  - ai
  - dx
primaryCategory: business-transformation
secondaryCategories: [value-design]
tags:
  - システム設計
  - 生成AI
  - aiエージェント
  - hitl
  - aiガバナンス
published_at: "2026-02"
canonical: https://zenn.dev/nullcontroller/books/76ed12dcc7e5d7
source:
  type: zenn
  original_type: book
  slug: 76ed12dcc7e5d7
  book_slug: 76ed12dcc7e5d7
  chapter_slug: null
  url: https://zenn.dev/nullcontroller/books/76ed12dcc7e5d7
  published_at: null
  publication_month: 2026-02
  topics: ["システム設計","生成ai","aiエージェント","hitl","aiガバナンス"]
  zenn_type: null
  metadata:
    title: 『生成AIを業務へ組み込む設計原則 ― AI・人間・既存システムの責任をどう分けるか』
    summary: |-
      生成AIは、文章作成、情報検索、判断支援、コード生成、既存システムの操作まで、さまざまな作業を自動化できるようになりました。

      しかし、AIが実行できることと、業務として任せられることは同じではありません。

      AIを本番業務へ組み込むには、次のような設計が必要です。

      * AIにどこまで任せるのか
      * どの条件で人間へ処理を戻すのか
      * 誰が結果を確認し、承認するのか
      * AIの品質をどう評価するのか
      * 既存システムとどう接続するのか
      * 問題が起きたとき、誰が責任を持つのか

      これらは、モデルの性能やプロンプトの工夫だけでは解決できません。

      本書では、生成AIの操作方法ではなく、

      > **AI・人間・既存システムを、一つの業務システムとしてどう設計するか**

      を考えます。

      第1章では、AIに作業を任せた後も、判断・承認・記録・責任を途切れさせないための設計を扱います。

      第2章では、AIによる生成速度ではなく、確認・修正・レビュー・合意形成まで含めた業務全体で、導入効果を評価する必要性を扱います。

      今後は、Human in the Loop、責任分界、回答しない条件、RAG、AI評価、コンテキスト設計、複数AIの役割分担など、私自身が生成AIを実務へ適用する中で考えてきたテーマを追加していく予定です。

      特定の製品やモデルの操作方法ではなく、技術が変化しても比較的残り続ける設計原則を中心に整理します。

      本書は執筆中です。原則として週1章のペースで更新します。

      AIを「とりあえず使う」段階から、

      > **AIを安全かつ継続的に業務へ組み込める状態を設計する段階へ。**

      そのために必要な設計を、一つずつ考えていきます。
    topics: ["システム設計","生成ai","aiエージェント","hitl","aiガバナンス"]
    published: true
    price: 0
    toc_depth: 2
    chapters:
      - 412d8b
      - 62ecee
      - 10802f
      - 146efb
      - b165bb
series: ai-business-design
series_title: 『生成AIを業務へ組み込む設計原則 ― AI・人間・既存システムの責任をどう分けるか』
order: 0
cover: /assets/imported/zenn/76ed12dcc7e5d7-cover.jpg
---
生成AIは、文章作成、情報検索、判断支援、コード生成、既存システムの操作まで、さまざまな作業を自動化できるようになりました。

しかし、AIが実行できることと、業務として任せられることは同じではありません。

AIを本番業務へ組み込むには、次のような設計が必要です。

* AIにどこまで任せるのか
* どの条件で人間へ処理を戻すのか
* 誰が結果を確認し、承認するのか
* AIの品質をどう評価するのか
* 既存システムとどう接続するのか
* 問題が起きたとき、誰が責任を持つのか

これらは、モデルの性能やプロンプトの工夫だけでは解決できません。

効率化によって空いた時間を、顧客理解、より良い判断、企画、改善、学習などへどう再配分するかも設計対象です。処理時間だけでなく、確認・修正の負荷と、その先に生まれた価値まで見て導入効果を評価します。価値からAIを見る考え方は[DXと価値の考察](/essays/dx-and-value/)でも整理しています。

本書では、生成AIの操作方法ではなく、

> **AI・人間・既存システムを、一つの業務システムとしてどう設計するか**

を考えます。

第01章では、AIに作業を任せた後も、判断・承認・記録・責任を途切れさせないための設計を扱います。

第02章では、AIによる生成速度ではなく、確認・修正・レビュー・合意形成まで含めた業務全体で、導入効果を評価する必要性を扱います。

第03章では、一般知識への質問と、業務固有の情報を必要とする委任を区別します。

第04章では、根拠不足や説明できない場合に、任せず止める条件を考えます。

第05章では、判断を担う人間の能力と教育を扱い、運用結果から学び直すことへ接続します。

特定の製品やモデルの操作方法ではなく、技術が変化しても比較的残り続ける設計原則を中心に整理します。

AIを「とりあえず使う」段階から、

> **AIを安全かつ継続的に業務へ組み込める状態を設計する段階へ。**

そのために必要な設計を、一つずつ考えていきます。

AI導入の終点は、AIを入れることやシステムを完成させることではありません。実現したい価値を決め、変えるべき対象を確かめ、AIを使うか判断し、人・AI・既存システムの役割を全体構成と要件へ落とします。そこから実装、本番導入、組織への定着、利用と評価、改善へ進み、必要なら統合・終了も選びます。

この流れは一度きりではなく、利用から得た情報を次の設計へ戻す循環です。AIは調査、生成、評価の支援などを通じて全体を助ける手段であり、導入すること自体を目的にしない、という立場で考えます。

<figure class="diagram diagram-static" data-visual-enrichment="system-delegation-reading"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/system-delegation-reading-mobile-light.svg" width="320" height="634"><img class="diagram-light" src="/assets/visual-enrichment/system-delegation-reading-desktop-light.svg" width="800" height="300" alt="連載の五章を、委任と責任、業務全体の効果、人間の判断能力、必要な情報、説明と対応という読書の観点で結ぶ。必須の実装順序を示すものではない。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/system-delegation-reading-mobile-dark.svg" width="320" height="634"><img class="diagram-dark" src="/assets/visual-enrichment/system-delegation-reading-desktop-dark.svg" width="800" height="300" alt="連載の五章を、委任と責任、業務全体の効果、人間の判断能力、必要な情報、説明と対応という読書の観点で結ぶ。必須の実装順序を示すものではない。" loading="lazy" decoding="async"></picture><figcaption>業務委任を、五つの問いから読む</figcaption></figure>

<figure class="diagram diagram-static" data-visual-enrichment="system-delegation-roles"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/system-delegation-roles-mobile-light.svg" width="320" height="515"><img class="diagram-light" src="/assets/visual-enrichment/system-delegation-roles-desktop-light.svg" width="800" height="300" alt="連載が扱う業務設計の観点。AIは探索・候補生成を支援し、人間は確認と採否の判断を担い、既存システムの確定処理と権限を組み合わせる。実務の担当構成を固定する図ではない。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/system-delegation-roles-mobile-dark.svg" width="320" height="515"><img class="diagram-dark" src="/assets/visual-enrichment/system-delegation-roles-desktop-dark.svg" width="800" height="300" alt="連載が扱う業務設計の観点。AIは探索・候補生成を支援し、人間は確認と採否の判断を担い、既存システムの確定処理と権限を組み合わせる。実務の担当構成を固定する図ではない。" loading="lazy" decoding="async"></picture><figcaption>AI・人間・既存システムの責務を分ける</figcaption></figure>
