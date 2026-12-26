# r2 検証結果

- 型・コンテンツ検査：成功。362ファイル、0 errors / 0 warnings / 36 hints。
- 自動テスト：346件成功、失敗・スキップなし。
- ビルド：成功。99 HTMLと4,012件の内部リンク・アセット参照を確認。SEO、RSS、検索、日付、原文保護、アクセシビリティ等の既存検査も成功。
- 容量：15.02 MiB / 上限16.00 MiB。共通CSSは変更していない。
- レビュービルド：既存を含む35対象を維持。GAを全ページから除外。新規論考は公開検索・sitemap・RSSに混入しない。
- 元の論考の全論証段落・見出し・出典・表と、プロフィールの5実績カードを変更前と比較して保持を確認。
- 共有ステージングの実画面：1440px・390px・320px、Light / Darkを確認。PCで四領域は2列、モバイルは1列。本文の横はみ出しなし、実行時エラー0件。狭幅の表は既存の横スクロール枠内に収まる。
- 4つの新規図解を、1440px / 320pxの両テーマで個別に目視。図の読込み後に画像を取得し、文字・矢印・キャプション・対応本文を確認した。

## 画面証跡

| 対象 | PC Light / Dark | 320px Light / Dark |
| --- | --- | --- |
| 四つの専門領域 | [Light](profile-pc-light.jpg) / [Dark](profile-pc-dark.jpg) | [Light](profile-320-light.jpg) / [Dark](profile-320-dark.jpg) |
| 作業から価値への成立条件 | [Light](outcomes-pc-light.jpg) / [Dark](outcomes-pc-dark.jpg) | [Light](outcomes-320-light.jpg) / [Dark](outcomes-320-dark.jpg) |
| 待ちの移動 | [Light](constraints-pc-light.jpg) / [Dark](constraints-pc-dark.jpg) | [Light](constraints-320-light.jpg) / [Dark](constraints-320-dark.jpg) |
| 価値を起点とする設計 | [Light](design-pc-light.jpg) / [Dark](design-pc-dark.jpg) | [Light](design-320-light.jpg) / [Dark](design-320-dark.jpg) |
| 評価と改善の循環 | [Light](learning-pc-light.jpg) / [Dark](learning-pc-dark.jpg) | [Light](learning-320-light.jpg) / [Dark](learning-320-dark.jpg) |

390px：[プロフィールLight](profile-mobile-light.jpg) / [Dark](profile-mobile-dark.jpg)、[設計図Light](design-mobile-light.jpg)、[責任分担表Dark](responsibilities-mobile-dark.jpg)。前回の文章中心の画面は親ディレクトリの既存画像と比較できる。

## 制約・残存事項

- 実機スマートフォン、スクリーンリーダー、JavaScript無効環境での操作確認、読者による評価は未実施。認知負荷の軽減を実証済みとしない。
- 320pxでの既存共通ヘッダーロゴの改行は今回の変更範囲外。
- 新規図の色は既存の2図と同じLight / Dark配色。文字・線の測定値は前回のpreservation-and-assets.jsonと同じ（通常文字4.5:1以上、必要な境界線3:1以上）。
- ステージングの配信SHAとPR最終SHAの一致結果はPR本文へ記録する。本番は未反映、独立レビュー待ち。
