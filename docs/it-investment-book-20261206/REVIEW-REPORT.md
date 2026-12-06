# IT投資戦略Book レビュー報告書

## 対象版と公開状態

書名：AI時代のIT投資戦略。副題：企業が蓄積すべきは技術ではなく判断力である。

Book ID：`essays/ai-investment-strategy`。予定URL：`https://rosarium-tech.com/essays/ai-investment-strategy/`。主領域は既存のIT戦略・企画、既存小分類は価値設計。新分類・ライブラリ・共通UIは追加していません。

ブランチ：`codex/it-investment-book-20261206`。基準HEAD：`be7b5f2dea0dfe6c7ad3b1e5b0f56f4ebac61cd2`。確認したremote master：`9bce378ec282c117117f6a9e8c83e3c84561f9d3`。実装SHAはGit履歴及びREVISION.jsonを参照。

全15ページはdraft/public:falseです。初回公開日は未設定で、公開承認・実公開時に設定します。旧Essay、記事ID、公開日、更新履歴、SVG48資材は今回変更していません。前段の統合候補を基準としており、このブランチをそのままmasterへマージしないでください。

## 目次と編集判断

序章と全体目次、三部11章、判断チェック、終章、参考資料の15ページです。経済的寿命・費用評価、FDE・業務知識境界、役割・委任と責任など、連続する説明は同じ章にまとめました。章数削減・追加を目標にせず、短い説明を更に分割していません。終章と付録は参照目的が異なるため独立させました。

| ページ | 本文文字数 | 図 | 原稿 |
| --- | ---: | ---: | --- |
| 序章・目次 | 2643 | 1 | [ai-investment-strategy](../../src/content/essays/ai-investment-strategy.md) |
| 01. 技術の寿命とIT投資の評価 | 1853 | 1 | [investment-lifetime](../../src/content/essays/ai-investment-strategy/investment-lifetime.md) |
| 02. FDEへの投資と判断能力の所在 | 1659 | 2 | [fde-and-capabilities](../../src/content/essays/ai-investment-strategy/fde-and-capabilities.md) |
| 03. 現業から業務を構造的に理解する | 1716 | 1 | [business-analysis](../../src/content/essays/ai-investment-strategy/business-analysis.md) |
| 04. 業務を見直し、要求と要件へつなぐ | 1201 | 1 | [to-be-and-requirements](../../src/content/essays/ai-investment-strategy/to-be-and-requirements.md) |
| 05. 人間・AI・システムの役割と責任 | 1658 | 1 | [delegation-and-responsibility](../../src/content/essays/ai-investment-strategy/delegation-and-responsibility.md) |
| 06. 業務知識とコンテキストを継承する | 1154 | 1 | [knowledge-and-context](../../src/content/essays/ai-investment-strategy/knowledge-and-context.md) |
| 07. 小さく検証し、業務成果を評価する | 1456 | 1 | [validation-and-outcomes](../../src/content/essays/ai-investment-strategy/validation-and-outcomes.md) |
| 08. 判断能力が残る組織モデル | 1517 | 1 | [organization-models](../../src/content/essays/ai-investment-strategy/organization-models.md) |
| 09. 現業の自律性と専門支援・統制 | 1986 | 1 | [governance-and-risks](../../src/content/essays/ai-investment-strategy/governance-and-risks.md) |
| 10. 人材育成・評価・知識継承 | 881 | 1 | [learning-and-inheritance](../../src/content/essays/ai-investment-strategy/learning-and-inheritance.md) |
| 11. システムと組織能力への資源配分 | 1880 | 0 | [resource-allocation](../../src/content/essays/ai-investment-strategy/resource-allocation.md) |
| 12. 付録：IT投資と業務改革の判断チェック | 677 | 0 | [checklist](../../src/content/essays/ai-investment-strategy/checklist.md) |
| 13. 終章：企業自身が改革を続けるために | 600 | 0 | [conclusion](../../src/content/essays/ai-investment-strategy/conclusion.md) |
| 14. 付録：参考資料と参照先 | 1982 | 0 | [references](../../src/content/essays/ai-investment-strategy/references.md) |

原稿対応はcontent-map.json。元の21626字をブロック単位で全件照合し、見出しレベルの整形と「本稿→本書」以外はそのまま分配しました。NPV数式・成立条件・表・出典・仮想申請業務・反論・判断チェックを維持しています。新しい論点や実績は加えていません。原稿スナップショットはsource-integrated.mdです。

図12点は一度ずつ配置。図ごとの章対応はcontent-map.jsonのfigures欄。既存SVGは変更・削除せず、専用表紙だけをSVGで制作しました。

## 既存機能と移行案

既存series/order/publication_format:bookによる目次、前後章、現在位置、補助パネルを再利用しています。Book目次と全章間リンクはレビュー出力で検証済みです。目次ルートに全体説明と序章を置き、chapter番号は01〜14、orderは1〜14で対応します。

新Bookは通常ビルドの一覧・サイトマップ・検索索引・ブックマークカタログ・PWA候補から除外されます。これは未公開制御です。公開Bookの検索・ブックマーク・オフライン利用まで成功したという意味ではありません。読書進捗機能はソースの調査で見つからず、本件では追加しません。

旧2EssayからBook各節への45アンカー対応をanchor-migration.jsonへ作成し、全ての移行先節が生成HTMLに実在することを確認しました。これは移行設計であり、今回のBook移行はruntimeへ適用していません。承認後は旧2Essayを既存lifecycleで退役扱いとし、一覧・検索・feedから重複排除、既存ブックマークを既存compatibility catalogue経由でBookへ解決する案です。IndexedDB保存値は書き換えません。

現ホスティングの既存方式はHTTP 200の互換HTML＋canonical/noindex＋JavaScript/meta移動であり、HTTP 301ではありません。HTTP 301は実装・検証していません。200互換案の採用には例外承認が必要です。認証、DNS、ホスティング設定を変更していません。旧原稿とGit履歴を保全し、公開時に初回日・更新日・GARDEN NOTES・検索索引・RSS/JSON Feed・PWAを一体で整合させる必要があります。

内部リンクの変更は新Book内の章目次だけです。旧記事の参照リンク・既存本文は変更していません。ステージングではBook目次と前後章を独立prefixへ変換し、他案件のレビュー経路を保全しました。

## 検証結果

- 型検査：0 errors / 0 warnings（既存7 hints）。check全工程合格。
- 自動テスト：276件合格、失敗・skip 0。新規3件で全原稿ブロック・12図・未公開制御・45移行先案を検証。
- 通常ビルド：全工程成功。SEO、リンク、PWA、既存検索、用語集、ブックマーク、アクセシビリティ、容量基準を含みます。
- レビュービルド：61対象合格。15Bookページを選択的プレビューし、GA初期化なし・noindex・通常索引への漏洩なし。
- 実描画：Windows Edgeのviewport emulation。15ページ×3幅×2配色＝90画面。全図decode成功、横はみ出しなし、pageerrorなし。JavaScript無効15ページでも本文・図解を参照。全画面証跡と6コンタクトシートを保存し、シートで全ページの配置・Light/Darkを確認しました。これはスマートフォン実機・独立レビューではありません。
- staging：実HTTPSから目次と第1章の遷移を確認済み。既存共有検索索引とService Workerは上書きしていません。

本文検査は新Book分15件を含む174原稿へ正当に更新し、未公開状態を全件assertしました。ブックマーク検査はタイトル文字列の部分一致による誤検出を、カタログの完全なtitle/successor.title欄の検査へ修正。ID非掲載・カタログ完全一致の検証も維持しています。品質上限は変更していません。

## 容量・性能

同一のレビューHTMLとNode gzip/Cheerioで測定。単一EssayはHTML 142711 bytes、gzip 36174 bytes、DOM 1327。Book各ページはHTML 36118〜52574 bytes、DOM 361〜668。

ページ単位の負荷は減少しますが、全章を読む場合は共通HTML/目次が繰り返され、総HTMLは621138 bytesに増えます。通信量全体が減ったとは主張しません。通常ビルド容量20.06 MiB / 21.37 MiBで既存基準内。新Bookは未公開のため、この総容量に全章は含みません。公開構成へ切り替えた全サイト容量・キャッシュ容量の最終測定は公開前の検証事項です。

読込の比較はperformance.json。Windows Edge、1440px、同一PC loopback、無制限通信、SW遮断、新規context、各3回のlab値です。公開ネットワークやfield CWVへ一般化できません。旧Essay load中央値507.6ms、Book各ページload中央値224.9〜314.6ms。

## レビューと残存事項

ステージング：[Book全体構成](https://nullcontroller.tail8bbb3b.ts.net:8451/reviews/it-investment-book-20261206-r1/)。原稿はsrc/content/essays/ai-investment-strategy.mdと同名ディレクトリ。

セリーヌ独立レビュー待ち。本番公開は未実施。masterマージ・旧Essay本番退役・本番URL移行は未実施です。

未確認：Android/iOS実機、Safari/Firefox、スクリーンリーダー、フィールドCWV、実公開構成でのBook検索・既存bookmark移行・PWA更新/オフライン保存。draftは既存仕様でPWA保存対象外なので、そのオフライン利用を合格扱いしていません。公開時は移行方式承認と対象版の明示承認後、候補全体を公開状態へ切り替えて再検証してください。

ZIPは作成していません。ログ、90画面、台帳、差分をこのディレクトリに保存しました。

## 追加の移行試験

既存compatibilityDestination関数を再利用したレビュー専用HTTP 200エンドポイントで、旧45アンカーの遷移とクエリー保持を実ブラウザーで確認しました（legacy-preview.json）。旧本番URLや本番compatibility登録は変更していません。301の検証ではありません。
