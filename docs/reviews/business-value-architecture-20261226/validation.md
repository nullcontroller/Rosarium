# 最終検証結果

対象は新規論考と著者プロフィールの改訂。独立レビュー待ちであり、本番には反映していない。

## 自動検証

- `npm run check`：成功。0 errors / 0 warnings / 36 hints（361ファイル）。
- `npm test`：343件成功、失敗・スキップなし。
- `npm run build`：成功。99 HTML、4,012件の内部リンク・アセット参照を検証。
- アクセシビリティ静的検査：73 HTML、354画像。SEO：71 sitemap URL、61 TechArticle。
- 配信容量：14.98 MiB / 上限16 MiB。
- レビュービルド：既存を含む35対象を維持。GAを含めず、公開用検索・sitemap・RSSへ下書きを混入させない。
- 既存11論考、実務事例、共通CSSの維持を確認。プロフィールの旧図への自動差替えを除き、他の図解モデル・マッピングは維持。
- `git diff --check`、追加原稿・レビュー文書の機密情報パターン検査：問題なし。

詳細ログは check.log / tests.log / build.log。レビュー対象の最終SHAとクリーンなビルドの一致はPR本文へ記録する。

## 実際の画面確認

Chromeで1440px、390px、320pxのLight / Darkを確認した。本文・表・図の横はみ出し、画像読込み、改訂図の実配信先を確認し、実行時エラーは0件だった。SVGの文字は描画範囲内に収まり、人物画・装飾画像・操作式説明は追加していない。

| 対象 | PC Light / Dark | 390px Light / Dark | 320px Light / Dark |
| --- | --- | --- | --- |
| プロフィール | [Light](career-pc-light.jpg) / [Dark](career-pc-dark.jpg) | [Light](career-mobile-light.jpg) / [Dark](career-mobile-dark.jpg) | [Light](career-mobile320-light.jpg) / [Dark](career-mobile320-dark.jpg) |
| 論考・価値の関係図 | [Light](pc-light-value-map.jpg) / [Dark](pc-dark-value-map.jpg) | [Light](mobile-light-value-map.jpg) / [Dark](mobile-dark-value-map.jpg) | [Light](mobile320-light-value-map.jpg) / [Dark](mobile320-dark-value-map.jpg) |
| 論考・改善案 | [Light](pc-light-redesign.jpg) / [Dark](pc-dark-redesign.jpg) | [Light](mobile-light-redesign.jpg) / [Dark](mobile-dark-redesign.jpg) | [Light](mobile320-light-redesign.jpg) / [Dark](mobile320-dark-redesign.jpg) |

配色の測定値は preservation-and-assets.json に収録した。通常文字は最低5.75:1、必要な境界線は最低3.43:1を確保している。

## 残存事項と公開工程

- 320pxで共通ヘッダーの既存ロゴが改行する。今回変更していない共通CSSの既存表示であり、プロフィール固有の改訂範囲には含めていない。
- 実機スマートフォン、スクリーンリーダー、JavaScript無効環境、読者調査は未実施。認知負荷の軽減を実証済みとはしない。
- ILO資料は該当箇所の索引本文、AEA論文はAbstractの確認に限る。詳細はREADMEの出典台帳を参照。
- ステージングは `http://localhost:4325/career/` と `http://localhost:4325/essays/business-value-and-business-architecture/`。このPC上のローカル環境であり、外部公開URLではない。
- 新規論考はdraft / public:falseを維持。掲載承認後に正式な論考分類への登録、初回公開日、公開履歴を通常手順で設定する。既存11論考の掲載分類は変更していない。
- セリーヌの独立レビューと裕太朗の公開承認は未実施。本番デプロイ・masterへのマージは行わない。
