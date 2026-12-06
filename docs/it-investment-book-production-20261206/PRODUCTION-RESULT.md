# IT投資戦略Book 本番反映結果

**公開・本番検証完了（2026-12-06 JST）**

正式URL：https://rosarium-tech.com/essays/ai-investment-strategy/

本番反映SHA：`c1cc4fe00200e300b465c2caea73fdca63344762`。最新remote masterとの一致を確認。GitHub Pages [run 423](https://github.com/nullcontroller/Rosarium/actions/runs/47625411767)はbuild・deployともsuccess。通常のfast-forwardで反映し、履歴改変・強制pushは行っていません。

承認対象：レビューSHA 160db155436f116b1a8eb09b26c4b19fc4666941。著者の本番公開承認とHTTP 200互換HTMLの例外承認を取得済みです。HTTP 301は未実装であり、旧URLは承認されたHTTP 200/noindex/canonical/移転案内方式です。

## 公開内容

- 序章・全体目次、三部11章、終章、参考資料の全14ページ／全13章。主分類IT戦略・企画を維持。
- 判断チェック章・専用表紙は不採用のまま。実配信で表紙資材404、本文・目次に表紙・チェック章リンクなし。原本とGit履歴は保全。
- 本文・専門知識・NPV・成立条件・出典・12専門図解を維持。全14本文は承認版と一致。
- 新Bookの初回公開日・最終更新日を2026-12-06へ設定。旧2Essayの原稿・初回日・ID・履歴を保持してBookへ統合。
- 同日のGARDEN NOTESへBook化を追記。既存の公開トピックを維持し、未公開だった中間の統合を別の公開実績として追加していません。

## 検証結果

ローカル：check 0 errors / 0 warnings（既存7 hints）、278テスト合格、通常・レビュービルド成功。CIでも0 errors / 0 warnings、278テスト合格、全ビルド検証合格。CI総容量20.59 MiB / 既存上限22.03 MiB。上限式・基準は変更なし。

本番サイト：

- 全14ページ HTTP 200、H1・本文一致、index許可・canonical一致。
- 旧45アンカーすべて対応章・節へ到達し、クエリーを保持。旧チェック向け2件は関連章への案内であり、同じ内容の移管ではありません。
- サイトマップ148 URL。新Book14ページを掲載し、旧2Essayを除外。
- SIPOC・NPV・ストラテジストのサイト内検索でBookを参照。
- GARDEN NOTESのBook化トピックを確認。
- 本番Book・終章・IT戦略入口を1440/390/320px・Light/Darkの18画面で描画、画像decodeと横はみ出しなしを確認。公開前の全84画面証跡はレビュー成果物に保全。
- 本番PWAを新規の隔離Edgeプロファイルへ登録し、全14ページを閲覧後にオフラインへ切替。全14ページと12図を表示、SIPOCのオフライン検索も成功。実稼働worker/cache世代90925624a3eb98f0を確認。
- 旧2記事の保存済みブックマークデータ不変と、新Bookへの解決、通常waitingによるSW更新は公開直前の隔離旧→新環境で検証済み。実利用者の保存領域は操作していません。
- GA4実装は未変更。自動検証は最初の遷移前からネットワークと明示opt-outで計測を遮断。

証跡：live.json、live-screens/、ci-summary.json、公開前のcheck/tests/build/review-buildログ、preservation.json、旧→新PWA・ブックマーク結果。

## 残存制約

Edgeのviewport emulationでありAndroid/iOS実機、Safari/Firefox、スクリーンリーダーは今回未検証。Googleの実インデックス登録や検索順位・field CWVの改善は確認していません。オフラインは閲覧済みページで検証し、未閲覧の全記事や旧互換URLの直接オフライン閲覧を保証しません。旧互換URLの直接オフライン制約は従来仕様を維持。

重大な本番不具合は検出されず、復旧処理は実施していません。ZIPは作成していません。この結果報告と本番証跡の後続コミットは公開作業ブランチへ保存し、資料追加だけで再デプロイを起動しません。
