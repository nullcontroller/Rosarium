# 依存パッケージ12件の保守的更新計画（更新未実施）

2026-12-02のnpm auditとlockfile v3、実インストールのpackage.json、npm registryの版情報を照合。critical0/high5/moderate3/low4の12パッケージ。複数の経路・ラッパーを含み、独立した脆弱性が12個という意味ではない。`dependency-paths.json` はoptional/peerを含む実解決経路と版、`registry-fix-candidates.json` は修正版候補とengines。root KaTeX0.18.7とは別に、脆弱な0.16.47が2か所にある。

|対象（現行）|実経路・影響範囲|修正候補・更新時の注意|
|---|---|---|
|astro 7.3.3|直接依存。動的タグXSSとNode adapter画像経路。現行は静的出力、Node adapter未採用で公開サーバー側経路は該当しないが、ビルド依存として管理|7.4.7。Node最低版が22.23.4へ上がるためpackage engines/CI/開発機の整合確認を先行。現環境24.15.0・CI24との整合を確認して別案件で更新|
|fast-uri 3.1.8|@astrojs/check→language-server→volar-service-yaml→yaml-language-server→ajv。URI正規化/エンコード処理。公開サイトのクライアントAPIではなく開発検査経路|3.1.9。親依存の許容範囲でlock更新し、checkと不正URI/metadata検査を回帰|
|katex 0.16.47（2経路）|rehype-katex直下、micromark-extension-math直下。既存prototype pollutionを前提に読み取り側のgadgetが成立。KaTeXだけで汚染が始まるという説明は誤り。管理原稿のビルド境界も監査する|修正版>=0.18.2、候補0.18.7。親が^0.16.0を要求するため通常lock更新では解消しない。下記の個別承認・回帰が必要|
|micromark-extension-math 3.1.0|remark-math→本パッケージ→KaTeX。間接警告であり独立の数式処理脆弱性と重複集計しない|最新版3.1.0でも旧KaTeX範囲。上流修正版待ち、または限定overrideを個別評価|
|rehype-katex 7.0.1|直接依存→KaTeX。生成HTML/MathMLと数式アクセシビリティへの影響|最新版7.0.1。auditが示す1.2.0への変更は大幅なダウングレード。採用しない|
|remark-math 6.0.0|直接依存→micromark math→KaTeX。Markdown数式構文処理|最新版6.0.0。auditの3.0.1案は大幅ダウングレード。採用しない|
|sharp 0.35.4|astroのoptional依存。librsvg経由、Linux glibcで攻撃者制御SVGを処理する場合のメモリ破壊等。Windows実行環境とLinux CIの露出を区別|0.35.5（librsvg2.63.2）。プラットフォーム別optional lockを維持し、SVG/画像変換と成果物差分を確認|
|smol-toml 1.8.0|astro→TOML処理。prototype関連入力検査。公開クライアントではなくビルド入力境界|修正1.9.0、候補1.9.1。1.8.1はregistry上に存在せず、架空の修正版を指定しない|
|source-map-js 1.2.1|astro→magicast等→source-map。セクションoffsetによるDoS。開発/ビルドで扱うsource map入力を制御|1.2.2。ソースマップ付きビルド、エラー表示・検査を回帰|
|undici 7.29.1 / 8.10.2|cheerio→7系、astro→unifont→8系。HTTP応答/キャッシュ/TLS等の複数助言。Node内蔵fetchとnpm導入版を混同しない|7.30.1 / 8.12.2を各親の系列内で解決。8系Node>=22.19。custom TLS関数等の条件をraw advisoryごとに確認。全体を一律8系に置換しない|
|vite 8.3.0|astro→Vite。Windows launch-editor、開発サーバーの取得/公開制御。公開静的PagesはViteサーバーを稼働しない。開発サーバーを外部露出しない運用を維持|8.3.3。開発、review/prodビルド、静的アセット参照、HMRを確認。公開サイトの停止が必要な修正とは扱わない|
|zod 4.6.5|astro→zod。巨大コレクションの検証でメモリ枯渇。content configを検証するビルド入力で使用、公開検証APIはない|>=4.6.6。Astro更新で4.6.7等に進む場合は解決版を再監査。schemaエラー検出、ID/lifecycle/不正原稿拒否が維持されること|

## 更新の順序と影響管理

1. P1: 変更セットを分離し、Node基準・CIの確認→Astro7.4.7の互換範囲更新→親が許すpatch/minorを明示してlock更新。production原稿/UI改修と同じcommitにしない。
2. clean `npm ci` をWindowsとLinux CIで実行。現在のnode_modules共有junctionから得た版とlock版は一致したが、共有環境だけで再現性合格とは判断しない。
3. KaTeXの限定overrideは0.x minorを跨ぐ。上流対応版の有無を再確認し、対応がなければ**著者承認を受けてから**採用試験。数式160出現、既存数式定義、inline/display、MathML、CSP、CSS/フォント、スマートフォン、no-JSとパネルを比較する。数式を削除・画像化して回避しない。
4. check/全テスト/prod/review、検索/候補/パネル、PWA2版更新、bookmark、記事ID/アンカー、資産サイズ、Linux画像処理を再検証。新規auditを保存し、残存理由を個別記録。
5. 基準commit・package.json/lockの対を保全し、未公開変更セットで失敗したらその対へ戻す。依存更新を公開する場合は通常のステージング・著者承認を経る。

今回は調査・計画のみ。package.json、package-lock.json、インストール済み依存の変更は0。`npm audit fix --force`未実行。静的ホスティングだから影響ゼロ、管理原稿だから安全、とは判定しない。

## 一次資料

- Astro: https://github.com/advisories/GHSA-mh32-jxcr-mh9f / https://github.com/advisories/GHSA-r3h5-4585-7x3w
- KaTeX: https://github.com/advisories/GHSA-238p-pmpm-9mq7
- sharp: https://github.com/advisories/GHSA-wq5f-xc86-pv6w
- fast-uri: https://github.com/advisories/GHSA-w74x-v6f9-j3xg
- smol-toml: https://github.com/advisories/GHSA-r4xh-jqrq-34v2
- source-map-js: https://github.com/advisories/GHSA-68fv-2mgg-jv7q
- undici: https://github.com/advisories/GHSA-2m5v-pch6-74hx （他の助言はraw audit内viaのURL）
- Vite: https://github.com/advisories/GHSA-587h-7wmj-h5pm
- Zod: https://github.com/advisories/GHSA-mrhx-c7xc-m3w5

raw auditには各パッケージの全via助言・範囲・npmのfixAvailableを保持。上記は主要条件の一次照合であり全助言のexploit試験ではない。
