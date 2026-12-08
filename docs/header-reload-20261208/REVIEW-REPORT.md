# 右上のページ更新ボタン

基準master: fca1a072566dc5e1cc30713486d92832b323edf3
専用ブランチ: codex/header-reload-20261208

## 実装

共通ヘッダーの検索欄の右に更新アイコンを追加。window.location.reload()による通常のページ再読み込み。URLのquery/hashを保持する。Cookie、キャッシュ、IndexedDB、ブックマークの削除やService Workerの強制更新は実装しない。JS初期化後に有効化し、ボタン名は「ページを更新」。既存アイコンボタンの44px領域・色・フォーカスを再利用した。

狭幅では収まりを優先し、375px以下だけロゴ文字を調整。ブックマークのメニュー移動を既存360px以下から480px以下へ広げ、機能を保持した。公開記事、日付、GARDEN NOTES、URL、SEO方針、GA4は変更しない。前案件のリファクタリング変更を混入させていない。

## 検証

- 型検査: error 0 / warning 0 / 既存hint 8。
- 全283テスト合格、失敗・skip 0。
- 通常・レビュービルド合格。最初にCSS予算超過を検出し、ボタン専用CSSを既存共有スタイルへ置換。予算は変更していない。最終全体20.66 MiB / 22.03 MiB、最大CSS99.8 KiB / 100 KiB。
- Edgeで1440・390・320px × Light/Dark。横はみ出し・ロゴ/メニューとの重なりなし。Enterによる実再読込、navigation type=reload、query/hash維持、localStorage維持、pageerror 0を確認。
- 390・320pxでメニューからブックマークパネルを開けることを確認。
- 実HTTPSのレビューURLでボタン、noindex、GA初期化なしを確認。
- PC/スマートフォンはviewportエミュレーション。Android実機・Safari・Firefoxは未検証。
- スクリーンショットはscreenshots、結果はbrowser.jsonとbookmark-menu.json、各ログを参照。

## レビュー

https://nullcontroller.tail8bbb3b.ts.net:8451/reviews/header-reload-20261208-r1/cases/

既存ステージングの5273サーバーと8451経路を再利用。既存レビューを上書きせず新規prefixへ配置した。配信経路・認証は変更していない。独立レビュー待ち。本番・master未反映。Git Push未実施。
