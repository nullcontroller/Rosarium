---
summary: "質問に関係する根拠を探し、実務で確認できる回答へつなぐ仕組みを整えます。RAGの検索範囲・知識の粒度・画面操作との対応を調整し、AIの生成と人間の検証を分担します。"
layer: publication
title: 08. 復元したKnowledgeを、根拠を確認できるQAへつなぐ
kind: case
section: cases
status: published
lifecycle: active
created_at: "2026-09-21"
last_updated: "2026-12-13"
tags: &a1
  - ai
  - 設計
  - リファクタリング
  - レガシー
  - rag
published_at: "2026-03"
canonical: https://zenn.dev/nullcontroller/books/db491398459cbc/view/cd6a40
source:
  type: zenn
  original_type: chapter
  slug: cd6a40
  book_slug: db491398459cbc
  chapter_slug: cd6a40
  url: https://zenn.dev/nullcontroller/books/db491398459cbc/view/cd6a40
  published_at: null
  publication_month: 2026-03
  topics: *a1
  zenn_type: null
  metadata:
    title: 第8章 RAGの再利用設計 ― QAチャットとして成立させる実装
    free: false
series: system-understanding
series_title: ブラックボックス化したレガシーシステムの仕様を明文化する
order: 8
---
## 資料を検索できるだけでは、問い合わせに使えない

RAGの初期状態では、必要な情報へ到達しない、不要な情報が混ざる、同じ質問への回答がぶれる、UI操作と結び付かないという問題があった。知識を蓄積するだけでは、利用者の問いと検索対象が合わなかった。

そこで、文書の分割単位をクラス単位から機能・意味単位へ見直し、1トピック1ファイルへ整理した。長い文書へ複数の意味を混在させず、必要な根拠を取り出しやすくした。

<figure class="diagram diagram-static" aria-labelledby="analysis-specification-caption"><a href="/diagrams/legacy-analysis/specification-wide-light.svg" aria-label="GPT-4の説明を、人間が確認した仕様へ変えるを拡大表示"><img src="/diagrams/legacy-analysis/specification-wide-light.svg" width="640" height="320" alt="GPT-4の説明を、人間が確認した仕様へ変える。GPT-4は説明や仮説の生成を支援し、著者がコードと実動作を照合して情報を整理した役割分担の模式図です。" loading="lazy" decoding="async" /></a><figcaption id="analysis-specification-caption"><strong>GPT-4の説明を、人間が確認した仕様へ変える</strong><p>GPT-4は説明や仮説の生成を支援し、著者がコードと実動作を照合して情報を整理した役割分担の模式図です。</p></figcaption></figure>

## 対象外の知識で、不足を埋めさせない

回答には対象システムのKnowledgeを使い、範囲外の内容は回答せず、不明なものは不明とする制約を置いた。外部知識や推測が混ざると、説明が自然でも現行システムの根拠にはならないからである。

AIはコードの説明生成、Markdownの要約、フローとの整合確認に利用した。生成した内容は人間が検証し、確認できない情報を確定した仕様として残さない分担とした。

## 操作や目的から、必要な根拠へつなぐ

文書へ「操作内容（UI）・実行処理（内部）・結果（出力）」の対応を追加した。

例えば、UIから印刷を実行し、印刷処理モジュールが呼び出され、印刷ジョブが生成される、という説明である。これは対応付けの例であり、内部名称を知らない利用者の問いを処理へつなぐために使う。

メールや手順のような文脈依存の情報は、「何をしたいときか」というQA形式へ整理し、原因と対処を組み合わせてFAQにした。操作や意図を起点に探せるようにすることで、コードから作った説明を実務上の問い合わせへ接続した。

## 参照できる過去の判断と、今回の決定を分ける

仕様、背景事情、判断軸、制約もAIへ渡せる情報として整理した。

ただし、過去の判断を検索できることは、今回も同じ方針を採ることを意味しない。その時点の利用状況や制約によって、変更の採否は変わる。

AIは判断材料を整理・提示し、人間が現在の状況を踏まえて最終決定する。条件を完全に事前定義して自動承認する構成にはしなかった。次章では、回答内容、根拠、不明時の挙動を確認し、QAを利用できる範囲を評価する。

## 初期の問題と、見直した情報の構造を対応付ける

最初にKnowledgeを登録しただけでは、質問に適した情報へ到達せず、回答に不要な情報が混ざり、同じ問いへの回答もぶれた。そこで、クラス単位で一括した説明を機能・意味単位へ分け、1トピック1ファイルとする形へ見直した。ファイルが存在することより、質問が必要とする範囲で根拠を取り出せることを優先した。

メールや手順は、文脈を知らないと意味が取りにくいため、「何をしたいときか」という問いへ変換し、原因と対処をセットにしたFAQへ整理した。AIには説明生成、Markdownの要約、フローとの整合確認を補助させ、人間が内容を検証した。未定義の事項を外部知識で補わせず、対象外や不明な内容を回答しないという制約も、知識の分割と併せて設定した。

