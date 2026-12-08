# PWA廃止・更新機能の簡素化

## 承認と対象

基準master: 390b654801b16205e54675cb296e717a5b281dcc
ブランチ: codex/retire-pwa-20261208

著者からPWA廃止、続いて「誰もいないから完全削除でOK」、最後に「終ったら本番反映していい」と明示指示を受けた。これを利用者なしとの著者申告を前提とする完全削除、品質検証後の本番公開承認として扱う。独立したセリーヌレビューは今回実施していない。セルフ検証を独立レビューとは称しない。

## 廃止内容

PWA登録・キャッシュ・offline・アプリ更新通知・Manifest生成・専用ビルド・専用アイコン、サイト独自の更新ボタンを実装から除去した。22ファイルを削除した（deleted-files.json）。全体リファクタリングの未承認変更や依存更新は混在させていない。

通常ブラウザ用favicon SVG・32px PNG・Apple touch icon（通常のブックマーク用途）・OGP、ブランド原本は保持した。PWA専用192/512px・maskable画像とステージング用PWA素材は削除。生成スクリプトもPWA画像を再生成しない構成へ変更し、通常ブラウザ用画像は再生成可能なまま維持した。

PWAは自前実装だったため、削除するnpm依存は0件。package-lock.json・依存versionは不変。旧PWA専用16テストは機能廃止に伴い除去（withdrawn-tests.json）。残る267テストは削除・skip・期待値緩和なし。新しいビルド検査verify-browser-site.mjsで全生成ページのPWA不在を検証する。

## Service Worker・既存環境の扱い

**退役worker、登録解除・cache削除の移行コードは、完全削除の追加指示に従って残していない。** sw.js / sw-staging.js / site.webmanifestは配信しない。新しいページはworkerを登録せず、Cache Storage、IndexedDB、LocalStorageの削除処理も実装しない。

旧公開版のworker・資材を使う同一オリジンの隔離試験では、旧worker登録後に新ビルドへ切り替え、worker URLの404、通常版の表示、更新UIの消失、bookmark recordの一致、未知の保存値と無関係cacheの保持を確認した。ただしworkerの更新は404で失敗し、**登録と旧cacheは残った**。新タブでも旧登録が残ることを観測した。自動解除成功とは扱わない。詳細はlegacy-browser.json。

これは「利用者なし」の申告を前提に完全削除を採用した場合の残存制約である。実際に旧登録を持つブラウザでは手動の登録解除が必要になり得る。インストール済みPWAのOSショートカットもサイト側では自動削除できない。本番利用者の保存データや実ブラウザprofileは変更していない。未知の保存情報や読書進捗を一括消去する機能はない。現行ソースで独立した読書進捗保存機能は確認できなかったため、新設・実装済みとの主張はしない。

## localhost運用

リポジトリ: D:/99.CodexData/.codex/worktrees/rosarium-retire-pwa-20261208/Rosarium

1. npm run build
2. node scripts/build-review.mjs
3. node scripts/preview-review.mjs
4. http://localhost:4325/ を通常のChrome/Edgeで開く

停止: node scripts/preview-review.mjs stop
状態: node scripts/preview-review.mjs status
ログ: node scripts/preview-review.mjs logs

既存Astro previewのbackground / stop / statusを再利用し、新しいサーバーソフトウェアや起動スクリプトを導入していない。待受127.0.0.1:4325のみ、strictPortでポート競合時は停止。起動・停止時のlistener消失・再起動を確認した。レビュー用allowed-hostsのTailscale指定を除去した。Tailscale本体・Serve設定・他アプリ・DNS/ACLは変更していない。

通常distとレビューdist-reviewを分離し、レビューではnoindex・robots Disallow・GAなし、検索は従来どおり公開専用indexを使う。branch/SHA/未コミット状態/時刻はreview-build.jsonと起動ログで確認する。保存領域はオリジン別であり、旧HTTPS・localhost・127.0.0.1間を直接参照・移行する機能は追加していない。

## 品質・保全

- 型検査、267テスト、通常・レビュービルドに合格。全221 HTMLでManifest、worker、独自更新、アプリ通知が不在。
- インストール済みEdgeをheadless:falseで起動し、代表5ページ×1440/390/320px×Light/Dark=30画面を描画。横はみ出し・pageerror・GAリクエスト0。
- Essay、Book、章の移動、数式、検索、全カテゴリ横断検索とカテゴリ復元、bookmarkの保存後再読込が合格。
- 旧worker利用環境での試験は機能・データ保持に合格、旧登録・cache自動解除は未実装で残存することを分離して報告。
- 原稿173件、bookmark関連コード、GA4、旧URL互換、通常favicon、package-lockを含む184保護ファイルのhash不変。
- HTML URL集合221、title/H1/canonical/robots/descriptionが同一。HomeとGARDEN NOTES以外の219 main本文・アンカーが一致。
- sitemap URL集合、RSS、JSON Feed、bookmark catalogueは同一。HomeとGARDEN NOTESだけは正式な機能廃止記録と実公開日2026-12-08を反映。過去25日付の全記録・訂正は保持した。公開記事の日付は変更しない。
- 用語集4原稿、1357独立項目・160数式、圧縮index234206bytesを維持。

容量: 通常build 21742859 → 20933862 bytes（0.772 MiB減）。資材数 925 → 919。JS 539407 → 503055 bytes、CSS 183596 → 183309 bytes。既存の容量上限は変更していない。実利用者の表示性能向上を実測したとは扱わない。

## 公開

著者の追加承認に従い、最終検証後、この変更セットだけを最新masterと照合して公開する。結果はPRODUCTION-RESULT.mdへ追記する。過去のPWA公開記録・レビュー証跡はその時点の履歴として保持した。

## 残存リスク

旧登録・旧cache・インストールshortcutは上記の通り残り得る。実機Android/iOS、Safari/Firefox、フィールドCWVは未検証。localhostはPC向けでスマートフォンからは確認できない。npm監査の既存12影響パッケージは別の依存更新案件であり今回変更していない。
