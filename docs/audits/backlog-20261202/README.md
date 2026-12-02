# 依頼回収・検証結果レビュー（2026-12-02）

## 結論

About概念図と事例一覧の共通枠/概念図を実装・検証し、既存の非公開ステージングへ反映した。UI公開候補は0e7e732d6e12b4fc8fb53c3be8ab973f9deee30a（基準fee37ff）。本番masterは変更していない。

用語追加89件を含む1,446項目案は、型検査/240テスト/索引検証とlocalhostのEdge/Chrome検索検証は成功したが、HTML gzip容量137,253byteが既存上限131,072byteを超え、通常ビルドは不合格。ステージング/本番に配信していない。定義の容量合わせ短縮・削除・検証基準緩和は実施していない。

収録適正化は全項目の分類/名称/使用証跡を記録し、20項目の統合候補と8項目の補強候補を提示する。全定義本文は収録価値の観点で通読した。一次資料との全数正誤照合・IPA/AICX全範囲対応は未完了。削除を適用せず、描画/配信構造の改善案を別に提示した。長い静的検索用属性をメモリ上で除く比較では、本文を変えずgzip123,260byteとなった。実装の機能検証や承認の代わりにはしない。

## 成果物

- reference-content-review.md / reference-content-candidates.md / reference-content-decisions.json: 今回の適正化と容量原因・改善案。
- reference-capacity-analysis.json / markup-ablation.json: 容量分解とメモリ上の比較。ファイル書換えによる回避ではない。
- case-term-audit.md / case-coverage.json / case-term-candidates.json: 45原稿の確認、追加/残候補、未確定の分母と網羅率。
- non-functional-plan.md / requirements.json: NFR第1〜3段階の暫定要求・実測・ギャップ・計画。改善実装の承認待ち。
- seo-recruitment-audit.md / live-all-urls.json: sitemap141経路200、未知404、実装と公開情報の監査。GA/SC内部値は未取得。
- visual-design-plan.md / public-visual-inventory.json: 現行126経路の構造監査・規約・各経路検討案。全図の意味/表示監査は未完了。
- mcp-phase0.md / probe: Phase0の隔離stdio試作と設計案。実ChatGPT接続・認証は未確認。Phase1未着手。
- security-findings.md / npm-audit-summary.json: 影響パッケージ12（high5/moderate3/low4）。未修正、依存更新案の承認待ち。
- asset-protection.json / protected-worktrees.json: 既存原稿と他作業ツリーの保護。
- docs/work-tracking/2026-12-02-backlog.md: 依頼状態、変更、未完了、再開手順の正本。

## 検証の区別

|対象|結果|
|---|---|
|UI隔離版・型検査|0 errors / 0 warnings / 2既存hints|
|UI隔離版・全テスト|238/238、失敗/skip0|
|UI隔離版・通常/レビュー|成功、39対象、レビューGA初期化なし|
|UI表示|3経路×2幅×Light/Dark=12条件、横はみ出し/図文字切れ/JSエラーなし。パネルPC2テーマも成功|
|用語作業案・型検査/テスト|成功、240/240（probe2件を含む）|
|用語作業案・通常ビルド|失敗: gzip上限。失敗後の最終レビュービルドは未実行|
|用語作業案・索引|1,446項目/19分類/160原数式/旧アンカーを検証|
|用語作業案・ブラウザー|localhost限定Edge/Chrome各4表示条件、検索/候補/カテゴリ復元/読み込み済索引のオフライン成功|
|SEO公開HTTP|sitemap141URLとUTM付きrootは200、未知パス404。JS/GA実行なし|
|実機/他エンジン|Android/iOS実機、Firefox/WebKit、スクリーンリーダー、フィールドCWVは未検証|
|lint|独立したlint scriptは未設定。型検査と既存検証を実行|

同一Chromium系列のEdge/Chromeを異なるレンダリングエンジンの検証と扱わない。ブラウザー幅エミュレーションを実スマートフォン確認と扱わない。既存PWA/ブックマークの自動検証と、実端末/実更新・復旧試験を区別する。WCAG準拠を宣言しない。検索順位・Googleの実登録数・採用成果は未確認。

## 確認用URL

- https://nullcontroller.tail8bbb3b.ts.net:8450/about/
- https://nullcontroller.tail8bbb3b.ts.net:8450/cases/

ステージングはUI版のみ、用語は基準版1,357項目。用語追加案1,446項目を配信しているURLではない。既存tailnet参加が必要。公開設定・本番・GA4・GARDEN NOTESは変更していない。

## 残る判断

UIの著者レビュー/公開承認、用語統合・削除の個別承認、描画属性分離等の実装範囲、NFR要求水準と改善範囲、図解全体計画、MCP接続方式/設計承認が必要。承認なしにmasterへこの作業案全体をmergeしない。UIのみを公開する場合は0e7e732を対象とし、用語容量不合格を混ぜない。

作業ブランチの保存・pushと、本番デプロイを区別する。本資料は独立した外部レビューの合格証明ではない。
