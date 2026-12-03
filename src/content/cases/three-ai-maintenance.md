---
summary: "要件整理から単体テストまで内製し、外部委託を不要にした保守事例です。開発期間は当初想定との比較で約7割短縮。複数AIの調査支援と、人間の仕様・異常系の判断をつなぎました。"
publication_format: book
layer: publication
title: 複数AIを使い分けるレガシー保守
kind: case
section: cases
status: published
last_updated: "2026-12-03"
entry_points:
  - ai
  - dx
primaryCategory: system-transformation
secondaryCategories: []
tags:
  - ソフトウェア設計
  - 生成AI
  - オーケストレーション
  - hitl
  - 保守開発
published_at: "2026-07"
updated_at: "2026-10-19"
canonical: https://zenn.dev/nullcontroller/books/b9a9feaefb4001
source:
  type: zenn
  original_type: book
  slug: b9a9feaefb4001
  book_slug: b9a9feaefb4001
  chapter_slug: null
  url: https://zenn.dev/nullcontroller/books/b9a9feaefb4001
  published_at: null
  publication_month: 2026-07
  topics: ["ソフトウェア設計","生成ai","オーケストレーション","hitl","保守開発"]
  zenn_type: null
  metadata:
    title: 3つのAIをオーケストレーションしたレガシー保守
    summary: |-
      本書では、CRA対応に伴うセキュリティ要件の強化を契機として、レガシーシステムの暗号処理と異常系を見直した事例を扱う。

      既存システムでは、暗号化したパスワードをレジストリへ保存し、利用時に復号していた。暗号方式をCNG APIおよびDPAPIへ変更したことで、暗号APIのエラー処理が生じた。また、レジストリ値の破損、読出し失敗といった異常系も整理する必要があり、完全化保守を行う事になった。

      そこで、GitHub Copilot、GPT、Microsoft 365 Copilotを役割分担させた。

      GPT：制約条件と要件案の整理、処理構造の図作成
      GitHub Copilot：コード調査、実現方法の具体化、コード修正
      Microsoft 365 Copilot：検討結果のExcel仕様書化

      時には、処理構造の図で動的構造を補完するなど、AIの特性を生かした補完を用いた。
      サブ審議で承認を得た後、関数単位で実装と単体テストを進めた。

      その結果、開発工数の兼ね合いから従来委託していた外部委託を不要とし、
      想定開発期間も7割短縮できた。

      本書で扱うのは、AIへの丸投げではない。人間が前提と判断基準を定め、AIの出力をリスクに応じて利用しながら、要件検討から仕様化、実装、承認までをつなぐ方法である。
    topics: ["ソフトウェア設計","生成ai","オーケストレーション","hitl","保守開発"]
    published: true
    price: 0
    toc_depth: 2
    chapters:
      - c90225
      - e68b04
      - "49e444"
      - 40f445
      - b2b1c6
      - 147fb6
      - c8af5c
series: three-ai-maintenance
series_title: 複数AIを使い分けるレガシー保守
order: 0
cover: /assets/cases/three-ai-maintenance-hero.jpg
show_cover: false
cover_alt: 複数AIを仕様調査・コード探索・実装支援へ分担し、人間がレビューと最終判断を行う保守フロー
---

**要件整理から単体テストまで内製し、外部委託を不要にした。開発期間は当初想定との比較で約7割短縮した。** 複数AIを使って調査・仕様検討・実装を進め、人間が前提と採否を確認した保守事例である。各AIや個別工程だけの効果を切り分けた値ではない。

## 暗号方式の変更を、保守工程全体の問題として捉える

CRA対応に伴うセキュリティ要件の強化を契機に、既存システムの暗号処理と異常系を見直した。対象はパスワードを暗号化してレジストリへ保存し、利用時に読み出して復号する仕組みだった。

CNG APIおよびDPAPIを利用する方式へ変更すると、暗号APIのエラー処理が必要になる。レジストリ値の欠落・破損・読出し失敗も整理しなければならない。

コードを書き換える前に、どこで異常を検出し、どこで止め、何を復旧対象にするかを決める必要があった。

この問いに答える情報は、一つの場所に揃っていなかった。コード上の実装、過去資料に残る背景、仕様として検討すべき条件をつなぐため、複数AIを利用した。

## 製品の順位ではなく、問いに必要な情報から選ぶ

GitHub Copilotはコード全体や変更影響の調査に、Microsoft 365 CopilotはOffice文書・過去資料・背景事情の確認に利用した。

GPTには、人間が与えた条件や調査結果を基に、問題整理、仕様検討、設計上の選択肢の比較を担わせた。

これは「調査AI・実装AI・文書AI」という固定分担ではない。その問いに必要なContextへ、どのAIがアクセスできるかが出発点だった。

仕様を検討するときも、必要に応じてすべてを利用した。現行コードへの影響、設計としての妥当性、過去にそうなった背景は、それぞれ別の情報にあるためである。

全体のつなぎ方と、人間が確認する位置を次の図に示す。

<div data-case-diagram="three-ai-maintenance"></div>

<figure class="diagram diagram-static" data-visual-enrichment="case-maintenance-environments"><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-maintenance-environments-mobile-light.svg" width="320" height="515"><img class="diagram-light" src="/assets/visual-enrichment/case-maintenance-environments-desktop-light.svg" width="800" height="300" alt="GitHub Copilotはコードと変更影響、Microsoft 365 CopilotはOffice文書と過去背景、ChatGPT（本文のGPT）は人が渡す条件や調査結果から設計を検討した。固定的な役割分担や製品順位ではない。" loading="lazy" decoding="async"></picture><picture><source media="(max-width:700px)" srcset="/assets/visual-enrichment/case-maintenance-environments-mobile-dark.svg" width="320" height="515"><img class="diagram-dark" src="/assets/visual-enrichment/case-maintenance-environments-desktop-dark.svg" width="800" height="300" alt="GitHub Copilotはコードと変更影響、Microsoft 365 CopilotはOffice文書と過去背景、ChatGPT（本文のGPT）は人が渡す条件や調査結果から設計を検討した。固定的な役割分担や製品順位ではない。" loading="lazy" decoding="async"></picture><figcaption>今回の問いに届く情報から、AIを使い分ける</figcaption></figure>


## 自動復旧を増やす前に、止める条件と責務を決める

人間側で、正常系への影響を抑えること、安全側へ停止すること、発生頻度の低い異常に過大な改修工数を掛けないことを前提に置いた。GPTとの対話では、原因ごとの復旧処理を増やす案も比較したが、複雑化と将来の保守負担が残る。

そこで、復号できない値は利用せず、正常性を確認できない場合は後続処理へ進ませない方針とした。

利用者向けの基本的な復旧はアンインストール・再インストールへ共通化し、OSやWindowsユーザープロファイルなど、ソフトウェア単体で制御できない領域は責務外とした。

保存情報の重要度も区別し、UIの表示位置を暗号化パスワードと同じ扱いにはしなかった。

方針は人間が選び、上司レビューで承認を得た。その後、コードを参照できるGitHub Copilotで変更候補を探し、人間が実コードと運用条件から必要な変更へ絞った。

## AI間の受け渡しで、前提を確認し直す

検討結果をMicrosoft 365 CopilotでExcel仕様書へ集約すると、処理順序や呼出し関係の誤りが見つかった。コードと照合する中で、人間自身の現行仕様に対する理解も一部修正した。

Excelを一行ずつ直すだけでは、処理全体の関係を伝えるやり取りが増える。

そこでGitHub Copilotでコード上の情報を整理し、GPTで処理構造の図へ変換した。人間が実コードと照合した内容をMicrosoft 365 Copilotへ渡し、Excelへ反映した。

AI Aの出力をAI Bへ無条件で直結したわけではない。人間が確認し、必要に応じて修正し、次へ渡してよいかを決めた。これはレビューを最後に一度だけ置く方法ではなく、異なる情報をつなぐたびに前提を確認する工程だった。

回答が食い違った場合も、常に同じAIを優先しなかった。実装ならコードに近い情報、過去経緯なら背景資料、仕様の検討なら整理された条件を重視する。問いと参照情報の一致度で確認の起点を変え、採否は人間が決めた。

## 承認した仕様を、小さな変更単位で実装する

修正した仕様はサブ審議で承認を得た。

実装では全体像を共有してから、関数単位でGitHub Copilotの修正案を扱い、人間がレビューと単体テストを行った。既存の正常系を不用意に変えず、必要な異常系を追加する範囲へ限定した。

コード生成だけを切り出すのではなく、要件、コード上の事実、確認済みの仕様、承認、実装を接続した。AIが案を作る工程と、組織として確定・実行する工程の間には、人間の確認を残した。

## コード支援から、一連の保守業務へ適用範囲を広げた

今回の対応は、要件整理から仕様書作成、コード修正、単体テストまでを内製で進め、従来必要だった外部委託を不要にした。開発期間は、当初想定していた期間との比較で約7割短縮した。

これは既存の公開実績であり、各AIや各工程だけの効果を切り分けた値ではない。

重要だったのは製品数ではなく、コード調査、変更影響分析、仕様検討、過去背景の確認、実装支援まで情報をつなげたことである。

一つのAIだけなら、そのAIが参照できる範囲に支援も寄りやすい。異なる情報源を組み合わせることで、人間が判断責任を持ったまま、AIを使える保守業務の範囲を広げた。

## この事例から得たこと

AIの選択と回答の扱いは、製品への固定的な信頼順位では決められなかった。必要な情報に近い回答を確認の起点にし、人間がコード・仕様・背景を統合する構成が必要だった。

成果物を渡す工程にも意味がある。処理構造の図やExcelは出力形式にとどまらず、別のAIへ前提を伝え、人間が内容を確認する媒体になった。

ただし、今回の対象は変更範囲を限定できる完全化保守だった。広範なアーキテクチャ変更でも同じ進め方が成立するとは限らない。詳しい実装手順と成立条件は各章で扱う。

