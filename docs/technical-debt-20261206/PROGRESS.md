# 技術的負債整理 進捗

基準: fca1a072566dc5e1cc30713486d92832b323edf3
実装: 230d4c2761097401ee16756a6882bf9b7e566500
ブランチ: codex/technical-debt-cleanup-20261206

- [x] 全体棚卸し・49worktreeと未統合branch記録
- [x] A/B整理実装、C/D台帳と改善案
- [x] 通常・レビュービルド、286テスト、360assert保全
- [x] 648保護ファイル・全221 HTML・feed等の比較
- [x] 代表8ページの96描画、48組比較、差分3組の個別確認
- [x] 検索・カテゴリ復元・panel・bookmark・JS無効・offline試験
- [x] 同一条件の前後ラボ各5回・容量測定
- [x] 新規ステージング配置と実HTTPS確認
- [x] 最終資料とコミット準備
- [ ] 専用branch pushとremote SHA確認（完了時は最終報告のSHAと照合）
- [ ] セリーヌ独立レビュー・著者本番承認（本タスクでは保留）

再開: REVIEW-REPORT.mdとREVISION.jsonを読み、master SHAを再確認。既存stage URLは上書きしない。生成比較出力はdist-design-review/baseline、隔離依存はinstall-check/node_modules。master merge・本番・履歴改変・旧データ削除は行わない。
