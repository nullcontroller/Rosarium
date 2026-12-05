# 検索キーワード・コンテンツ戦略監査（2026年12月5日）

基準コミット：`99e7f920454677113863adbc82e9e824290b221a`

専用ブランチ：`codex/search-content-strategy-audit-20261205`

今回は監査・改善設計のみ。記事、分類、日付、GARDEN NOTES、サイト実装、計測設定及び本番環境は変更していない。資料のレビュー待ちであり、候補タイトルやリンクの採用を確定していない。

- [レビュー報告書](REVIEW.md)
- [全204 URLの役割・登録意図台帳](all-url-ledger.csv)
- [現行119ページの問い・タイトル・検索意図評価](article-keyword-evaluation.csv)
- [キーワード対応表](keyword-map.csv)
- [改善候補・優先順位](improvement-plan.md)
- [改善前後の観測設計](measurement-plan.md)
- [登録対象の分母と未取得の分子](indexing-assessment.json)
- [本文・見出し・図解ラベルの抽出証拠](body-evidence.md)
- [生成HTMLの全件調査](inventory.json)
- [公開HTMLのHTTP確認](live-http.json)
- [検証結果](VALIDATION.md)

CSVはUTF-8 BOM付き。検索語は需要の実測値ではなく、本文の概念と読者目的から作成した仮説。実際の検索結果表示・登録・順位を確認したものではない。

## 再開・再現

このディレクトリの `inventory.mjs` は既存distと原稿・既存ナビゲーション監査を読み、台帳の基礎を再生成する。`live-http.mjs` は公開204 URLへJavaScriptを実行せずGETする。`curation.py` と `candidates.py` は今回の編集判断の再生成、`assemble.py` は提出資料の再生成、`verify-audit.mjs` は整合検証に使用する。

今後の実装は別承認・別変更セット。Search Consoleのデータが取得可能になったらmeasurement-plan.mdに沿って実登録の分子・期間推移・理由別件数を補う。公開記事を自動変更する処理はない。masterへのマージ・Push・デプロイは本件の対象外。
