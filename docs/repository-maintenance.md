# リポジトリ保守

## 役割と正本

公開原稿はsrc/content、分類はsrc/data/knowledge-domains.mjs、旧URL互換はsrc/data/compatibility-urls.mjs、GARDEN NOTESはsrc/data/recent-growth.tsを正本とする。公開イベントを表示都合で消さない。詳細はauthoring-guide.md、content-lifecycle.md、content-history-policy.mdに従う。

scripts/verify-*.mjsは現在の受入契約、scripts/*.test.mjsは回帰テスト、scripts/libは小さな共通処理。巨大な検証フレームワークは作らない。ファイル走査とPagefind fragment読取はlib/build-files.mjsを再利用し、欠落・破損を黙認しない。

## 証跡と一時資材

日付付きdocs配下の承認・レビュー報告書、原稿差分、検証結果、代表画像は歴史的証跡。現行仕様書とは区別し、古いという理由で削除・書換しない。再生成可能なbuild出力とnode_modulesは既存.gitignore対象。比較出力コピーは作業ディレクトリの.gitignoreへ明示し、Gitへ追加しない。

新しい証跡は必要な代表画像、機械可読な結果、コマンドと対象SHAを揃える。同一出力を複数の日付へ無条件に複製しない。過去証跡の外部アーカイブ化はアクセス継続性・参照・承認を確認する別案件とする。

## 不要資産の判定

import、Markdown、メタデータ、動的登録、CSS、生成HTML、検索、PWA、互換URLを確認する。検索に出ないことだけで未使用と判定しない。外部直リンクの要否が未確定の公開画像は保全する。記事の削除・統合、公開URL、ユーザーデータは著者承認事項。

変更前の基準出力、コンテンツhash、テスト結果を取得し、小さな変更単位で検証する。品質基準・テストの目的を維持する。依存更新はlockfileの経路と適用範囲を確認し、共有node_modulesへ変更しない。

## レビューと公開

専用ブランチ、隔離出力、新しいステージングURLを使う。既存worktree、未コミット変更、レビューURLを上書きしない。独立レビューと著者の承認までmasterと本番を変更しない。内部整理はGARDEN NOTESへ自動追記しない。
