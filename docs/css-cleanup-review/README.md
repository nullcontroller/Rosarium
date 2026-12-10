# CSS棚卸し・安全な削減レビュー（2026-12-10）

基準HEAD: 821d8f3a66ba83db6b6ad047dc3fdfa8ddf2fe8c。レビュー枝: codex/css-cleanup-20261210。本番公開・masterマージは未実施。独立レビュー・著者承認待ち。

## 数量と計測範囲

src/stylesの外部CSS、public/diagrams/editorialのCSS、Astro内24スタイルブロックをPostCSSで解析。セレクタはカンマ区切りの各枝を数え、keyframesの百分率は除外。ファイル容量はUTF-8の非圧縮バイト数。SVG内部の描画指定、生成されるShiki/KaTeX/vendorのCSSはソース棚卸しと区別する。

| 比較 | CSSファイル | 埋込ブロック | ソース総容量 | セレクタ |
| --- | ---: | ---: | ---: | ---: |
| 既存HEAD | 7 | 24 | 125,696 | 1,273 |
| 作業開始時（未採用専用CSS案437バイト含む） | 8 | 24 | 126,133 | 1,277 |
| 整理後 | 7 | 24 | 111,443 | 1,112 |

既存HEADから14,253バイト（約11.3%）減。global.cssは79,010→64,757バイト、796→635セレクタ。新しいCSSファイルは採用しない。圧縮・難読化でソースを短縮していない。

生成された全CSS（Pagefind付属CSSも含む）は185,505→173,762バイト、10→9ファイル。これは未採用専用CSSを含む作業版との比較。主要Siteバンドルは102,334→90,906バイト、gzip参考値23,025→21,064バイト。既存100KiB/ファイル上限と全品質基準は不変。ソース容量・minify出力・gzipを混同しない。

| ファイル／埋込位置 | 前 bytes | 後 bytes | 後セレクタ |
| --- | ---: | ---: | ---: |
| src/components/ArchiveList.astro#style-1 | 2028 | 2028 | 22 |
| src/components/BookmarkPanel.astro#style-1 | 3421 | 3421 | 32 |
| src/components/Breadcrumbs.astro#style-1 | 606 | 606 | 6 |
| src/components/CareerPage.astro#style-1 | 831 | 831 | 9 |
| src/components/DesignArea.astro#style-1 | 114 | 114 | 1 |
| src/components/DesignStudiesGateway.astro#style-1 | 344 | 344 | 5 |
| src/components/DesignStudiesList.astro#style-1 | 75 | 75 | 3 |
| src/components/DiagramOperationGuide.astro#style-1 | 412 | 412 | 2 |
| src/components/GrowthEntry.astro#style-1 | 501 | 501 | 8 |
| src/components/ReferencePanel.astro#style-1 | 3156 | 3156 | 29 |
| src/components/ReferencePanel.astro#style-2 | 1637 | 1637 | 22 |
| src/components/RightSidebarControls.astro#style-1 | 1014 | 1014 | 8 |
| src/components/RightSidebarControls.astro#style-2 | 1119 | 1119 | 11 |
| src/components/SpecificationReviewFlow.astro#style-1 | 1243 | 1243 | 15 |
| src/layouts/Site.astro#style-1 | 34 | 34 | 1 |
| src/pages/ai.astro#style-1 | 204 | 204 | 3 |
| src/pages/cases.astro#style-1 | 195 | 195 | 3 |
| src/pages/garden-notes.astro#style-1 | 317 | 317 | 5 |
| src/pages/index.astro#style-1 | 3294 | 3294 | 31 |
| src/pages/retired.astro#style-1 | 650 | 650 | 6 |
| src/pages/retired.astro#style-2 | 59 | 59 | 1 |
| src/pages/sitemap.astro#style-1 | 1452 | 1452 | 26 |
| src/pages/tools/client-id.astro#style-1 | 755 | 755 | 11 |
| src/pages/[...id].astro#style-1 | 100 | 100 | 2 |
| src/styles/archive-colors.css | 3958 | 3958 | 15 |
| src/styles/case-diagrams.css | 10247 | 10247 | 110 |
| src/styles/global.css | 79010 | 64757 | 635 |
| src/styles/navigation-utilities.css | 2962 | 2962 | 22 |
| src/styles/reference-search.css | 3840 | 3840 | 48 |
| public/diagrams/editorial/figures.css | 992 | 992 | 12 |
| public/diagrams/editorial/visual-flows.css | 1126 | 1126 | 8 |

撤回: src/styles/asset-dx-captions.css（437バイト、4セレクタ）。Git未登録の提案資材であり、既存公開CSSの削除ではない。

## 削除・統合の根拠

旧Homeのhome-primary-panels/home-introduction、旧use-case/reading-directory、旧DXカテゴリ等、49の旧レイアウトクラス群に必須依存する165セレクタ枝を削除。全削除箇所と元宣言はremoval-ledger.jsonに保存。Markdown・コンポーネント・JS/TSのクラス生成と通常／レビュー生成HTMLを調査し、生成元がなく、必須の正の祖先・対象クラスが存在しないものだけを対象にした。not/is/where/hasを含む複雑な条件は自動削除しない。動的状態名前空間を対象外とし、ブラウザ操作との照合も実施した。単純な文字列不在だけで全体をpurgeしていない。

Light/Dark図の非表示、狭幅Book/旧テーマ目次の表示、狭幅sidebar内display:blockの3組は、隣接・同一宣言・同一条件を確認してセレクタを結合。宣言の位置や詳細度は変えていない。完全に同一のセレクタ・宣言・条件を持つルール重複は0組だった。

PWA固有のCSSは今回の対象に見つからない。update-*は更新履歴、site-last-updatedは日付表示であり、PWA残骸として削除していない。旧原稿・Bookの参照だけを根拠に共用diagram/Book/seriesスタイルを削除していない。

## 維持した定義と残る負債

Iconの動的クラス、検索結果・ライフサイクル・キーボード選択、ReferencePanelの開閉・幅・検索・リサイズ、Bookmark、SemanticBlock、InteractiveCaseDiagram、Astro/Shiki/KaTeX、a11y用hidden/focus/aria状態を維持。Light/DarkのOS設定と明示設定のトークン重複は異なる条件のfallbackであり維持した。既存var(--muted)と本文相対サイズを再利用し、新規テーマ体系は追加していない。

theme-toc/content-history/related-case-list等は不使用候補であっても過去の責務・執筆規約との関係を断定できないため保留。Pagefind既定UI調整や旧search-controlsも追加調査候補として残す。候補一覧はinventory.json。複数時期のレスポンシブ上書きには整理余地があるが、条件の包含・詳細度・後勝ちが関係するため、同じ見た目という推測だけで移動・統合していない。全未使用CSSを除去できたとの主張はしない。

埋込24ブロックはそれぞれのコンポーネント／ページにスコープがあり維持。case-diagrams・reference-search・archive-colors・navigation-utilitiesとpublicの図解CSSは、既存の責務と読み込み条件を維持する。今回の容量対策としての新規分割は不要。

## 図表キャプション

figureとfigcaptionを保持し、figcaption.figure-caption内にfigure-title（中央・本文相当・strong600）とfigure-note（先頭※・本文の0.875倍・左揃え・var(--muted)）を置く。既存の無指定キャプションへ一括適用しないopt-in仕様。全7図の番号・ARIA ID・画像拡大リンク・alt・画像の原本ハッシュを保全。専用クラスとSiteの条件付きCSS読み込みを撤回した。共通仕様はAuthoring Guideに記録。

図の順序は本文の掲載順の図1〜図7。図3/4は現金管理・購入計画、図5は個別資産。画像自体は全7枚SHA-256一致。既存の数値の不整合に関する注意書きと、人間の判断ミスに備える設計目的・必要十分な機能と保守性の説明は維持した。

## 検証と比較の限界

npm run check: 0 errors/0 warnings（既存9 hints）、npm test: 275/275。通常ビルドとレビュービルド成功。内部リンク、検索、分類、SEO、アクセシビリティ、容量、PWA撤去状態、公開日/ID保全は既存ビルド検査で確認。容量やテストの基準変更なし。

通常Edgeの実描画で22ページ×4幅（1920/1440/1024/390）×Light/Dark=176条件。全5カテゴリ、Home、Garden Notes、Book、連載、Career、案内、参照、事例、旧記事、退役記事を含む。全可視要素の位置・寸法・色・文字・余白等を照合し差分0、横スクロール0、pageerror0。クラス名の意図的な変更は比較から除外。最初の非同期検索完了・hover遷移時刻による4状態の差は初回記録へ残し、待機とポインタ位置を揃えたruntime再検証結果を併記。比較はCSS整理前の未コミット下部キャプション案を基準とし、タイトルを上から下へ移動した承認済み変更とCSS整理を分離している。

検索（旧・退役記事チェック、ソート、キー操作）、補助パネルの開閉・用語検索も操作。全7図は1440/390/320幅×Light/Dark×5章=30条件で、画像→タイトル→注記・相対文字サイズ・整列・拡大リンクを確認。Chromeの既存HTTPS経路でも確認。画面幅のエミュレーションであり、実物スマートフォンや実スクリーンリーダー音声による確認ではない。解析送信は最初の遷移前に遮断した。全ページ・全状態・全ピクセルの同一性を保証するものではない。

スクリーンショットのbefore/afterは同じ幅・テーマ。全画面記録は作業用review-artifacts/css-cleanupに保存し、このフォルダには代表画面を収録した。遅延画像はキャプション専用検証でスクロール・decodeして確認した。

## ステージング・保護

- localhost: http://localhost:4333/
- スマートフォン既存経路: https://nullcontroller.tail8bbb3b.ts.net:8469/
- Book: /cases/asset-management-app-a-architecture/
- 223ページ中215ページの本文は一切置換せず、共通Site CSS参照だけを変更したことを機械照合。Book8ページのみ新しいHTMLを反映。
- 公開検索145件のルート集合のみから索引を再生成し、レビュー下書きを混入させていない。
- ステージングの旧ハッシュ資材は他レビューとキャッシュを保護するため保持し、ソースCSSの棚卸しとは区別する。ホスティング・Tailscale・保存データ設定は変更なし。他案件のGARDEN NOTES・進行中原稿を保全。
- docs/toc-audit.mdの既存未コミット差分は保全し、このコミットには含めない。
- 本番未反映。独立レビューと著者承認が必要。
