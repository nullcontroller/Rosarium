> **最新の最終仕上げ・移行レビューは [final-review/REPORT.md](final-review/REPORT.md) を参照してください。** 以下は構成承認時（f132bb5）のレビュー記録です。旧記事の移行状態・ログ・表示証跡は最終報告を正本とします。

# 単発記事7組の統合・ステージングレビュー

作成日: 2026年12月4日（JST）。状態: **原稿・ステージング制作済み／著者・レビュー担当者のレビュー待ち。本番未反映。**

[ステージングのレビュー入口](https://nullcontroller.tail8bbb3b.ts.net:8453/reviews/standalone-integration-20261204/)

ブランチ: `codex/standalone-integration-review-20261204`。基準: `64f711c2e9e1f402f71c0cf78436900f61185887`。本ブランチの最新コミットがレビュー対象です。masterへのマージ・Push、本番ワークフローの実行はしていません。

## 対象7記事

| 組 | ステージング | 旧2記事合計 → 統合本文字数 | 原稿 | 表示証跡 |
| --- | --- | ---: | --- | --- |
| P1 | [IT投資をどう選ぶか ― 作る・使う・作らないをライフサイクルで判断する](https://nullcontroller.tail8bbb3b.ts.net:8453/essays/it-strategy-and-not-building/) | 6,671 → 6,356 | [原稿](../../src/content/essays/it-strategy-and-not-building.md) | [PC](screenshots/P1-pc.jpg)・[スマートフォン](screenshots/P1-mobile.jpg) |
| D1 | [AIを業務へ定着させる ― 役割・教育・評価を一つの運用にする](https://nullcontroller.tail8bbb3b.ts.net:8453/practices/adoption-governance/) | 2,275 → 2,466 | [原稿](../../src/content/practices/adoption-governance.md) | [PC](screenshots/D1-pc.jpg)・[スマートフォン](screenshots/D1-mobile.jpg) |
| S1 | [業務プロンプトの設計 ― 指示・知識・根拠を分け、出力契約まで組み立てる](https://nullcontroller.tail8bbb3b.ts.net:8453/knowledge-context/prompt-structure/) | 10,190 → 9,961 | [原稿](../../src/content/knowledge-context/prompt-structure.md) | [PC](screenshots/S1-pc.jpg)・[スマートフォン](screenshots/S1-mobile.jpg) |
| S2 | [生成AIの評価設計 ― QAを例に、評価データ・指標・回帰検証をつなぐ](https://nullcontroller.tail8bbb3b.ts.net:8453/evaluation-hitl/qa-evaluation/) | 8,836 → 8,883 | [原稿](../../src/content/evaluation-hitl/qa-evaluation.md) | [PC](screenshots/S2-pc.jpg)・[スマートフォン](screenshots/S2-mobile.jpg) |
| S3 | [AIシステムの運用・変更管理 ― 観測、SLO、再評価、復旧をつなぐ](https://nullcontroller.tail8bbb3b.ts.net:8453/architecture/change-and-reevaluation/) | 8,121 → 7,868 | [原稿](../../src/content/architecture/change-and-reevaluation.md) | [PC](screenshots/S3-pc.jpg)・[スマートフォン](screenshots/S3-mobile.jpg) |
| M1 | [Attentionの計算原理と効率化 ― 情報の集約からメモリ転送まで](https://nullcontroller.tail8bbb3b.ts.net:8453/foundations/attention-information-flow/) | 5,001 → 5,374 | [原稿](../../src/content/foundations/attention-information-flow.md) | [PC](screenshots/M1-pc.jpg)・[スマートフォン](screenshots/M1-mobile.jpg) |
| M2 | [生成AIの出力はどう決まるか ― 条件付き確率と生成設定の数理](https://nullcontroller.tail8bbb3b.ts.net:8453/foundations/conditional-probability/) | 9,448 → 8,708 | [原稿](../../src/content/foundations/conditional-probability.md) | [PC](screenshots/M2-pc.jpg)・[スマートフォン](screenshots/M2-mobile.jpg) |

文字数は空白を除いた本文・見出し・表セルを構文解析して計数し、TeX・コード・画像内文字は別扱いです。読了時間・HTML容量・DOM文字列長とは異なります。数の削減は品質目標にしていません。

## 変更したこと

- 元記事の境界ではなく、中心の問い、前提、原理、具体策、評価の順へ節を再配置しました。201の元セクションについて継承・再配置・重複結論の整理を台帳へ記録しています。
- 共通の導入・結論を整理し、概要を本文導入のコピーにしないよう短くしました。
- Temperatureの要約を詳細導出へ統合し、同じSoftmaxの再説明を整理しました。固定条件下の候補確率の表記を対応させ、系列長はL、TemperatureはTとして区別しています。
- 元記事の数式・本文中の出典URL・既存アンカーを保全しました。統合元側の節には名前空間付きの互換アンカーを設けています。
- 既存の図解を説明対象の近くへ配置しました。図解資材の再設計や件数目標による追加は行っていません。
- 改訂7記事と、それらを表示する3カテゴリのレビュー版更新日を12月4日へ揃えました。初回公開日は維持しています。GARDEN NOTESは変更していません。

## 保護・公開境界

Book・連載・事例の本文、章数、順序、ID、URL、日付は変更していません。用語・数式集の追加候補、依存更新、KaTeX対策、MCP、資産管理アプリの改訂は混在させていません。

比較用の旧7原稿は、元のID・URL・本文・公開状態を維持しています。**旧記事を統合済み・退役へ切り替える処理は未実施**です。通常一覧・検索では旧記事も参照可能です。今回のレビュー入口は新しい7原稿だけを案内します。最終的なライフサイクル・旧URL案内・更新履歴は、本文のレビュー後に承認範囲を確認して反映します。

共有レビュー対象リストは既存の対象を残したまま7件を追加しました。対象を7件だけに置換する試行で既存レビュー群の保全テストが失敗したため、既存のマージ方式へ戻して再検証しています。テストを削除・緩和していません。

## 検証結果

| 項目 | 結果 |
| --- | --- |
| 型検査・コンテンツ検査 | 合格、0 errors・0 warnings、既存4 hints |
| 自動テスト | 250件合格、失敗・スキップ0件 |
| 通常ビルド | 合格。リンク、SEO、日付、ID、アクセシビリティ、性能上限、PWA、ブックマーク、用語検索の検査を含む |
| レビュービルド | 合格。共有44対象を保全、全HTMLでGA4初期化なし |
| 数式・出典・アンカー | 原数式の意味対応、本文中の出典URL、旧アンカー欠落0、重複ID0 |
| PC・狭幅表示 | 1440・390・320px × Light・Dark × 7記事＝42条件。ページ横はみ出し・画像取得失敗・ページ実行エラー0 |
| 実際のHTTPS配信 | 7記事ともHTTP 200、固定スナップショットのHTMLハッシュと一致 |
| ステージングの検索 | 新しい統合原稿への到達を確認 |
| ブックマーク | 隔離ブラウザーで追加・再訪時復元・解除を確認 |
| オフライン | ステージングPWAで取得済みのAttention統合記事をオフライン再表示し、新本文を確認 |

表示試験はWindowsのChromeによる画面幅エミュレーションです。スマートフォン実機、Safari・Firefox、スクリーンリーダー、フィールドCore Web Vitalsは未検証です。長い独立数式の式内スクロールは既存方式を維持しています。ページの横はみ出しがないことと、長い式がすべて一画面に収まることは別です。

検索・ブックマーク・オフラインの実操作は隔離した検証用保存領域で行いました。既存利用者のデータを削除・変更していません。全記事・全経路のオフライン操作や旧版からの実利用者PWA更新を網羅した試験ではありません。

## ステージングと復旧

既存の限定8453番の転送先を使用し、認証・Tailscale設定は変更していません。配信プロセスの対象を確認して、新しい固定スナップショットへ切り替えました。旧図解レビューの`staging-site-r29`と今回の旧スナップショットは保存しています。

配置時にレビュー用PWAの既定8450番を実際の8453番へ合わせ、robotsを取得拒否としました。サイトのPWA・GA4・ブックマーク実装は変更していません。通常ビルドの成功と、実際のステージング配信確認を分けて記録しています。

## 証跡・再現

- `section-ledger.json`: 元セクションの配置・整理
- `source-evidence.json`: 基準となる14原稿の見出し・アンカー・ハッシュ
- `preservation.json`: 数式・出典・アンカー・HTML容量の検査
- `display-results.json`: 42条件の表示・DOM・ラボ測定。navigationMsはローカル配信の単回値で、フィールド指標ではありません
- `staging-snapshot.json`／`staging-verification.json`: 固定版と実HTTPS配信・操作の検証
- `scope-verification.json`: 7原稿以外の本文、図解資材、Book、履歴の保全
- `logs/`: 型検査、250テスト、両ビルド、表示・保全・ステージングのログ
- `screenshots/`: ステージングから取得したPC・スマートフォン幅の14枚

`compose.mjs` は固定したGit基準から再構成する編集作業の再現用です。既存原稿を上書きするため、確認用の隔離作業ツリーでのみ使用してください。通常のビルド・実行時処理には組み込んでいません。ブラウザー検証は既存のPlaywright環境を使用し、新しい依存関係を追加していません。

編集品質の自己確認を、独立したレビュー担当者の合格とは扱っていません。次は著者とレビュー担当者による、7記事全体の構成・重複・説明の完結性の確認です。
