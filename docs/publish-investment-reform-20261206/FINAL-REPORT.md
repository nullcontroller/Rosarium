# 承認済み2記事 本番公開結果

公開日：2026-12-06（JST）

- 本番コミット：`9bce378ec282c117117f6a9e8c83e3c84561f9d3`
- GitHub Actions：https://github.com/nullcontroller/Rosarium/actions/runs/47616349178 （成功）
- IT投資戦略：https://rosarium-tech.com/essays/ai-investment-and-organizational-judgment/
- 業務改革：https://rosarium-tech.com/essays/ai-operational-reform-and-strategist/
- 両記事ともIT戦略・企画。公開日・更新日を2026-12-06へ整合し、同日のGARDEN NOTESへ記録。

## 保全と検証

承認版の本文・数式・出典・図解を維持。本文ハッシュとSVGの照合、既存アンカー28件・17件を確認。最新masterを基準に対象のみ反映し、依存更新や他案件は混入していない。

- 型検査：エラー・警告0。
- 自動テスト：269件成功、失敗・スキップ0。
- 通常ビルド・レビュービルド：成功。
- 容量：20.15 MiB、上限21.37 MiB以内。基準変更なし。
- 本番Edge：1440・390・320px、Light・Dark、両記事12条件で画像描画・横はみ出し・エラー・メタデータを確認。
- 本番のIT戦略・企画一覧、Pagefind検索、サイトマップ136 URL、GARDEN NOTES、内部リンク・アンカー78件を確認。
- 本番PWA：旧版07aef7f677b1d017から385ed49348f0492eへのnative waitingと通常更新を確認。隔離ブラウザー内の既存ブックマークを保全。
- 最初のオフライン検証は画像のデコード完了前の即時判定で失敗。失敗証跡を保全し、decode完了を待つ別の隔離コンテキストで再検証。両記事200応答、全12図・8図の表示、オフライン検索とブックマーク保全に合格。旧版からの更新と再試験を混同しない。

## 証跡と限界

production.jsonとproduction/に本番ブラウザー結果・全体画像、preservation.jsonに保全検査、各logにビルド・テスト結果を保存。pwa-update-first-run.jsonは初回結果、pwa-offline-recheck.jsonは再検証結果。

検証はWindows Edgeと画面幅エミュレーション。Android・iOS実機、Safari・Firefox、フィールドCore Web Vitals、Googleのインデックス登録・順位は未検証。実利用者の保存データは操作していない。新規公開のためGoogleによる発見・登録は別途経過観測が必要。

本報告・公開後証跡のみの追加コミットは専用ブランチに保存し、masterへ追加反映しない。本番コミットと証跡コミットは別。
