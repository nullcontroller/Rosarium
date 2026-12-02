# Rosarium MCP Phase 0 調査・接続方式案（実接続未確認）

## 確認できた現行構成

RosariumはAstro/Markdownの静的サイト。原稿はsrc/content、永続IDはパスとID保護台帳、Bookはseries/order等のメタデータ、用語は4原稿から共通FAQ/19分類/検索をビルド生成する。更新履歴は既存recent-growthデータ、公開状態はpublic/status/lifecycleと互換URL管理で決まる。CIはmaster pushで本番Pagesへ公開する。検証はcheck/test/buildとレビュービルドを再利用できる。

本リポジトリのファイル名調査では既存Rosarium MCPサーバーを確認していない。他プロジェクトの接続基盤については再利用可能性の監査が未完了で、既存接続がないとの結論ではない。

## 公式仕様（2026-12-02確認）

- [MCP latest](https://modelcontextprotocol.io/specification/latest) は2026-07-28へ転送された。2025年版を最新版と仮定しない。
- [HTTP認可仕様](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization) はOAuth系のリソース/認可サーバーとクライアントの関係を定義する。stdioでは同じHTTP認可フローを用いない。
- [ChatGPT接続公式資料](https://developers.openai.com/plugins/deploy/connect-chatgpt) を確認。ローカルPCやTailscale内アドレスがクラウド側から到達可能とは扱わない。実接続は未実施。

|方式|利点|制約・未確認|今回の判定|
|---|---|---|---|
|ローカルstdio|外部待受不要、ローカルクライアントから試験容易|ChatGPTでの実利用経路・権限伝達は未確認|隔離試作のみ|
|Streamable HTTP|複数クライアントと共通仕様で接続可能|到達可能なHTTPS、OAuth/資格情報保護、維持運用が必要|外部公開は今回禁止、接続未確認|
|既存安全な接続基盤|重複する接続運用を避けられる可能性|既存基盤の境界、対応クライアント、認可、可用性の実査が必要|候補。無断転用しない|

## 隔離試作と結果

`scripts/mcp-phase0-probe.mjs` はstdin/stdoutのJSON-RPC疎通確認専用。initialize/ping/tools/list/tools/callと、get_probe_status/update_probe_noteのみ。合成メモリデータだけを読み書きする。原稿/ファイル/ネットワーク/任意コマンドへの経路は持たない。終了するとデータは消える。

2自動テストでプロトコル版応答、読取、明示した起動能力下での合成データ編集、revision競合、未知ツール、範囲外引数、能力なし編集の拒否を確認した。命令らしい文字列も単なるデータとして保存される。これはローカル子プロセスの試験であり、ChatGPT実接続・認証・完全なMCP適合性の合格ではない。環境変数による試作編集能力は本番クライアント認証の代用ではない。

## 提案する本実装の責務と承認

```mermaid
flowchart TD
  C[認証されたMCPクライアント] --> A[認証・read/edit権限]
  A --> W[独立worktree・変更セット]
  W --> M[Markdown正本の許可範囲]
  W --> V[固定された既存品質検証ジョブ]
  V --> S[非公開ステージング]
  S --> H[著者の対象revision承認]
  H --> P[分離された公開操作]
  P --> G[既存GitHub Actions]
```

読み取りはIDベースの一覧/検索/本文/Book/用語/更新履歴。編集は変更セット・基準コミット・ファイルSHAに束縛し、許可原稿のみ、実パスとsymlink境界を検査する。ツールにshell/pathを自由入力させない。用語は既存原稿を編集して再生成し、辞書を追加しない。

### ツール境界案（本実装は未着手）

|ツール|主引数|戻り値・制約|権限|
|---|---|---|---|
|get_site_status|なし|基準コミット、変更セット状態、件数。秘密値や端末内の任意パスを返さない|read|
|list_articles / search_articles|filter/query、cursor、limit≤100|永続ID、title、公開状態、revision、nextCursor|read|
|get_article / get_book|articleId / bookId|原稿・メタデータ・章一覧と内容SHA。パスを入力させない|read|
|search_terms / get_term|query / sourceId+anchor、limit≤50|正本由来の定義・式・条件・分類・出典。全カテゴリを検索|read|
|get_garden_notes|日付範囲、cursor|既存日付と更新トピック|read|
|create_changeset|expectedBase、idempotencyKey|隔離作業ID、基準コミット。同一操作の再試行は同一ID|edit|
|update_article / update_terms|changesetId、対象ID、expectedRevision、編集内容|新revision、差分、影響アンカー。競合は上書き拒否|edit|
|validate_changes|changesetId、revision、固定検証種別|jobId。任意コマンドや任意引数を受け取らない|edit|
|get_validation_report / get_diff|changesetId、revision/jobId|対象版の検証・変更情報。別案件の権限境界を保つ|read/edit|
|deploy_staging|changesetId、検証済みrevision|jobId、環境固定のURL。未検証/変更後の版を拒否|stage|
|publish_changes|changesetId、承認済みrevision|公開権限の独立性を検証できるまでツールとして公開しない|publish（未実装）|

共通エラー案はINVALID_INPUT、NOT_FOUND、FORBIDDEN、REVISION_CONFLICT、VALIDATION_FAILED、APPROVAL_REQUIRED。失敗と空結果を区別する。lifecycle変更・更新履歴追加・破棄/復旧も変更セットと同じrevision境界を使い、物理削除/ID再利用を許す引数は設けない。各JSONスキーマと性能目標の確定は設計承認時に行う。

状態案: created→edited→validated→staged→awaiting-author→approved→published→verified。検証・承認は変更セットの完全な内容ハッシュに束縛し、変更後は失効させる。AIから承認を作成できるツールは設けない。安全な承認確認が成立するまで本番公開は手動を維持する。read/edit/publishの実権限は独立させる。

編集操作にはidempotency key、失敗途中のジャーナル、作業ブランチ、差分の再取得を設ける。競合は上書きせず返す。複数ファイルを直接masterへ逐次保存しない。長時間検証は固定ジョブ名で起動しjob IDを返す。CPU/同時実行/ログ容量上限、秘密値を記録しない監査ログは設計承認時に確定する。

## 次段階へ進む条件

1. 既存接続基盤の実査、ChatGPTからの到達と認証・読取/書込可否を実確認する。
2. 外部公開/恒久ネットワーク変更を必要とする場合、その構成・負担・代替を著者へ提示する。
3. ツール入力/出力スキーマ、認証・権限、非機能目標、復旧手順を設計レビューで確定する。
4. 著者の設計承認後にPhase 1へ進む。

Phase 0は一部完了。接続検証が未了のため後続実装へ進めない。公開サイト変更・本番原稿編集・外部公開・恒久ネットワーク変更はこの試作では行っていない。

利用可能ツールの名前・説明も確認したが、Rosariumへ転用できる認証済みMCPトンネル機能は確認できなかった。ローカル機全体や他案件の設定を全面監査したという結論ではない。
