# 事例カテゴリ入口の図解修正漏れ：原因・修正・検証報告

作成日：2026-12-05。基準：9d42ddc2f2c39222277f5262f0fa2ded203bdff8（調査開始時の最新master）。

## 追加再精査（最新）

前回サイトマップをHTMLグループとして維持した判断は不十分だった。文字の「↓」による接続が残っていたため、同じ基準で追加修正した。現在は事例・About・サイトマップの3入口を修正済み。用語・数式集・旧記事入口も加え、全11入口・66条件で実描画を再確認した。全261テスト、型検査、ビルド成功。

[追加描画66条件](supplement-after-browser.json)・[既存アンカーと事例内容の保全](supplement-preservation.json)・[追加ステージング18条件](supplement-staging-browser.json)。

## 原因

**公開対象のソースにノード図への修正が入っていなかった。キャッシュを削除して解消する問題ではなかった。**

- case-familiesのPC/狭幅・Light/Dark全4SVGは、ソース・生成資材・本番応答がSHA-256で完全一致。いずれもノードを表すrectが0件だった。
- 狭幅2資材には中央の縦点線が実在し、生成HTMLもこの旧SVGを参照していた。
- 現行Git履歴で事例図の最終変更は4387eae。直近のカードリンク修正・キャリア図解追加には事例図の修正が含まれていなかった。別ブランチの過去のノード図試作8e788a6は現在のmasterの祖先ではない。未統合の試作を公開済みと扱わない。
- 新規の隔離Chromeで本番を開き、オンライン再取得したSVGとSWキャッシュ済みSVGが同じ旧ソースに一致することを確認。オフラインでも同じ旧図が出た。利用者のAndroid実機キャッシュを取得したものではない。
- 本番SWは85e43bdf439fbd0a。ローカル生成物との差はCONFIGのversion値だけで、処理本体・対象URL・資材一覧は一致。SVG本体の差し替え漏れをSWの異常と判断しない。
- HTTP Cache-Controlはmax-age=600秒。SWは当該の非immutable SVGをネットワーク優先・no-cacheで取得する。利用者のブックマークや保存データ、Cache Storageを消す対処は行っていない。

証拠：[ソース・本番照合](source-production-audit.json)、[SW比較](worker-comparison.json)、[隔離した本番キャッシュ確認](browser-cache-audit.json)。

## 修正内容

### 事例入口

- 業務実務・個人開発を同じ段・同じ寸法の明確なノードにした。
- 業務実務から仮想設計へ1本だけ派生線を引き、「実務の条件を変える」と表示。個人開発から仮想設計への線は設けていない。
- 「業務での経験」「個人での経験」「実務成果とは区別」で意味を表示。色だけに区別を依存させない。
- 意味のない中央点線を廃止。図内で伝わる内容を反復していたキャプションを除いた。各事例の課題・担当・判断・成果は一覧側の既存情報をそのまま使用。
- PCは680×208、狭幅は280×208の専用構成。狭幅は仮想設計ノードを全幅へ配置し直し、文字を縮めずに表示する。従来のPC230px高・狭幅260px高から占有高さを減らした。

### 他入口の監査と修正

「Rosariumとは？」の知識体系図にも、文字と丸印だけの表現が残っていたため、同じ配色・角丸・線幅の7ノードへ修正した。4専門領域を対等に接続し、キャリアと全領域共通の用語・数式集を区別する。処理順・因果関係を表す矢印は付けていない。狭幅は2×2の領域ノードと中央の短い接続線を使い、外周の戻り線を避けた。

IT戦略・企画、DX、システム設計、AI・数理の入口は文章と一覧であり、同じ枠なしSVGはなかった。図を一律に追加しない方針を維持。トップの矢印はリンクのUI、サイトマップは初回の維持判断を撤回し、5ノードとSVG接続線へ追加修正した。既存の役割説明、双方向の整合関係、フィードバック文、本文・10導線は維持した。キャリアの2図はノード・接続線を備えており維持。用語・数式集入口はコード確認の対象とし、初回54条件には含まれていなかったが、追加66条件で実際の画面を確認した。

[入口別の判断台帳](gateway-audit.json)。

## 保全と変更範囲

- 変更した公開実装はcases.astro、about.astroの図解寸法と8SVG、重複キャプション、sitemap.astroの関係図と専用スタイル。新規ライブラリ・共有表示基盤の変更なし。
- 全記事Markdownは基準版から変更なし。分類、事例の事実・本文・概要・並び順、記事ID、公開URL、アンカー、記事への導線を維持。
- 修正前後54描画条件でアンカーと事例カード全文・リンクの一致を確認。図を除いたcases/aboutの本文とリンクも本番基準版と一致。
- 表示修正に限定し、既存の更新日・GARDEN NOTESは維持。SWとブックマークの実装・保存構造・キャッシュ基準は変更していない。
- 旧SVG原本はGit履歴とローカルの修正前資材証跡に保全。既存の画像URLも維持。

[保全・容量比較](preservation-and-capacity.json)。

## 検証

| 項目 | 結果・範囲 |
|---|---|
| 型検査 | npm run check成功（0 errors / 0 warnings、既存4 hints） |
| 全テスト | 最終状態で261件成功、失敗0、skip0。今回のノード・派生線の回帰検査7件を含む |
| 通常ビルド | 成功。リンク・SEO・アクセシビリティ・容量・ID・PWA・ブックマーク・用語検索の既存検査を維持 |
| 入口の描画 | 初回は9経路×6条件＝54条件。追加確認は用語・数式集・旧記事入口を含む全11経路×6条件＝66条件。横はみ出し・ページエラーなし |
| 事例の完成画面 | 修正後の全6条件を実画像で確認。ノード、接続線、前後文章、現行・過去事例の境界を含むページ全体を確認 |
| SVG文字配置 | 全8資材の実描画で文字の重なり・SVG外へのはみ出し0件 |
| ステージング | cases/about/sitemap×6条件＝18条件、HTTP200・画像読込・横はみ出しなし。noindex・解析初期化除去を確認 |
| キャッシュ回帰 | 隔離したローカルの同じSW実装へ旧SVGを入れ、ネットワークで新SVGを取得・保存、オフライン再表示を確認 |
| 保存データ | 上記隔離試験の合成ブックマークが前後で完全一致。実利用者のブラウザー・保存データは未操作 |

修正前後・ステージングはChromeの画面幅による検証。Android/iOS実機、Firefox/Safari、実利用者のキャッシュは未確認。自動検査と完成画像の目視確認を分けて実施した。独立したレビュー担当者による承認とは扱わない。

キャッシュ試験はlocalhostで対象SWを手動登録した隔離試験。本番の自動登録をlocalhostでも許可する変更を行ったものではない。[試験結果](cache-regression.json)。

- cases HTML：40,138→39,993 bytes、gzip：11,681→11,649 bytes。
- about HTML：34,216 bytesで不変、gzip：10,933 bytesで不変。
- 8SVG合計：16,470→22,462 bytes。SVG内のノードはページ本体DOMへ追加しない。
- ビルド全体：19.59MiB / 既存上限21.23MiB。容量・性能基準の緩和なし。

全体ログ：[型検査](logs/check.log)、[全テスト](logs/test.log)、[最終ビルド](logs/build.log)。Git版ログは行末空白のみ除去し、原ログはローカル証跡に保管。

描画結果：[修正前54条件](before-browser.json)、[修正後54条件](after-browser.json)、[ステージング12条件](staging-browser.json)、[SVG配置](svg-layout.json)。

## 修正前後の画像

画像は実際にレンダリングしたもの。図だけでなく、全体画面も各条件で保存した。

| 幅・配色 | 修正前の全体 | 修正後の全体 | 図の比較 |
|---|---|---|---|
| 1440px / light | [修正前](screenshots/before-cases-1440-light.jpg) | [修正後](screenshots/after-cases-1440-light.jpg) | [前](screenshots/before-cases-figure-0-1440-light.png) / [後](screenshots/after-cases-figure-0-1440-light.png) |
| 1440px / dark | [修正前](screenshots/before-cases-1440-dark.jpg) | [修正後](screenshots/after-cases-1440-dark.jpg) | [前](screenshots/before-cases-figure-0-1440-dark.png) / [後](screenshots/after-cases-figure-0-1440-dark.png) |
| 390px / light | [修正前](screenshots/before-cases-390-light.jpg) | [修正後](screenshots/after-cases-390-light.jpg) | [前](screenshots/before-cases-figure-0-390-light.png) / [後](screenshots/after-cases-figure-0-390-light.png) |
| 390px / dark | [修正前](screenshots/before-cases-390-dark.jpg) | [修正後](screenshots/after-cases-390-dark.jpg) | [前](screenshots/before-cases-figure-0-390-dark.png) / [後](screenshots/after-cases-figure-0-390-dark.png) |
| 320px / light | [修正前](screenshots/before-cases-320-light.jpg) | [修正後](screenshots/after-cases-320-light.jpg) | [前](screenshots/before-cases-figure-0-320-light.png) / [後](screenshots/after-cases-figure-0-320-light.png) |
| 320px / dark | [修正前](screenshots/before-cases-320-dark.jpg) | [修正後](screenshots/after-cases-320-dark.jpg) | [前](screenshots/before-cases-figure-0-320-dark.png) / [後](screenshots/after-cases-figure-0-320-dark.png) |

### 390px Lightの図解比較

| 修正前 | 修正後 |
|---|---|
| ![修正前：文字・矢印と中央点線](screenshots/before-cases-figure-0-390-light.png) | ![修正後：3ノードと単一の派生線](screenshots/after-cases-figure-0-390-light.png) |

About：[PC修正前](screenshots/before-about-1440-light.jpg) / [PC修正後](screenshots/after-about-1440-light.jpg)、[狭幅修正前](screenshots/before-about-390-dark.jpg) / [狭幅修正後](screenshots/after-about-390-dark.jpg)。

## ステージングと公開境界

- [事例の修正版](https://nullcontroller.tail8bbb3b.ts.net:8453/reviews/entry-diagram-correction-20261205-r2/cases/)
- [サイトマップの修正版](https://nullcontroller.tail8bbb3b.ts.net:8453/reviews/entry-diagram-correction-20261205-r2/sitemap/)
- [Rosariumとは？の修正版](https://nullcontroller.tail8bbb3b.ts.net:8453/reviews/entry-diagram-correction-20261205-r2/about/)

共有ステージングの既存資材は上書きせず、今回のレビュー専用パスへ画像を配置。他レビューと独立したHTTP200の完成画面を確認した。

**本番未反映・今回の修正版のレビュー／著者承認待ち。** 本番masterは調査基準の正常版を維持している。[AGENTS.md](../../AGENTS.md)の「対象版について裕太朗の本番公開の明示承認を得た場合のみ」に従う。今回の修正が公開されたとは報告しない。公開承認後は最新masterとの整合確認・再検証・本番配信の確認を行う。

## サイトマップの追加修正画像

| 幅・配色 | 修正前 | 修正後 |
|---|---|---|
| 1440px / light | [全体](screenshots/supplement-before-sitemap-1440-light.jpg) | [全体](screenshots/supplement-after-sitemap-1440-light.jpg) / [図](screenshots/supplement-after-sitemap-figure-0-1440-light.png) |
| 1440px / dark | [全体](screenshots/supplement-before-sitemap-1440-dark.jpg) | [全体](screenshots/supplement-after-sitemap-1440-dark.jpg) / [図](screenshots/supplement-after-sitemap-figure-0-1440-dark.png) |
| 390px / light | [全体](screenshots/supplement-before-sitemap-390-light.jpg) | [全体](screenshots/supplement-after-sitemap-390-light.jpg) / [図](screenshots/supplement-after-sitemap-figure-0-390-light.png) |
| 390px / dark | [全体](screenshots/supplement-before-sitemap-390-dark.jpg) | [全体](screenshots/supplement-after-sitemap-390-dark.jpg) / [図](screenshots/supplement-after-sitemap-figure-0-390-dark.png) |
| 320px / light | [全体](screenshots/supplement-before-sitemap-320-light.jpg) | [全体](screenshots/supplement-after-sitemap-320-light.jpg) / [図](screenshots/supplement-after-sitemap-figure-0-320-light.png) |
| 320px / dark | [全体](screenshots/supplement-before-sitemap-320-dark.jpg) | [全体](screenshots/supplement-after-sitemap-320-dark.jpg) / [図](screenshots/supplement-after-sitemap-figure-0-320-dark.png) |

追加ログ：[型検査](logs/supplement-check.log)、[261テスト](logs/supplement-test.log)、[ビルド](logs/supplement-build.log)。
