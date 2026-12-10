---
title: "05. AIを内蔵しないという設計判断"
summary: "決定論的な管理・計算と生成AIの分析を分け、Markdownを手動で外部AIへ渡す連携方式を説明する。"
layer: "publication"
kind: "case"
section: "cases"
case_context: "personal"
case_specialty: "業務再設計・要求分析・システムアーキテクチャ"
status: "published"
public: true
lifecycle: "active"
published_at: "2026-11-28"
last_updated: "2026-12-10"
entry_points: ["ai"]
tags: ["個人開発", "DX", "IT戦略・企画", "業務再設計", "ECRS", "システム方式設計", "運用設計"]
series: "asset-management-app-a-architecture"
series_title: "個人資産管理DX ― Excel管理からAI連携型システムへ"
order: 5
---


## 分析機能を、どこまで自分で維持するか

資産情報を見ながらAIと考察できれば便利です。しかし、専用システムの中へ生成AIによる分析やコメント生成を実装することが、そのまま最善の選択とは限りません。

直接内蔵する場合には、APIと認証情報、利用料金、モデルや提供条件の変更、プロンプト、出力品質の継続的な評価、障害時の対応が新たな責務になります。個人運営で追加の保守を引き受ける価値を検討し、本システムでは生成AIの分析機能を直接内蔵しませんでした。

代わりに、資産、収支、保有方針、投資計画、長期予測、整合性検証結果をMarkdownにまとめて出力します。著者が内容と共有範囲を確認し、必要なときに外部AIへ手動で渡す方式です。レポートの生成と、外部AIへの送信を分けています。

<figure class="diagram diagram-static" aria-labelledby="figure-6-title" aria-describedby="figure-6-caption">
  <p id="figure-6-title"><strong>図6　外部AIへの情報提供に用いるMarkdownレポート</strong></p>
  <a href="/assets/personal-asset-dx/06-markdown-report.jpg" aria-label="外部AIへ提供するMarkdownレポートを拡大表示"><img src="/assets/personal-asset-dx/06-markdown-report.jpg" alt="外部AIへ提供するMarkdownレポート。説明用の再現画像で、数値は架空" width="1280" height="721" loading="lazy" decoding="async" /></a>
  <figcaption id="figure-6-caption">資産・現金・配分・計画の情報を、外部AIが参照できるMarkdownに構造化して渡す考え方を示す。左側は記述例、右側は内容を視覚的に整理した説明用イメージであり、実装済みプレビューではない。実際の連携では人が共有範囲を確認し、必要な情報を手動で渡す。 説明用の再現画像。掲載用の架空データを使用しており、実際の画面・資産状況・計算結果とは異なります。</figcaption>
</figure>

図6の左側はMarkdownの記述例、右側は内容を視覚的に整理した説明用イメージです。右側のようなプレビュー機能が実装されていることを示してはいません。画像内の資金額や分析例も、計算精度や投資判断の妥当性の根拠には用いません。

## 計算と考察を、異なる責務として扱う

<figure class="diagram diagram-static" aria-labelledby="figure-7-title" aria-describedby="figure-7-caption">
  <p id="figure-7-title"><strong>図7　システム・外部AI・人間の責務分離</strong></p>
  <a href="/assets/personal-asset-dx/07-ai-responsibilities.jpg" aria-label="資産管理システムと外部AIと人間の責務分離を拡大表示"><img src="/assets/personal-asset-dx/07-ai-responsibilities.jpg" alt="資産管理システムと外部AIと人間の責務分離。説明用の再現画像で、数値は架空" width="1280" height="721" loading="lazy" decoding="async" /></a>
  <figcaption id="figure-7-caption">取得・保存・計算・整合性検証を行うシステムから、Markdownを介して外部AIへ分析材料を渡し、人が根拠を確認して判断する流れを示す。計算結果とAIの考察を区別し、生成AIを直接組み込む保守責務を限定した点に着目してほしい。矢印には手動の受け渡しを含み、自動API連携を意味しない。 説明用の再現画像。掲載用の架空データを使用しており、実際の画面・資産状況・計算結果とは異なります。</figcaption>
</figure>

資産管理システムは、取得・保存・計算・設定条件との比較・整合性検証を担います。Markdownは、それらの結果と前提を外部へ渡すための表現です。外部AIには、論点の整理、条件の検討、別の見方の提示を求め、人が根拠と妥当性を確認して最終判断を行います。

この関心の分離によって、価格計算の正しさを生成AIの応答に依存させず、AIのモデル変更を計算機能の変更へ直結させないようにしました。特定モデルのAPI呼び出しを組み込まず、テキストの出力境界を置く点で疎結合にしています。ただし、外部AIごとの入力制限や解釈の違いは残るため、どのサービスでも同じ分析になる保証はありません。

図7の矢印は情報の受け渡しを示し、自動API連携を示すものではありません。図中の「AIへの直接依存を回避」は生成AIの直接組込みを避ける意味で、価格取得元や外部ツールへの依存までなくなる意味ではありません。

## Markdownにも、出力仕様と品質が必要になる

単に保存ファイルをすべて連結するのではなく、一貫したデータの世代から分析用の項目を組み立て、表示用と共通する計算結果を出力します。実績と予定、価格の取得状態、欠損や警告を含め、分析する側が前提を確かめられるようにしています。

レポート生成では、元データの整合性と出力対象を検査します。それでも、入力されていない取引や古い前提を、出力機能が自動的に正すわけではありません。見やすいレポートが出たことと、すべての内容が正しいことを区別します。

外部AIへ渡す前には、実際の資産情報や個人情報の必要性、共有先の利用条件、保存や学習に関する扱いを確認します。システムの検査だけで秘密情報の除去が保証されるとは考えず、必要な範囲に絞って人が判断します。公開用の再現画像と、通常運用で出力する個人用レポートは別物です。

## 人を、最後に押印する係にしない

AIの提案は、入力の不足や誤読、古い情報、目的とのずれを含む可能性があります。人が結果だけを承認するのではなく、使われた条件と根拠を確認し、自分の要求と照らし合わせます。Human-in-the-Loopを、最終確認の形式ではなく、判断を見直せる手順として置いています。

AIを内蔵しないことで管理責任がなくなるわけではありません。出力仕様、情報の機密性、分析結果の検証は残ります。追加のシステム保守を限定しながら、その責任をどこで担うかを明確にする設計です。

人とAIの役割を明確にする観点は、[NIST AI RMF 1.0のAppendix C](https://airc.nist.gov/airmf-resources/airmf/appendices/app-c-ai-risk-management-and-human-ai-interaction/)にもあります。同資料が本システムの方式を推奨したり、運用の安全性を認証したりするものではありません。ここでの手動連携と受入の境界は、個人の目的に合わせた設計判断です。

<span id="開発管理を委任する目的" aria-hidden="true"></span>
<span id="人間chatgptcodexの責任分界" aria-hidden="true"></span>
<span id="人間の判断がボトルネックになる構造" aria-hidden="true"></span>
<span id="実利用を起点とする短い改善サイクル" aria-hidden="true"></span>

旧版でこのページに置いていた開発管理と実利用からの改善サイクルは、[第6章「品質保証と継続運用」](/cases/asset-management-app-a-architecture/backup-and-recovery/#aiによる開発でも受入条件を変えない)へ集約しました。
