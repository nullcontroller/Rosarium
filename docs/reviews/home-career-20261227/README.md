# 庭のキャリア発信構造の最適化 — 独立レビュー

## 対象と公開状態

基準 master: `643a3a0c37cd8252a4e3c8d43b5dbf011ddb5aef`。新規PRの差分のみをレビューする。本番公開は未実施・承認待ち。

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
- OS自動追従の実装とLight/Dark変数は変更していない。今回のDark実画面確認は著者へ依頼中。未確認のまま合格扱いしない。

## 実画面

| 対象 | 改訂前 | 改訂後 |
| --- | --- | --- |
| PC / Light | [before-pc.png](before-pc.png) | [after-pc.png](after-pc.png) |
| 390px / Light | [before-mobile.png](before-mobile.png) | [after-mobile.png](after-mobile.png) |
| 更新対象の多い履歴 / Light | [before-notes-mobile.png](before-notes-mobile.png) | [閉状態](after-notes-closed-mobile.png) / [開状態](after-notes-open-mobile.png) |
| 320px / Light | — | [after-mobile-320.png](after-mobile-320.png) |

## レビュー観点と残存事項

指定文・代表順が意図どおりか、履歴の情報を残したまま一覧を短くできているかを確認する。認知負荷の軽減について読者評価は実施していない。Dark実画面の確認結果と独立レビュー・本番公開承認は別途記録する。
