# Rosarium 技術的負債整理 レビュー報告書

## 結果と公開境界

基準masterは fca1a072566dc5e1cc30713486d92832b323edf3。実装コミットは 230d4c2761097401ee16756a6882bf9b7e566500。専用ブランチは codex/technical-debt-cleanup-20261206。安全なA/B整理を実装・検証し、Cを提案、Dを保全した。本番・master・公開承認方式は変更していない。独立レビューは未実施であり、セルフチェックをセリーヌレビューと称しない。

ステージング: https://nullcontroller.tail8bbb3b.ts.net:8451/reviews/technical-debt-cleanup-20261206-r1/

既存レビューURLを上書きせず、通常の製品構成をレビュー用noindex・GAなしで配置した。内部ページと資材は新URL配下。検索の結果URLとブックマークのcatalogueは既存コードに従って共有rootを使う。PWAのstaging originは8450なので8451では自動登録されない。PWA実機確認の代替とはしない。

## 現状分析

追跡1860ファイル、原稿173、public資材444、部品41、文書・証跡874を基準に棚卸しした。主要モジュール、CSS、コンテンツとライフサイクル、資材hash、ビルド・検証・生成スクリプト、テスト、文書、依存、PWA・配信・GitをA/B/C/D台帳に整理した。静的参照・生成出力による全体棚卸しであり、全コード行の手動意味監査、全記事本文の再編集、全221ページの全画面目視を実施したという意味ではない。

正規GitリポジトリはD:/50.GitHub/50.Rosarium/Rosarium。外側のD:/50.GitHub/50.Rosariumにはoriginを持たない管理領域と大量の未追跡ファイルがあったため、触れていない。正規repoの49worktreeの状態を記録した。他worktreeの変更、未統合ブランチ、ネットワーク設定を変更していない。実本番への前回デプロイSHAと開始masterが同一であること、今回の作業後もmasterのSHAが同一であることを確認した。

## 分類と実施内容

| 分類 | 台帳件数 | 処理 |
|---|---:|---|
| A 安全な不要資産 | 2 | 未参照部品・専用CSS・未使用依存を整理 |
| B 外部仕様不変の改善 | 4 | 読取重複と運用文書の正本案内を整理 |
| C 設計判断・別案件 | 8 | 実装せず、根拠とリスクを提出 |
| D 保全 | 12 | コンテンツ、互換性、承認証跡、現行機能を維持 |

1. ActionLink.astroはsourceのimport、動的登録、Markdown、生成221ページのすべてに利用箇所がなかった。部品1ファイルと専用CSS4規則を除去した。削除前実装はGit履歴に保全。
2. 現行GlobalSearchはpagefind.js APIを直接使用している。@pagefind/default-uiの利用元・依存元はなく、パッケージ、専用型宣言、専用CSS1規則を除去。他のlocked version/integrityはすべて不変。
3. 現行検証15本に重複した再帰走査と、3本に重複したgzip検索fragment読取をscripts/lib/build-files.mjsの2関数へ集約。列挙順、入出力、symlink非再帰、欠落・破損時の失敗を保持した。巨大な検証基盤は導入していない。
4. 16本の変更検証スクリプトにある360個の既存assert式が不変であることを照合。既存テストの削除・skip・期待値緩和はない。ネスト・隠しファイル・非HTML・欠落root・日本語payload・破損gzip/JSONの境界テストを3件追加した。
5. READMEの古いAI主軸説明・旧分類を現行4専門領域へ整合させ、分類・制作・履歴・互換・図解のルールは既存の正本へリンクした。リポジトリ保守規則を追加し、現行仕様・承認証跡・生成物の役割を分離した。公開記事とGARDEN NOTESには変更を加えていない。

削除ファイルは src/components/ActionLink.astro のみ。public資材、原稿、過去報告書、旧URL、ブランチは削除していない。詳細根拠はaction-link-proof.json、default-ui-proof.json、lockfile-preservation.json、debt-ledger.jsonを参照。

## 変更前後の構造

| 対象 | 変更前 | 変更後 |
|---|---|---|
| サイト実行構成 | Markdown → Astro → 静的HTML、検索・PWA・IDB | 同一 |
| 検証のファイル読取 | 検証ごとの同じwalk/fragment実装 | 検証の判定を保持し、小さな共通readerを利用 |
| 検索UI | 独自UIと未使用標準UI依存が併存 | 独自UIと既存検索APIのみ |
| 文書の規則 | READMEに旧説明と分類規則の複製 | 現行説明と正本文書への案内 |
| 証跡 | 歴史資料と生成物が作業ごとに追加 | 重要証跡は保持、比較生成物は既存の非追跡出力領域へ |

## 容量・構成指標

今回の新規レビュー証跡を除いた、製品・既存証跡・保守文書の比較（primary-metrics.json）。削減件数は成果目標ではない。

| 指標 | 前 | 後 |
|---|---:|---:|
| 追跡対象ファイル | 1860 | 1862 |
| srcファイル | 310 | 309 |
| src行数（Markdown含む） | 60345 | 60302 |
| scriptsファイル | 182 | 184 |
| scripts行数 | 12953 | 12965 |
| public資材 | 444 / 5.10 MiB | 同一 |
| 既存文書・証跡と保守文書 | 874 / 124.18 MiB | 875 / 124.18 MiB |
| 全追跡容量（今回証跡除外） | 141323463 bytes | 141316620 bytes |
| 直接依存（dev含む） | 16 | 15 |
| lock packages（root含む） | 531 | 530 |
| 通常build出力 | 21654601 bytes | 21654079 bytes |
| CSS総量（全bundle） | 183596 bytes | 183073 bytes |
| JS総量（全bundle） | 539407 bytes | 539407 bytes |
| Home HTML / DOM | 39705 bytes / 324 | 同一 |
| 事例入口HTML / DOM | 40069 bytes / 357 | 同一 |
| 基本用語HTML / DOM | 687465 bytes / 8367 | 同一 |

buildの既存予算: 全体20.57 MiB / 22.03 MiB。最大CSSは99.8 KiBから99.2 KiB。上限・検証基準は変更していない。今回の証跡追加でレビュー用docs容量は増える。物理worktree容量には隔離インストールと比較・通常・レビュー出力も含まれ、作業前の同等物理測定がないためディスク削減率を主張しない（worktree-size.json）。

## 時間・ラボ性能

before-runs.json / after-runs.json / interim-shared-installation-runs.jsonにコマンド・status・実行時間を保存。初回の共有インストールと、最終の隔離インストール、OS cache条件に差があるため、所要時間の差をリファクタリングの高速化効果とは扱わない。通常ビルドは前95.69秒、最終96.91秒、テストは前11.51秒、最終14.23秒。各1回の測定であり、速度改善の根拠にはしない。

別途、同一ローカルHTTP配信、Edge 390×1000 Light、CPU/通信制限なし、SW無効、fresh context、各ページ各版5回を交互に測定した（lab.json）。本番・実機・フィールドCWVではない。LCP中央値はHome 304→336ms、事例376→392ms、用語集788→836ms、CLSはいずれも0。数十msの差やホスト競合があり、性能向上を主張しない。通信量は各例で523bytes減少。容量上限と画面構造を維持し、全件描画8367 DOMの改善は別設計課題として残した。

## 品質検証・保全

- 型検査: error 0 / warning 0 / 既存hint 8。途中、比較用生成出力をdocs下に置いたことでhintが増えたため、既存除外のdist-design-review/baselineへ移設した。tsconfig・基準・ソース検査対象は変更していない。最終結果はafter-check.log（再検証232.63秒、final-check.json）。
- 自動テスト: 前283 / 後286すべて合格。失敗・skip 0。
- 通常・レビュービルド成功。SEO、a11y、内部リンク、URL、構造化データ、ナビ、記事ID、日付、公開制御、検索、用語、Book、PWA、bookmark、容量の既存検証に合格。
- 全221 HTMLの本文テキスト、見出しID、リンク、画像、DOM数、title、description、canonical、robotsを比較し一致。
- sitemap.xml、rss.xml、feed.xml、feed.json、bookmarks.jsonはbyte単位で一致。
- 原稿173、public444、migration28に履歴/互換/PWAの3正本を加えた648ファイルのhash不変。
- 用語集: 4原稿、1357独立項目、160数式、圧縮index234206bytesを保持。定義の短縮・削除・分類変更なし。
- PWA: 148対象URL、360資材が同一。CSS hash変更によりworker versionのみ通常更新。保存schema・cache上限・旧URL解決は無変更。
- 描画: 代表8ページ×3幅×Light/Darkを両版で96画面、48組比較。45組はJPEG byte一致。3組は全画素の成分差3/255以内で、前後の目視でもレイアウト差なし。完全一致とは区別する（visual-differences.json）。全画面の目視をしたとは扱わない。
- 全96描画で横はみ出し・pageerror 0。代表の事例390 LightとBook1440 Dark、差分3組を目視確認。
- 操作: 全カテゴリ横断検索、検索解除時のカテゴリ復元、サイト内検索、補助パネル開閉、bookmark登録後再読込、JS無効時の静的定義閲覧が合格。390pxの検索操作も別途確認。
- 実workerを隔離ブラウザーで登録し、オンラインで訪問・検索してからoffline再読込。保存済み用語ページ、用語検索、事前queryのサイト検索が合格。未訪問全サイトのoffline保証へ拡張しない。
- ステージング実HTTPSでHome→事例へ遷移、noindex・GAなし・pageerror 0を確認。

初期QAにはFAQをdetailsと誤認したセレクタと、IDB保存完了前のassert、モバイル検索欄の開閉前提の問題があった。製品コードや合格基準を変えず、実装されたFAQ要素と非同期完了待ちに修正し再検証した。初期結果と最終結果は区別して保存している。

## 残存リスク・提案

1. npm auditは前後とも12影響パッケージ（high 5 / moderate 3 / low 4）。astro、fast-uri、sharp、smol-toml、source-map-js、undici、vite、zodと数学系依存。個別経路・locked version・advisory・fixAvailableはdependency-plan.json。静的配信とbuild/dev環境の影響を分け、依存更新は別変更セットで検証する。KaTeX overrideは既存の隔離試験承認を採用承認へ読み替えない。
2. 既存文書・証跡約124.18 MiBは保全。外部アーカイブ化は重要証跡の可用性と参照を守る承認案件。
3. 同一内容の公開SVG2組は異なるURLで利用され得る。URL契約未確認の統合・削除は行わない。
4. global.css / Site.astro / case-diagrams.tsの規模だけを理由とした全面分割はしない。責務の変更が必要な箇所を今後小さく評価する。
5. 未統合ブランチ、旧メタデータ、歴史的生成スクリプトを保全。利用箇所が不明なものを不要扱いしない。
6. Android実機、Safari、Firefox、スクリーンリーダー、長時間稼働、フィールドCWVは未実施。性能測定はローカルラボのみ。
7. 共有node_modulesのnpm lsには既存の環境依存問題があった。最終版は別のnpm ci --ignore-scriptsで検証し、共有実体を変更していない。隔離treeにはoptional sharp-wasm32のextraneous表示1件があるがnpm ls終了は0。全lock整合・buildが成功している。自動削除しない。

## 次の操作と再開

セリーヌの独立レビューと著者による対象版の本番承認を待つ。C項目を承認済みと解釈しない。レビューURLとこの台帳から再開し、原稿・public・旧URL・ユーザーデータを変更しない。masterへのmerge、production deploy、branch deletion、force pushは未実施。

変更ファイルはchanged-files.txt、差分はsource.diff、対象SHAはREVISION.json、分類はdebt-ledger.md/json、個別ログとscreenshotsを参照。
