---
title: "06. AIを内蔵せずに活用する"
summary: "Markdownを介して外部AIの分析を活用し、計算と考察を分離することで保守範囲を限定したアーキテクチャ上の判断を説明する。"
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
order: 6
---

<span id="分析機能をどこまで自分で維持するか" aria-hidden="true"></span>
<span id="計算と考察を異なる責務として扱う" aria-hidden="true"></span>
<span id="markdownにも出力仕様と品質が必要になる" aria-hidden="true"></span>
<span id="人を最後に押印する係にしない" aria-hidden="true"></span>
<span id="開発管理を委任する目的" aria-hidden="true"></span>
<span id="人間chatgptcodexの責任分界" aria-hidden="true"></span>
<span id="人間の判断がボトルネックになる構造" aria-hidden="true"></span>
<span id="実利用を起点とする短い改善サイクル" aria-hidden="true"></span>
## 分析能力を使うために、内蔵する必要はない

資産情報を見ながらAIと考察できれば便利です。ただし、そのために生成AIの分析機能をシステムへ直接実装する必要があるかは、別に考えました。

内蔵すれば、API・認証情報・利用料金の管理、モデル変更への追従、プロンプトと出力品質の評価、障害への対応も自分で維持することになります。必要な管理機能に集中するという前章の方針から、私は生成AIを直接内蔵せず、外部AIを活用する構造を選びました。

資産、収支、保有方針、投資計画、長期予測、整合性検証結果は、Markdownレポートとして出力します。必要な情報を構造化して渡せるため、AIと検討するたびに管理情報を集め直す準備を減らせます。レポートは、内容と共有範囲を確認したうえで外部AIへ手動で渡します。

<figure class="diagram diagram-static" aria-labelledby="figure-6-title" aria-describedby="figure-6-caption">
  <a href="/assets/personal-asset-dx/06-markdown-report.jpg" aria-label="外部AIへ提供するMarkdownレポートを拡大表示"><img src="/assets/personal-asset-dx/06-markdown-report.jpg" alt="外部AIへ提供するMarkdownレポート。説明用の再現画像で、数値は架空" width="1280" height="721" loading="lazy" decoding="async" /></a>
  <figcaption class="figure-caption">
    <p id="figure-6-title" class="figure-title"><strong>図6　外部AIへの情報提供に用いるMarkdownレポート</strong></p>
    <p id="figure-6-caption" class="figure-note">※ 左はMarkdownの記述例、右は説明用の表示例で、実装済みプレビューではありません。外部AIへは手動で渡します。説明用の再現画像で、掲載用の架空データを使用しています。</p>
  </figcaption>
</figure>

## 計算と考察を分け、変更の影響を限定する

<figure class="diagram diagram-static" aria-labelledby="figure-7-title" aria-describedby="figure-7-caption">
  <a href="/assets/personal-asset-dx/07-ai-responsibilities.jpg" aria-label="資産管理システムと外部AIと人間の責務分離を拡大表示"><img src="/assets/personal-asset-dx/07-ai-responsibilities.jpg" alt="資産管理システムと外部AIと人間の責務分離。説明用の再現画像で、数値は架空" width="1280" height="721" loading="lazy" decoding="async" /></a>
  <figcaption class="figure-caption">
    <p id="figure-7-title" class="figure-title"><strong>図7　システム・外部AI・人間の責務分離</strong></p>
    <p id="figure-7-caption" class="figure-note">※ 計算・保存、外部AIの考察、人の最終判断を分ける構成。矢印には手動の受け渡しを含みます。説明用の再現画像で、掲載用の架空データを使用しています。</p>
  </figcaption>
</figure>

資産管理システムは、情報取得、管理、計算、予測、判断材料の提示を担います。Markdownは、結果と前提を外部へ渡す表現です。外部AIには分析・考察・提案を求め、人間は根拠を評価して判断と決断を行います。

この関心の分離によって、決定論的な計算を生成AIの応答に依存させず、モデルの変更を計算機能の変更へ直結させない構造にしました。特定モデルのAPIを直接組み込む代わりに、テキストの受け渡しを境界とする疎結合です。利用するAIも、目的に応じて選べます。

## 出力の根拠を、分析へ引き渡す

レポートは、保存ファイルを単純に連結するのではなく、一貫したデータの世代から、画面と共通する計算結果を組み立てます。実績と予定、価格の取得状態、欠損や警告も含め、分析の前提を確かめられるようにしました。

外部AIに渡す情報は必要な範囲に絞り、共有先の利用条件を確認します。AIの提案もそのまま採用せず、使われた条件と根拠を評価します。人間が判断過程に関わるHuman-in-the-Loopを、最後の承認だけではなく、提案を見直し決断する役割として置いています。

AIを活用することと、AIの実装を自分のシステムで抱えることは同じではありません。分析能力を使いながら、システム内で維持する責務を限定することが、この方式を選んだ理由です。
