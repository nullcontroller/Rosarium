# 事例カードのリンク導線改善（2026-12-04）

## 変更

- 下部の「詳細を見る」が存在したキャリアページの成果紹介カード4件について、タイトルを同じ詳細URLへのリンクへ変更。
- 記事一覧の既存 `content-title` スタイルを再利用。新規CSS・コンポーネントなし。
- 下部リンクと使用されなくなった専用CSS2規則を除去。
- 事例一覧のSeriesIndex / PublicationLinkは既にタイトルリンク方式であるため変更なし。
- src全体を検索し、同じ「詳細を見る」導線の残存なし。

## 保全

4カードのdl全文、リンク先、見出しID、Front Matterの一致を基準コミットc86afe9と比較して確認。記事本文の実績・数値・担当・制約、日付、GARDEN NOTESは変更していない。PWA・ブックマーク・GA4の実装変更なし。

## 検証

- npm run check: 成功、0 errors / 0 warnings、既存4 hints。日付検査の候補通知はリンクUIのみの変更として確認し、日付維持。
- npm test: 254成功、失敗0、skip0。
- npm run build: 成功。リンク、SEO、ナビゲーション、容量、アクセシビリティ、ブックマーク、PWA、用語検索の既存検査を通過。
- Chrome幅1440 / 390 / 320、Light / Dark計6条件: タイトル4リンク、下部リンクなし、下線、フォーカス、Enter遷移、横はみ出しなしを確認。
- スクリーンショットは review-artifacts/case-card-links-20261204 に6点保存。ブラウザーの画面幅検証であり、実機試験ではない。
- 全体ログ: review-artifacts/case-card-isolated-{check,test,build}.log。
- ステージングHTTP200、タイトル4リンク、noindexを実ブラウザーで確認。GA4通信は遷移前に遮断。

## レビュー

https://nullcontroller.tail8bbb3b.ts.net:8453/reviews/case-card-links-20261204/

既存ステージングを置き換えず、独立レビュー経路と必要なハッシュ付きCSS資材のみ追加した。本番未反映・著者レビュー待ち。分類変更等の他案件はこの変更セットに含めない。
