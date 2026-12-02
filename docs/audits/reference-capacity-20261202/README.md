# 用語収録案・容量改善レビュー 2026-12-02

1,446項目・19カテゴリを維持し、静的FAQの検索用2属性だけを省く実装。定義短縮・削除・統合・不足用語の実反映は0。段階描画と依存更新は設計/計画のみ。

ステージング: https://nullcontroller.tail8bbb3b.ts.net:8450/reference/

## 提出資料

- capacity-design.md / capacity-comparison.json: 属性依存、容量原因、全4資料の本文/アンカー/索引同一性
- editorial-proposals.json/.md: 統合候補20項目（16グループ）と補強8項目の原文・修正案・旧名/アンカー維持策
- new-term-proposals.json/.md: 未反映の追加案28項目。うち情報の完全性/スーパーキーは事例の分母に加えない基礎語候補。転置索引は検索インデックスの同義語にしない
- case-coverage-final.json / case-coverage.md: 45事例の項目別証拠・独立定義URL・判定・除外理由と分母
- progressive-rendering-design.md: 3方式比較、表示/検索分離、アンカー/no-JS/オフラインの具体案
- dependency-update-plan.md / dependency-paths.json / registry-fix-candidates.json: 12パッケージの経路・影響・修正版・保守的計画
- category-counts.json: 19カテゴリの収録件数
- search-paired.json: 同一プロセス・交互80回の同条件ベンチマーク。索引/関数は不変なので速度向上の因果は主張しない
- carry-forward.md: 独立UI・図解/NFR/MCPの承認境界と残作業

## 結果

基本用語集 gzip 137,253→121,275 bytes（上限131,072）。HTML748,704→571,974 bytes。DOM8,906→8,906。定義本文と数式の圧縮で回避していない。

45事例の必要概念は原稿×概念920、完全収録779、84.67%。内訳: 収録済み 779 / 要補強 21 / 未収録・追加案あり 97 / 要用法確認 13 / 要別名補強 10。これは意味を区別して確定した照合表に対する率であり、無限の関連語彙や全IPA/AICX項目の網羅を意味しない。曖昧なGPT/Copilot等を特定製品へ推定しない。

型検査0 error/0 warning/既存hint3、自動241/241、通常/レビュー両ビルド成功。Edge/Chrome各4表示条件、全4資料JS有無32条件、補助パネルLight/Dark、ステージングPWAオフライン検索・ブックマーク保全成功。検証ログ/画像はZIPのevidence。

## 未実施・承認待ち

実Android/iOS/macOS、Firefox/WebKit、実インストールPWA、スクリーンリーダーの総合試験、今回以外の2版Service Worker切替試験は未実施。SW更新チェックとキャッシュ削除によるIDB保全は実施したが、2版更新合格へ読み替えない。

統合/補強/追加案の適用、段階描画、依存更新、本番反映は未実施。著者レビューを待つ。UIのみの公開候補0e7e732は独立したまま。用語案は容量合格であってもコンテンツの最終承認を代行しない。記事の公開日/更新日/GARDEN NOTES/GA4/PWA/IndexedDBコードは今回変更していない。
