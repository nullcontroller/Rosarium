# 個人開発事例の掲載廃止 — 検証資料

## 変更と承認範囲

2026年12月29日の著者指示に基づき、個人開発事例の公開を終了する。検証合格後のPR作成・マージ・本番公開まで明示承認されており、追加の独立レビュー待ちは不要とされている。通常の恒久承認規約は変更しない。

基準master：`ccccd4fffdf74dc2c5f3ef1eda67fbc1cfb27ddf`。公開対象版は本PRの最終HEADとし、CI、ステージングの`review-build.json`、デプロイ実行SHAで照合する。

- 個人開発一覧、個人資産管理DX表紙と8ページ、旧AI開発管理URLを公開構成から除外。別カテゴリ・アーカイブ・代替ページ・一律転送は作らない。
- 専用資産38点、専用生成処理・統合プレビュー・分類処理など不要になった支援コードを整理。共有図解・ブランド画像を維持。
- グローバルナビゲーションは庭、Rosariumとは？、著者について、開発事例、論考の5項目。モバイルは均等な2項目＋3項目。
- 庭の代表記事はビジネスアーキテクチャ、顧客サポートDX、IT投資戦略、複数AIレガシー保守の順。キャッチコピー・紹介文・キャリアメッセージを維持。
- 著者プロフィールの個人開発経験を、著者指定の一段落へ集約。製品名・機能・画面・開発状況を掲載しない。
- 既存Garden Notesの全フィールド・日付・本文を保持。廃止先を指すリンクは文字を残して解除し、12月29日の掲載終了履歴を追加。
- 原文保護中の論考はファイルを変更せず、既存のリンク除外処理を再利用して廃止Book参照をリンクなしの本文として表示。
- 検索・サイトマップ・フィード・SEO・関連導線から廃止先を除外。Authoring Guideへ恒久方針を反映。

## 廃止URL

- `/projects/`
- `/cases/asset-management-app-a-architecture/architecture/`
- `/cases/asset-management-app-a-architecture/backup-and-recovery/`
- `/cases/asset-management-app-a-architecture/business-requirements/`
- `/cases/asset-management-app-a-architecture/cashflow-and-input/`
- `/cases/asset-management-app-a-architecture/development-management/`
- `/cases/asset-management-app-a-architecture/market-data/`
- `/cases/asset-management-app-a-architecture/requirements/`
- `/cases/asset-management-app-a-architecture/review-and-quality/`
- `/cases/asset-management-app-a-architecture/`
- `/cases/ai-development-management/`

現在の掲載廃止は一覧1件＋Book表紙1件＋章等8件の10URL。旧AI開発管理URLも含む11URLをHTTPで確認する。HTTP 404、転送なしとする。

## 原稿・資産の保護

`removal.json`は削除対象とGit原本SHA-256、`source-changes.json`は今回の変更前後の照合値。廃止原稿9件と資産38点は基準コミットから取得できる。個人開発システム自体のソース・仕様書・別リポジトリには変更を加えていない。

残る実務事例・論考は基準masterと全文比較する。GitのLF/CRLF変換のみ正規化し、本文・metadata・タイトル・日付を保護する。プロフィールは指定された一段落と、実際の改訂に伴う更新日のみ変更。初回作成日・公開日は維持する。

## 検証

- `npm run check`：型検査0 errors / 0 warnings。既存を含む参考診断41 hints。
- `npm test`：345件合格、失敗・skipなし。個人開発専用の廃止済み機能の検証を整理し、廃止範囲・Git保全・全履歴保護・残る原稿の全文一致の検証を追加。
- `npm run build`：合格。内部リンク3,750件、93 HTMLファイル、SEO・OGP、RSS/JSON Feed、検索56ページ、サイトマップ66 URL、原文・日付保護、章末ナビゲーション、アクセシビリティ、配色コントラスト、表示サイズ・性能予算を検査。
- ステージング：`https://nullcontroller.tail8bbb3b.ts.net:8469/`。既存レビュー対象26件を維持し、全HTMLのAnalyticsを無効化。`staging-http.json`で廃止11URLと専用資産38点の404、既存9経路の200、転送なしを確認。
- 実画面：1440/430/390/320px、Light/Dark。全5項目weight 600、44pxタップ領域。文字サイズ18/18/17/14px。重なり・横はみ出しなし。ヘッダー高はPC 117.59375px、モバイル172pxを維持。
- Windows設定をLight→Dark→Lightへ変更し、再読み込みなしの自動追従を両方向で確認。元のLightへ復元。
- 庭の代表4記事、プロフィールの集約文、検索を実操作で確認。「個人資産管理」の検索は関連する既存論考2件のみ。「顧客サポート」は残る公開事例等7件。廃止Bookは結果にない。実行時エラーなし。

ログ：`check.log`、`test.log`、`build.log`、`staging-build.log`。計測値：`rendering.json`。差分は本PR Files changedを参照。

## 比較画像

- [改修前PC](before-pc.png) / [改修前モバイル](before-mobile.png)
- [Light PC](after-light-1440.png) / [430px](after-light-430.png) / [390px](after-light-390.png) / [320px](after-light-320.png)
- [Dark PC](after-dark-1440.png) / [430px](after-dark-430.png) / [390px](after-dark-390.png) / [320px](after-dark-320.png)
- [代表記事の下部](after-dark-home-lower.png) / [プロフィールの個人開発経験](profile-personal-experience.png)

## 制限と復旧

実機スマートフォンのタッチ操作は未実施。ブラウザーの指定幅で表示を確認した。検証中、Windows操作接続の再初期化が必要になったが復旧し、OSテーマ確認まで完了した。ブラウザーのポインター操作が不安定な場面はキーボードで通常リンクの遷移を確認した。

本番での404はデプロイ後にも確認する。削除原稿はGit履歴に残る。復旧が必要な場合は本PRのマージをrevertするか、基準masterの配信版へ戻す。無関係なページへ誘導するリダイレクトは設けない。
