# PR #66 公開前最終確認（2026-12-26）

## 承認と対象

セリーヌの独立レビュー合格、および裕太朗によるPR #66の最終修正・本番公開指示を根拠とする。追加のLight/Dark配色整合性修正も同じPRの承認範囲に含まれる。今回以外の公開承認規則は変更しない。

## 最終修正

- 庭の「どのような仕事がしたいか」を指定原稿へ変更。紹介文とSEO概要を、実務経験を基盤としたビジネスアーキテクトへの志向に統一。
- 新規論考をpublished / public:trueへ移行。created_at / last_updatedは2026-12-26を維持し、published_atに2026-12-26を設定。
- Garden Notesは同日1entryの既存構造で、指定された新規論考公開・著者プロフィール再設計の2topicsを追加。論考へpublished、プロフィールへrevisedの個別履歴を記録し、対象ページへリンク。
- 論考一覧・4カテゴリ・庭・プロフィール・関連3論考の導線、検索、XML/HTML sitemap、RSS/XML/JSON Feedへ正式公開として反映。
- Light時にも暗かったヘッダーとサイドバー見出しの共通brand tokensを明るい薔薇色に修正。Darkの深い薔薇色は維持。切替ボタンのつまみとアイコンはsurface/inkへ追従。選択下線のLight側goldはコントラストを確保し、ブラウザーのtheme-colorも現在のテーマへ同期。
- レイアウト、ロゴ、コンテンツ本文、既存11論考のタイトル・URL・日付は保持。

## 検証

型・コンテンツ検査：[check.log](check.log)。全自動テスト：[tests.log](tests.log)。本番用ビルドと全検証：[build.log](build.log)。ステージングビルド：[staging-build.log](staging-build.log)。旧状態に固定されていた検査は今回の正確な公開集合・追加履歴・キャリアメッセージを期待値とし、既存本文・日付の保護や過去履歴の照合は維持する。

PC1440px、モバイル390pxでLight/Darkを実表示。通常・選択・PCホバー、検索結果、テーマ切替直後、遷移後、再読み込み後、横はみ出し、実行時エラーを確認。Garden Notesの2topicsとリンクからプロフィールへの遷移を確認。検索「ビジネスアーキテクチャ」から新規論考を確認。コントラストの単体検査は共通surface/ink、muted、accent、brand ink/surfaceを4.5:1以上、選択下線を3:1以上で照合する。

## 比較画像

| 状態 | 修正前 | 修正後 |
| --- | --- | --- |
| PC Light | [before-pc-light.png](before-pc-light.png) | [after-pc-light.png](after-pc-light.png) |
| PC Dark | [before-pc-dark.png](before-pc-dark.png) | [after-pc-dark.png](after-pc-dark.png) |
| Mobile Light | [before-mobile-light.png](before-mobile-light.png) | [after-mobile-light.png](after-mobile-light.png) |
| Mobile Dark | [before-mobile-dark.png](before-mobile-dark.png) | [after-mobile-dark.png](after-mobile-dark.png) |

追加：[Light検索](search-mobile-light.png)、[Dark検索](search-mobile-dark.png)、[PC Lightホバー](hover-pc-light.png)、[PC Darkホバー](hover-pc-dark.png)、[手入れ履歴](notes-mobile-dark.png)。

## 配信確認と残存事項

ステージングは既存の https://nullcontroller.tail8bbb3b.ts.net:8469/ を維持。最終SHA・masterマージ・GitHub Pagesのデプロイ・本番実配信の確認結果はPR本文に記録する。画像取得のために共有範囲や公開設定を拡大しない。本番ブラウザー確認は既存のanalytics=offによる計測除外手順を使用する。

実機スマートフォン・スクリーンリーダー・読者調査は未実施。ILO公式ページの403と書籍全文の再取得未実施は既存レビュー資料に記録済み。認知負荷軽減を実証済みとしない。

## Garden Notesの追加指示

庭の簡易版・全履歴の双方で、明示されたtopics、relatedLinks、更新対象IDから、現在公開中のページだけへ直接リンクを表示する。12月26日は新規論考、論考一覧のカテゴリ再編、著者プロフィールの3リンクを設定した。削除済み・下書き・対象不明の宛先は表示しない。新規システムは追加せず、既存GrowthEntryとデータ構造を再利用した。

過去の履歴データを270148baと全文照合し、本文・日付・topics・明示リンク・raw eventsの一致を確認した。記事一覧の従来のリンク保全検査から、今回変更する履歴内リンクだけを分離し、verify-growth-links.mjsで明示対象・公開状態・実HTMLを照合する。ビルド内のverify-indexから同検査を実行する。

## 最終検証結果

- 型検査：366ファイル、0 errors / 0 warnings / 36 hints。
- 全自動テスト：351件成功、失敗・スキップなし。
- 本番用ビルド：成功。102 HTML・4,355ローカルリンク/アセット、76公開ページの構造、62 TechArticle・74 sitemap URL、検索・RSS・JSON Feed・日付・既存本文保護・GA除外を確認。
- Garden Notes：36表示記録、186リンクを実HTMLと公開対象へ照合。庭・全履歴とも12月26日の3宛先を確認。過去履歴データはレビュー済み270148baと一致。
- 実画面：[庭の簡易履歴Light](notes-home-mobile-light.png)、[Dark](notes-home-mobile-dark.png)、[全履歴PC Light](notes-full-pc-light.png)、[Dark](notes-full-pc-dark.png)。論考一覧・新規論考・プロフィールへの履歴リンク遷移を確認。実行時エラーなし。
