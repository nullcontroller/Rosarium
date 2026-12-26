# r3 最終検証・画面証跡

## 自動検証

- 型・コンテンツ検査：0 errors / 0 warnings / 36 hints（365ファイル）。
- 自動テスト：349件成功。失敗・スキップなし。
- 論考分類：4カテゴリ、各3作品の全12作品。主カテゴリの重複・漏れなし。表示順を指定順と照合。
- 元の11論考・実務事例の本文・タイトル・URL・日付は維持。プロフィールの五つの実績カードも保持。
- 通常ビルド：未公開論考のページ・導線を除外。公開11論考を表示。
- レビュービルド：既存35対象を維持し、新規論考を含む12論考へ通常操作で到達可能。検索は公開記事のみ、GAなし。
- 導線検査：庭、プロフィール、論考一覧、業務設計カテゴリ、関連3論考の7入口について通常版とレビュー版を比較。
- XMLサイトマップのカテゴリ登録は、カテゴリの正本から自動生成。新設カテゴリの登録漏れを検出し修正した。
- 一覧の順序検査は、今回承認されたカテゴリ内論理順と、それ以外の作成日順を別々に確認。パンくずの変更も新分類と照合し、既存本文のリンクは維持する。

詳細：[check.log](check.log) / [tests.log](tests.log) / [build.log](build.log)。コミット確定後、同じアプリケーション内容をクリーンなSHAでレビュービルドし、配信版との一致をPR本文に記録する。

## 実画面

プロフィール：PC 1440px・1920px、モバイル390px・320px。論考一覧：PC1440px、モバイル390px。Light / Darkを確認。1920pxでも二列を固定し、四領域の座標は左右2列・上下2行になった。本文・カードの横はみ出し、画像の読込み不良、ステージングでのJavaScript実行エラーは検出しなかった。

| 対象 | 画面証跡 |
| --- | --- |
| キャリア階層PC | [Light](career-pc-light.jpg) / [Dark](career-pc-dark.jpg) |
| 広いPCでも2列 | [1920px](career-wide-light.jpg) |
| モバイルの階層・一列 | [390px Light](career-mobile-light.jpg) / [320px Light](career-320-light.jpg) / [320px Dark](career-320-dark.jpg) |
| キャリア図 | [PC Light](career-diagram-pc-light.jpg) / [PC Dark](career-diagram-pc-dark.jpg) / [320px Dark](career-diagram-320-dark.jpg) |
| 論考カテゴリPC | [Light](categories-pc-light.jpg) / [Dark](categories-pc-dark.jpg) |
| 論考カテゴリモバイル | [Light](categories-mobile-light.jpg) / [Dark](categories-mobile-dark.jpg) |
| 参考文献の表示 | [参照先一覧](references-pc-dark.jpg) |

## 操作による導線確認

共有ステージングで、庭の代表記事、プロフィールの説明、論考一覧、テーマ別一覧、IT投資戦略・組織の業務能力・時間配分の各論考から、新規論考のH1を確認した。通常のリンク操作（キーボードEnterを含む）を使い、行先のURL・H1を確認した。レイアウト確認の途中位置への移動にだけ見出しアンカーを使用した。

本文の出典参照からreference-guildへ移動し、参考文献が表示されることを確認。ILOの公式リンクへ移動した結果は403。外部側の閲覧制限を回避する操作は行っていない。Business Architecture GuildとIPAのPDF、AEA論文紹介はWeb取得できた。ILO書籍全文の再取得・全文精査は未実施。

## 公開工程と未実施事項

本番公開・masterへのマージは未実施。セリーヌによる独立レビュー待ち。読者調査・実機スマートフォン・スクリーンリーダー・JavaScript無効環境の操作確認は未実施。認知負荷の軽減を実証済みとはしない。

正式公開時には、今回登録済みの分類・導線に加え、公開状態、初回公開日、履歴、検索、XML/HTMLサイトマップ、RSSを実際の公開対象版で再確認する。今はdraft / public:falseを維持する。
