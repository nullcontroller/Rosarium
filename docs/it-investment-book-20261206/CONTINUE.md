# 公開前の再開手順

現在はBook未公開候補。REVIEW-REPORT.md、content-map.json、anchor-migration.jsonと全章原稿を独立レビューへ渡す。

1. Bookの構成と原稿の承認を受ける。HTTP 301が必要か、既存200互換HTMLを例外採用するかは別判断。200を301と報告しない。
2. 最新masterと基準be7b5f2を照合。旧2Essayの公開版と統合候補の差異を失わない。無条件マージ禁止。
3. 承認版の新Bookを公開状態へ変更し、公開日と更新日を実公開日に整合。旧2Essayの原稿・ID・日付・アンカーを保全して既存lifecycle移行、compatibilityとブックマークの解決先をBookへ一段で変更。
4. anchor-migration.jsonの45行を基に全旧URLの実動作を再検証。現在のlegacy-previewはQA専用であり本番適用ではない。
5. 検索・サイトマップ・RSS/JSON Feed・関連記事・カテゴリ索引・GARDEN NOTES・PWAキャッシュの公開構成を検証。IndexedDBの保存値を破壊しない。
6. npm run check / npm test / npm run build / node scripts/build-review.mjs とブラウザー検証、公開状態の全サイト容量・PWA更新・オフライン検索と本文を再測定。性能基準は変更しない。
7. 最終対象SHAの明示承認までmaster push・本番deploy禁止。

現チェック：通常/レビュー両build合格、277test、0型error/warning、r1は15ページ90画面。r2は14ページ、変更3ページ18画面、JS無効15ページ、元21626字から著者指定の判断チェックのみ除外し、残りの全ブロック及び12図保持、45移行先節実在。既存正常なレビュー経路は上書きしない。
