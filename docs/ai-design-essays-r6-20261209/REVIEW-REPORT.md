# 三論考 r6 レビュー報告書

最新の第二論考追加修正（デグレード防止・観測不足）は [追加報告書](SECOND-ESSAY-ADDENDUM.md)を参照。下記の文字数・容量と画面は42533126120c90dc55da7b831e039697e84e5156時点の初回r6結果として保全する。

基準ブランチ：codex/ai-design-essays-r5-20261209
基準SHA：64d45eb42d551002f9c135778358014a167f139a
レビュー用ブランチ：codex/ai-design-essays-r6-20261209
制作日：2026-12-09（JST）

## 目的と公開境界

「入口は易しく、分析は深く、結論は明快に」を三稿へ適用する。本文・概要、第一稿の既存図4SVG、Authoring GuideのEssay規約、今回のレビュー資料だけを変更する。既存172原稿、公開状態・ID・URL・分類・初回公開日、GARDEN NOTES、ライフサイクル、ユーザー保存処理、依存パッケージを保全する。第四稿は撤去済みのまま。新しい記事・表紙・付録・ZIPを追加しない。

セルフレビューは独立レビューの代替ではない。著者とAIレビュー担当者のr6確認は未実施。masterへのマージ、本番公開、正式履歴・Analytics台帳の変更は行わない。

## 三稿の改訂と判断の筋道

| 原稿 | 分析と得られる判断 | 条件が変わった場合 |
| --- | --- | --- |
| [第一：業務廃止](../../src/content/essays/rethink-work-before-ai.md) | IPOで入力・処理・成果物・利用者を分け、業務要求を「正しい情報を必要な時点までに渡す」と置く。過去・現状・将来案を比較し、ECRSを残存転記・照合へ適用。従来維持、AI効率化、廃止、既存機能、残務へのAI支援を同じ目的で比較する。不要な再入力を除き、必要な検知と例外判断を残す設計案へつなぐ。 | 統制の代替や障害時の処理が未確認なら、手動確認を残す。現業の提案と権限者の決定は分け、後工程への負担移転、時間と支出削減の違い、再配分先を確認する。 |
| [第二：機能廃止](../../src/content/essays/software-feature-retirement.md) | 標準機能の名称ではなく、集計対象・規則・締め・更新頻度・権限・出力・例外・過去記録から要求適合性を判定。DB・バッチ・帳票等の依存を追い、維持／全面移行／一部移行をTCOとリスクから比較。要求と独立期待値による結果比較、利用先ごとの切替条件、記録保全、回帰検証、撤去へつなぐ。 | 未充足の必須要求はほかの利点で相殺しない。標準機能の制約、費用、移行・復旧リスクが大きければ残す。非表示、利用終了、撤去、データ削除を同一視しない。 |
| [第三：維持・整理](../../src/content/essays/ai-technical-debt-and-maintenance.md) | 開発能力と保守能力を分け、既存作業・追加負担・整理による削減・整理自体の作業を、同じ期間と利用可能な体制で比較する。架空の料金計算3箇所から、探索・仕様解釈・変更・回帰検証という変更費用を分析。AIを仕様理解、依存・影響調査、リファクタリング、テスト、文書整理にも使う。 | 通常保守を負債と呼ばない。異なる要件の無条件な共通化を避け、共通化後も各画面の検証を残す。AIは保守能力も拡張し得る。整理コスト・移行リスク・変更頻度によって当面残すことも選ぶ。 |

第一・第二の企業例、第三の料金計算は架空。Rosariumのリンク・検索・図解・保存データに関する保守は、現行の検証処理にも対応する実装上の事実を扱い、新たな実務経験や成果量は主張しない。

## 文章量・図解数

空白、Front Matter、図内HTML・画像代替文、不可視互換span、Markdown記号・リンクURLを除き、本文・見出し・表・リンク表示文言を数える。同じ算定方法でr5と比較する。

| 原稿 | r5本文 | r6本文 | 主要節 | 図解 |
| --- | ---: | ---: | ---: | ---: |
| 第一 | 1893字 | 2700字 | 4→4 | 1→1（改修） |
| 第二 | 1848字 | 2895字 | 4→4 | 1→1（維持） |
| 第三 | 1664字 | 2928字 | 4→4 | 1→1（維持） |

図のLight/Dark・wide/narrowを独立した概念図の件数に含めない。第一は4SVGを改修、第二・第三の各4SVGは維持する。

## 図解の採否

- 第一：`integration-and-residual-work-*`を過去・現在As-Is・再設計To-Beのフローへ変更。手動の転記・照合、自動連携と残存手順、正常受渡しと異常確認・是正の区別を示す。未来案を実装済みの構成や実測効果としない。
- 第二：`custom-aggregation-retirement-*`を維持。独自集計の経路を終えても、標準集計・後続処理・過去記録は残ることを示す。詳細なDBやバッチの列挙は本文の依存分析で扱い、一図へ詰め込まない。
- 第三：`maintenance-duplication-*`を維持。同一規則の修正箇所と呼出し側の検証範囲の違いを示す。追加の能力・負担図は不採用。共通尺度を置かない増加曲線を避け、期間と対応可能な作業を本文で比較する。

## 既存記事との全文比較

IT投資戦略Book（全体構成と全13章）、`it-strategy-and-not-building.md`を図解の説明を含む原稿で確認。前者は改革主体・分析手法・責任配置・人材育成・投資評価の体系、後者は作る前の機能範囲と内製／既製品／作らないの選択が主題である。

| 重なる領域 | r6での役割と責務分離 |
| --- | --- |
| Book第3・4章のIPO・As-Is/To-Be・ECRS | 定義の長い再掲を避け、連携制約が解消された後の残存手順へ実際に適用。Bookの申請業務例とは異なる問いで分析する。手法の体系と組織論はBookへリンク。 |
| Book第1・11章のTCO・投資判断 | 第二は独自集計の要求・依存・切替へ絞り、NPVやROIの導出を繰り返さない。費用評価は投資評価章へ接続する。 |
| Bookの委任・統制・人材育成 | 第一は廃止権限と残す統制だけ。各稿で組織モデル・育成制度を再展開しない。 |
| 「作る・使う・作らない」の保守能力・余力 | 第三で共通する前提は短く置く。中心は採用済み資産の変更費用と重複設計、AIを整理へ使う実行例。内製・既製品選定表、資産管理アプリ事例、投資判断チェックは再掲しない。 |
| 三稿間の関連 | 第一は業務の存在理由、第二は業務を残す実装方式の終了、第三は継続的な理解と構造整理。相互参照は公開状態に沿う。第一から未公開2稿へリンクしない。 |

共通概念と設計思想は残るが、問い・分析対象・判断結果が異なるため独立維持とする。関連既存記事への改稿・統合・削除は行わない。

## 一次資料の確認（2026-12-09）

| 資料・URL | 確認した範囲 | 原稿との対応と適用限界 |
| --- | --- | --- |
| [Open University: The input–process–output model](https://www.open.edu/openlearn/money-business/business-strategy-studies/introduction-operations-management/content-section-2) | 第2節本文と図の説明、入力資源・相互に関連する処理・出力の関係 | 第一IPO表の見方。具体的な転記例と利用者調査は著者の適用案。図は転載しない。 |
| [GAO: Business Process Reengineering Assessment Guide Version 3](https://www.gao.gov/assets/aimd-10.1.15.pdf) | 序文、目標・顧客要求、関係者、3.1・3.3等の改革判断と事業根拠・費用・リスク | 第一の目的からの再設計と工程全体の評価。米国連邦機関の規則を企業へ転用せず、BPRだけで効果が出るとは主張しない。PDF表紙May1997と公開ページApr1997はそのまま区別。 |
| [愛媛県: 業務改革（BPR）推進業務委託仕様書](https://www.pref.ehime.jp/uploaded/attachment/173905.pdf) | 令和8年3月、PDF1頁のBPR説明、3頁のECRS四語の定義 | 第一のECRS初出。自治体自身による用語使用の一次資料。県の人員・目標・施策成果を架空例や民間企業へ外挿しない。 |
| [GSA: Ten Plays of Our Infrastructure Optimization Approach](https://coe.gsa.gov/2020/09/23/io-update-2.html) | 2020-09-23、Key ConceptsとPlay3のapplication rationalization、業務とアプリ責任者、依存の確認 | 第二の維持・置換・統合・廃止の見方。原資料はアプリ群の合理化であり、機能単位への適用は本稿の提案。 |
| [Google: AIP-180 Backwards compatibility](https://google.aip.dev/180) | 契約としてのAPI、互換性3種類、削除・意味的変更、適用範囲の注記 | 第二の利用側の契約と意味を守る観点。業務全体の版管理ルールとしない。 |
| [SEI: The Future of Managing Technical Debt](https://www.sei.cmu.edu/blog/the-future-of-managing-technical-debt/) | Robert Nord、2016-08-29、内部構造・将来の追加費用、不具合/未実装機能との境界、意図的負債・結合 | 第三で通常保守と負債を区別。三画面の例は架空で、AIが負債を増やすという実証研究として引用しない。 |
| [Martin Fowler: Refactoring](https://refactoring.com/) | 外部の振る舞いを保つ内部構造変更、小さな変換と頻繁なテスト | 第三のリファクタリング説明と仕様変更の差分分離。特定のAIの能力・生産性の根拠ではない。 |

ILOのWork Study原典PDF、CIO CouncilのApplication Rationalization Playbook PDFは今回の取得経路では本文を開けなかった。検索抜粋だけで確認済みにせず、公開原稿の直接根拠には用いない。ECRSは取得できた自治体一次資料、合理化は取得できたGSA公式本文で確認した。保守性・能力・変更費用の本稿での区分と、採用範囲の比較方法は説明上の操作的な整理であり、ISO規格の逐語定義や数値法則とはしない。

## 保全と検証

本文変更対象3稿以外の172原稿を基準SHAと照合する。タイトル・メタデータは概要以外同一、旧h2/h3/spanアンカー、初回公開日・同日last_updatedを保持。第一のpublishedは既存状態、第二・第三はdraft/public:falseのまま。通常出力へ新稿を混入させない。第四稿のURL・図解・レビュー登録を復活させない。GARDEN NOTESの2026-12-08のPWA廃止記録を含む全履歴は基準と同一。

型検査・全自動テスト・通常/レビュービルドと既存SEO・リンク・検索・分類・アクセシビリティ・容量検証を実行する。実表示はEdgeを起動し、三稿×1440/390/320px×Light/Dark、図拡大とSVG文字境界、JavaScript無効、検索、撤去URLの404を確認する。実機端末・Safari/Firefox・スクリーンリーダー・フィールド性能の確認とは区別する。結果は下記の最終検証結果を参照。

## 確認環境

- localhost入口: http://localhost:4333/review-ai-design-essays-r6/
- 第一: http://localhost:4333/essays/rethink-work-before-ai/
- 第二: http://localhost:4333/essays/software-feature-retirement/
- 第三: http://localhost:4333/essays/ai-technical-debt-and-maintenance/
- 既存スマホ用入口（反映後確認）: https://nullcontroller.tail8bbb3b.ts.net:8469/review-ai-design-essays-r6/

```powershell
npm run build
node scripts/build-review.mjs
node docs/ai-design-essays-r6-20261209/prepare-review.mjs
$env:ROSARIUM_DRAFT_PREVIEW=(Get-Content scripts/review-targets.json -Raw | ConvertFrom-Json) -join ','
$env:__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS='nullcontroller.tail8bbb3b.ts.net'
node node_modules/astro/bin/astro.mjs preview --background --host 127.0.0.1 --port 4333
```

停止はこのr6 worktreeで `node node_modules/astro/bin/astro.mjs preview stop`。既存8469番のルートだけ更新し、新規Tailscale設定を追加しない。r5の作業ツリー・localhost4332と過去ZIP経路、他アプリの配信は保全する。オリジンの保存データを削除・移行する処理は追加しない。


## 表示からの修正

第二稿の三列比較表は320pxで一列の文字数が少なくなったため、「選択肢」と「維持・移行の負担と判断条件」の二列へ再構成した。要求、保守、依存、移行、記録、復旧に関する説明は削除していない。共通CSSや文字サイズ・サイト幅を変更せず、記事内の表の構成だけを調整した。


## 最終検証結果

- 型検査：エラー0・警告0。既存のヒント11件は残存し、今回の範囲では共通コードを変更しない。
- 全自動テスト：270件合格、失敗0・skip0。通常ビルド、レビュービルドとも成功。レビュー対象63件、通常HTML221件、レビューHTML223件。
- 内部リンク・旧アンカー・分類・SEO・構造化データ・アクセシビリティ・日付・検索・フィード・ブックマーク・ブラウザ専用仕様の既存ビルド検査を通過。第四稿は6画面条件でHTTP404、現行出力・専用8SVGの残存なし。
- 保全検証：無関係な172原稿、概要以外の三稿メタデータ、GARDEN NOTES、公開サイトマップのURL集合、公開ブックマーク識別情報、公開専用検索索引の通常／レビュー一致を確認。
- Edgeを実起動して18画面条件を描画。横はみ出し・JavaScriptエラーなし、3稿のJS無効閲覧、検索UI、入口の3リンク、図拡大、12SVGの文字境界を確認。狭幅はエミュレーションで実機ではない。実表示画像から三稿の文章・表・図を目視し、第二稿の二列表を再確認。自動合格を著者の編集判断の代替としない。
- 表示証跡：全体21画像（18条件＋JS無効3件）、図18画像をローカルのscreenshots/・figure-screenshots/に保持。GitHubには代表6画面を収録。全体への機密情報・内部AI名称の追加なし。

### 対象ページ容量（HTML gzip）

| 原稿 | バイト | DOM要素 | 旧アンカー保全 |
| --- | ---: | ---: | ---: |
| 第一 | 12441 | 385 | 27 |
| 第二 | 12370 | 359 | 14 |
| 第三 | 12321 | 334 | 16 |

ページ容量は既存上限内。通常出力の単純ファイルサイズ合計はr5の21,011,606→r6の21,022,779バイト（947ファイルのまま）。CSS183,309バイト、JS503,055バイトは同量。既存performance:checkの集計は19.97MiB／上限22.03MiBで合格（同検査の対象と単純合計は異なる）。ページ本文増加による容量増であり、初期表示時間・フィールドCWVの改善効果を意味しない。

### GitHubで確認できる代表完成画面


第一：

![第一PC](screenshots/rethink-work-before-ai-1440-light.jpg)
![第一狭幅](screenshots/rethink-work-before-ai-390-light.jpg)

第二：

![第二PC](screenshots/software-feature-retirement-1440-light.jpg)
![第二狭幅](screenshots/software-feature-retirement-320-dark.jpg)

第三：

![第三PC](screenshots/ai-technical-debt-and-maintenance-1440-light.jpg)
![第三狭幅](screenshots/ai-technical-debt-and-maintenance-390-dark.jpg)

## 未確認事項・残存リスク

- 著者の実物レビューとAI担当者の独立レビューは未実施。読みやすさ・分析の深さの最終受入はレビュー待ち。
- 実機スマホ、Safari/Firefox、スクリーンリーダー実機、フィールドCore Web Vitalsは未検証。公開前に確認すべき範囲は別途判断する。
- 保守能力を測る共通数値尺度や企業での効果実測は置いていない。架空例・操作的定義と一般原則を実証結果へ読み替えない。
- 既存の型ヒント11件は保全。取得できなかった一次PDF2件は本文根拠に使用しない。
- master・本番環境は変更しない。既存未コミットの生成目次監査とreview-targetsの改行差分は今回のコミットへ混入させない。

## 変更ファイル

- docs/ai-design-essays-r6-20261209/.gitignore
- docs/ai-design-essays-r6-20261209/REVIEW-REPORT.md
- docs/ai-design-essays-r6-20261209/browser.mjs
- docs/ai-design-essays-r6-20261209/prepare-review.mjs
- docs/ai-design-essays-r6-20261209/screenshots/ai-technical-debt-and-maintenance-1440-light.jpg
- docs/ai-design-essays-r6-20261209/screenshots/ai-technical-debt-and-maintenance-390-dark.jpg
- docs/ai-design-essays-r6-20261209/screenshots/rethink-work-before-ai-1440-light.jpg
- docs/ai-design-essays-r6-20261209/screenshots/rethink-work-before-ai-390-light.jpg
- docs/ai-design-essays-r6-20261209/screenshots/software-feature-retirement-1440-light.jpg
- docs/ai-design-essays-r6-20261209/screenshots/software-feature-retirement-320-dark.jpg
- docs/ai-design-essays-r6-20261209/update-business-flow.py
- docs/ai-design-essays-r6-20261209/validate.mjs
- docs/authoring-guide.md
- public/diagrams/ai-design-essays/integration-and-residual-work-narrow-dark.svg
- public/diagrams/ai-design-essays/integration-and-residual-work-narrow-light.svg
- public/diagrams/ai-design-essays/integration-and-residual-work-wide-dark.svg
- public/diagrams/ai-design-essays/integration-and-residual-work-wide-light.svg
- src/content/essays/ai-technical-debt-and-maintenance.md
- src/content/essays/rethink-work-before-ai.md
- src/content/essays/software-feature-retirement.md
