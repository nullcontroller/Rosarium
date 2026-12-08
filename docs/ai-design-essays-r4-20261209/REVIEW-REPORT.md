# 第三論考 r4 レビュー報告書

基準SHA: 354faeaafe9b6376cfe5357b912564b35241178c
ブランチ: codex/ai-design-essays-r4-20261209
対象: src/content/essays/ai-technical-debt-and-maintenance.md
新タイトル: AIで作ったものを、誰が維持するのか

## 変更と理由
「作った後に維持する仕事は残る。AIを理解・整理・修正・廃止にも使う」の一つの主張へ再編集。4節、約1,660字、図1点。元本/利息、回収期間のA/B例、経済評価、網羅的な負債管理を本文から外した。事実の訂正ではなく、中心命題を絞る編集。旧説明はr3のGitコミットで全文を保全する。既存BookにはTCO/NPVがあり、別の新規専門記事や数値例の再配置は追加しない。

Rosariumの例は、変更後にリンク・検索・図解・保存データを確認するという、既存ソースと過去検証記録で確認できる維持作業に限定。架空の料金計算の三重複製は実務実績ではない。同じ規則を共有する場合だけ共通化を検討し、異なる要求の無条件共通化、全テストが一つになるという誤解を避ける。

## 既存記事の全文比較
比較原稿: src/content/essays/it-strategy-and-not-building.md
同原稿の本文全体（資産管理の具体例、開発/保守能力、価値と総費用、内製/既製品/作らない、保守余力、移行廃止、アーキテクト、採否判断）を確認。
既存記事の問いは「どの範囲を自分で作り、維持責任を引き受けるか」。r4の問いは「すでに動いているものを、どう理解し整理するか」。前者は採用の範囲と代替手段、後者は重複処理を見つけて変更負担を減らす活動を中心とする。
共通する維持責任は導入と結びに必要な範囲だけ。投資効率/能力定義/内製比較表/資産管理の説明を再掲しない。既存記事へ明示リンクし、r4は独立維持する案。短い新稿を追加するための独立ではなく、同じ計算を三か所で直すという具体的な維持作業を扱う。

他三稿は第一・第四のファイル内容を保持。第二は第三へのリンクラベルのみ「技術的負債の返済」から「作った後の維持・整理」へ整合させる。本文の主張・他図・公開状態は変更しない。

## 図解
maintenance-duplication のwide/narrow×Light/Darkの4SVGを新規作成。同じ計算規則が三画面へ複製された構造と、三画面が共通の計算処理を呼ぶ構造を比較。三か所/一か所は説明用構造の定義数であり、実測工数/性能ではない。共通化後も全呼出元の検証が必要。旧図解は他参照と原本保全のため削除しない。新しいライブラリなし。

## 非公開初稿の整理
src/content/essays/retire-work-before-ai.md はr2で既存rethink-work-before-aiへ統合する案となった、公開日を持たない非公開初稿。通常公開/検索/サイトマップ/公開ブックマークから除外されていた。Gitの基準SHAとblobをcleanup.jsonへ記録し、原稿を作業中のコンテンツから除去。本文全文はGitで復元可能。
主分類の不要登録1件も除去。残す未公開3稿の検査を維持し、不要初稿が復活していないという検査を追加。件数の減少177→176は仕様変更による。既存の公開記事削除・URL移行は行わない。過去レビュー資料は歴史的記録として保持する。

## 出典確認
SEI: Robert Nord, The Future of Managing Technical Debt, 2016-08-29
https://www.sei.cmu.edu/blog/the-future-of-managing-technical-debt/
2026-12-09に公開本文のworking definition、通常の欠陥や新機能との区別、将来変更費用、成果物の範囲を再確認。AIの効果や工数削減を証明する資料として引用しない。本文は日本語の要旨と出典リンクで、原文転載はしない。

## 保全と検証
ID/URL、既存分類、draft/public:false、初回公開日なしを維持。旧レビューの見出しアンカーは関連する節に保持するが、削減した返済説明が同内容で移管されたとは主張しない。旧経済評価のアンカーは整理を考える節への互換到達先。元の全文はGit参照。
型検査、270テスト、通常/レビュービルド、SEO/リンク/容量/検索/用語集/ブックマーク/PWA非復活の既存検査を行う。結果は同ディレクトリの各ログとvalidation.json/browser.json。実画面はEdgeの1440/390/320×Light/Dark。エミュレーションと実機は区別する。
公開・masterマージ・Analytics本番台帳変更は行わない。ZIP再作成なし。独立原稿レビューと著者最終確認は待ち。

## ローカルレビュー
入口: http://localhost:4331/review-ai-design-essays-r4/
第三論考: http://localhost:4331/essays/ai-technical-debt-and-maintenance/

```powershell
npm run build
node scripts/build-review.mjs
node docs/ai-design-essays-r4-20261209/prepare-review.mjs
$env:ROSARIUM_DRAFT_PREVIEW=(Get-Content scripts/review-targets.json -Raw | ConvertFrom-Json) -join ','
node node_modules/astro/bin/astro.mjs preview --background --host 127.0.0.1 --port 4331
```

停止は同じr4 worktreeで `node node_modules/astro/bin/astro.mjs preview stop`。r3/他案件は停止しない。新規Tailscale配信は行わない。確定SHAはGitHubの専用ブランチとreview-build.jsonで照合する。

## 追加依頼：GARDEN NOTES
2026-12-08のretired項目のtitleとtopic.titleを「PWA（アプリ化）機能の廃止」、topic.summaryを指定文へ変更。date/type/category/icon/changes/readerDetailsと他の日付の全記録は保持する。履歴のアンカーは共通コンポーネントの既存方式を保持し、トップと全履歴の同じ正本からの描画を照合する。新しい公開イベントや日付は追加しない。本番は未反映。

## 検証結果

- 本文 1660字、4節、比較図1点（4SVG）。圧縮HTML 10696 bytes、DOM 325。
- 型検査0 errors/0 warnings（既存等10 hints）。270テスト成功、失敗/skipなし。通常・レビュービルド成功、既存のSEO・アクセシビリティ・容量検査合格。
- 四稿24表示条件、トップ/全履歴12表示条件、第三稿のJavaScript無効320px表示をEdgeで実確認。各条件でJS例外と横はみ出しなし。新図の拡大表示・狭幅SVGの文字境界も確認。幅はPC上のエミュレーションで、実機スマホではない。
- 第一/第四と比較対象の既存論考を含む174原稿がr3と同一。第二は関連リンク文言1か所だけ。削除は非公開初稿1件のみ。公開URL集合・公開ブックマーク識別子集合は不変。
- 12月8日の履歴はtitle/topic.title/topic.summaryだけ変更。date/type/changes等は同一。他日付の全データも同一。ID growth-2026-12-08、RETIRED、日付を両画面で確認。トップは既存のコンパクト表示で見出しを示し、説明全文は従来どおり全履歴に表示する。
- 互換アンカー検査で共通UIのID混入を検出し除去した。元の記事見出しは保全し、共通ブックマークUIと重複するIDは本文へ作らない。

## 代表画面

![第三論考 PC Light](screenshots/ai-technical-debt-and-maintenance-1440-light.jpg)

![第三論考 320px Dark](screenshots/ai-technical-debt-and-maintenance-320-dark.jpg)

![トップの履歴 390px](screenshots/history-home-390-light.jpg)

![全履歴の説明 390px](screenshots/history-all-390-light.jpg)

## 未確認・公開境界

著者と独立AIレビュー担当者のr4確認は未実施。実機スマートフォン、Safari/Firefox、スクリーンリーダー実機、フィールド性能は未検証。原稿と図解の目視はPC/狭幅の代表全体画面で行い、自動描画24条件と同一深度の全画像逐語目視とは区別する。レビュー用ブランチだけをoriginへPushし、masterマージ・本番反映・正式廃止・新規ZIP作成は行わない。
