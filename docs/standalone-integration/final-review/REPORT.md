# 単発記事7組：最終仕上げ・統合元移行レビュー

作成日：2026年12月4日（JST）。状態：**編集・移行実装・検証・ステージング反映済み／最終レビュー待ち。本番未反映。**

[ステージング：7記事の入口](https://nullcontroller.tail8bbb3b.ts.net:8453/reviews/standalone-integration-20261204/) ／ [Git差分：構成承認版から本ブランチ](https://github.com/nullcontroller/Rosarium/compare/f132bb5fb2bfe2c893dc68def282d8bc681e8ec4...codex/standalone-integration-review-20261204)

専用ブランチ：`codex/standalone-integration-review-20261204`。この報告を含む最新コミットが対象版です。構成承認版は `f132bb5`。ZIPは再作成していません。

## 記事と編集結果

全7記事の「統合記事のまとめ」を「まとめ」に変更しました。旧見出しのIDは非表示アンカーで保全し、新しい見出しと同じIDになる場合は見出し側へ一本化しています。単なる見出し名の置換で本文を壊さないよう、数式・引用・表・コードと本文を分けて確認しました。

### P1 IT投資をどう選ぶか ― 作る・使う・作らないをライフサイクルで判断する

[完成記事](https://nullcontroller.tail8bbb3b.ts.net:8453/essays/it-strategy-and-not-building/) ／ [原稿](../../../src/content/essays/it-strategy-and-not-building.md) ／ [PC](../screenshots/P1-pc.jpg) ／ [スマートフォン幅](../screenshots/P1-mobile.jpg)

本文を敬体に統一。保守・廃止責任を扱う自己参照を説明文へ変更し、投資判断の入口から価値・総コスト・標準環境・撤退までを一記事として接続。ROIの厳密式と概念モデルの区別、著者のレガシー保守経験を維持。

### D1 AIを業務へ定着させる ― 役割・教育・評価を一つの運用にする

[完成記事](https://nullcontroller.tail8bbb3b.ts.net:8453/practices/adoption-governance/) ／ [原稿](../../../src/content/practices/adoption-governance.md) ／ [PC](../screenshots/D1-pc.jpg) ／ [スマートフォン幅](../screenshots/D1-mobile.jpg)

導入・教育・評価・継続判断を常体に統一。重複する教育効果へのリンクと、隣接する同義の小見出しを整理。操作習得だけでは足りなかった著者の経験を維持。

### S1 業務プロンプトの設計 ― 指示・知識・根拠を分け、出力契約まで組み立てる

[完成記事](https://nullcontroller.tail8bbb3b.ts.net:8453/knowledge-context/prompt-structure/) ／ [原稿](../../../src/content/knowledge-context/prompt-structure.md) ／ [PC](../screenshots/S1-pc.jpg) ／ [スマートフォン幅](../screenshots/S1-mobile.jpg)

「この資料」を本稿の文脈へ変更。三つの情報の役割と六つの責務を区別する説明を維持。旧AI Designへの宣伝文を除去し、Brownらの同一文献を一件へ集約。

### S2 生成AIの評価設計 ― QAを例に、評価データ・指標・回帰検証をつなぐ

[完成記事](https://nullcontroller.tail8bbb3b.ts.net:8453/evaluation-hitl/qa-evaluation/) ／ [原稿](../../../src/content/evaluation-hitl/qa-evaluation.md) ／ [PC](../screenshots/S2-pc.jpg) ／ [スマートフォン幅](../screenshots/S2-mobile.jpg)

「前ページ」の導入をQAシステムの評価範囲の説明へ置換し、本文を敬体に統一。途中の「はじめに」と重複した結語を整理。RAGAS・FActScoreは公刊版とプレプリントを一つの文献項目へ併記。Wilson区間・標本条件・工程別指標を維持。

### S3 AIシステムの運用・変更管理 ― 観測、SLO、再評価、復旧をつなぐ

[完成記事](https://nullcontroller.tail8bbb3b.ts.net:8453/architecture/change-and-reevaluation/) ／ [原稿](../../../src/content/architecture/change-and-reevaluation.md) ／ [PC](../screenshots/S3-pc.jpg) ／ [スマートフォン幅](../screenshots/S3-mobile.jpg)

本文を常体にそろえ、観測・構成版・SLO・変更評価・復旧の流れを維持。内容のない分類用見出しを互換アンカーへ変更。NIST AI RMF 1.0はDOIと公開案内を一件へ統合し、一般原則・説明モデル・設計仮説の区別を維持。

### M1 Attentionの計算原理と効率化 ― 情報の集約からメモリ転送まで

[完成記事](https://nullcontroller.tail8bbb3b.ts.net:8453/foundations/attention-information-flow/) ／ [原稿](../../../src/content/foundations/attention-information-flow.md) ／ [PC](../screenshots/M1-pc.jpg) ／ [スマートフォン幅](../screenshots/M1-mobile.jpg)

計算原理への旧記事的な自己参照を、後半の実行方式への接続文へ変更。本文を常体へ統一し、KVキャッシュとQuery・Key・Valueの用語案内を一か所へ集約。オンライン集計、計算量、IO、近似の成立条件を維持。

### M2 生成AIの出力はどう決まるか ― 条件付き確率と生成設定の数理

[完成記事](https://nullcontroller.tail8bbb3b.ts.net:8453/foundations/conditional-probability/) ／ [原稿](../../../src/content/foundations/conditional-probability.md) ／ [PC](../screenshots/M2-pc.jpg) ／ [スマートフォン幅](../screenshots/M2-mobile.jpg)

Temperatureを新しい別記事として紹介する途中の導入を、条件付き確率からlogitへ進む接続文へ変更。top-k・top-pの重複見出しを整理。自己回帰モデルという対象範囲、数式・不等式・境界条件を維持。

## 統合元の保全と移行

統合元7原稿は削除せず、本文は構成承認版と改行コードを正規化して一致しています。metadataで既存の`retired`状態を指定し、既存の互換URL生成へ登録しました。旧ID、旧URL、初回公開日、過去の履歴は保全しています。統合先を含む14原稿の初回公開日を比較しています。

| 統合元ID・URL（維持） | 統合先と既定の節 | 旧アンカー数 |
|---|---|---:|
| `essays/ai-investment-value-cost-evolution` | [`essays/it-strategy-and-not-building`](https://nullcontroller.tail8bbb3b.ts.net:8453/essays/it-strategy-and-not-building/#former-ai-investment-value-cost-evolution) | 6 |
| `practices/education-and-capability` | [`practices/adoption-governance`](https://nullcontroller.tail8bbb3b.ts.net:8453/practices/adoption-governance/#former-education-and-capability) | 6 |
| `knowledge-context/instruction-knowledge-evidence` | [`knowledge-context/prompt-structure`](https://nullcontroller.tail8bbb3b.ts.net:8453/knowledge-context/prompt-structure/#former-instruction-knowledge-evidence) | 14 |
| `evaluation-hitl/datasets-and-regression` | [`evaluation-hitl/qa-evaluation`](https://nullcontroller.tail8bbb3b.ts.net:8453/evaluation-hitl/qa-evaluation/#former-datasets-and-regression) | 18 |
| `architecture/observability-and-slo` | [`architecture/change-and-reevaluation`](https://nullcontroller.tail8bbb3b.ts.net:8453/architecture/change-and-reevaluation/#former-observability-and-slo) | 16 |
| `foundations/attention-efficiency` | [`foundations/attention-information-flow`](https://nullcontroller.tail8bbb3b.ts.net:8453/foundations/attention-information-flow/#former-attention-efficiency) | 8 |
| `foundations/temperature-design` | [`foundations/conditional-probability`](https://nullcontroller.tail8bbb3b.ts.net:8453/foundations/conditional-probability/#former-temperature-design) | 16 |

合計84アンカーを、統合先に残した対応節へマッピングしています。全対応は [`src/data/standalone-integrations.mjs`](../../../src/data/standalone-integrations.mjs)、生成HTMLとの照合は [migration-verification.json](migration-verification.json) に収録しています。

- 旧URLはHTTP 301ではなく、既存方式のHTTP 200のHTML互換ページです。meta refresh、JavaScriptの`location.replace`、手動リンクを使用します。既知の旧アンカーはJavaScriptで対応節へ案内し、クエリーを保全します。JavaScript無効時は既定の統合先の節へ案内します。
- 通常一覧・AI分類・検索・サイトマップから統合元の現行記事としての重複を除去しました。保存領域では旧記事として確認できます。
- 既存の互換ページが統合元を参照していた箇所も、最終の統合先へ変更し、転送の連鎖を防ぎました。IT戦略・企画の旧`#investment`も入口ページに互換アンカーを残しています。
- 通常ビルドでは旧URLを`noindex,follow`、canonicalを統合先の記事URLとし、統合先は自己canonical・サイトマップ掲載を確認しました。レビュー用HTMLは別途noindex・GA初期化なしです。
- ブックマークの保存方式・schema・既存データは変更していません。既存カタログに任意の節付き後継URLを渡す最小限の拡張を行い、今回の7件だけへ設定しました。他の統合済み記事の既存の解決方法は維持しています。

## 検証結果

| 対象 | 結果 |
|---|---|
| 型検査・内容・記事ID | 合格、0 errors・0 warnings、既存4 hints |
| 全自動テスト | 254件合格、失敗・スキップ0件 |
| 通常ビルド | 全工程成功。203 HTML・12,170リンクと資材、SEO、日付、アクセシビリティ、容量、PWA、用語検索を検証 |
| レビュービルド | 成功。従来の対象を含む44件を維持し、公開検索索引の一致・GA除外を確認 |
| 7記事の数式・出典・旧アンカー | 欠落0、HTML内重複ID 0。前回の明示した表記対応以外に数式を変更していない |
| 表示 | 1440・390・320px × Light/Dark × 7記事＝42条件。ページ横はみ出し・画像取得エラー・実行エラー0。前後本文を含む画面も確認 |
| 旧URLの実ブラウザー遷移 | 7記事 × 既定/途中/末尾の旧アンカー＝21経路で対応節とクエリー保持を確認 |
| 旧ブックマーク | 隔離Chromeで7件の旧保存を再現。保存データ不変、7件のリンクと節への到達を確認 |
| 新ブックマーク | 登録・別ページを経た復元・解除を確認 |
| 検索 | IT・AI・プロンプト・回帰・運用・Attention・Temperatureで検索し、旧7記事の索引混入なし、統合先7記事への到達を確認 |
| PWA・JavaScript無効 | 統合先のオフライン閲覧、旧ブックマークの後継参照、JavaScript無効時の7記事の本文・まとめを確認。旧URL直接オフラインには後述の制約あり |
| ステージング | HTTPS配信の7記事が固定スナップショットとSHA-256一致。PC/スマートフォン幅14枚を取得 |

既存の固定件数テストは、承認された7件の移行を明示した集合へ更新しました。旧退役案件の本文保全・日付検証は残し、今回の7件の本文・初回公開日・全アンカー・保存データの不変性も追加しました。テストの削除・スキップや品質上限の緩和は行っていません。

## 容量・性能

同一Windows Chrome、ローカルHTTP、同じ画面条件と操作で比較しています。表のDOMと移動時間は1440px/Lightの各記事1回です。通信・CPUスロットリングなしのラボ単回値であり、実機の応答分布やフィールドCore Web Vitalsではありません。

| 記事 | HTML未圧縮bytes 前→後 | DOM 前→後 | navigation ms 前→後（単回） |
|---|---:|---:|---:|
| P1 | 58,636 → 58,849 | 644 → 645 | 420.6 → 599.7 |
| D1 | 42,520 → 42,360 | 409 → 411 | 143.2 → 135.4 |
| S1 | 127,424 → 126,987 | 2442 → 2445 | 407.7 → 563.3 |
| S2 | 130,489 → 130,208 | 2577 → 2583 | 274.1 → 310.1 |
| S3 | 98,866 → 98,617 | 1860 → 1870 | 253.9 → 264.9 |
| M1 | 206,277 → 205,886 | 4524 → 4529 | 288.4 → 303.7 |
| M2 | 231,863 → 231,479 | 5201 → 5207 | 310.1 → 358.8 |

通常ビルド総容量は **20.06 → 19.55 MiB**、既存上限 **21.23 MiB** 内です。最大HTMLは671.4 KiB（既存FAQの専用上限で検証）、最大JS 171.4 KiB、CSS 99.8 KiB、画像1,001.1 KiB。用語検索は1,357項目・160数式を維持し、生成索引234,206 compressed bytesです。定義原稿は変更せず、索引内の旧リンクは共通の移行解決で更新されます。通常検索の索引は138→131ページとなり、差分7件は今回の統合元です。件数の減少を性能成果とは扱いません。

CSSなど既存資材の上限や検証基準、PWAの容量制限は変更していません。長い独立数式の式内スクロールは既存方式を維持しています。ページ横はみ出し0は、すべての数式が一画面に収まることを意味しません。

## GARDEN NOTESと日付

「関連する技術記事の統合と説明構造の改善」を2026年12月4日の一つのトピックとして準備しました。7統合先の`revised`と7統合元の`integrated`を分けて記録し、個別履歴へ連動しています。過去のエントリーは変更していません。初回公開日は不変です。

**12月4日は今回のステージング改訂日であり、本番公開済みの日付ではありません。** 本番公開の最終承認時に、実際の反映日へ対象14記事・履歴・必要な一覧の日付を再照合し、別日になれば同じ変更内容の記録日を整合させます。庭・AI一覧・IT戦略一覧・システム設計一覧・DX一覧・保存領域・GARDEN NOTESは表示内容との整合に必要な範囲だけ更新しています。

## Gitと他案件の保護

監査時の最新`origin/master`は `b5a4f9cd19f91c499cd917ca88fd589c2f5e1043`、共通祖先は`fee37ff1142140f82816cd207e35bf9ab24049c7`です。仕上げコミット前はmaster側15／レビューブランチ側4コミットの分岐でした。masterには不採用の旧図解版が含まれるため、無条件に取り込んでいません。承認済み図解品質改善`64f711c`を基準にしたレビュー内容を維持しています。

masterへのマージ・Push・履歴改変・強制Push・公開ワークフロー実行はしていません。Book・連載・事例の原稿と章構成、用語・数式集の原稿、図解資材、依存関係、Service Worker・IndexedDB保存処理、GA4は今回の差分に含めていません。関連導線の設定は統合先へ更新しています。別作業ツリーには触れていません。

masterとの差で用語資料に残っているものは不採用図解とその日付等で、基本用語集の差分はありません。別案件の拡充候補や依存更新を取り込んだり、巻き戻したりしていません。将来の本番統合では、master上の不採用版の撤回と承認済み図解改善の反映を通常の履歴付き変更として扱い、対象差分を再確認する必要があります。本タスクでmasterの履歴を修正していません。

## 残存する制約・未検証

- **旧URLの直接オフライン閲覧**：既存のPWAはnoindex互換ページを保存対象外とするため、ネットワーク切断時は503のオフライン案内になります。実際に確認しました。旧ブックマークは統合先の節へ解決し、事前閲覧済みの統合先はオフラインで参照できます。互換ページを新たにキャッシュする変更はしていません。観測ログは[offline-legacy-observation.log](offline-legacy-observation.log)です。
- 検証はWindows Chromeの画面幅エミュレーションです。スマートフォン実機、Safari・Firefox、支援技術による読み上げ、フィールドCWV、既存利用者の全PWA更新経路は未検証です。
- 著者・レビュー担当者による今回の完成版の最終確認、本番反映、実際の本番反映日での履歴確定は未実施です。セルフレビューを独立レビューの合格とは扱っていません。

## 証跡・再開

- [記事別編集判断](../finishing-edits.json)、[数式・出典・アンカー](preservation.json)、[移行対応の検証](migration-verification.json)
- [42条件の表示記録](display-results.json)、[容量・単回性能比較](performance-comparison.json)、[実ブラウザーの移行・検索・PWA](browser-migration.json)
- [ステージング一致検証](staging-verification.json)、[Git確認](git-state.json)、[テスト・両ビルド等のログ](logs/)
- [PC・スマートフォン幅の最終ステージング画像14枚](../screenshots/)

旧`site-r2`とそれ以前のスナップショットを保持し、既存8453番の配信先だけを`site-final-r1`へ切り替えています。Tailscale・認証・接続設定は変更していません。ステージング再起動が必要な場合は、現在の配信プロセスの参照先を確認してから同じ固定スナップショットを使用し、他案件の配信を上書きしないでください。

再検証：`npm run check` → `npm test` → `npm run build` → `node scripts/build-review.mjs`。追加の移行検証は `node docs/standalone-integration/final-review/verify.mjs` と `browser.mjs`。`compose.mjs`は旧構成承認版の再現用であり、最終仕上げ後の原稿へ実行しません。
