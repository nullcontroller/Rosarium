# GARDEN NOTES 整理 本番反映結果

- 著者の明示承認後、2026年12月6日に公開。
- 公開コミット: `fca1a072566dc5e1cc30713486d92832b323edf3`
- 基準master: `c1cc4fe00200e300b465c2caea73fdca63344762`
- 早送りPushのみ。履歴改変・強制Pushなし。他案件・記事原稿の変更なし。
- 公開URL: https://rosarium-tech.com/garden-notes/
- GitHub Pages: https://github.com/nullcontroller/Rosarium/actions/runs/47630249591 （成功）

## 公開前再検証

型検査、283自動テスト（失敗・skip 0）、通常ビルドと全付随検証に合格。173原稿の本文・メタデータ・日付の不変を再確認。全体容量20.57 MiB / 上限22.03 MiB。レビュー版から実装変更なし。

## 本番確認

`production-result.json` と `screenshots/production-*` に証跡を保存。

- Home / Garden Notes の1440・390・320px × Light/Dark、計12画面の取得と横はみ出し検査に合格。
- 全25日付・53トピックのタイトルを承認版データと全件照合。訂正1件の保全とキーボード展開に合格。
- 36種類の関連リンクがHTTP 200。
- Garden Notesのcanonicalが正規本番URLと一致。
- Service Worker資材HTTP 200。ローカルビルドのPWA・bookmark検証も合格。既存利用者データを削除・変更する対処なし。
- GA送信遮断を最初のブラウザー遷移前に適用。
- 実画像の代表目視: Home 1440px Light、Garden Notes 390px Dark。全12画面を目視済みとは扱わない。

## 残存制約

Edgeのviewportエミュレーションであり実機ではない。Android実機、Safari、Firefox、スクリーンリーダー、既存利用者のService Worker更新完了は今回未検証。今回、PWA・bookmark実装は変更していない。フィールドCWVや読込時間の改善を実測したとは扱わない。

公開後の証跡追加は専用ブランチのみへ保存し、本番再デプロイは行わない。
