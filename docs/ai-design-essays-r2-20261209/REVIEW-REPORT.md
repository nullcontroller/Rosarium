# r2 最終レビュー報告

## 対象版・境界

初回レビューSHAは01dda02a27905361ee0b3e8174656b496be5148e。最新origin/masterはd765d8edf446ced02e87335cd6931fc5c3bd493dで不変。r2専用branch codex/ai-design-essays-r2-20261209。初回worktreeのdocs/toc-audit.md未コミット差分と4326のサーバーを保全し、修正版は4327で配信。masterへの統合、Push、本番反映、公開済み記事の正式退役、Garden Notes、Analytics本番データ変更は行わない。

今回は存続記事1件の改訂候補をローカル通常ビルドにも反映し、3件の新稿はdraftのまま分離する。通常ビルド成功は本番公開を意味しない。ソースのstatus:publishedは既存記事の公開状態であり、今回の改訂版が本番反映済みという意味ではない。

## レビュー指摘への対応

| 指摘 | 対応 | 状態 |
| --- | --- | --- |
| R01 | 全177原稿の本文棚卸し、重点比較、第一論考を既存IDへ統合。第三は返済判断、第四は独立経路へ限定。全件判定と全文をZIPに用意 | 実装済み、統合/維持の妥当性は再レビュー待ち |
| R02 | 検証・案策定・横断影響・業務/システム責任・権限者の廃止/資源配分を区別。全廃止を経営会議へ上げない | 原稿反映済み |
| R03 | A20/40=0.5年=6か月、B40/10=4年。全量解消/一定/H>0等の前提、頻度・残存寿命・障害/安全・移行・機会費用・保留/廃止を説明 | 原稿・式・表反映、Fractionで独立検算済み |
| R04 | d765d8e差分、旧fixtureのSW/cache残存・保存保持、公開デプロイ成功・静的HTTPを照合。利用者なしは著者申告、Tailscale全面撤去を主張しない | 事実区分反映済み。本人の利用状況は確認待ち |
| R05 | 4記事、初稿/旧原稿の全文画面、未公開URL案内、維持記事、コンテンツ一覧をローカルに用意 | 環境準備。著者の実物評価は未実施・待ち |

独立セリーヌ再レビューは未実施。セルフ検証をその代替としない。提示されたR01〜R05以外の非提示のレビュー文言を推測で追加しない。

## 統廃合の結果

- 第一：新しいretire-work-before-aiを、既存rethink-work-before-aiへ統合する候補を実装。存続URLは `/essays/rethink-work-before-ai/`。H1は「AI導入の前に、廃止できる業務を探せ」。元公開日2026-10-03、IDと旧11アンカーを保全。
- 新第一初稿はdraftとして保存し、独立掲載を中止する案。公開済みRETIREDを新たに作らず、原稿の物理削除もしない。
- 第二、第三は独立維持。第四は独立維持しつつ一般概念の詳説を既存技術記事へ委ねる部分整理。
- 全件台帳：A172 / B1 / C2 / D0 / E2。Cは同じ統合の存続/初稿2原稿。Eは元からpublic:falseの旧管理入口2件であり、四論考の制作を止める承認待ちではない。
- 内容上の比較対象5本（旧ECRS＋新四本）を4本へ。Markdown管理ファイル177件は維持。現行公開原稿の正規URL集合・原稿ID集合を維持。Book14ページ、用語集、その他の原稿を変えない。

主張・概念・事例・図・結論・価値の比較、固有内容の移管/整理理由はeditorial-comparison.md。本文文字数/図数の同一条件での前後比較はvalidation.jsonに収録する。

## URL・保存・SEO・分析

既存公開URLを正本にしたため、本番旧URLの移行/廃止は不要。初稿の未公開URL `/essays/retire-work-before-ai/` はレビュー出力にだけ既存generateCompatibilityでHTTP200互換HTMLを生成し、6節の対応を確認する。301ではなくmeta refresh/location.replace/手動リンク方式である。本番のcompatibilityUrlsへ追加せず、通常ビルドに当該URLは出力しない。

既存ブックマークのcollection/id/urlと初回公開日を維持。旧記事の全11節に同一URLで到達できる。検索/フィードは存続記事の新タイトルと概要を候補として反映し、新規未公開三稿と保存初稿を公開検索/一覧/フィード/サイトマップへ加えない。過去のGA4/GSC実績は取得・削除・改変していない。名称が変わる候補でもURL/IDは同一なので、正式採用後はAnalyticsの表示用メタデータ更新を確認する。現在のAnalytics作業ツリーには別案件の変更があるため一切編集しない。

4326と4327、本番HTTPSは異なるオリジン。既存の保存値を読み出し/コピー/初期化しない。保存試験は隔離プロフィールの架空/公開記事データで行う。実利用者の保存状態を完全に確認したとは報告しない。

今回の通常buildはレビュー候補のため、本文改訂に合わせた一覧日付の検査を維持する。dx入口の日付だけ、表示している候補記事と整合させる案として更新。既存本文の公開日やGARDEN NOTESの正式イベントを変更していない。採用時の実公開日・正式履歴は別途処理する。

## 資材・品質

7図/28SVGを維持し、新規ライブラリ/共通UI/PWA処理を追加しない。移行rendererへ明示レコードを任意引数で渡せる最小変更のみ。既存のデフォルト挙動は同一、仮のレコードが既存の移行一覧へ混入しないこと、欠落アンカー/連鎖拒否を3テストで確認。267既存テストは削除・期待緩和せず、計270件。

型検査、全テスト、通常build、review build、内部リンク、SEO、用語/検索、ブックマーク、容量の既存検査を実施。実行結果は各logとvalidation.json/browser.json。初回の一覧日付不整合を検出し、検査を弱めず対象の一覧日付を整合。初稿・改訂版を混在させず対象SHAを固定して最終検証/ZIP作成する。

## ローカルレビュー

入口：http://localhost:4327/review-ai-design-essays-r2/

専用worktree：D:/99.CodexData/.codex/worktrees/rosarium-ai-design-essays-r2-20261209/Rosarium

```powershell
npm run build
node scripts/build-review.mjs
node docs/ai-design-essays-r2-20261209/prepare-review.mjs
$env:ROSARIUM_DRAFT_PREVIEW=(Get-Content scripts/review-targets.json -Raw | ConvertFrom-Json) -join ','
node node_modules/astro/bin/astro.mjs preview --background --host 127.0.0.1 --port 4327
```

停止は同じworktreeで `node node_modules/astro/bin/astro.mjs preview stop`、状態確認はstatus。初回4326/別案件4325のサーバーを停止しない。新規サーバーソフトやTailscale公開を導入しない。

## 残存する判断と未確認事項

著者の実物レビューとセリーヌ再レビュー、統合案の最終採否、実際の旧PWA利用環境の有無/判断理由の補足は待ち。E2件の非公開管理文書は別の正本/参照調査が必要。アクセス解析の過去データや外部被リンク実績は未取得であり、URL不変と識別子保全から影響を評価した。HTTP200案内のブラウザ遷移は301の検索エンジン効果を保証しない。実機スマートフォン、Safari/Firefox、スクリーンリーダー実機、フィールドCWVは未検証。一般の閲覧者に旧SW/cacheを自動解除できたとはしない。
