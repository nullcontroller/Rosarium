# ブラウザ識別ID確認機能 レビュー報告

## 状態とURL

- 作業ブランチ：`codex/browser-client-id-20261205`（ローカルのみ）
- 基準コミット：`69d9b17b05fb5608f3d2031129fade8c08e02e76`
- 実装は作業ツリーに保存済み。未コミット・未Push。本番公開・master更新は実施していない。
- [ステージング](https://nullcontroller.tail8bbb3b.ts.net:8453/tools/client-id/)
- 本番予定URL：`https://rosarium-tech.com/tools/client-id/`（今回の機能は本番未反映）
- 著者・レビュー担当者の確認待ち。過去の別案件の公開承認は本機能の公開承認として扱っていない。

## 目的・範囲・受入条件

現在のブラウザ自身の既存GA4クライアントIDを、専用URLから確認・コピーできるようにする。専用の静的ページと読み取り専用の取得処理を追加し、既存ID・Cookie・通常のGA4計測・公開記事・既存ナビゲーションを維持する。取得のためにIDを生成せず、確認ページから計測イベントや識別情報を送信しないことを重視した。

運営者アクセスの除外設定やGA4フィルターの変更、新規依存関係、サーバー処理、利用者情報の保存は範囲外。

## 現行実装の調査と方式

現行は静的Astroサイトで、通常の本番ページは `GoogleAnalytics.astro` がページ単位でGoogleタグを読み込み、明示的なpage_viewを送る。レビュー・非本番ホスト・自動ブラウザ・既存の計測除外設定を尊重する。`Site.astro` はnoindexページのGA4を無効化する仕組みを既に持っている。

この仕組みを使い、専用ページをnoindexとして計測を無効化した。通常のGA4ローダー・config・イベント処理は変更していない。計測IDは既存コンポーネントの定数をexportして再利用し、二重管理していない。

取得処理は次の順序で判定する。

1. 同じページにGoogleタグが既に利用可能なら、公式の `gtag('get', measurementId, 'client_id', callback)` を実行する。
2. 初期化待ちを最大1.5秒まで扱い、応答がない場合も永久待機しない。遅れて返ったコールバックで完了済み表示を上書きしない。
3. 公式値が得られなければ、このオリジンで読める既存の `_ga` Cookieを補助として使う。
4. 対応する既知のCookie形式に限って文字列として解析する。数値変換による桁落ちを避ける。不明形式や異なる同名Cookieが複数あれば、推測でIDを選ばない。
5. 公式値とCookieの値が異なる場合は、公式値を表示し、不一致を伝える。

専用ページでは新たなGoogleタグの読み込みやconfigを実行しない。そのため、通常のページ間遷移でタグのJavaScript状態が引き継がれない現在の構成では、専用ページの通常動作は既存Cookieからの取得となる。公式APIを使うために計測を再初期化することはしない。

## 表示・操作

- GA4クライアントIDを大きく表示。
- `_ga` の値、デバイス種別、OS、ブラウザ名を表示。UAからの粗い判定であり、OSの詳細バージョンや実端末型番を推測しない。
- IDコピー、再取得。Clipboard APIが拒否された場合は選択・長押しによるコピーを案内。
- IDなし、Cookie読取拒否、不明形式、同名Cookieの曖昧性を区別。IDなしの原因は候補として提示し、特定原因と断定しない。
- 日本語、既存デザイン、Light/Dark、1440/390/320px。JavaScript無効時は未取得表示と案内。
- ナビゲーションに導線を追加していない。

## プライバシーと既存資産の保全

- Chrome等のCookie Store APIでは `_ga` の名前を指定して取得する。他のCookie値を要求しない。
- 同APIがない旧ブラウザでは、標準の `document.cookie` から完全一致する `_ga` だけを抽出する。ブラウザAPIが返す文字列全体を表示・返却・保存・記録せず、認証Cookieや `_ga_ストリームID` 等の別Cookieは結果に含めない。
- Cookieの作成・更新・削除を行うコードなし。クライアントIDの乱数生成、外部API呼出し、送信、console出力、永続保存なし。画面中の情報はメモリとDOMに限る。
- 他ドメインや他ブラウザのCookieを取得する仕組みはない。
- 本ページをnoindex、サイトマップ非収録、サイト内検索非収録、PWAの閲覧ドキュメントキャッシュ対象外とした。ビルド検査でこれらを継続確認する。
- 動的な表示値はtextContentへ代入する。不正なCookieをHTMLとして解釈しない。
- 通常ページのGA4ローダー・イベント・既存除外条件は既存テストとビルド検査で保全。
- 記事・用語の本文、ID・URL、既存の更新日、GARDEN NOTES、GA4フィルター、デプロイ設定は変更していない。新設する専用ページの日付のみ既存の日付正本へ追加した。

## 変更ファイル

| ファイル | 変更 |
|---|---|
| `src/pages/tools/client-id.astro` | 専用ページ、表示・再取得・コピー、局所スタイル |
| `src/lib/client-id.mjs` | 既存IDの取得、タイムアウト、Cookieの曖昧性、端末表示ラベル |
| `src/components/GoogleAnalytics.astro` | 既存計測ID定数のexportのみ。計測動作は変更しない |
| `src/lib/site.ts` | 新しい専用ページのメタデータ日付を登録 |
| `scripts/client-id.test.mjs` | 単体テスト8件 |
| `scripts/verify-client-id.mjs` | noindex、GAイベント0、非収録・非キャッシュ等のビルド検査 |
| `package.json` | 上記検査を既存ビルドの末尾へ追加。依存変更なし |
| `docs/toc-audit.md` | ビルドが生成した新規非indexページの記録 |
| 本フォルダー | 実装差分、レビュー報告、検証スクリプト、結果・表示証跡 |

## 検証結果

| 確認 | 結果 |
|---|---|
| 型・内容検査 | 合格。0 errors / 0 warnings、既存のhintsは別扱い |
| 全自動テスト | 269件合格、失敗・スキップ0（本機能8件を含む） |
| 通常ビルド | 合格。既存のSEO・リンク・GA4・PWA・ブックマーク・容量基準を維持 |
| 専用ページのビルドゲート | 合格。noindex、サイトマップ/検索/ナビ/PWAドキュメント非収録、通常ホストでもGAローダー・イベント0 |
| PC Chrome | 合成した既存Cookieからの取得、再取得、表示とコピー操作を確認 |
| Android相当Chrome | Android UA、タッチ、390/320pxで同じ取得・表示・操作を確認。実機ではない |
| Light/Dark | PC1440、狭幅390/320pxの6条件で横はみ出し・JS例外なし |
| コピー | 6条件でボタンの動作をスタブ確認。別途、実Clipboard APIを許可した新規headless ChromeでキーボードEnterによるコピーと読み戻しが一致 |
| 異常系 | IDなし、不正形式、Cookie拒否、遅延初期化、無応答タグ、Clipboard拒否を確認 |
| Cookie保全 | 各テストの全Cookieが実行前後で一致。認証情報の代わりの番兵Cookieは表示されない |
| 複数ブラウザの分離 | 合成IDありのcontextと、新規contextのIDなしを分離して確認。共有・持越しなし |
| XSS | 合成したHTML風CookieがHTML要素として実行・描画されない |
| JavaScript無効 | 有効化が必要である旨を表示 |
| 実ステージング | 限定HTTPS URLで6表示条件と6異常系、実Clipboard APIの確認に成功 |

検証では合成Cookie・合成IDだけを使用した。Googleタグの応答は単体テストとブラウザ内スタブで検証しており、Googleタグの実サービス接続検証と同一視しない。ブラウザ検証前に既存の `blockAnalytics` を適用し、本来の無計測状態は別途ビルドしたGA初期化処理を通常の本番条件で評価して確認した。遮断ヘルパーだけで無計測を合格と判断していない。

専用ページのHTMLは非圧縮28,337 B / gzip 9,367 B（当環境の生成物）。新規ライブラリ・外部サービスを追加せず、既存の性能上限も変更していない。

## ステージングの重要な制約

ステージングの `nullcontroller.tail8bbb3b.ts.net` と本番の `rosarium-tech.com` は別ドメインである。本番で通常閲覧しているブラウザでも、本番の `_ga` はステージングには渡らない。ステージングで「既存IDなし」と表示されることは、想定どおりのCookieのドメイン分離である。これを回避するコピーや転送は実装していない。

## 未検証・承認待ち

1. Androidの物理端末でのChrome実操作。
2. 著者が本番で通常閲覧している実IDと、本番の専用ページ表示の照合。本機能を本番へ出していないため未検証。合成Cookieから抽出するIDが公式形式の同一IDになることはテスト済みだが、実測と混同しない。
3. 実Googleタグが存在する環境での公式getのライブ応答。確認ページではタグを新規ロードしないという設計は維持する。
4. 著者によるレビューと、Git Push・本番公開への明示承認。今回は実施していない。

公開承認後は、対象差分と最新masterを照合して既存のデプロイ手順を使い、専用ページが通常GA4を起動しないことと、実ブラウザの既存Cookieとの一致を確認する。新たな除外処理・フィルター設定は行わない。

## 再開手順

- 作業ツリー：`D:/50.GitHub/50.Rosarium/case-card-links-20261204`
- `npm run check`、`npm test`、`npm run build`
- `node docs/browser-client-id-20261205/browser.mjs` で独立ローカル配信のテスト
- `node docs/browser-client-id-20261205/stage.mjs` で既存ステージングの専用経路のみ配置
- `CLIENT_ID_ORIGIN` を限定HTTPSのオリジンに指定して同browserスクリプトを実行
- `node docs/browser-client-id-20261205/clipboard.mjs` で実Clipboard API検査
- 他作業の変更は取り込まない。利用者の本番Cookieをレビュー資料へ含めない。

## 公式資料

- [Google tag API reference：get](https://developers.google.com/tag-platform/gtagjs/reference#get)：client_idの公式取得コマンドと、値が未設定ならundefinedであること。
- [Google tag privacy settings](https://developers.google.com/tag-platform/security/guides/privacy)：send_page_view:falseだけと計測全体の無効化を区別。本ページでは既存のnoindexページ除外によりタグ自体を起動しない。
- [Cookies and user identification](https://developers.google.com/tag-platform/security/concepts/cookies)：Cookieによるブラウザ識別。Cookieの未知形式を推測で解釈しない。
