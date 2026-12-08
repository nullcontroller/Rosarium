# 三論考 r5 レビュー報告書

基準SHA: ca4bbebb793a7ef5a85921f9382cc15d849360c7
ブランチ: codex/ai-design-essays-r5-20261209
最新指示により第四論考は制作中止。第一・第二の事例変更と第三論考の継続をレビュー対象とする。

## 第一：AI導入の前に、廃止できる業務を探せ
架空の企業で、システム刷新による自動連携後も、従来の転記・照合が一部残っている事例へ変更。月次報告の説明を可視本文・概要から除去。ECRSのEliminateを起点に、不要な作業の廃止と必要な統制・例外処理・障害検知の維持を分ける。
現業の提案と権限者の決定、後工程への負担移転、法令/契約/統制、資源配分を簡潔に残す。自動連携だけで全照合が不要になるとはしない。図も以前の手作業と刷新後の連携、残存手順の必要性確認へ差替え。架空事例であり著者の実務や実測成果ではない。

## 第二：機能を廃止するという設計 ― ソフトウェアの引き算
必要な集計業務を続けながら、独自集計を標準機能へ移す架空の企業システムの事例へ変更。開発当初の必要性と現在の必要性を区別する。要求充足、依存先、出力の意味/形式、利用者、保存記録、段階的切替、戻せる範囲、回帰検証を扱う。
標準側の制限、移行/教育/確認の費用があるため一律の廃止は勧めない。Rosariumの更新ボタン/PWA/Service Worker/Manifest/旧キャッシュの事例は可視本文から除去。図も、独自集計廃止後に業務と過去記録を保つ比較へ差替え。架空事例を著者の業務経験にしない。

## 第三：AIで作ったものを、誰が維持するのか
r4の本文と図を維持。第四論考への関連記事リンク1件だけ、既存の「コード生成の評価と受入条件」へ接続し直す。リンク文言以外の論旨、事例、見出し、数値、図解、メタデータは変更しない。

## 第四論考の制作中止と保全
対象: src/content/essays/human-ai-collaborative-review.md
r5で制作していた改訂原稿は、削除前にコミット e35135ff4811fa7417eb9eab0794ef2b1080dc75 へ保全した。withdrawal.jsonに原稿blob、基準SHA、撤去資材のblobを記録。今回の最終ブランチにはこの履歴を含め、同コミットから全文復元できる。
現行コンテンツディレクトリから原稿を削除。分類登録・レビュー対象登録を除去し、専用のreview-oracle/review-paths SVGを各4点、計8点撤去した。src/scripts内の全参照と現行原稿を調べ、他記事が参照していないことを確認した対象だけを削除。共有資材は削除していない。生成後にも残存参照と出力資材を検証する。
未公開原稿なので退役ページ、旧URL互換ページ、後継設定、GARDEN NOTESの廃止イベントは新設しない。他記事への文章の移管はない。残存リンクの修正は既存解説への接続のみ。
withdrawn-fourth-editing-notes.mdは制作中止前の内部記録であり、採用案ではない。Git上の過去のr2/r3/r4レビュー報告・画像・既存レビューZIPも過去の証跡として保持する。現行レビュー入口には掲載しない。

## 三稿の責務
第一は業務そのものの存在理由。第二は必要な業務を残し、その実現手段であるソフトウェア機能を安全に終える判断。第三は作った後の理解・維持・整理。記事数の維持を目的とせず、それぞれの問いと具体例を分ける。

## 出典と確認範囲
- 第一：GAO Business Process Reengineering Assessment Guide Version 3, 1997。2026-12-09に序文/Introductionの目的・プロセス全体・リスク/結果評価を確認。米国連邦機関向け手順を企業の規則として一般化しない。ECRS定義そのものの出典ではない。
  https://www.gao.gov/assets/aimd-10.1.15.pdf
- 第二：Google AIP-180 Backwards compatibility。2026-12-09に導入、利用側との契約、削除、意味的互換性の説明を確認。API向け指針を業務システム全体の版管理規則へ一般化しない。架空の企業や廃止効果を裏付けた研究として扱わない。
  https://google.aip.dev/180
- 第三のSEI参照と通常保守/技術的負債の区別はr4から維持。新しい効果量/工数/経験は追加しない。

## 保全と検証方針
第一・第二・第三のタイトル/ID/URL/分類/初回公開日/公開状態/同日更新日を維持。第一の公開日2026-10-03、第二・第三のdraft/public:false/初回公開日なしを保持。GARDEN NOTESの12月8日の見出し・説明・RETIRED区分を含め、全記録は基準SHAと同一。
176→175原稿、レビュー対象64→63は、著者による未公開第四稿の撤去に対応。残す未公開2稿と撤去稿の不在を検証し、公開済みIDのガードは維持する。無関係な既存172原稿は基準と一致。第三はリンク1件の変更だけ。
第一・第二は各1図を差替え（wide/narrow×Light/Darkの8SVG）。第三の図は変更なし。旧第一・第二の図とその他共有図は保全。旧見出しは不可視spanで関連節へ到達可能にし、旧事例が同内容で移管されたという意味にはしない。新しいライブラリ/表紙/付録/記事/ZIPなし。
型検査、270テスト、通常/レビュービルド、SEO、検索、内部リンク、コンテンツ一覧、容量、アクセシビリティ、PWA非復活を検証。実画面はEdgeの1440/390/320×Light/Dark、JS無効、図拡大・SVG文字境界も確認する。結果は検証後に追記する。

## レビュー環境と公開境界
localhost: http://localhost:4332/review-ai-design-essays-r5/
第一: http://localhost:4332/essays/rethink-work-before-ai/
第二: http://localhost:4332/essays/software-feature-retirement/
第三: http://localhost:4332/essays/ai-technical-debt-and-maintenance/
既存スマホ用接続の確認URL（反映後に実確認）:
https://nullcontroller.tail8bbb3b.ts.net:8469/review-ai-design-essays-r5/

```powershell
npm run build
node scripts/build-review.mjs
node docs/ai-design-essays-r5-20261209/prepare-review.mjs
$env:ROSARIUM_DRAFT_PREVIEW=(Get-Content scripts/review-targets.json -Raw | ConvertFrom-Json) -join ','
$env:__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS='nullcontroller.tail8bbb3b.ts.net'
node node_modules/astro/bin/astro.mjs preview --background --host 127.0.0.1 --port 4332
```

停止は同じr5 worktreeで `node node_modules/astro/bin/astro.mjs preview stop`。他案件を止めない。8469番は既存レビュー入口だけ版を切り替え、r3 ZIP経路と他アプリを維持。新規のインターネット公開はしない。
著者とAIレビュー担当者のr5確認は未実施。セルフレビューを独立レビュー完了と扱わない。masterマージ/本番反映なし。実機スマートフォン、Safari/Firefox、スクリーンリーダー実機、フィールド性能は未検証。

## 公開済み記事から未公開記事へのリンク
通常ビルドで第一（公開済みID）から第二（未公開）へのリンクを検出したため、第一では責務境界を文章で示し、未公開URLへのリンクを外した。公開状態やURL集合、リンク検査を変更して通さない。三稿の比較はレビュー入口から可能。第二/第三の未公開稿間の参照は選択レビュービルド内でのみ有効にする。

## 最終検証結果（2026-12-09）
- 型検査：エラー0・警告0。自動テスト：270件合格、失敗0。
- 通常ビルド・レビュービルド：成功。レビュー対象63件、生成HTML223件。
- 三稿の本文文字数：第一2100→1893字、第二2130→1848字、第三1660→1664字（リンク文言のみ）。各4節・1図。
- 保全：無関係な172原稿、GARDEN NOTES、公開サイトマップのURL集合、公開ブックマーク識別情報は基準版と一致。検索索引は公開対象だけで通常版とレビュー版が一致。
- 撤去：第四稿と専用SVG8点の現行出力・参照なし。原稿はe35135ff4811fa7417eb9eab0794ef2b1080dc75から復元可能。退役・互換ページなし。
- 表示：Edge実起動で三稿×1440/390/320px×Light/Darkの18条件を確認。横はみ出し・JavaScriptエラーなし。狭幅は端末エミュレーション。
- JS無効の三稿、レビュー入口の3リンク、図拡大、検索結果、第四稿404（6条件）、新SVG8点の文字領域を確認。対象HTML gzipは約10〜11KiBで既存上限内。
- 実表示証跡はローカルに全21画面と図18画面を保存。GitHubには下記代表4画面を収録。閲覧者自身と独立レビュー担当者の受入判断は未実施。

### 第一論考：PC・狭幅
![第一論考PC](screenshots/rethink-work-before-ai-1440-light.jpg)
![第一論考390px](screenshots/rethink-work-before-ai-390-light.jpg)

### 第二論考：PC・狭幅Dark
![第二論考PC](screenshots/software-feature-retirement-1440-light.jpg)
![第二論考320px Dark](screenshots/software-feature-retirement-320-dark.jpg)
