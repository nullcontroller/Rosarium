# Rosarium

Rosariumは、IT戦略・企画、DX、システム設計、AI・数理の専門知識と事例を整理・公開する技術ポートフォリオです。Markdownを正本として、レビューと品質検証を経てAstroから静的HTMLを生成します。

**[公開サイト](https://rosarium-tech.com/)**

[IT戦略・企画](https://rosarium-tech.com/planning/) / [DX](https://rosarium-tech.com/dx/) / [システム設計](https://rosarium-tech.com/system-design/) / [AI・数理](https://rosarium-tech.com/ai/) / [事例](https://rosarium-tech.com/cases/) / [キャリア](https://rosarium-tech.com/career/) / [用語・数式集](https://rosarium-tech.com/reference/)

## 分類と制作ルールの正本

- 専門領域の問いと責務: [専門領域と主分類](docs/knowledge-domains.md)。実装定義はsrc/data/knowledge-domains.mjs。
- 原稿・日付・記事ID: [Authoring Guide](docs/authoring-guide.md)。
- 公開・統合・退役と旧URL: [コンテンツライフサイクル](docs/content-lifecycle.md)。
- 読者向け更新履歴と原記録: [更新履歴方針](docs/content-history-policy.md)。
- 図解と本文の統合: [共通図解規約](docs/visual-editorial/design-standard.md)。
- レビュー証跡・一時資材・スクリプト: [リポジトリ保守](docs/repository-maintenance.md)。

分類はキーワードや物理ディレクトリではなく本文の中心的な問いで決定します。現在の実務経験、個人開発、仮想設計、将来の志向は区別します。上記文書を正本とし、このREADMEに分類規則の全文を複製しません。

## Authoring

Node.js 24を使用します。

```sh
npm ci
npm run dev
npm run check
npm test
npm run build
```

[執筆ガイド](docs/authoring-guide.md)にfront matter、Markdown拡張、Series、公開手順をまとめています。
[検索・Discovery設定](docs/search-discovery.md)と[無料施策チェックリスト](docs/free-discovery-checklist.md)に、Search Console、Bing、Feed、外部Profileの運用手順をまとめています。
`master`へのpushでGitHub Actionsが検証・ビルド・Pagesデプロイを行います。

## Repository

- `src/content/` — Careerと技術領域のMarkdown原文
- `src/components/`, `src/layouts/`, `src/styles/` — 文書UIと意味ブロック
- `src/pages/` — トップ・カテゴリ・本文・検索
- `public/assets/` — ローカル配信する画像
- `migration/` — Zenn・Wikiの台帳、URL対応表、移行報告
- `scripts/` — 移行・完全性・リンク検証
- `.github/workflows/` — `master`用Pages CI/CD

## Provenance

出典と移行時の本文ハッシュはmigration台帳・source metadataで保持します。
公開HTMLのcanonicalは自サイトを指し、GitHub・Zenn・旧Careerサイトへのリンクは公開しません。

[Career](https://rosarium-tech.com/career/) — 設計思想と実践事例へのPortfolio Gateway。詳細な職務プロフィールはCareerからLinkedInへ案内します。

開発記録はdocs/historyへ保存し、Project・Tools・Journalは公開しません。
