# 仮想設計事例の復元レビュー（2026-12-13）

## 状態・範囲

制作完了・セリーヌ独立レビュー待ち。本番未反映。作業ブランチ `codex/restore-design-studies-20261213`、本番基準 `f0336535838f10fb3b37156e0c3ef4bc83934dfc`。既存の第2作業ツリーを使用し、作業ツリーは増設していません。

削除コミット `4ccaf28e1b419d14363c11f91837285547154683` の全体Revertは行っていません。同コミットで削除された93ソースのうち、著者が復元を承認した7ソースだけを戻し、残る86ソースの非配信検証を維持しました。管理対象は77→84ソース。今回の追加はBook表紙1ページ・個別事例6ページです。

## 履歴調査と正本

全参照のコンテンツ履歴197パスを棚卸しし、最新内容の候補14パスに加え、過去の差分に「仮想設計」「ケーススタディ」「架空の」を含む25パス、旧cases配下、改名・移動履歴を確認しました。Gitのrename記録に対象原稿の別名移動はありません。各ファイルの本文・概要と公開状態から判定し、独立した既公開仮想設計は6件と表紙1件でした。説明用の仮定を含む論考を新規事例とみなしていません。

正本ツリーは削除直前の `9fa597b0dc8f9b213fe629e12c5ec2ec49f25977`。六事例は初稿 `b8b48e72`（11月23日）、公開 `4201dac0`（11月25日）、不採用の図表拡張 `4dfc6e5f`、それを取り消した `3cf60d92` を区別しました。不採用拡張は復元していません。表紙の最新変更コミットは下記一覧と保全検証JSONに記載しています。公開済みメタデータと公開コミット、取り消し履歴に基づく復元であり、新規執筆ではありません。

## 全復元原稿

|正式タイトル|既存ID|最新内容のコミット|初回作成|初回公開|旧最終更新|
|---|---|---|---|---|---|
|実務から広げるシステム設計ケーススタディ|`cases/design-studies`|`b6e47854`|2026-11-25|2026-11-25|2026-11-27|
|問い合わせ履歴から自動化対象と業務要件を決める|`cases/design-studies/inquiry-analysis`|`3cf60d92`|2026-11-23|2026-11-25|2026-11-25|
|RAGメタデータを大量登録するバッチ処理の設計|`cases/design-studies/metadata-batch`|`3cf60d92`|2026-11-23|2026-11-25|2026-11-25|
|RAGシステムの品質をどうテストするか|`cases/design-studies/qualification-testing`|`3cf60d92`|2026-11-23|2026-11-25|2026-11-25|
|文書から節へ構造を変えるRAGデータ移行の設計|`cases/design-studies/data-migration`|`3cf60d92`|2026-11-23|2026-11-25|2026-11-25|
|顧客向けRAGの情報境界を取得段階で設計する|`cases/design-studies/rag-security`|`3cf60d92`|2026-11-23|2026-11-25|2026-11-25|
|文書改訂に伴うRAGの更新・承認設計|`cases/design-studies/document-lifecycle`|`3cf60d92`|2026-11-23|2026-11-25|2026-11-27|

本文は7/7で正本と完全一致（SHA-256比較）。タイトル・概要・既存の全メタデータは、`publication_format` のarticle→book以外保持。互換性用の追加は `created_at`・`series`・`series_title`・`order` の4項目です。作成日は既承認方針に従うGit初登場日であり、公開日からの推定ではありません。各本文ハッシュ・全ファイルハッシュと根拠コミットは `preservation.json` にあります。既存77原稿は変更していません。

## 復元対象外の全候補

|タイトル|パス|対象外理由|
|---|---|---|
|生成AIセキュリティと脅威モデリング|`src/content/architecture/security-threat-modeling.md`|一般的な技術解説。仮想設計事例への参照又は架空例の記述であり、独立した設計事例ではない。削除状態を維持。|
|06. 金融計算と業務データの整合性|`src/content/cases/asset-management-app-a-architecture/financial-consistency.md`|削除済み又は旧版の論考・事例。説明用の仮定や一般論を含むが、独立した仮想設計事例ではない。復元しない。|
|生成AI / RAGによる顧客サポートDX|`src/content/cases/customer-support-ai-dx.md`|現行公開記事。実務・個人開発又は論考本文中の説明例であり、今回復元する独立した仮想設計事例ではない。内容を変更しない。|
|01. 顧客サポートの課題と設計範囲|`src/content/cases/customer-support-ai-dx/executive-summary.md`|現行公開記事。実務・個人開発又は論考本文中の説明例であり、今回復元する独立した仮想設計事例ではない。内容を変更しない。|
|09. 何が変わったのか|`src/content/cases/customer-support-ai-dx/outcomes-and-evidence.md`|削除済み又は旧版の論考・事例。説明用の仮定や一般論を含むが、独立した仮想設計事例ではない。復元しない。|
|AI時代のIT投資戦略 ― 企業が蓄積すべきは技術ではなく判断力である|`src/content/essays/ai-investment-and-organizational-judgment.md`|旧論考の説明用仮想例。現行IT投資戦略Bookへ統合済みで、独立した仮想設計事例ではない。旧論考を復活させない。|
|03. 現業から業務を構造的に理解する|`src/content/essays/ai-investment-strategy/business-analysis.md`|現行公開記事。実務・個人開発又は論考本文中の説明例であり、今回復元する独立した仮想設計事例ではない。内容を変更しない。|
|05. 人間・AI・システムの役割と責任|`src/content/essays/ai-investment-strategy/delegation-and-responsibility.md`|現行公開記事。実務・個人開発又は論考本文中の説明例であり、今回復元する独立した仮想設計事例ではない。内容を変更しない。|
|07. 小さく検証し、業務成果を評価する|`src/content/essays/ai-investment-strategy/validation-and-outcomes.md`|現行公開記事。実務・個人開発又は論考本文中の説明例であり、今回復元する独立した仮想設計事例ではない。内容を変更しない。|
|AI時代の業務改革 ― 現業担当者からストラテジストへ|`src/content/essays/ai-operational-reform-and-strategist.md`|旧論考の説明用仮想例。現行IT投資戦略Bookへ統合済みで、独立した仮想設計事例ではない。旧論考を復活させない。|
|AI時代の技術的負債 ― 作ることは容易になっても、維持する責任は消えない|`src/content/essays/ai-software-value-lifecycle.md`|削除済み又は旧版の論考・事例。説明用の仮定や一般論を含むが、独立した仮想設計事例ではない。復元しない。|
|AIで作ったものを、誰が維持するのか|`src/content/essays/ai-technical-debt-and-maintenance.md`|削除済み又は旧版の論考・事例。説明用の仮定や一般論を含むが、独立した仮想設計事例ではない。復元しない。|
|AI時代の品質保証 ― 人間とAIによる協働レビューの設計|`src/content/essays/human-ai-collaborative-review.md`|削除済み又は旧版の論考・事例。説明用の仮定や一般論を含むが、独立した仮想設計事例ではない。復元しない。|
|AI化する前に、業務そのものを疑う|`src/content/essays/rethink-work-before-ai.md`|現行公開記事。実務・個人開発又は論考本文中の説明例であり、今回復元する独立した仮想設計事例ではない。内容を変更しない。|
|初稿保存：AI導入の前に、廃止できる業務を探せ|`src/content/essays/retire-work-before-ai.md`|削除済み又は旧版の論考・事例。説明用の仮定や一般論を含むが、独立した仮想設計事例ではない。復元しない。|
|機能を廃止するという設計 ― ソフトウェアの引き算|`src/content/essays/software-feature-retirement.md`|削除済み又は旧版の論考・事例。説明用の仮定や一般論を含むが、独立した仮想設計事例ではない。復元しない。|
|ハルシネーションの発生原理|`src/content/foundations/hallucination-mechanisms.md`|一般的な技術解説。仮想設計事例への参照又は架空例の記述であり、独立した設計事例ではない。削除状態を維持。|
|AIがコードを読めても、違和感に気づくには技術力がいる|`src/content/software-engineering/engineering-judgment-in-ai-code-review.md`|削除済み又は旧版の論考・事例。説明用の仮定や一般論を含むが、独立した仮想設計事例ではない。復元しない。|
|生成AIへの開発管理の委任 ― 資産管理Webアプリのアジャイル開発|`src/content/cases/ai-development-management.md`|実際の個人開発経験。資産管理DX Bookへ統合済みの旧記事。仮想設計ではない。|
|理解できないシステムは、コストである|`src/content/cases/understanding-systems-as-capability.md`|実際の保守経験を述べた旧論考。現行レガシーシステム理解Bookへ統合済み。|
|生成AIへの指示の考察（調査各章へ統合）|`src/content/cases/ai-technical-investigation/investigation-principles.md`|実務調査の各章への統合案内。独立した仮想設計事例ではない。|

## 資産と現行方式への適応

- `src/data/design-study-diagrams.ts`：原本とファイル内容一致。図解6点（バッチ処理、処理状態、移行データ、移行工程、情報境界、改訂・承認）。ノード42項目、接続元・先、既存ラベル、説明、論理構造を保持。原本にある空ラベルへ推測で意味を追記していません。
- `src/data/design-studies.mjs`：既存の6事例・設計領域情報を復元。入口を旧実務Book内アンカーから元URLの共通Book表紙へ変更し、同一IDの復元例外・正本コミットを明示。
- 共通 `InteractiveCaseDiagram.astro` に復元図解の読込みを追加。現行の配色・SVG・レスポンシブ配置・クリック／キーボード操作を再利用。旧専用List／Gateway、旧CSS、旧描画処理は戻していません。
- 原稿から参照される外部SVG・PNG等の静的画像は0点。必要な視覚資産は上記の生成SVG図解6点で、旧画像を一括復活させていません。
- 開発事例を「実務事例」「仮想設計事例」に分離。表紙・全章・カード・検索の表示属性を仮想設計に統一。実務経験を起点とする仮想検討との原文注記を維持。元の実務記事本文は変更なし。
- 章順は旧6事例の順序。共通Bookの表紙だけに全6章、各章は当該章目次・前後／表紙への導線を使用。
- ID保護は全体を無効化せず、元の7IDの著者承認復元だけ例外化。別の削除IDは引き続き再利用不可。新規テストで7原稿の全文と図解モデルを固定比較。
- 既存テストの77→84、AI+DX36→43、削除93のうち復元7を除く86、一覧の区分内ソート、型名の変更を今回の承認範囲に限定して更新。既存77記事の一致検証はそのまま維持。
- 依存関係、ブランド、共通CSS、ロゴ、グローバルナビ、検索処理、GA4処理、Service Workerは変更なし。既に承認済みの最小アイコンManifestも変更していません。

## ステージングと検証

入口：https://nullcontroller.tail8bbb3b.ts.net:8469/cases/

表紙：https://nullcontroller.tail8bbb3b.ts.net:8469/cases/design-studies/

全章：同表紙の全6章リンク、又は上記IDをそのままステージングURLへ連結。既存URLを維持し、新規リダイレクトなし。localhost確認先は http://127.0.0.1:4333/cases/design-studies/ 。ステージングは従来の非公開ネットワーク内です。閲覧できないレビュー担当者には下記ZIPを渡してください。

- 型検査・静的検証：成功、型エラー0。既存ヒント30は未変更。
- 自動テスト：267件成功／失敗0（今回3件追加）。
- 本番用ビルド：成功、94生成ページ＋互換ページ等を含む104 HTML、内部リンク／資産5,101件成功。
- アクセシビリティ、公開制御、SEO、canonical、robots、XMLサイトマップ、HTMLサイトマップ、日付、Book、既存機能、性能予算：既存の検証に合格。XMLサイトマップ92 URL。
- ブラウザ表示：PC1440px・スマートフォン390px × Light/Dark。開発事例・復元7ページ・HTMLサイトマップ＝36画面を保存。変更前の開発事例4画面も保存。
- 図解：全6点×4条件＝24表示を実レンダリングし、42項目×4＝168回のクリック選択、24表示でEnter/Spaceを確認。説明切替、選択表示、接続線と矢印、色、黒塗りや欠落がないことを確認。24図解画面とPC／スマートフォンの比較一覧を添付。
- 幅320・360・430pxでも開発事例と全7ページを検証し、全体の横はみ出しなし。実機操作ではなくデスクトップブラウザのビューポート検証です。
- サイト内検索：「仮想設計」で全7URLが取得できることを4条件で確認。Pagefindは通常ビルドの公開インデックスをステージングへ複製する既存方式。
- ブラウザのJavaScript例外0、同一サイトHTTPエラー0。自動検証のGA4送信0（実アクセス解析を汚染しないよう遮断）。

## AnalyticsとGoogle登録

本番用生成HTMLの既存GA4ローダー・page_view・article_slug・content_type=case・content_domain=case・primary_categoryを検証済み。全復元URLは既存の共通計測に含まれます。ステージングは既存規則でGA4を出力しません。GA4への実受信は本番未反映のため未確認です。

`D:/50.GitHub/51.Rosarium-Analytics/content-catalog.json` に復元7URLは未登録。別リポジトリは変更していません。承認後は既存 `build-content-catalog.mjs <公開ビルドdir>` で台帳へ7ルートを追加する変更が必要です。復元URL・正式タイトル・article分類の必要差分をレビュー資料へ記載。現行の他ルートを無断再分類しません。

Google Search Consoleへの送信・Googleによる再登録は未実施／未確認。サイト側のindex可能な生成物とGoogle実登録を区別します。

## Garden Notes

11月25日の公開記録と11月27日の改訂記録は、日付・文言を変えずに復元URLの参照だけ回復。新しい正式な再公開記録は本番未公開のためまだ追加していません。公開承認後、実際の公開日に次の案を同日の既存記録へ一括反映します。

> 実務経験を起点とした仮想設計事例を再公開
>
> 実務経験を起点に、異なる業務要件や制約を検討した仮想設計事例6件と、入口となるBook表紙1ページを再公開しました。開発事例内で実務事例と区分し、要求分析、バッチ処理、品質保証、移行、情報境界、運用・保守の設計判断を確認できるようにしました。

## 受け渡し・未確認

非公開の作業資料：`private-work/Rosarium-Renewal-20261213/design-studies/`（制作工房内）。`REVIEW.md`、`preservation.json`、原本 `originals/`、最終全文 `manuscripts/`、`adaptation.diff`、`source-history.txt`、調査対象・対象外JSON、全ログ、`browser-results.json`、`screenshots/` を一式にしたZIPを著者経由でセリーヌへ渡します。GitHubのレビュー用ブランチからソースも比較できます。スクリーンショットと私的資料は公開サイトには含めません。

セリーヌ独立レビュー、著者の最終公開承認、本番反映・本番受信・Google再登録・Analytics別リポジトリ台帳更新は未実施です。Codexの検証を独立レビューの代替とはしていません。本番masterへのPush／マージは行いません。
