# グローバルナビゲーションの視認性改善

## 変更と承認

基準master: `34bb74d172f6b687d0d8ed01e189f16364d4588a`。
著者の「検証完了後、追加レビューを待たず本番公開すること」に基づく今回限りの公開。恒久的な公開規約は変更しない。

共通CSSの3行だけを変更した。上部メニューはPC18px、モバイル14〜18pxの可変サイズ、全項目ウェイト600。長い「Rosariumとは？」に必要な幅を中央列へ割り当て、3列×2行と各列内の上下項目の中央位置を維持する。メニュー名称、順序、リンク、現在ページの金色下線、44pxタップ領域、色、ヘッダーの上下余白と高さは維持した。

記事本文、metadata、公開日・更新日、庭、プロフィール、実績、公開履歴、テーマコードは変更していない。軽微な共通CSS修正のためGarden Notesと各記事日付は変更しない。

既存の原文・表示保護検査は、新しい許可差分の完全一致ハッシュを経由して継続する。過去のマニフェストは変更していない。`scripts/essay-visual-fixture.mjs`と`sidebar-theme.test.mjs`の変更は、この許可済みの文字サイズ・列幅だけを従来の検査基準へ対応させるためのもので、未知の変更を許容しない。

## 実測結果

| CSS画面幅 | 改訂前 | 改訂後 | 太さ | ヘッダー高（前後同じ） |
| --- | --- | --- | --- | --- |
| 320px | 12px | 14px | 600 | 172px |
| 390px | 13.65px | 17px | 600 | 172px |
| 430px | 14px | 18px | 600 | 172px |
| PC 1440px | 15px | 18px | 600 | 117.59375px |

Light/Dark全8条件について、実際のレンダリング結果を記録した。6項目のフォントサイズ・太さが同一、テキストがセル内に収まること、全項目1行、44px以上の高さ、横はみ出しなし、名称・順序・hrefの前後一致、ヘッダー高の前後一致を確認した。

OSをLightからDarkへ一時変更し、ブラウザーのprefers-color-schemeで自動追従を確認した。確認後は元のLightへ戻し、再読み込みなしで戻ることを確認。テーマの保存処理や手動切替は追加していない。

別ページ「Rosariumとは？」へ実際に移動し、選択中の背景が透明・下線2pxであることを確認した。実行時console errorは0。モバイルはviewport検証であり、実機のタップ操作・可読性評価ではない。

| 対象 | 改訂前Light | 改訂後Light | 改訂後Dark |
| --- | --- | --- | --- |
| 320px | [画像](before-light-320.png) | [画像](after-light-320.png) | [画像](after-dark-320.png) |
| 390px | [画像](before-light-390.png) | [画像](after-light-390.png) | [画像](after-dark-390.png) |
| 430px | [画像](before-light-430.png) | [画像](after-light-430.png) | [画像](after-dark-430.png) |
| PC | [画像](before-light-1440.png) | [画像](after-light-1440.png) | [画像](after-dark-1440.png) |

実測データ: [変更前](before.json) / [Light](after-light.json) / [Dark](after-dark.json)。別ページの選択状態: [画像](after-dark-about-390.png) / [値](selected-about.json)。

## 検証

- `npm test`: 353 pass / 0 fail / 0 skipped。[ログ](test.log)
- `npm run check`: 0 errors / 0 warnings / 36 hints、原文・日付・ID保護検査合格。[ログ](check.log)
- `npm run build`: 合格。内部リンク、SEO、検索、sitemap、原文・日付・掲載順・履歴リンクの統合検査を含む。[ログ](build.log)
- review build: 既存35レビュー対象、下書き隔離、公開検索データの同一性、GA無効を確認。
- ステージング: https://nullcontroller.tail8bbb3b.ts.net:8469/

重大な残存問題はない。最終コミットのクリーンなステージングSHA一致、GitHub CIを確認して公開し、PR本文へ本番配信確認を追記する。
