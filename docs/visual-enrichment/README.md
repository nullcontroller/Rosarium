# 図解制作・検証基盤

対象は承認済みの126公開経路。通常公開とレビューを分離し、本番反映は著者の最終承認後に行う。

## 正本と生成

- 新図の意味・配置：`src/data/visual-enrichment.json`、`docs/visual-enrichment/sets/*.json`。
- 共通SVG描画：`scripts/visual-enrichment-render.mjs`。
- `assetMode: authored` は該当する4配色・配置SVG自体を編集原本とする。
- 既存図の元SVG：`docs/visual-enrichment/original-svg`。元URL・ノード/辺・ラベル・IDを保全して再配置する。
- 個別記事の原稿を正本とし、図解のために主張や計算条件を変更しない。

再生成順：

```powershell
node scripts/generate-visual-enrichment.mjs
python scripts/reflow-existing-native-svg.py
node scripts/reflow-existing-graph-svg.mjs
node scripts/refresh-visual-enrichment.mjs
python scripts/record-visual-enrichment-recovery.py
python scripts/verify-visual-enrichment-source.py
python scripts/verify-existing-visual-preservation.py
```

初期の投入用スクリプト・中間JSONはレビュー資材内のauthoring-historyへSHA付きで保全した。最終JSON/SVGを古い投入用データで上書きしない。

## 画面幅とアクセシビリティ

外部SVGをpictureで配信し、各sourceに寸法を設定する。JavaScript無効時はviewportメディアによる切替で参照できる。通常は実際の図の幅をResizeObserverで確認し、補助パネルや本文が狭くなった場合にも縦配置版を選択する。新しい辞書・タイマー・外部APIは追加しない。

補助パネルの個別拡大は取得済みのcurrentSrcを使用する。代替テキストは拡大ボタンのアクセシブル名にも保持する。検索で破棄された図はObserverの監視から外す。

## 検証

型検査・全自動テスト・通常ビルド・既存レビュービルドを使用する。リンク・アクセシビリティ・性能予算の検査は出力ディレクトリを省略すると従来どおりdistを検査し、dist-reviewも同じ基準で検査できる。容量上限を変更しない。

ブラウザー検証は既存のPlaywright実行環境を再利用する。`ROSARIUM_PLAYWRIGHT_MODULE`で既存モジュールを指定できる。QAスクリプトは依存関係をインストールしない。画面幅エミュレーション、実ブラウザーのService Worker試験、実機確認、フィールドデータを区別する。

図解数はテーマ・幅のバリエーションや検索画面での再表示を重複加算しない。277点のSVGと既存HTML説明図12点を区別する。詳細はfinal-inventory.jsonと各検証ログを参照。

## 保全上の注意

現在の生成物から参照されていない旧PNG7点は原本SHAとともにlegacy-unreferenced-bitmapsへ保全している。公開記事からの参照は0だが、生画像URLへの外部直接参照は確認できないため、最終レビューの確認事項とする。使用中の記事・図解を容量合わせで削除していない。

用語の拡充候補、依存更新、非機能要件の全体改善、MCP、金融情報の外部連携に関する原稿改訂は別変更セットで管理する。本変更は公開済みの定義、数式、初回公開日、ID、URL、GARDEN NOTES、PWA/ブックマークの保存処理、GA4を保全する。
