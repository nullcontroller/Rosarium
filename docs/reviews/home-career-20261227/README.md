# 庭のキャリア発信構造の最適化 — 独立レビュー

## 対象と公開状態

基準 master: `643a3a0c37cd8252a4e3c8d43b5dbf011ddb5aef`。PR #68の差分を対象とする。独立レビューは対象04bd3a22に対して条件付き合格。著者は今回の残存指摘対応・全検証合格を条件に、本番公開まで明示承認済み。

ステージング: https://nullcontroller.tail8bbb3b.ts.net:8469/

## 変更内容と理由

- 庭の主見出し・紹介文・三つの紹介欄を著者指定文へ変更。現在の実務経験とビジネスアーキテクトへの志向を別の欄で説明する。
- 庭の代表記事に限り、ビジネスアーキテクチャ、顧客サポートDX、IT投資戦略、個人資産管理DXの順で掲載する。旧代表カードの「AIで作れる時代に、保守できる範囲を設計する」は通常の論考一覧に保持する。
- 庭の簡易履歴では4件以上の更新対象リンクをnative detailsにまとめる。3件までは直接表示し、日付・タイトル・概要は開閉部分の外に置く。リンクの削除や専用JavaScriptの追加はない。
- Authoring Guideに庭だけの代表順の例外と折りたたみ規約を反映した。
- 意味のある庭の改訂として2026-12-27の日単位履歴を1件追加。庭・全履歴ページの更新日のみ同日へ更新した。記事の日付は変更していない。

## 指定文と差分

公開文の変更前後は [home-copy.diff](home-copy.diff)、履歴表示の差分は [history-display.diff](history-display.diff) を参照。正式記事タイトル、記事本文、ID、URL、記事の日付、プロフィール、他の記事一覧、章順、テーマ定義、ブランドCSSは変更していない。

`source-changes.json` は今回の許可範囲の差分ハッシュを記録する。従来の原文保護マニフェストを更新せず、新しい差分を厳密に照合して既存保護検査を継続している。

## 検証結果

- `npm test`: 353件合格、失敗・skipとも0。[tests.log](tests.log)
- `npm run check`: 0 errors / 0 warnings / 36 hints、コンテンツ・ID・日付・原文保護検査合格。[check.log](check.log)
- `npm run build`: 合格。内部リンク、SEO、サイトマップ、検索、Analytics、全一覧の対象・順序、章末導線、本文保護の統合検査も合格。[build.log](build.log)
- review build: 既存35レビュー対象を保持し、下書き隔離・公開検索データの同一性・全HTMLのGA無効を確認。
- Garden Notes: 簡易版と全履歴あわせて37日付レコード、182件の公開対象リンクを検査。4件以上だけ初期閉状態となり、日付・タイトル・概要を隠さないことを検査。
- 既存全履歴33日分: 空白を正規化した本文と全リンクが改訂前の実配信スナップショットに一致。[history-preservation.txt](history-preservation.txt)
- 実ブラウザー: Light、PC 1440px、モバイル390px・320pxで横方向のはみ出しなし。開閉をEnterとクリックで確認。ブラウザーコンソールのerrorは0件。
- OS自動追従の実装とLight/Dark変数は変更していない。最終指摘対応ではOSをLightからDarkへ一時変更して実画面を確認し、元のLightへ復元した。PC・390px・320pxで両モードを確認済み。

## 実画面

| 対象 | 改訂前 | 改訂後 |
| --- | --- | --- |
| PC / Light | [before-pc.png](before-pc.png) | [after-pc.png](after-pc.png) |
| 390px / Light | [before-mobile.png](before-mobile.png) | [after-mobile.png](after-mobile.png) |
| 更新対象の多い履歴 / Light | [before-notes-mobile.png](before-notes-mobile.png) | [閉状態](after-notes-closed-mobile.png) / [開状態](after-notes-open-mobile.png) |
| 320px / Light | — | [after-mobile-320.png](after-mobile-320.png) |

## レビュー観点と残存事項

指定文・代表順が意図どおりか、履歴の情報を残したまま一覧を短くできているかを確認する。認知負荷の軽減について読者評価は実施していない。独立レビュー指摘対応と公開承認の根拠は以下の最終確認に記録する。


## PR #68 独立レビュー指摘対応・最終確認（2026-12-28）

### 今回の修正

1. 庭の顧客サポートDXカードだけで **72％** と **96％** をstrong表示する。共通カードの既存の表示規約を使い、Homeから指定する。他のカード・本文は変更しない。
2. 庭の表示用紹介文を維持し、SEO説明文だけを推奨文に分離する。既存Siteのsummaryを使い、meta description・OGP・Twitter・ページ構造化データへ整合した値を渡す。公開本文に説明文を重複表示しない。
3. SEO検査に独立した説明文・承認済み冒頭文・Homeカードのstrong2要素の検査を追加した。
4. `final-changes.json`に今回の許可済み差分と対象04bd3a22の照合ハッシュを記録。前回の保護マニフェストは維持した。

### PC画像の切り分け

旧 `after-pc.png` は全ページスクリーンショットであり、固定ヘッダー・stickyサイドバーの撮影位置が本文途中に現れていた。通常の表示範囲で、初期位置scrollY=0とスクロール中の両方を目視確認した。初期表示は本文とヘッダーが分離し、スクロール時はヘッダーが上端、サイドバーが左側に固定される。PCでsidebar右端328.5px、main左端343.89pxを確認し、横方向の重なりはない。本文途中にヘッダーが重複する状態は再現しなかった。

撮影時に限られる問題と判断し、レイアウト・CSSを変更せず、通常表示範囲の画像を取得した。旧画像は過去資料として保持し、今回の判定には以下のfinal画像を使う。

### 実表示の確認

OSの現在設定Lightを確認してからDarkへ切り替え、ブラウザーのprefers-color-schemeがtrueになることを確認した。DarkでPC1440×1000・390×844・320×740の実画面を確認し、元のLightへ復元後、同じページで再読み込みなしにfalseへ戻ることを確認した。テーマの手動切替コード・保存設定は追加していない。

- ヘッダー、サイドバー、紹介欄、代表4記事、Garden Notes、折りたたみの開閉、リンク・ホバー・キーボードフォーカスを目視確認。
- 各幅で横はみ出しなし。開閉はEnter・Space・クリックで確認。日付・タイトル・概要と全12リンクを保持。
- 353テスト中の既存サイドバー検査ではLight/Dark・通常/hover/選択時の文字コントラスト4.5以上、選択ライン3以上を検査し合格。
- 開いた確認タブでコンソールerror 0。
- スマートフォンは実ブラウザーのviewport検証。スマートフォン実機での確認ではない。

| 表示範囲 | Light | Dark |
| --- | --- | --- |
| PC初期位置 | [画像](final-light-pc-initial.png) | [画像](final-dark-pc-initial.png) |
| PCスクロール・カード | [画像](final-light-pc-scroll.png) | [画像](final-dark-pc-scroll.png) |
| PC履歴開状態 | [画像](final-light-pc-notes-open.png) | [画像](final-dark-pc-notes-open.png) |
| 390px初期位置 | [画像](final-light-390-initial.png) | [画像](final-dark-390-initial.png) |
| 390px代表記事 | [画像](final-light-390-cards.png) | [画像](final-dark-390-cards.png) |
| 390px履歴閉状態 | [画像](final-light-390-notes-closed.png) | [画像](final-dark-390-notes-closed.png) |
| 390px履歴開状態 | [画像](final-light-390-notes-open.png) | [画像](final-dark-390-notes-open.png) |
| 320px初期位置 | [画像](final-light-320-initial.png) | [画像](final-dark-320-initial.png) |
| 320px代表記事 | [画像](final-light-320-cards.png) | [画像](final-dark-320-cards.png) |
| 320px履歴閉状態 | [画像](final-light-320-notes-closed.png) | [画像](final-dark-320-notes-closed.png) |
| 320px履歴開状態 | [画像](final-light-320-notes-open.png) | [画像](final-dark-320-notes-open.png) |

### 最新コードの自動検証

- 全自動テスト: **353 pass / 0 fail / 0 skipped**。[final-tests.log](final-tests.log)
- 型検査・コンテンツ・ID・原文・作成日・公開日・更新日保護: 合格、**0 errors / 0 warnings / 36 hints**。[final-check.log](final-check.log)
- 本番用ビルド: 合格、102 HTML・4,351リンク/アセット・SEO/OGP・74 sitemap URL・検索・Analytics・掲載順・履歴保持の統合検査合格。[final-build.log](final-build.log)
- review build: 選択済み35レビュー対象と公開用検索データを維持。下書き隔離・全HTMLのGA無効を確認。
- 全記事本文・metadata・タイトル・日付・URL、承認済みHomeの可視文・代表順、全履歴・折りたたみ条件・Authoring Guide・CSSは04bd3a22から変更なし。追加の新規記事、図解、機能、再編集は行っていない。

### 承認根拠

著者の「PR #68 独立レビュー指摘対応と本番公開」により、04bd3a22の条件付き合格に対する今回の残存指摘対応と検証合格後、追加承認待ちなしでDraft解除・マージ・本番公開・公開後確認を実施することが明示承認されている。本PRだけに適用し、恒久的な承認規約は変更しない。
