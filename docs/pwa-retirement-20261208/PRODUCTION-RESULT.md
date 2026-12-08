# 本番反映結果

- 公開日: 2026-12-08 JST
- 公開URL: https://rosarium-tech.com/
- 本番コミット: d765d8edf446ced02e87335cd6931fc5c3bd493d
- GitHub Actions: https://github.com/nullcontroller/Rosarium/actions/runs/48074060480 （build/deploy成功）
- 本番Edge: 5ページ×1440/390/320px×Light/Dark=30画面。エラー・横はみ出し・新規SW登録・PWA UIなし。Book章間移動、検索、用語横断検索とカテゴリ復元、ブックマークの再読み込み後保持を確認。
- worker2 URL、manifest、専用192アイコン: HTTP404。
- 型検査・267自動テスト・通常/レビュービルド成功。npm依存変更0。
- 原稿173ファイル、既存保存機能、SEO URL集合、過去の正式更新履歴を保全。
- 注意: 著者の完全削除指示に従い、旧SWを自動解除する移行処理は残していない。隔離した旧PWA試験では旧登録・キャッシュが残存。IndexedDB/LocalStorageの一括削除はしていない。
- PC版Edgeでの狭幅エミュレーションでありAndroid実機検証ではない。独立セリーヌレビューは今回未実施。フィールド性能は未測定。
- localhost: http://localhost:4325/ 。起動 node scripts/preview-review.mjs、停止 node scripts/preview-review.mjs stop。
- 本番証跡の追記は専用ブランチのみ。本番内容を再変更しない。
