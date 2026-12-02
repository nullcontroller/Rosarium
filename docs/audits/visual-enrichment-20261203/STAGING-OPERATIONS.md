# 試作の配信と一斉取得の復旧

既存のTailscale Serve 8450→loopback4325を維持し、検証済みsnapshotの`review/visual-enrichment-20261203/`に試作だけをコピーした。認証・共有範囲・ネットワーク設定・本番環境は変更していない。既存の用語集レビューは同じ場所で維持する。

## 発生した事象

JavaScript無効時にはブラウザーが画像を一斉取得した。私設URLの14画像のうち、診断時にdx-assignment、attention-mixture、temperature-entropy、about-knowledgeの4応答で502を確認した。初回の追加検査もimage.decodeで失敗し、合格扱いしていない。SVGファイルの解析・通常表示84条件はそれ以前に合格していた。

配信のThreadingHTTPServerは既定のrequest_queue_size=5。接続の集中時の待ち行列不足を疑い、専用worktreeの`preview-static.py`に小さなReviewServerサブクラスを設け、64にした。1HTTP応答の内容、配信先フォルダー、待受loopback/portは同じ。既存PID50348のコマンドラインを照合してから停止し、同じsnapshotで再起動した。新PIDは55916（変化し得るため利用時は記録と実プロセスを再照合）。

変更後は新規Chrome context、JavaScript無効、1440Light/320Dark×各3回、全14画像を取得し、画像のHTTPエラー0、自然幅>0/デコード成功、横超過0、TabとEnterによるリンク/説明開閉成功。接続待ち行列の変更で観測した問題が解消した範囲を報告する。OS/プロキシ全体の全障害を再現・証明したわけではない。

## 保守・復旧

- 配信rootは`review-artifacts/reference-final-20261202/staging-site`。ビルド中のdistは配信しない。
- 実行scriptは今回の専用worktree内`scripts/preview-static.py`。新しい認証機構、定期タスク、外部サービスは追加していない。
- 再起動前に4325の所有プロセス、コマンドライン、rootを照合する。別プロジェクトのプロセスを止めない。
- 自分の試作コピーだけを削除すれば試作の導線を撤回できる。既存サイトや用語snapshotを巻き戻す必要はない。
- サーバー補助変更を取り消す場合も、このscriptの差分だけを戻す。本番アプリのGit巻戻しやネットワーク設定の変更を行わない。
- HTTP応答の成功と試作内容の著者承認は別。全体図解実装は未承認。

今後の再開では実プロセスを読み取り確認し、古いPIDをそのまま停止しない。証跡はextra-qa.json、before-queue-extra-qa.log、preview-error.log。
