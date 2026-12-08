# 四論考 r5 レビュー報告書

基準SHA: ca4bbebb793a7ef5a85921f9382cc15d849360c7
ブランチ: codex/ai-design-essays-r5-20261209
今回の対象: 第一・第二・第四論考。第三論考、GARDEN NOTES、既存の他記事、分類、共通実装は変更しない。

## 変更の整理

### 第一：AI導入の前に、廃止できる業務を探せ
架空の企業で、システム刷新による自動連携の後も、従来の転記・照合が一部残っている事例へ変更。月次報告の説明を可視本文と概要から除去した。ECRSのEliminateを起点に、不要な作業の廃止と必要な統制・例外処理・障害検知の維持を分ける。現業の提案と権限者の決定、後工程への負担移転、法令/契約/統制、資源配分を簡潔に残す。
図は以前の手作業と刷新後の自動連携を比較し、残存手順の必要性を再確認するモデルへ差替え。自動連携で全照合が不要になるとは描かない。

### 第二：機能を廃止するという設計 ― ソフトウェアの引き算
必要な業務を継続しながら、独自集計を標準機能へ移す架空の企業システムの事例へ変更。開発当初の必要性と現在の必要性を区別。要求充足、依存先、出力の意味/形式、利用者、保存記録、段階的切替、戻せる範囲、回帰検証を扱う。標準側の制限、移行/教育/確認の費用があるため一律の廃止は勧めない。
Rosariumの更新ボタン/PWA/Service Worker/Manifest/旧キャッシュの事例は可視本文から除去。図も独自集計の廃止後に、必要な業務と過去記録を保つ比較へ差替え。過去の見出しIDは互換のため不可視spanに残し、旧事例が同じ内容で移管されたという意味にはしない。

### 第四：AI時代の品質保証 ― 人間とAIによる協働レビューの設計
本文2,196→2,485字、4節、既存図1点。観点を共有しても、解釈/必要な説明量/価値の重み/情報や利用状況が一致するとは限らず、判断結果や委任権限とも別であることを文章へ組み込む。
Rosariumの四稿と簡潔化後の第三稿に対する著者/レビューAIの判断の違いを制作事例として扱う。読みやすさは観点に入っていたが、完全に条件を統一した比較実験ではない。人間一般とAI一般の優劣/協働の効果量を示す実験として扱わない。
実物を見て基準/要求を発見し直す場合と、AIもその見直しを支援できることを説明。客観的な条件を満たす検査の自動化、将来の本人基準/文脈の再現による個別レビュー削減の可能性を認める。全成果物の人間確認や永久的な必要性は断定しない。
「人間をAIの承認係にしない。AIを人間の追認係にもしない」を維持。対象、要求の明確さ、誤判定の影響、本人の主観的受入の重要性で確認範囲を設計する。

## 四稿の責務
第一は業務そのものの存在理由。第二は必要な業務を残し、実現しているソフトウェア機能を安全に終える判断。第三は作った後の理解・維持・整理（本文を変更せずr4を保全）。第四は評価の観点と判断の違いを照合する品質保証。第一/第二の関連記事リンクをこの境界に合わせた。

## 出典と確認範囲

- 第一：GAO Business Process Reengineering Assessment Guide Version 3, 1997。2026-12-09に序文/Introductionの目的・プロセス全体・リスク/結果評価を確認。米国連邦機関向けの手順をそのまま企業の規則として扱わない。ECRSの定義の出典であるとはしない。
  https://www.gao.gov/assets/aimd-10.1.15.pdf
- 第二：Google AIP-180 Backwards compatibility。2026-12-09に導入、利用側との契約、削除、意味的互換性の説明を確認。API向け指針を業務システム全体の版管理規則に一般化しない。架空の企業事例や廃止効果を裏付けた研究とはしない。
  https://google.aip.dev/180
- 第四：NIST AI RMF 1.0 Appendix C（2023）。2026-12-09に公開本文の役割・責任・認知的偏り・人間AI構成の文脈依存性を確認。今回の制作体制やレビュー効果の実証として使わない。
  https://airc.nist.gov/airmf-resources/airmf/appendices/app-c-ai-risk-management-and-human-ai-interaction/
- 第四：Barrら The Oracle Problem in Software Testing: A Survey（IEEE TSE 2015）。公開原稿の抄録・導入・定義を2026-12-09に確認。架空の10%加算100→110、誤8%100→108を独立検算。丸め/税制/実測成果とは区別。
  https://philmcminn.com/publications/barr2015.pdf

第四のRosarium事例は著者が提示したレビュー経緯に基づく。今回、レビューAIの全実行ログを独立に取得したという主張はしない。将来の個別レビュー削減は可能性の議論であり、現行AIが本人の判断を完全再現したという実証ではない。

## 保全と図解
既存のタイトル/ID/URL/分類/初回公開日/公開状態/同日更新日を維持。第一の公開日2026-10-03、第二・第四のdraft/public:false/初回公開日なしを保持。新しい正式公開イベントや履歴訂正は追加しない。他173原稿・GARDEN NOTES・共通コード・品質基準・依存関係はr4と一致させる。追加の原稿整理は行わない。
第一・第二は各1図の差替え（wide/narrow×Light/Darkの8SVG）。第三・第四の図は変更しない。旧図は以前の版との参照関係を守るため保全。新しいライブラリ、表紙、付録、記事、ZIPは追加しない。旧見出しは関連する節へ互換spanを置き、共通UIのIDは複製しない。

## レビュー環境と公開境界
localhost: http://localhost:4332/review-ai-design-essays-r5/
第四論考: http://localhost:4332/essays/human-ai-collaborative-review/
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

停止は同じr5 worktreeで `node node_modules/astro/bin/astro.mjs preview stop`。r4や他案件を止めない。既存8469番のレビュー入口だけ版を切り替え、r3 ZIP経路と他アプリは維持。新規のインターネット公開はしない。
著者とAIレビュー担当者のr5確認は未実施。セルフレビューを独立レビューの完了と扱わない。masterマージ/本番反映なし。実機スマートフォン、Safari/Firefox、スクリーンリーダー実機、フィールド性能は未検証。検証結果は完了後に追記する。
