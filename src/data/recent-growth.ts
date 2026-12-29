import type { IconName } from "../lib/icons";

export const recentGrowthLabels = {
  launch: "LAUNCH",
  integrated: "INTEGRATED",
  retired: "RETIRED",
  new: "NEW",
  updated: "UPDATED",
  expanded: "EXPANDED",
  revised: "REVISED",
} as const;

export type RecentGrowthType = keyof typeof recentGrowthLabels;

export type RecentGrowthChange = string | { text: string; contentIds: string[]; action?: "published" | "revised" | "integrated" | "retired" };
export const growthChangeText = (change: RecentGrowthChange) => typeof change === "string" ? change : change.text;
export const growthChangeTargets = (change: RecentGrowthChange) => typeof change === "string" ? [] : change.contentIds;

export interface RecentGrowthItem {
  date: string;
  type: RecentGrowthType;
  title: string;
  changes: RecentGrowthChange[];
  category: string;
  topic?: string;
  summaryChanges?: string[];
  /** Curated reader details/corrections; raw changes remain preserved. */
  readerDetails?: string[];
  showPublicationLinks?: boolean;
  topics?: { title: string; summary: string; details?: string[]; links?: { path: string; title: string }[] }[];
  icon?: IconName;
  relatedLinks?: { path: string; title: string }[];
}

/** Titles linked from Garden Notes must be explicitly recorded as new publications. */
export const growthPublishedTargets = (entry: RecentGrowthItem): string[] =>
  entry.changes.flatMap(change => typeof change === "string" || change.action !== "published" ? [] : change.contentIds);

// Content revisions link by entry id; displayed titles come from content metadata.
// UI-only changes remain plain text and do not create content links.
// Detailed changes feed article histories; Garden Notes shows counts and links for new publications.
// Legacy records without identifiable targets retain a short summary without invented counts.
// Keep one entry per date; add each reader-facing change as a short changes item.
// Prioritize new articles/Cases/Books, substantive revisions and content integration.
// Record content retirement, meaningful page restructuring and new reader-facing features.
// Routine cosmetic fixes and internal maintenance are not individual history items.
// A substantive reader-facing navigation/accessibility revision may be recorded as a whole.
// Ask what readers can newly read or understand; this is not a development log.
const informationArchitectureChanges = [
  "顧客サポートDX Bookの説明・図解とキャリアの紹介を実務に基づく内容へ統一し、PoCの課題分析からRAG管理システムの構築・再評価までを追いやすくした",
  "トップページの重複した事例紹介を削除し、代表事例を残して「はじめに」への入口を追加した",
  "AI入口の説明と重複見出しを減らし、既存テーマの代表記事と記事一覧を見つけやすくした",
  "DX入口は5分類を維持し、各テーマで考えることと最初に読む記事を簡潔に示した",
  "企画入口を「何を、なぜ、どこまでシステム化するか」から関連記事へ進む構成にし、今後の方向性の説明と分けた",
  "実践事例一覧の重複した紹介を整理し、事例ごとの見出し階層を修正した",
  "記事ヘッダーを種別・タイトル・概要・最終更新日に絞り、内部管理値やタグの重複表示を省いた",
  "記事カードでは主題に合う分類を示し、実務事例・技術解説・論考などの種別を共通の基準で表示した",
  "検索結果をタイトル・概要・種別・最終更新日で読み比べられる表示にした",
  "検索や関連記事で使うタグを「生成AI」「AI活用」に統一し、表記の揺れを整理した",
  "スマートフォンのヘッダーを省スペース化し、主要ページと検索へ折りたたみメニューから移動できるようにした",
  "トップページは本文の幅に応じて1列・2列を切り替え、タブレットやPCのヘッダーでも文字や操作が重ならないようにした",
  "記事の見出し階層を整え、図解リンクと補助パネルをキーボードで操作した際の移動・フォーカス復帰を改善した",
];
const curatedRecentGrowth = [
  {
    date: "2026-12-29",
    type: "retired",
    title: "個人開発事例の掲載を終了",
    category: "掲載方針",
    summaryChanges: ["継続的な保守負荷を抑えるため、個人開発事例の掲載を終了しました。個人開発の経験は著者プロフィールに集約し、実務事例と論考を中心とする構成に整理しました。"],
    changes: ["継続的な保守負荷を抑えるため、個人開発事例の掲載を終了しました。個人開発の経験は著者プロフィールに集約し、実務事例と論考を中心とする構成に整理しました。"],
    topics: [{title: "個人開発事例の掲載を終了", summary: "継続的な保守負荷を抑えるため、個人開発事例の掲載を終了しました。個人開発の経験は著者プロフィールに集約しました。", links: [{path: "career", title: "著者について"}]}],
    relatedLinks: [{path: "career", title: "著者について"}],
    readerDetails: [],
  },
{
  "date": "2026-12-27",
  "type": "revised",
  "title": "庭のキャリア発信構造を整理",
  "category": "庭",
  "icon": "updates",
  "readerDetails": [],
  "summaryChanges": [
    "ビジネスアーキテクトを中心とする紹介文と代表記事の順序を整理しました。庭の手入れ履歴では、多数の更新対象リンクを折りたたんで表示します。"
  ],
  "topics": [
    {
      "title": "庭のキャリア発信構造を整理",
      "summary": "ビジネスアーキテクトを中心とする紹介文と代表記事の順序を整理しました。庭の手入れ履歴では、多数の更新対象リンクを折りたたんで表示します。",
      "links": [
        {
          "path": "",
          "title": "庭"
        }
      ]
    }
  ],
  "changes": [
    "ビジネスアーキテクトを中心とする紹介文と代表記事の順序を整理しました。庭の手入れ履歴では、多数の更新対象リンクを折りたたんで表示します。"
  ]
},
{
  "date": "2026-12-26",
  "type": "revised",
  "title": "ビジネスアーキテクチャの論考公開と著者プロフィールの再設計",
  "category": "論考・著者紹介",
  "icon": "updates",
  "readerDetails": [
    "手動のLight／Dark切替を廃止し、OS・ブラウザーのテーマ設定へ自動追従する表示に変更しました。サイドバーの配色も整理しました。"
  ],
  "summaryChanges": [
    "業務価値を起点とする論考を公開し、論考一覧と著者プロフィールを再構成しました。"
  ],
  "topics": [
    {
      "title": "AI時代のビジネスアーキテクチャ",
      "summary": "業務価値を起点に、業務能力、組織、情報、システムを設計する新規論考を公開しました。あわせて、論考一覧をIT戦略・業務設計と業務改革・組織設計・システム設計の四つのカテゴリへ再構成しました。",
      "links": [
        {
          "path": "essays/business-value-and-business-architecture",
          "title": "AI時代のビジネスアーキテクチャ"
        },
        {
          "path": "essays",
          "title": "論考一覧のカテゴリ再編"
        }
      ]
    },
    {
      "title": "著者プロフィールの再設計",
      "summary": "ビジネスアーキテクトを中心とするキャリア構造へ著者プロフィールを改訂しました。ソフトウェアエンジニアリングの実務経験を基盤として、業務設計、IT戦略、システムアーキテクチャ、AI・デジタル技術の業務適用を整理しました。",
      "links": [
        {
          "path": "career",
          "title": "著者について"
        }
      ]
    }
  ],
  "changes": [
    {
      "action": "published",
      "text": "業務価値を起点とするビジネスアーキテクチャの論考を公開しました。",
      "contentIds": [
        "essays/business-value-and-business-architecture"
      ]
    },
    {
      "action": "revised",
      "text": "ビジネスアーキテクトを中心とするキャリア構造へ著者プロフィールを改訂しました。",
      "contentIds": [
        "career/overview"
      ]
    },
    "手動のLight／Dark切替を廃止し、OS・ブラウザーのテーマ設定へ自動追従する表示に変更しました。サイドバーの配色も整理しました。"
  ]
},
{
  "date": "2026-12-14",
  "type": "revised",
  "title": "論考を11作品へ再編",
  "category": "論考",
  "icon": "updates",
  "readerDetails": [],
  "summaryChanges": [
    "IT投資・業務改革・責任設計・品質保証を軸に、論考を11作品へ再編しました。"
  ],
  "topics": [
    {
      "title": "判断力と組織能力を考える論考を再編",
      "summary": "IT投資戦略を三部構成の代表論考へ集約し、AIの責任設計、技術的負債の返済判断、人間とAIの協働レビューを整理しました。統合元のURLからは対応する論考へ移動できます。",
      "links": [
        {
          "path": "essays",
          "title": "論考"
        }
      ]
    }
  ],
  "changes": [
    {
      "action": "published",
      "text": "IT投資戦略・責任設計・技術的負債・協働レビューの論考を公開しました。",
      "contentIds": [
        "essays/ai-investment-and-organizational-judgment",
        "essays/ai-roles-beyond-fde",
        "essays/ai-technical-debt-and-maintenance",
        "essays/human-ai-collaborative-review"
      ]
    },
    {
      "action": "revised",
      "text": "論考の主題と論証を整理しました。",
      "contentIds": [
        "essays/ai-capability-and-organization",
        "essays/ai-verification-cost-and-learning",
        "essays/ai-case-sharing-and-judgment",
        "essays/it-strategy-and-not-building",
        "essays/legacy-change-and-retirement",
        "essays/from-ai-efficiency-to-value",
        "foundations/ai-business-design/evaluating-business-efficiency"
      ]
    },
    {
      "action": "integrated",
      "text": "ECRS論考とIT投資戦略Bookを代表論考へ、AI生成文章の公開責任を協働レビュー論へ統合しました。",
      "contentIds": [
        "essays/ai-investment-strategy",
        "essays/ai-investment-strategy/business-analysis",
        "essays/ai-investment-strategy/conclusion",
        "essays/ai-investment-strategy/delegation-and-responsibility",
        "essays/ai-investment-strategy/fde-and-capabilities",
        "essays/ai-investment-strategy/governance-and-risks",
        "essays/ai-investment-strategy/investment-lifetime",
        "essays/ai-investment-strategy/knowledge-and-context",
        "essays/ai-investment-strategy/learning-and-inheritance",
        "essays/ai-investment-strategy/organization-models",
        "essays/ai-investment-strategy/references",
        "essays/ai-investment-strategy/resource-allocation",
        "essays/ai-investment-strategy/to-be-and-requirements",
        "essays/ai-investment-strategy/validation-and-outcomes",
        "essays/rethink-work-before-ai",
        "essays/trust-in-ai-generated-content"
      ]
    }
  ]
},
  {
    date: "2026-12-13",
    type: "revised",
    title: "実務事例の説明・図表・閲覧導線を再整備",
    category: "Rosarium",
    icon: "updates",
    readerDetails: [],
    summaryChanges: ["実務事例の事実・担当範囲・成果説明を統一し、図表とBookの閲覧導線を改善しました。仮想設計BookとObsoleteの公開分類を廃止しました。"],
    topics: [{
      title: "実務事例の説明・図表・閲覧導線を再整備",
      summary: "顧客サポートDXの業務分析・PoC・検索設計と、レガシー分析・保守の担当範囲・成果を整理しました。全公開ページの文章、静的な図解、表と章末導線を統一し、Light／Darkの視認性を改善しました。仮想設計BookとObsoleteの公開分類を廃止しました。",
      links: [{ path: "cases", title: "開発事例" }],
    },{
      title: "仮想設計事例を再公開し、開発事例を再編",
      summary: "実務経験を起点とした仮想設計6事例とBook表紙1ページを再公開しました。開発事例をプロジェクト実績と実務改善事例に再編し、顧客サポートDXと関連設計ケーススタディの相互導線を整えました。",
      links: [
        { path: "cases", title: "開発事例" },
        { path: "cases/customer-support-ai-dx", title: "生成AI / RAGによる顧客サポートDX" },
        { path: "cases/design-studies", title: "実務から広げるシステム設計ケーススタディ" },
      ],
    }, {
      title: "ホーム画面用の薔薇アイコンの表示を改善",
      summary: "新しい薔薇アイコンと最小限のアイコン情報により、Androidのホーム画面での白背景を解消しました。通常のブラウザ閲覧を維持しています。",
    }, {
      title: "スマートフォンのメニュー順を調整",
      summary: "ヘッダー下段を「開発事例・個人開発・論考」の順に変更しました。",
    }, {
      title: "スマートフォンのメニューを等幅・コンパクトに整理",
      summary: "3列×2行の等幅セルと角丸の選択表示へ変更し、下段の最終的な並びを「開発事例・論考・個人開発」に整えました。",
    }],
    changes: [
      { action: "revised", text: "実務上の事実と成果に基づき、主要Bookの文章・図表・閲覧導線を再整備しました。", contentIds: ["cases/customer-support-ai-dx", "cases/system-understanding", "cases/three-ai-maintenance", "cases/ai-technical-investigation", "cases/asset-management-app-a-architecture"] },
      "独立した仮想設計BookとObsoleteの公開分類を廃止しました。実務事例は通常の開発事例として維持しています。",
      "実務経験を起点とした仮想設計6事例と、入口となるBook表紙1ページを再公開しました。実際の開発・導入実績とは区別し、既存の原稿・設計判断・URL・日付を保持しています。",
      "開発事例をプロジェクト実績2件と実務改善事例3件に再編し、個人開発1件は既存の別ページに維持しました。",
      "顧客サポートDXと関連する仮想設計Bookの相互リンクとパンくずを整備しました。",
      "ブランドアイコンを新しい薔薇の画像へ統一し、Androidのホーム画面で白い背景を付けずに表示できるよう、ブラウザ表示を維持する最小限のアイコン情報を追加しました。",
      "Service Workerやオフライン機能は追加せず、通常のブラウザ閲覧を維持しています。",
      "スマートフォンのヘッダー下段を「開発事例・個人開発・論考」の順に変更しました。",
      "スマートフォンのメニューを等幅・コンパクトな3列×2行と角丸の選択表示に整理し、下段の最終的な並びを「開発事例・論考・個人開発」に整えました。",
    ],
  },
  {
    date: "2026-12-12",
    type: "revised",
    title: "ポートフォリオの閲覧構成を統一し、論考3本を再公開",
    readerDetails: [],
    topics: [{
      title: "ポートフォリオの閲覧構成を統一し、論考3本を再公開",
      summary: "庭と一覧、サイトマップ、日付表示、Bookの章目次、図表の接続線、ヘッダーを整えました。承認済みの論考3本を独立記事として再公開し、不要原稿4本を削除しました。",
    }],
    category: "Rosarium",
    icon: "updates",
    changes: [
      "庭の導入、代表記事とGarden Notesの等幅配置、サイトマップ、日付表示と記事一覧、Bookの章目次を整理しました。",
      "図表の接続線とラベル、ページの見出し・フレーム・余白、PCとスマートフォンのヘッダーを整えました。",
      "AIの能力と活用能力、活用事例の共有、技術検証戦略に関する論考3本を独立記事として再公開し、承認済みの不要原稿4本を削除しました。",
      "ブラウザのお気に入り・ホーム画面用アイコンを、薔薇の円形アイコンへ統一しました。",
    ],
  },
  {
    date: "2026-12-11",
    type: "revised",
    title: "ポートフォリオとしてのRosariumを再構成",
    category: "Rosarium",
    icon: "updates",
    readerDetails: [],
    changes: [
      "著者の思想・専門性・実績・今後のキャリアを伝える技術ポートフォリオとして、Rosariumを再構成しました。",
      "公開コンテンツを厳選し、開発事例、個人開発、論考及び著者情報への閲覧導線を整理しました。あわせて、薔薇園を象徴するブランドアイコン、配色、タイポグラフィ及び図表のデザインを刷新し、不要となった機能を廃止しました。",
    ],
    topics: [
      {
        title: "ポートフォリオとしてのRosariumを再構成",
        summary: "著者の思想・専門性・実績・今後のキャリアを伝える技術ポートフォリオとして、Rosariumを再構成しました。公開コンテンツを厳選し、開発事例、個人開発、論考及び著者情報への閲覧導線を整理しました。あわせて、薔薇園を象徴するブランドアイコン、配色、タイポグラフィ及び図表のデザインを刷新し、不要となった機能を廃止しました。",
      },
    ],
  },
  {
    date: "2026-12-10",
    type: "revised",
    title: "思想・実績・キャリアを伝えるポートフォリオへ再編",
    category: "Rosarium",
    icon: "updates",
    summaryChanges: [
      "庭・実践事例・個人開発・論考・キャリアを中心とする閲覧導線へ再編",
      "事例の担当範囲と設計判断を入口で確認できるよう改善",
      "一般的な技術解説と不要な旧記事の公開を終了し、用語・数式集を廃止",
    ],
    changes: [
      "著者の思想、実践能力、今後の方向性を伝えるポートフォリオとして、主要ナビゲーション、庭、一覧、サイト紹介を再構成",
      "掲載目的に照らして不要な記事と旧記事の公開を終了し、用語・数式集とその専用機能を廃止。過去の正式な公開履歴は維持",
      {
        action: "revised",
        text: "事例の担当範囲と設計判断を入口で明示し、既存の論考へ具体的な経験を集約",
        contentIds: [
          "cases/customer-support-ai-dx",
          "cases/asset-management-app-a-architecture",
          "essays/it-strategy-and-not-building",
          "foundations/ai-business-design/evaluating-business-efficiency",
        ],
      },
      "実践事例を現行と過去の技術環境での事例に分け、主要ページの紹介・担当範囲・設計判断・今後の方向性を共通の枠で読み取りやすくした",
      "目的別の8ページへ閲覧導線を整理し、庭の代表実績を絞り、論考を分類別に読める構成へ変更",
      { action: "revised", text: "キャリアページを既存URLのまま「著者について」へ改称し、プロフィール・経験・将来志向と個人開発への導線を整理", contentIds: ["career/overview"] },
    ],
    topics: [
      {
        title: "思想・実績・キャリアを伝える入口へ",
        summary: "著者が何を考え、何ができ、どのような仕事をしたいのかを、代表事例と論考から確認できる構成へ再編しました。事例の入口には担当範囲と設計判断を示しています。",
        links: [{ path: "", title: "庭" }],
      },
      {
        title: "公開範囲とサイト機能を整理",
        summary: "一般的な技術解説と不要な旧記事の公開を終了し、独立した用語・数式集を廃止しました。実践事例、設計判断、必要な数式と過去の公開履歴は維持しています。",
      },
      {
        title: "実践事例の区分とサイト全体の視認性を改善",
        summary: "現行と過去の実践事例を分け、過去の技術環境での経験と設計判断を示しました。既存の配色と共通の枠を使い、専門性・担当範囲・成果・今後の方向性を確認しやすくしました。",
        links: [{ path: "cases", title: "実践事例" }],
      },
      {
        title: "目的別のページ構成に分け、庭と論考の入口を整理",
        summary: "著者情報、個人開発、実践事例、論考、過去の実践経験と公開履歴への導線を整理しました。庭の情報を絞り、論考を関心に応じて選べる構成にしました。",
        links: [{ path: "essays", title: "論考" }, { path: "obsolete", title: "Obsolete" }],
      },
    ],
    readerDetails: [],
  },
  {
    "date": "2026-12-09",
    "type": "revised",
    "title": "トップページの情報配置と閲覧導線を改善",
    "category": "Rosarium",
    "icon": "updates",
    "changes": [
      "Garden Notesと実践事例を並べて配置し、重複するリンク、表示幅・余白・配色を整理"
    ],
    "topics": [
      {
        "title": "トップページの情報配置と閲覧導線を改善",
        "summary": "Garden Notesと実践事例を並べて配置し、更新履歴と実践事例を確認しやすくしました。あわせて、重複するリンクの整理、表示幅・余白・配色の調整を行いました。",
        "links": [
          {
            "path": "",
            "title": "トップページ"
          }
        ]
      }
    ],
    "readerDetails": [],
    "summaryChanges": []
  },
  {
    "date": "2026-12-08",
    "type": "retired",
    "title": "通常ブラウザでの閲覧に統一",
    "category": "Rosarium",
    "icon": "updates",
    "changes": [
      "通常ブラウザでの閲覧に統一し、PWA、専用オフライン閲覧機能及び独自更新ボタンを廃止"
    ],
    "topics": [
      {
        "title": "通常ブラウザでの閲覧に統一",
        "summary": "PWAと独自更新ボタンを廃止しました。ページの更新にはブラウザ標準の再読み込みを使用できます。ブックマークは引き続き利用できます。"
      }
    ],
    "readerDetails": [],
    "summaryChanges": []
  },
  {
    "date": "2026-12-06",
    "type": "new",
    "title": "IT投資戦略と業務改革の論考を専門書として再構成",
    "category": "IT戦略・企画",
    "icon": "updates",
    "changes": [
      {
        "action": "published",
        "text": "IT投資戦略と業務改革の論考をBookとして統合・体系化",
        "contentIds": [
          "essays/ai-investment-strategy"
        ]
      },
      { action: "integrated", text: "IT投資戦略と業務改革の旧EssayをBookへ統合", contentIds: ["essays/ai-investment-and-organizational-judgment"] },
      { action: "published", text: "AI時代のIT投資戦略と、企業に蓄積する判断能力に関する論考を追加", contentIds: ["essays/ai-investment-and-organizational-judgment"] },
      "AI時代の業務改革と、現業担当者に求められるストラテジストとしての判断能力に関する論考を追加"
    ],
    "topics": [
      {
        "title": "IT投資戦略と業務改革の論考を専門書として再構成",
        "summary": "IT投資戦略と業務改革に関する論考を統合し、専門書『AI時代のIT投資戦略 ― 企業が蓄積すべきは技術ではなく判断力である』として再構成しました。",
        "links": [
          {
            "path": "essays/ai-investment-strategy",
            "title": "AI時代のIT投資戦略"
          }
        ]
      }
    ],
    "readerDetails": [],
    "summaryChanges": [
      "記事を3件新規公開",
      "記事を2件統合"
    ]
  },
  {
    "date": "2026-12-05",
    "type": "revised",
    "title": "AI時代のシステム設計における保守能力と実装範囲の判断を拡充",
    "category": "IT戦略・企画",
    "icon": "updates",
    "changes": [
      {
        "text": "AI時代のシステム設計における保守能力と実装範囲の判断を拡充",
        "contentIds": [
          "essays/it-strategy-and-not-building"
        ],
        "action": "revised"
      }
    ],
    "topics": [
      {
        "title": "AI時代のシステム設計における保守能力と実装範囲の判断を拡充",
        "summary": "個人資産管理での役割分担を起点に、開発能力と保守能力、内製・既製品・作らないの比較、将来の維持責任を説明しました。",
        "links": [
          {
            "path": "essays/it-strategy-and-not-building",
            "title": "AIで作れる時代に、保守できる範囲を設計する ― 作る・使う・作らないの判断"
          }
        ]
      }
    ],
    "readerDetails": [],
    "summaryChanges": [
      "記事を1件改訂"
    ]
  },
  {
    "date": "2026-12-04",
    "type": "revised",
    "title": "キャリアの専門性と技術判断の役割を可視化",
    "category": "Rosarium",
    "icon": "updates",
    "topics": [
      {
        "title": "キャリアの専門性と技術判断の役割を可視化",
        "summary": "現在の専門性と今後の方向性、人間による技術判断とAIによる作業支援の関係を図解しました。",
        "links": [
          {
            "path": "career",
            "title": "Career"
          }
        ]
      },
      {
        "title": "関連する技術記事の統合と説明構造の改善",
        "summary": "IT投資、AIの業務定着、プロンプト、品質評価、運用管理、Attention、生成確率に関する技術記事を主題ごとに整理しました。関連する原理と設計判断を一つの記事でたどれる構成にしました。",
        "links": [
          {
            "path": "essays/it-strategy-and-not-building",
            "title": "AIで作れる時代に、保守できる範囲を設計する ― 作る・使う・作らないの判断"
          }
        ]
      },
      {
        "title": "図解と本文の統合・可読性の改善",
        "summary": "図解の役割と配置を見直し、本文との重複を整理しました。数理グラフや構成図の狭幅表示、日本語ラベル、図解と前後の説明のつながりを改善しました。"
      }
    ],
    "changes": [
      {
        "action": "revised",
        "text": "キャリアの専門性と技術判断の役割を図解",
        "contentIds": [
          "career/overview"
        ]
      },
      {
        "action": "revised",
        "text": "関連する技術記事の統合と説明構造の改善",
        "contentIds": [
          "essays/it-strategy-and-not-building"
        ]
      },
      "旧原稿とURLを保全し、統合先の対応節へ案内",
      {
        "action": "revised",
        "text": "図解と本文の統合・可読性の改善",
        "contentIds": [
          "cases/specification-debt-review",
          "cases/ai-technical-investigation/crash-resolution",
          "cases/ai-technical-investigation/memory-leak-investigation",
          "cases/ai-technical-investigation/reusable-method",
          "cases/asset-management-app-a-architecture/architecture",
          "cases/asset-management-app-a-architecture/development-management",
          "cases/asset-management-app-a-architecture/market-data",
          "essays/rethink-work-before-ai"
        ]
      }
    ],
    "readerDetails": [],
    "summaryChanges": [
      "記事を28件改訂",
      "記事を7件統合",
      "Caseを7件改訂"
    ]
  },
  {
    "date": "2026-11-29",
    "type": "revised",
    "title": "用語・数式集の大規模拡充と検索機能の強化",
    "category": "Rosarium",
    "icon": "updates",
    "topics": [
      {
        "title": "用語・数式集の大規模拡充と検索機能の強化",
        "summary": "用語・数式・評価指標・状態定義を19カテゴリのFAQに整理し、横断検索と入力支援、補助パネルから参照できるようにしました。",
        "links": []
      },
      {
        "title": "資産管理アプリAの保管方式の説明を改訂",
        "summary": "Windows PC内でのソースファイルとデータの保管に合わせ、要求と全体構成の説明・図解を更新しました。",
        "links": [
          {
            "path": "cases/asset-management-app-a-architecture",
            "title": "個人資産管理Webアプリの設計と開発 ― 低コスト・低保守負担を目指したシステム構築"
          }
        ]
      }
    ],
    "changes": [
      "用語・数式集の大規模拡充と検索機能の強化",
      {
        "action": "revised",
        "text": "Windows PC内でのソース・データ保管に合わせ、要求とシステム全体構成の説明・図解を更新",
        "contentIds": [
          "cases/asset-management-app-a-architecture",
          "cases/asset-management-app-a-architecture/requirements",
          "cases/asset-management-app-a-architecture/architecture"
        ]
      }
    ],
    "readerDetails": [],
    "summaryChanges": [
      "記事を4件改訂",
      "Caseを3件改訂"
    ]
  },
  {
    "date": "2026-11-28",
    "type": "new",
    "title": "個人資産管理Webアプリの設計・開発事例を公開",
    "category": "Rosarium",
    "icon": "updates",
    "topics": [
      {
        "title": "個人資産管理Webアプリの設計・開発事例を公開",
        "summary": "資産管理アプリAのシステム方式設計と生成AIを活用した開発管理を一つのBookに統合し、対象範囲の定義、技術選定、運用設計、開発管理及び品質保証を全7章に整理しました。",
        "links": [
          {
            "path": "cases/asset-management-app-a-architecture",
            "title": "個人資産管理Webアプリの設計と開発 ― 低コスト・低保守負担を目指したシステム構築"
          }
        ]
      }
    ],
    "changes": [
      "元の個人開発事例を統合Bookへ集約",
      {
        "action": "published",
        "text": "資産管理アプリAのシステム方式設計と生成AIを活用した開発管理を一つのBookに統合し、対象範囲の定義、技術選定、運用設計、開発管理及び品質保証を全7章に整理しました。",
        "contentIds": [
          "cases/asset-management-app-a-architecture",
          "cases/asset-management-app-a-architecture/architecture",
          "cases/asset-management-app-a-architecture/backup-and-recovery",
          "cases/asset-management-app-a-architecture/cashflow-and-input",
          "cases/asset-management-app-a-architecture/development-management",
          "cases/asset-management-app-a-architecture/market-data",
          "cases/asset-management-app-a-architecture/requirements",
          "cases/asset-management-app-a-architecture/review-and-quality"
        ]
      },
      "Excelによる資産管理をWebアプリへ発展させ、ChatGPTとCodexを活用して5日間で開発した事例を追加しました。開発管理の委任、責任分界、レビュー方式及び改善サイクルを整理しています。"
    ],
    "readerDetails": [],
    "summaryChanges": [
      "Caseを1件統合",
      "Caseを9件新規公開"
    ]
  },
  {
    "date": "2026-11-27",
    "type": "revised",
    "title": "オフライン閲覧と記事のブックマークに対応",
    "category": "Rosarium",
    "icon": "updates",
    "topics": [
      {
        "title": "オフライン閲覧と記事のブックマークに対応",
        "summary": "ホーム画面からの起動と閲覧済み記事のオフライン参照に対応し、記事をブラウザー内へ保存して読み返せるようにしました。"
      },
      {
        "title": "記事分類・タイトルと閲覧導線を整理",
        "summary": "各専門領域から記事や事例を探しやすくし、記事タイトルから説明対象が分かるようにしました。",
        "links": [
          {
            "path": "sitemap",
            "title": "サイトマップ"
          }
        ]
      },
      {
        "title": "障害調査に関する旧記事をBookへ集約",
        "summary": "同じ実務経験を扱う旧記事をBookへ案内し、仮説・検証・判断の過程を体系的に読めるようにしました。",
        "links": [
          {
            "path": "cases/ai-technical-investigation",
            "title": "生成AIを活用した障害調査の設計 ― 複数ソフトウェアにまたがるクラッシュ・メモリリークの原因追跡"
          }
        ]
      }
    ],
    "changes": [
      "RosariumのPWA対応",
      "記事のブックマーク機能を追加",
      "サイトの情報構造を再設計し、専門領域の独立性と閲覧性を改善",
      {
        "action": "revised",
        "text": "記事タイトルを見直し、専門領域と主題を明確化",
        "contentIds": [
          "cases/ai-technical-investigation/findings-and-evaluation",
          "cases/ai-technical-investigation/reusable-method",
          "cases/customer-support-ai-dx/customer-experience",
          "cases/customer-support-ai-dx/design-principles",
          "cases/customer-support-ai-dx/executive-summary",
          "cases/customer-support-ai-dx/human-handoff",
          "cases/customer-support-ai-dx/why-ai",
          "cases/design-studies/document-lifecycle",
          "cases/three-ai-maintenance/results-and-reflections",
          "cases/three-ai-maintenance/structuring-failure-handling"
        ]
      },
      "退役。同一の実務経験を体系化した障害調査Bookを正本とし、旧記事の原稿と履歴を保存した"
    ],
    "readerDetails": [],
    "summaryChanges": [
      "記事を21件改訂",
      "Caseを10件改訂",
      "記事を1件退役"
    ]
  },
  {
    "date": "2026-11-26",
    "type": "revised",
    "title": "AI・数理の基礎と発展的なモデルの解説を拡充",
    "category": "Rosarium",
    "icon": "updates",
    "showPublicationLinks": false,
    "topics": [
      {
        "title": "AI・数理の基礎と発展的なモデルの解説を拡充",
        "summary": "学習・Attention・推論、計算資源の最適化、発展的なモデル構造、解釈可能性と形式的保証を扱う記事を公開・改訂しました。数式の導出や成立条件と用語の説明を補強しました。",
        "links": []
      },
      {
        "title": "企画判断の解説と既存論考を統合・整理",
        "summary": "企画判断の詳細を既存の解説へ集約し、AI活用能力と知識共有の論考を連載へ統合しました。学習過程を記録した旧論考は退役記事として保全しました。"
      },
      {
        "title": "仕様書レビューの実務事例を改訂",
        "summary": "文書の参照方式を選ぶ理由と、AIの候補提示・人間の根拠確認・最終判断の役割を説明しました。",
        "links": [
          {
            "path": "cases/specification-debt-review",
            "title": "仕様書と実装の不整合をどう解消するか"
          }
        ]
      },
      {
        "title": "キャリアとRosariumの紹介を整理",
        "summary": "専門性・成果・担当範囲を事例と結び付け、サイトの目的や読み方を紹介ページへ集約しました。",
        "links": [
          {
            "path": "career",
            "title": "Career"
          },
          {
            "path": "about",
            "title": "Rosariumとは？"
          }
        ]
      },
      {
        "title": "障害調査の実務事例をBookとして体系化",
        "summary": "複数ソフトウェアにまたがる障害調査を全9章で説明し、仮説・判断・実施事項・結果と責務分担を整理しました。",
        "links": [
          {
            "path": "cases/ai-technical-investigation",
            "title": "生成AIを活用した障害調査の設計 ― 複数ソフトウェアにまたがるクラッシュ・メモリリークの原因追跡"
          }
        ]
      }
    ],
    "changes": [
      "モデルの解釈・計算能力・形式的保証を扱う3記事を公開し、AI・数理強化計画を完了",
      "学習理論と発展的なモデル構造を扱うAI・数理の新規9記事を公開",
      "AIの問題と数学を接続する説明構造と用語説明を強化",
      "企画判断の詳細を既存のシステム設計解説へ統合",
      "条件付き確率、Temperature、ハルシネーション、ガードレールを数理的に補強",
      "学習損失・Attention・推論時計算の予算配分・Attentionの計算効率を公開",
      "DXの学習過程を記録した考察を、後続の専門記事で知見が発展したため退役。本文とURLを保存",
      "AI活用能力に関する考察を連載第6回へ統合。旧本文・履歴を保存し、旧URLから統合先へ誘導",
      "AI活用の横展開の知見を連載第3回へ統合。旧本文・履歴を保存し、旧URLから統合先へ誘導",
      {
        "action": "revised",
        "text": "承認済み統合元の固有知見を適切な節へ移管し、連載目次を更新",
        "contentIds": [
          "essays/ai-case-sharing-and-judgment",
          "essays/ai-capability-and-organization"
        ]
      },
      {
        "action": "revised",
        "text": "仕様書レビューの実務事例を改訂し、AIと人間の役割分担を図解",
        "contentIds": [
          "cases/specification-debt-review"
        ]
      },
      {
        "action": "revised",
        "text": "キャリアページの代表実績を簡潔に整理し、専門性と成果を把握しやすく改善。障害調査の著者自身の稼働工数2人日、残存リーク解消、比較評価の限界も明示",
        "contentIds": [
          "career/overview"
        ]
      },
      "トップページの主要導線を改善し、Rosariumの紹介ページを統合",
      {
        "action": "revised",
        "text": "既存の障害調査実務事例を全9章・14図のBookへ全面改訂。仮説・判断・実施事項・結果と責務分担を分け、著者自身の稼働工数2人日で残存リークの解決に導いた経緯を記述。比較データがなく工数削減効果は不明",
        "contentIds": [
          "cases/ai-technical-investigation",
          "cases/ai-technical-investigation/background",
          "cases/ai-technical-investigation/initial-investigation",
          "cases/ai-technical-investigation/shared-library-investigation",
          "cases/ai-technical-investigation/crash-resolution",
          "cases/ai-technical-investigation/memory-leak-investigation"
        ]
      },
      {
        "action": "published",
        "text": "同じBookへ初期調査範囲、情報提供、結果評価、生成AIへの指示の4章を新設",
        "contentIds": [
          "cases/ai-technical-investigation/investigation-scope",
          "cases/ai-technical-investigation/investigation-input",
          "cases/ai-technical-investigation/findings-and-evaluation",
          "cases/ai-technical-investigation/reusable-method"
        ]
      }
    ],
    "readerDetails": [],
    "summaryChanges": [
      "記事を16件新規公開",
      "記事を12件改訂",
      "記事を1件退役",
      "記事を2件統合",
      "Caseを7件改訂",
      "Caseを4件新規公開"
    ]
  },
  {
    "date": "2026-11-25",
    "topics": [
      {
        "title": "連載「AI活用の本質を問う」全6回を公開",
        "summary": "AIの操作・運用・改善から、知的協働、判断知識、総工数、事業成果、組織設計までを考察しました。"
      },
      {
        "title": "仮想設計の発展ケーススタディ全6記事を公開",
        "summary": "実務経験を起点に、要求定義から運用・保守までを検討する仮想設計を公開し、実務実績との違いを明示しました。",
        "links": [
          {
            "path": "cases/customer-support-ai-dx",
            "title": "生成AI / RAGによる顧客サポートDX"
          }
        ]
      },
      {
        "title": "専門領域の案内と閲覧性を改善",
        "summary": "IT戦略・企画、システム設計、AI・数理、DXの責務と記事分類を整理し、サイトマップやナビゲーションから知識と事例へ進みやすくしました。",
        "links": [
          {
            "path": "sitemap",
            "title": "サイトマップ"
          }
        ]
      },
      {
        "title": "キャリア方針と紹介内容を改訂",
        "summary": "ITストラテジストとシステムアーキテクトを軸とする今後の方向性を、現在の専門性と区別して紹介しました。",
        "links": [
          {
            "path": "career",
            "title": "Career"
          }
        ]
      }
    ],
    "type": "new",
    "title": "連載「AI活用の本質を問う」全6回を公開",
    "relatedLinks": [
      {
        "path": "essays",
        "title": "考察の一覧"
      }
    ],
    "category": "Rosarium",
    "icon": "updates",
    "summaryChanges": [
      "AI活用を「操作・運用・改善」の三段階から考察",
      "効率化ツールとしてのAI活用の限界と、人間とAIの知的協働について考察",
      "AI成功事例の共有と、再利用可能な判断知識の違いを整理",
      "AI利用による工数削減と検証コスト、技術進化を踏まえた学習の価値を考察",
      "AI導入の成功条件と、業務改善・事業成果の関係を整理",
      "ECRSを踏まえ、AI時代における業務・役割・権限・評価・教育の再設計について考察",
      "IT戦略・企画とシステム設計を整備し、専門知識と事例の横断導線を再編",
      "実務経験を起点とした仮想設計の発展ケーススタディ6記事と一覧を新規公開",
      "ITストラテジストとシステムアーキテクトを軸とするキャリア方針を明確化し、Careerの共通ナビゲーションを整備",
      "発展ケーススタディの設計領域を一覧・記事冒頭・関連事例で明示",
      "サイト全体の文章表示を見直し、不要な強制改行を撤廃。画面幅に応じた自然な折り返しへ統一",
      "AI・数理とDXの責務を再定義し、AI活用・応用システム設計の記事を専門領域ごとに再整理",
      "共通ヘッダーを二段構成に整理し、項目間隔・区切り線・選択表示と画面幅に応じた識別性を改善"
    ],
    "changes": [
      "Rosarium全体の知識体系を俯瞰できるサイトマップを新設",
      "サイトマップを専門領域の役割と関係を説明する案内へ再設計",
      "AI・数理とDXの責務を再定義し、AI活用・応用システム設計の記事を専門領域ごとに再整理",
      "共通ヘッダーをロゴ・操作と主要ナビの二段構成に整理。項目間隔・区切り線・選択・ホバー・フォーカス表示を整え、画面幅に応じた識別性を改善",
      "発展ケーススタディの設計領域を一覧・記事冒頭・関連事例で明示",
      {
        "action": "published",
        "text": "新規公開。連載『AI活用の本質を問う』のシリーズ目次と全6回を公開",
        "contentIds": [
          "essays/ai-case-sharing-and-judgment",
          "essays/ai-verification-cost-and-learning",
          "essays/ai-capability-and-organization"
        ]
      },
      {
        "action": "published",
        "text": "新規公開。実務経験を起点とする発展ケーススタディの一覧1ページと仮想設計6記事を公開",
        "contentIds": [
          "cases/design-studies",
          "cases/design-studies/inquiry-analysis",
          "cases/design-studies/metadata-batch",
          "cases/design-studies/qualification-testing",
          "cases/design-studies/data-migration",
          "cases/design-studies/rag-security",
          "cases/design-studies/document-lifecycle"
        ]
      },
      {
        "action": "revised",
        "text": "改訂。顧客サポートDXの目次と関連する5章に、実務実績と区別した発展ケースへの導線を追加",
        "contentIds": [
          "cases/customer-support-ai-dx",
          "cases/customer-support-ai-dx/why-ai",
          "cases/customer-support-ai-dx/knowledge-design",
          "cases/customer-support-ai-dx/poc-metadata-improvement",
          "cases/customer-support-ai-dx/human-handoff",
          "cases/customer-support-ai-dx/stopping-conditions"
        ]
      },
      "サイト全体の文章表示を見直し、不要な強制改行を撤廃。画面幅に応じた自然な折り返しへ統一",
      "サイト全体にパンくずリストを整備し、現在の閲覧位置と上位カテゴリへの導線を改善した",
      "AI入口に連載目次と回数・概要を掲載し、公開済み連載へカテゴリ内から進める導線を追加した。旧連載URLもこの入口へ案内する",
      {
        "action": "revised",
        "text": "改訂。Career末尾の関連資料一覧を整理し、LinkedInプロフィールへの案内を残した。ITストラテジストとシステムアーキテクトを軸とするキャリア方針を明確化し、共通の左サイドバーを復活",
        "contentIds": [
          "career/overview"
        ]
      },
      "企画の入口を「IT戦略・企画」へ広げ、「システム設計」を追加。既存記事のURLを保ち、業務・投資の判断と要求を実現する設計の読み分けを整えた",
      "「実践事例」を「事例」に統一し、IT戦略・企画とシステム設計などの専門知識から、関連性を示した共通の事例枠で正本へ進める構成に再編した",
      "IT戦略・企画の入口からFDEの説明を省き、専門知識と関連事例に集中できる構成にした",
      {
        "action": "revised",
        "text": "改訂。仕様書横断レビューの規模表記を、元のWord仕様書（約3万文字・68ページ）と移行後のMarkdown（68ファイル）に区別し、概要と紹介文を統一した",
        "contentIds": [
          "cases/specification-debt-review"
        ]
      },
      "HomeとCareerの専門性・実務事例への導線を整理し、更新履歴をトピック別の主要更新と詳細・訂正の記録に分離。Homeの固定高の内部スクロールを撤廃した"
    ],
    "readerDetails": []
  },
  {
    "date": "2026-11-24",
    "type": "revised",
    "title": "顧客サポートDXの実務事例を改訂",
    "changes": [
      {
        "action": "revised",
        "text": "改訂。顧客サポートDXを実務に基づく設計・構築・PoCの記録として整理。初回評価、課題分析、RAG管理システムと属性管理、改善方式の再評価を本文・概要・図解で整合させ、有人引継ぎと設計判断の説明を見直した",
        "contentIds": [
          "cases/customer-support-ai-dx",
          "cases/customer-support-ai-dx/executive-summary",
          "cases/customer-support-ai-dx/why-ai",
          "cases/customer-support-ai-dx/responsibility-boundary",
          "cases/customer-support-ai-dx/poc-evaluation",
          "cases/customer-support-ai-dx/human-handoff",
          "cases/customer-support-ai-dx/customer-experience",
          "cases/customer-support-ai-dx/poc-effect-evaluation",
          "cases/customer-support-ai-dx/knowledge-design",
          "cases/customer-support-ai-dx/stopping-conditions",
          "cases/customer-support-ai-dx/poc-metadata-improvement",
          "cases/customer-support-ai-dx/design-principles"
        ]
      },
      {
        "action": "revised",
        "text": "改訂。顧客サポートDXの担当経験とPoCの確認結果を実務事例として紹介し、本番の業務効果が未測定であることと区別した。専門性の重複を整理し、クラッシュ・メモリリーク調査への導線と担当チームとの責任分担を明確にした",
        "contentIds": [
          "career/overview"
        ]
      },
      "トップページの重複した事例紹介を削除し、代表事例を残して「はじめに」への入口を追加した",
      "AI入口の説明と重複見出しを減らし、既存テーマの代表記事と記事一覧を見つけやすくした",
      "DX入口は5分類を維持し、各テーマで考えることと最初に読む記事を簡潔に示した",
      "企画入口を「何を、なぜ、どこまでシステム化するか」から関連記事へ進む構成にし、今後の方向性の説明と分けた",
      "実践事例一覧の重複した紹介を整理し、事例ごとの見出し階層を修正した",
      "記事ヘッダーを種別・タイトル・概要・最終更新日に絞り、内部管理値やタグの重複表示を省いた",
      "記事カードでは主題に合う分類を示し、実務事例・技術解説・論考などの種別を共通の基準で表示した",
      "検索結果をタイトル・概要・種別・最終更新日で読み比べられる表示にした",
      "検索や関連記事で使うタグを「生成AI」「AI活用」に統一し、表記の揺れを整理した",
      "スマートフォンのヘッダーを省スペース化し、主要ページと検索へ折りたたみメニューから移動できるようにした",
      "トップページは本文の幅に応じて1列・2列を切り替え、タブレットやPCのヘッダーでも文字や操作が重ならないようにした",
      "記事の見出し階層を整え、図解リンクと補助パネルをキーボードで操作した際の移動・フォーカス復帰を改善した",
      "案内ページでも、実務事例・仮想設計ケーススタディ・研究と考察の区別を明確にした"
    ],
    "summaryChanges": [
      "顧客サポートDXのPoC・設計判断・図解とCareerの実務説明を整理",
      "AI・DX・企画・実践事例の入口と、記事・検索結果の表示を改善",
      "モバイルナビゲーション、画面幅への対応、キーボード操作を改善"
    ],
    "relatedLinks": [
      {
        "path": "cases/customer-support-ai-dx",
        "title": "生成AI / RAGによる顧客サポートDX"
      },
      {
        "path": "cases",
        "title": "実践事例を見る"
      },
      {
        "path": "career",
        "title": "作者のキャリア"
      },
      {
        "path": "about",
        "title": "Rosariumとは？"
      }
    ],
    "category": "Rosarium",
    "icon": "updates",
    "topics": [
      {
        "title": "顧客サポートDXの実務事例を改訂",
        "summary": "初回評価、課題分析、RAG管理システムの構築と再評価を追えるようにし、設計判断と有人引継ぎの説明を整理しました。",
        "links": [
          {
            "path": "cases/customer-support-ai-dx",
            "title": "生成AI / RAGによる顧客サポートDX"
          }
        ]
      },
      {
        "title": "キャリアの実務経験と担当範囲を整理",
        "summary": "顧客サポートDXの担当経験とPoCの確認結果、障害調査における責任分担を紹介し、本番の業務効果とは区別しました。",
        "links": [
          {
            "path": "career",
            "title": "Career"
          }
        ]
      },
      {
        "title": "記事の案内・検索結果と画面幅への対応を改善",
        "summary": "専門領域の入口、記事や検索結果の表示、スマートフォンでの移動、キーボード操作を改善しました。"
      }
    ],
    "readerDetails": []
  },
  {
    "date": "2026-10-30",
    "type": "new",
    "title": "AIシステムへの投資判断に関する論考を公開",
    "changes": [
      "新規公開。標準AI環境を基準に、価値と総コスト、技術進化への追随、人間の介在から追加開発を判断する論考を追加"
    ],
    "category": "Rosarium",
    "icon": "updates",
    "topics": [
      {
        "title": "AIシステムへの投資判断に関する論考を公開",
        "summary": "標準AI環境を基準に、価値と総コスト、技術進化への追随、人間の判断から追加開発を評価する考え方を説明しました。",
        "links": [
          {
            "path": "essays/it-strategy-and-not-building",
            "title": "AIで作れる時代に、保守できる範囲を設計する ― 作る・使う・作らないの判断"
          }
        ]
      }
    ],
    "readerDetails": [],
    "summaryChanges": [
      "記事を1件新規公開"
    ]
  },
  {
    "date": "2026-10-29",
    "type": "new",
    "title": "生成AIによる技術調査の事例をBookで公開",
    "changes": [
      {
        "action": "published",
        "text": "新規公開。一般的なAI回答への情報追加、同期制御の不備のコード確認、証拠の引き継ぎ、残存メモリリークの版間比較を通じ、調査の判断過程と担当チームによる修正・検証を記述した",
        "contentIds": [
          "cases/ai-technical-investigation"
        ]
      }
    ],
    "summaryChanges": [
      "クラッシュとメモリリークの調査を時系列で振り返り、仮説と確認済みの結果を区別",
      "私の調査支援と担当チームの修正・検証から責任境界を整理"
    ],
    "category": "Rosarium",
    "icon": "updates",
    "topics": [
      {
        "title": "生成AIによる技術調査の事例をBookで公開",
        "summary": "クラッシュとメモリリークの調査過程を時系列で整理し、著者の調査支援と担当チームの修正・検証を区別しました。",
        "links": [
          {
            "path": "cases/ai-technical-investigation",
            "title": "生成AIを活用した障害調査の設計 ― 複数ソフトウェアにまたがるクラッシュ・メモリリークの原因追跡"
          }
        ]
      }
    ],
    "readerDetails": []
  },
  {
    "date": "2026-10-19",
    "type": "revised",
    "title": "代表事例・キャリアと顧客サポートDXの説明を整理",
    "changes": [
      {
        "action": "revised",
        "text": "改訂。顧客サポートQAを代表設計事例の先頭に置き、仕様書レビュー・保守開発の確認済み成果を設計力の裏付けとして配置。Careerの強みと今後の方向性、各事例の成果と比較条件を整理した",
        "contentIds": [
          "career/overview",
          "cases/specification-debt-review",
          "cases/three-ai-maintenance"
        ]
      },
      {
        "action": "integrated",
        "text": "統合・再構成。顧客サポートDXを11章で整理。【訂正】PoCの時系列と評価指標は、第1回PoCで絞込み前の方式を評価して回答正答率72％を確認し、RAG管理システムの新規設計・構築と節単位のメタデータ管理を経て、第2回PoCで回答正答率96％と目標達成を確認した経緯へ訂正。残る4％は本来自動回答できる案件の有人移管であり、誤回答ではない。逆質問・回答生成の98％と有人振り分け94％から100％は別指標の見積もりとして扱う。720件／月の自己解決を前提とする280時間／月は条件付き試算で、本番評価は未実施。個別機能の実装範囲と未検証の運用課題を区別する",
        "contentIds": [
          "cases/customer-support-ai-dx",
          "cases/customer-support-ai-dx/poc-evaluation",
          "cases/customer-support-ai-dx/poc-effect-evaluation",
          "cases/customer-support-ai-dx/poc-metadata-improvement",
          "cases/customer-support-ai-dx/executive-summary",
          "cases/customer-support-ai-dx/responsibility-boundary",
          "cases/customer-support-ai-dx/knowledge-design",
          "cases/customer-support-ai-dx/stopping-conditions",
          "cases/customer-support-ai-dx/customer-experience",
          "cases/customer-support-ai-dx/human-handoff",
          "cases/customer-support-ai-dx/design-principles"
        ]
      },
      "数学とAI理論の入口を分離。条件付き確率・分布の基礎と、生成・誤答・コード生成モデルの仕組みを分け、AI設計と数式リファレンスへの導線を整理した"
    ],
    "summaryChanges": [
      "要件・方式設計を入口に、開発・保守の実務成果へ進める構成に整理",
      "実務で確認した範囲と、今後の方向性を分けて紹介",
      "数学とAI理論を分け、数理の基礎と生成の仕組みを別々に辿れる入口を整備"
    ],
    "category": "Rosarium",
    "icon": "updates",
    "topics": [
      {
        "title": "代表事例・キャリアと顧客サポートDXの説明を整理",
        "summary": "確認済みの実務成果、担当範囲、今後の方向性を分けて紹介し、顧客サポートDXのPoCと方式改善の説明をBookへ集約しました。",
        "links": [
          {
            "path": "cases/customer-support-ai-dx",
            "title": "生成AI / RAGによる顧客サポートDX"
          },
          {
            "path": "career",
            "title": "Career"
          }
        ]
      },
      {
        "title": "数学とAI理論の入口を整理",
        "summary": "確率・分布の基礎と、生成・誤答・コード生成モデルの仕組みを分けて参照できるようにしました。",
        "links": []
      }
    ],
    "readerDetails": [
      "統合・再構成。顧客サポートDXを11章で整理。【訂正】PoCの時系列と評価指標は、第1回PoCで絞込み前の方式を評価して回答正答率72％を確認し、RAG管理システムの新規設計・構築と節単位のメタデータ管理を経て、第2回PoCで回答正答率96％と目標達成を確認した経緯へ訂正。残る4％は本来自動回答できる案件の有人移管であり、誤回答ではない。逆質問・回答生成の98％と有人振り分け94％から100％は別指標の見積もりとして扱う。720件／月の自己解決を前提とする280時間／月は条件付き試算で、本番評価は未実施。個別機能の実装範囲と未検証の運用課題を区別する"
    ]
  },
  {
    "date": "2026-10-18",
    "type": "revised",
    "title": "顧客サポートDXの設計説明を改訂",
    "changes": [
      {
        "action": "revised",
        "text": "改訂。顧客サポートDXを代表設計事例として先頭に置き、Book冒頭の業務要求・担当範囲・方式判断・到達点とCareerの実績紹介を整理した。新規QAの二段階制御とPoCによる方式改善を中心に、本編と検証詳細の補完記事を分け、効果試算を本番実測と区別した。初回PoCの目標未達・誤自動回答を原因分析と二段階制御の改善へつなげ、再検証結果を明確にした",
        "contentIds": [
          "cases/customer-support-ai-dx",
          "career/overview",
          "cases/customer-support-ai-dx/executive-summary",
          "cases/customer-support-ai-dx/why-ai",
          "cases/customer-support-ai-dx/responsibility-boundary",
          "cases/customer-support-ai-dx/poc-evaluation",
          "cases/customer-support-ai-dx/knowledge-design",
          "cases/customer-support-ai-dx/stopping-conditions",
          "cases/customer-support-ai-dx/human-handoff",
          "cases/customer-support-ai-dx/design-principles",
          "cases/customer-support-ai-dx/customer-experience"
        ]
      },
      "公開。顧客サポートDXのPoC詳細を補完記事へ分離し、失敗分析・二段階制御・別々の評価指標・効果試算を整理。本編第03章はPoCによる方式判断へ集中した",
      "改訂。終了順序の記事を、本人が確認した調査・判断の記録に整理した"
    ],
    "summaryChanges": [
      "顧客サポートDXを代表設計事例としてHome・Cases・Careerの先頭に配置",
      "業務要求・担当範囲・方式判断・到達点を整理し、PoCによる方式改善を独立記事で詳述",
      "終了順序の記事を、本人が確認した調査・判断の記録に整理"
    ],
    "category": "Rosarium",
    "icon": "updates",
    "topics": [
      {
        "title": "顧客サポートDXの設計説明を改訂",
        "summary": "業務要求・担当範囲・方式判断・到達点を整理し、PoCの課題分析から方式改善へつながる説明を補強しました。",
        "links": [
          {
            "path": "cases/customer-support-ai-dx",
            "title": "生成AI / RAGによる顧客サポートDX"
          }
        ]
      },
      {
        "title": "PoCの詳細を補完記事で公開",
        "summary": "PoCの課題分析、方式の見直し、評価指標と効果試算を補完記事で説明しました。現在はBookのPoC解説へ案内しています。",
        "links": [
          {
            "path": "cases/customer-support-ai-dx/poc-metadata-improvement",
            "title": "10. 第2回PoC：改善方式の評価"
          }
        ]
      },
      {
        "title": "終了順序の調査・判断の記録を改訂",
        "summary": "著者が確認した調査と技術判断の範囲を整理しました。現在は障害調査Bookを参照できます。",
        "links": [
          {
            "path": "cases/ai-technical-investigation",
            "title": "生成AIを活用した障害調査の設計 ― 複数ソフトウェアにまたがるクラッシュ・メモリリークの原因追跡"
          }
        ]
      }
    ],
    "readerDetails": []
  },
  {
    "date": "2026-10-16",
    "type": "new",
    "title": "AIを使う技術判断と、効率化後の時間配分の論考を公開",
    "changes": [
      "新規公開。リソースの所有権・寿命・依存関係から不整合を見つけ、検証可能な仮説へ変える調査手順を整理した",
      {
        "action": "published",
        "text": "新規公開。効率化後の余力を配分する主体、業務の調整、使途ごとの成果指標と見直し条件を整理した",
        "contentIds": [
          "essays/from-ai-efficiency-to-value"
        ]
      },
      "統合。AIを業務で使いこなすための判断項目を実践知の入口へ集約した"
    ],
    "category": "Rosarium",
    "icon": "updates",
    "topics": [
      {
        "title": "AIを使う技術判断と、効率化後の時間配分の論考を公開",
        "summary": "リソースの所有権・寿命・依存関係から検証可能な仮説を作る調査と、効率化後の時間の配分・成果指標・見直し条件を説明しました。",
        "links": [
          {
            "path": "cases/ai-technical-investigation",
            "title": "生成AIを活用した障害調査の設計 ― 複数ソフトウェアにまたがるクラッシュ・メモリリークの原因追跡"
          },
          {
            "path": "essays/from-ai-efficiency-to-value",
            "title": "AIによる時間削減はゴールではない。生まれた時間をどう使うか"
          }
        ]
      },
      {
        "title": "AI活用の判断項目を実践知へ集約",
        "summary": "AIを業務で使いこなすための判断項目を実践知の入口へまとめました。",
        "links": []
      }
    ],
    "readerDetails": [],
    "summaryChanges": [
      "記事を2件新規公開",
      "記事を1件統合"
    ]
  },
  {
    "date": "2026-10-12",
    "type": "revised",
    "title": "業務要求からシステム方式を導く記事を公開",
    "changes": [
      {
        "action": "revised",
        "text": "改訂。公開済みのレガシー保守の成果と、過去の参考事例の位置付けを明確にした",
        "contentIds": [
          "career/overview"
        ]
      },
      "新規公開。業務要求から機能要件・技術方式・責任分担を導き、PoCで採否を判断する方法を整理した",
      "改訂。方式検証の仮説・評価分担・試算と実測の区別、属性による検索対象制御と記事間の接続を補強した",
      {
        "action": "revised",
        "text": "改訂。企画部門の改善提案を受けた方式設計として、業務要求から機能分担・検索対象制御・有人引継ぎを具体化し、目標実現への見込みを提示した。図解と回答可否の分岐、調査結果を引き継ぐ有人対応を整理した。後の改訂ではPoCの検証詳細を本編から分離した",
        "contentIds": [
          "cases/customer-support-ai-dx",
          "cases/customer-support-ai-dx/executive-summary",
          "cases/customer-support-ai-dx/why-ai",
          "cases/customer-support-ai-dx/responsibility-boundary",
          "cases/customer-support-ai-dx/poc-evaluation",
          "cases/customer-support-ai-dx/knowledge-design",
          "cases/customer-support-ai-dx/stopping-conditions",
          "cases/customer-support-ai-dx/customer-experience",
          "cases/customer-support-ai-dx/human-handoff",
          "cases/customer-support-ai-dx/design-principles"
        ]
      }
    ],
    "summaryChanges": [
      "Careerでレガシー保守の成果と担当範囲を整理",
      "顧客サポートQAの方式設計・有人引継ぎを改訂",
      "業務要求からシステム方式を導く記事を新規公開",
      "参照アーキテクチャとQA評価の記事を改訂"
    ],
    "category": "Rosarium",
    "icon": "updates",
    "topics": [
      {
        "title": "業務要求からシステム方式を導く記事を公開",
        "summary": "機能要件・技術方式・責任分担を具体化し、PoCで採否を判断する方法を説明しました。",
        "links": []
      },
      {
        "title": "顧客サポートQAの方式設計・評価を補強",
        "summary": "機能分担、属性による検索対象制御、有人引継ぎと、試算・実測を区別した評価の説明を補強しました。",
        "links": [
          {
            "path": "cases/customer-support-ai-dx",
            "title": "生成AI / RAGによる顧客サポートDX"
          }
        ]
      },
      {
        "title": "キャリアの実務成果と担当範囲を整理",
        "summary": "レガシー保守で確認した成果と、過去の参考事例の位置付けを明確にしました。",
        "links": [
          {
            "path": "career",
            "title": "Career"
          }
        ]
      }
    ],
    "readerDetails": []
  },
  {
    "date": "2026-10-11",
    "type": "revised",
    "title": "キャリアの専門性と今後の方向性を整理",
    "changes": [
      {
        "action": "revised",
        "text": "改訂。Career全体を再構成し、「何をする人か」を箇条書き化、現在の専門性とスキルセットを統合した。Windows向け業務ユーティリティの長期経験、C#・Python、Applied AI、要件定義・システム設計を具体化し、今後深めたいITストラテジスト的領域への志向とFDE非志向を明示した",
        "contentIds": [
          "career/overview"
        ]
      }
    ],
    "category": "Rosarium",
    "icon": "career",
    "topics": [
      {
        "title": "キャリアの専門性と今後の方向性を整理",
        "summary": "既存システムの保守、要件定義・システム設計、AI活用に関する経験と、今後深める方向性を分けて紹介しました。",
        "links": [
          {
            "path": "career",
            "title": "Career"
          }
        ]
      }
    ],
    "readerDetails": [],
    "summaryChanges": [
      "記事を1件改訂"
    ]
  },
  {
    "date": "2026-10-10",
    "type": "revised",
    "title": "システム企画の領域と方式設計の責務を整理",
    "changes": [
      {
        "action": "revised",
        "text": "改訂。企画で与えられた業務目標と、要件定義・SAで判断するシステム要件・実現方式の境界を明確にした",
        "contentIds": [
          "cases/customer-support-ai-dx",
          "cases/customer-support-ai-dx/executive-summary",
          "cases/customer-support-ai-dx/design-principles"
        ]
      },
      "システム企画の領域を新設し、価値発見・業務要求と要件定義・システムアーキテクチャの境界を整理した",
      {
        "action": "revised",
        "text": "改訂。現在の専門性、代表実績、今後深めたい企画・価値発見を分離し、Careerを実務の証拠へ進む入口として再構成した",
        "contentIds": [
          "career/overview"
        ]
      },
      "Rosariumを長期視点で育てる技術ポートフォリオとして運用するため、独自ドメインを取得し、正規URLを rosarium-tech.com へ変更。旧GitHub Pages URLからも新しい入口へ案内"
    ],
    "summaryChanges": [
      "システム企画の領域を新設",
      "Careerを1件大幅改訂",
      "Caseを3件改訂",
      "独自ドメインrosarium-tech.comへ移行し、旧URLから案内"
    ],
    "category": "Rosarium",
    "icon": "updates",
    "topics": [
      {
        "title": "システム企画の領域と方式設計の責務を整理",
        "summary": "価値発見・業務要求と、要件定義・システムアーキテクチャの判断範囲を分けて説明しました。",
        "links": []
      },
      {
        "title": "キャリアの紹介を実務事例と接続",
        "summary": "現在の専門性、代表実績、今後深める方向性を整理し、実務の根拠を参照できるようにしました。",
        "links": [
          {
            "path": "career",
            "title": "Career"
          }
        ]
      },
      {
        "title": "独自ドメインへ移行",
        "summary": "Rosariumの正規URLをrosarium-tech.comへ変更し、旧GitHub Pages URLからも新しい入口へ案内しました。"
      }
    ],
    "readerDetails": []
  },
  {
    "date": "2026-10-09",
    "topic": "コンテキスト設計に関する",
    "type": "revised",
    "title": "必要な情報に応じた調査経路の選び方を改訂",
    "changes": [
      "改訂。人間とAIが持つコンテキスト・応答特性・検証可能性から調査主体を選び、不足する情報に応じて切り替える考え方を追加した"
    ],
    "category": "Rosarium",
    "icon": "updates",
    "topics": [
      {
        "title": "必要な情報に応じた調査経路の選び方を改訂",
        "summary": "人間とAIが持つ情報、応答特性、検証可能性から調査主体を選び、不足する情報に応じて切り替える考え方を説明しました。",
        "links": []
      }
    ],
    "readerDetails": [],
    "summaryChanges": [
      "コンテキスト設計に関する記事を1件改訂"
    ]
  },
  {
    "date": "2026-10-08",
    "topic": "AI設計に関する",
    "type": "revised",
    "title": "責任分界・委任・運用の設計知識を整理",
    "changes": [
      {
        "action": "revised",
        "text": "改訂。機能と実装を分離し、保持する条件と引き継ぎ先から廃止を設計する観点を整理した",
        "contentIds": [
          "essays/legacy-change-and-retirement"
        ]
      },
      "改訂。情報量と安全性を区別し、制約による保証の範囲を明確にした",
      "改訂。判断基準を業務の知識として管理し、実行時の条件へ渡す役割を明確にした",
      "統合。AI教育を原則と実践に分けるで、設計原則と具体例を合わせて読めるようにした",
      "統合。AI活用を別の業務へ横展開するで、設計原則と具体例を合わせて読めるようにした",
      "統合。IT戦略では「何を作らないか」も設計するで、設計原則と具体例を合わせて読めるようにした",
      "統合。AI出力の責任境界とHITLで、設計原則と具体例を合わせて読めるようにした",
      "統合。理解しにくいレガシーシステムを、変更判断できる状態へ変えるで、設計原則と具体例を合わせて読めるようにした",
      "改訂。共有経験と業務ごとの情報・品質・影響の違いから、再利用する条件を具体化した",
      {
        "action": "revised",
        "text": "改訂。AIによる生成候補の増加と、維持する負担を踏まえた非構築判断を整理した",
        "contentIds": [
          "essays/it-strategy-and-not-building"
        ]
      },
      "改訂。責任・承認・人間への引き継ぎを中心に、確認工程を持つ業務の設計を整理した",
      {
        "action": "revised",
        "text": "改訂。手戻りした実務経験をもとに、レビューしやすさ・理解・説明・合意と、工数・経過時間を区別したAI導入評価を整理した",
        "contentIds": [
          "foundations/ai-business-design/evaluating-business-efficiency"
        ]
      },
      "改訂。一般知識への質問と業務固有の情報を使う委任の違いを、情報不足時の経路から整理した",
      "改訂。根拠不足や説明できない場合に、停止・移管・役割縮小を選ぶ条件を整理した",
      "改訂。AI出力を判断する人間の知識・情報・時間・権限と、運用から学び直す必要性を整理した",
      "改訂。価値・リスク・検証可能性・権限・復旧から、必要な最小の委任範囲を選ぶ観点を整理した",
      "改訂。責任境界と人間による確認の評価を、業務全体の効率評価へ接続した",
      "改訂。AIを業務で使いこなすために設計する問いの全体像を整理した",
      "改訂。運用結果から継続・改善・縮小・統合・終了を選ぶ条件と、引き継ぎの責任を整理した",
      "改訂。判断能力を学習目標へ落とし、採用・棄却・保留を説明する練習と運用からの学習を整理した",
      "改訂。AIの候補を既存システムへ渡す際の検証・承認・実行と、失敗時の状態確認を整理した",
      "改訂。成果物・根拠・状態・版を渡す契約に焦点を絞り、人間レビューと工程制御への接続を整理した",
      "改訂。単一Agentにも必要な情報・道具・権限・状態・停止条件を具体化し、受け渡し契約と工程制御を分けた",
      "改訂。誤答を業務へ流さない対策の配置に焦点を絞り、検索・回答拒否・検出器の評価へ接続した",
      "改訂。回答の失敗を原因工程の担当者へ戻し、知識の改善と変更時の再評価につなぐ運用を整理した",
      "統合。コード生成の利用場所という整理を、AIへのコード変更の委任・検証・反映権限・復旧の設計へ統合した",
      "統合。コード生成と設計支援を分ける説明を、変更の委任と開発工程全体の評価へ統合した",
      "統合。ストレージ整理の経験を、AIと既存ツールの役割・権限・工程設計へ統合した",
      "統合。AI・人間・成果物をつなぐ考え方を、開発工程の委任・検証・反映権限の設計へ統合した",
      "改訂。保守の委任に必要な情報・検証・復旧条件と、コードを判断基準にする範囲を整理した",
      "改訂。コード変更ごとの委任範囲と、試作・正式反映の権限分離、検証・確認負荷・復旧条件を具体化した",
      {
        "action": "revised",
        "text": "改訂。分割されたMarkdown仕様書をPythonで統合し、Copilotによる横断レビューと現在のコードを正本とする照合、人間の最終判断・修正を組み合わせた実務を追記。約3時間で一連のレビューと修正を完了した事例を追加。",
        "contentIds": [
          "cases/specification-debt-review"
        ]
      }
    ],
    "category": "Rosarium",
    "icon": "updates",
    "topics": [
      {
        "title": "責任分界・委任・運用の設計知識を整理",
        "summary": "人間による判断・承認・引継ぎ、委任範囲と権限、運用結果に応じた改善・縮小・終了を説明しました。",
        "links": []
      },
      {
        "title": "知識管理とAI活用の判断基準を整理",
        "summary": "指示と知識の役割、根拠不足時の停止・移管、業務ごとの条件に応じた知識の改善と再利用を整理しました。",
        "links": []
      },
      {
        "title": "開発・保守と仕様書レビューの知見を整理",
        "summary": "変更の委任、検証・反映権限・復旧と、仕様書の横断レビューにおけるAIと人間の役割を説明しました。",
        "links": [
          {
            "path": "cases/specification-debt-review",
            "title": "仕様書と実装の不整合をどう解消するか"
          }
        ]
      }
    ],
    "readerDetails": [],
    "summaryChanges": [
      "AI設計に関する記事を22件改訂",
      "AI設計に関する記事を9件統合",
      "AI設計に関するCaseを1件改訂"
    ]
  },
  {
    "date": "2026-10-07",
    "type": "new",
    "title": "仕様書レビューの実務事例を公開",
    "changes": [
      {
        "action": "published",
        "text": "新規公開。長期保守された仕様書群と現在の実装をAIで横断調査し、人間が変更前後を確認して仕様判断するレビュー設計を整理した",
        "contentIds": [
          "cases/specification-debt-review"
        ]
      },
      "新規公開。AI利用の民主化と業務運用能力の差を、業務設計・責任・評価・組織変化の観点から整理した",
      "改訂。AIを業務で使いこなす条件を、情報・検証・権限・責任と、改善・縮小・統合・終了の実務設計として整理した"
    ],
    "category": "Rosarium",
    "icon": "updates",
    "topics": [
      {
        "title": "仕様書レビューの実務事例を公開",
        "summary": "長期保守された仕様書群と現在の実装をAIで横断調査し、人間が根拠を確認して仕様判断するレビュー設計を説明しました。",
        "links": [
          {
            "path": "cases/specification-debt-review",
            "title": "仕様書と実装の不整合をどう解消するか"
          }
        ]
      },
      {
        "title": "AI業務運用の記事を公開・改訂",
        "summary": "AI利用の民主化と業務運用能力の違いを論じ、情報・検証・権限・責任と、改善・縮小・終了の判断を整理しました。",
        "links": [
          {
            "path": "essays/ai-capability-and-organization",
            "title": "AIの能力と、人間のAI活用能力はなぜ一致しないのか"
          }
        ]
      }
    ],
    "readerDetails": [],
    "summaryChanges": [
      "Caseを1件新規公開",
      "記事を1件新規公開",
      "記事を1件改訂"
    ]
  },
  {
    "date": "2026-10-06",
    "topic": "価値創造・AI設計に関する",
    "type": "revised",
    "title": "価値創出とAI時代のシステム化判断を改訂",
    "changes": [
      { action: "revised", text: "改訂。FDEを含むAI専門職の役割分化と、顧客自身が継続改善できる仕組みを設計する役割を整理した", contentIds: ["essays/ai-roles-beyond-fde"] },
      "改訂。AIによる効率化を、価値の高い仕事への時間再配分につなげる考えを整理した",
      "改訂。AI・人間・既存システムの責任分界と業務設計を、効率化後の時間再配分も含めて整理した",
      "改訂。生成コスト低下後に重要になる選択・維持・統合・終了判断について整理した",
      {
        "action": "revised",
        "text": "改訂。IT戦略における非構築判断と資源配分について整理した",
        "contentIds": [
          "essays/it-strategy-and-not-building"
        ]
      },
      "改訂。コード生成の高速化に加え、既存システムの理解・維持・統合・終了を支える設計判断について追記した",
      "改訂。AI導入後の定着と、運用結果に基づく継続的な見直しについて整理した"
    ],
    "category": "Rosarium",
    "icon": "updates",
    "topics": [
      {
        "title": "価値創出とAI時代のシステム化判断を改訂",
        "summary": "AI専門職の役割、効率化後の時間配分、選択・維持・統合・終了を踏まえた投資と非構築の判断を説明しました。",
        "links": [
          {
            "path": "essays/it-strategy-and-not-building",
            "title": "AIで作れる時代に、保守できる範囲を設計する ― 作る・使う・作らないの判断"
          }
        ]
      },
      {
        "title": "AIの責任分界と開発・定着の知識を改訂",
        "summary": "AI・人間・既存システムの役割、保守を見据えた開発判断と、導入後の継続的な見直しを整理しました。",
        "links": []
      }
    ],
    "readerDetails": [],
    "summaryChanges": [
      "価値創造・AI設計に関する記事を7件改訂"
    ]
  },
  {
    "date": "2026-10-05",
    "summaryChanges": [
      "過去の記事・事例を整理し、現在の知識と過去の記録を区別して参照できるようにした"
    ],
    "type": "integrated",
    "title": "現行・旧記事・退役記事と参照機能を整理",
    "changes": [
      "過去のZenn記事と事例をACTIVE・OBSOLETE・RETIREDで整理し、旧記事・旧事例・退役記事として参照できるようにした",
      "検索でライフサイクルを確認・絞り込み、現在の知識と過去の記録を区別して探せるようにした",
      "記事を離れずに用語・数式・参考資料を確認できるようにし、右補助領域で目次とリファレンスを切り替えられるようにした",
      "Desktop・Mobile双方のナビゲーションと補助領域を整理し、読み方に合わせて利用できるようにした",
      "ユーザー向け表記を日本語・カタカナ中心に整理し、長文やカード本文の改行を見直した"
    ],
    "category": "Rosarium",
    "icon": "updates",
    "topics": [
      {
        "title": "現行・旧記事・退役記事と参照機能を整理",
        "summary": "現在の知識と過去の記録を区別して探せるようにし、記事を離れずに目次や用語・数式を参照できるようにしました。",
        "links": []
      }
    ],
    "readerDetails": []
  },
  {
    "date": "2026-10-04",
    "summaryChanges": [
      "実務事例・キャリア・DXの内容を改訂し、サイトの紹介と更新履歴を公開"
    ],
    "type": "revised",
    "title": "主要事例とキャリアを改訂",
    "changes": [
      "主要事例の可視化をSVGベースに統一",
      "レガシーシステム理解と複数AI保守の事例を全面改訂",
      "旧AI環境の事例をOBSOLETEとして分離",
      "DXのテーマ構成と記事分類を再整理",
      "Career DetailsをCareerへ統合し、キャリア情報を整理",
      "各ページの入口説明を平易化",
      "Rosariumの目的と運営思想を説明するページを追加",
      "Garden Notesの詳細ページを追加"
    ],
    "category": "Rosarium",
    "icon": "home",
    "topics": [
      {
        "title": "主要事例とキャリアを改訂",
        "summary": "レガシーシステムの理解と複数AIによる保守の事例を改訂し、過去の事例と現在の知識を分けて紹介しました。",
        "links": [
          {
            "path": "cases/system-understanding",
            "title": "理解しにくいレガシーシステムを、変更判断できる状態へ変える（過去の記事）"
          },
          {
            "path": "cases/three-ai-maintenance",
            "title": "複数AIを使い分けるレガシー保守"
          },
          {
            "path": "career",
            "title": "Career"
          }
        ]
      },
      {
        "title": "Rosariumの紹介と更新履歴を公開",
        "summary": "サイトの目的・運営思想を説明するページと、公開・改訂を参照するGARDEN NOTESを追加しました。",
        "links": [
          {
            "path": "about",
            "title": "Rosariumとは？"
          }
        ]
      }
    ],
    "readerDetails": []
  },
  {
    "date": "2026-10-03",
    "summaryChanges": [
      "AI関連の知識とキャリア情報を改訂"
    ],
    "type": "revised",
    "title": "AI関連の知識とキャリア情報を改訂",
    "changes": [
      "Zenn由来Knowledgeを統合",
      "Careerを設計思想の入口と経験・Caseへのハブに再構成",
      "庭に命名由来を追加",
      "Analytics利用説明を追加"
    ],
    "category": "Rosarium",
    "icon": "home",
    "topics": [
      {
        "title": "AI関連の知識とキャリア情報を改訂",
        "summary": "Zenn由来の知識を集約し、キャリアから経験と事例を参照できる構成へ整理しました。",
        "links": [
          {
            "path": "career",
            "title": "Career"
          }
        ]
      },
      {
        "title": "サイトの紹介とアクセス解析の利用説明を追加",
        "summary": "Rosariumの命名由来と、アクセス解析を利用する旨の説明を追加しました。"
      }
    ],
    "readerDetails": []
  },
  {
    "date": "2026-09",
    "summaryChanges": [
      "AI・システム設計・実務事例を扱うRosariumを公開"
    ],
    "type": "launch",
    "title": "Rosariumを公開",
    "changes": [
      "Applied AI・システム設計・AI数学論・実務事例を扱うRosariumを公開"
    ],
    "category": "Rosarium",
    "icon": "updates",
    "topics": [
      {
        "title": "Rosariumを公開",
        "summary": "AI・システム設計・数理・実務事例を扱う技術ポートフォリオを公開しました。"
      }
    ],
    "readerDetails": []
  }
] satisfies RecentGrowthItem[];

export function validateRecentGrowth(entries: RecentGrowthItem[]) {
  const dates = new Set<string>();
  for (const entry of entries) {
    if (dates.has(entry.date)) throw new Error("Recent Growthには同じ日付を複数登録できません: " + entry.date);
    dates.add(entry.date);
    const targets = new Set<string>();
    for (const change of entry.changes) for (const id of growthChangeTargets(change)) {
      if (!/^[a-z0-9-]+(?:\/[a-z0-9-]+)+$/.test(id)) throw new Error("Garden Notes requires an internal content id: " + id);
      const eventKey = `${id}:${typeof change === "string" ? "" : change.action ?? "revised"}`;
      if (targets.has(eventKey)) throw new Error("Duplicate Garden Notes content link: " + id);
      targets.add(eventKey);
    }
    if (entry.readerDetails && (entry.readerDetails.some(text => !text.trim()) || new Set(entry.readerDetails).size !== entry.readerDetails.length)) throw new Error("Invalid reader-facing Garden Notes details: " + entry.date);
    const topicTitles = new Set<string>();
    for (const topic of entry.topics ?? []) {
      if (!topic.title.trim() || !topic.summary.trim()) throw new Error("Invalid Garden Notes topic: " + topic.title);
      const topicPaths = new Set<string>();
      for (const link of topic.links ?? []) {
        if (!link.title.trim() || (link.path !== "" && !/^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(link.path))) throw new Error("Invalid Garden Notes topic link: " + link.path);
        if (topicPaths.has(link.path)) throw new Error("Duplicate Garden Notes topic link: " + link.path);
        topicPaths.add(link.path);
      }
      if (topicTitles.has(topic.title)) throw new Error("Duplicate Garden Notes topic: " + topic.title);
      topicTitles.add(topic.title);
    }
    const relatedPaths = new Set<string>();
    for (const link of entry.relatedLinks ?? []) {
      if (!/^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(link.path) || !link.title.trim()) throw new Error("Invalid Garden Notes related page: " + link.path);
      if (relatedPaths.has(link.path)) throw new Error("Duplicate Garden Notes related page: " + link.path);
      relatedPaths.add(link.path);
    }
  }
}
validateRecentGrowth(curatedRecentGrowth);

/** Check explicit editorial records, never filesystem or commit timestamps. */
export function validateRecordedRevisionDates(
  entries: RecentGrowthItem[],
  content: Map<string, { last_updated?: string; status?: string; public?: boolean }>,
) {
  for (const entry of entries) for (const change of entry.changes) {
    if (typeof change === "string" || change.action !== "revised") continue;
    for (const id of change.contentIds) {
      const data = content.get(id);
      if (!data) throw new Error("Revision target missing: " + id);
      if (data.status === "draft" || data.public === false) throw new Error("Nonpublic revision in Garden Notes: " + id);
      if (!data.last_updated || data.last_updated < entry.date) {
        throw new Error(`last_updated precedes recorded revision: ${id} (${data.last_updated} < ${entry.date})`);
      }
    }
  }
}

export const recentGrowth = curatedRecentGrowth.sort((a, b) =>
  b.date.localeCompare(a.date),
);

export const recentGrowthDateLabel = (date: string) => {
  const match = date.match(/^(\d{4})-(\d{2})(?:-(\d{2}))?$/);
  if (!match) return date;
  const [, year, month, day] = match;
  return day
    ? `${year}年${Number(month)}月${Number(day)}日`
    : `${year}年${Number(month)}月`;
};

export const recentGrowthMonth = (date: string) => {
  const match = date.match(/^(\d{4})-(\d{2})/);
  return match ? `${match[1]}年${Number(match[2])}月` : date;
};

/** Counts unique content targets, not change bullets. Details remain in article histories. */
export function growthSummary(entry: RecentGrowthItem, isCase: (id: string) => boolean): string[] {
  if (entry.summaryChanges) return entry.summaryChanges;
  const counts = new Map<string, number>();
  for (const change of entry.changes) {
    if (typeof change === "string" || !change.action) continue;
    for (const id of change.contentIds) {
      const kind = isCase(id) ? "Case" : "記事";
      const action = { published: "新規公開", revised: "改訂", integrated: "統合", retired: "退役" }[change.action];
      const key = `${kind}|${action}`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
  }
  return [...counts].map(([key, count]) => {
    const [kind, action] = key.split("|");
    return `${entry.topic ?? ""}${kind}を${count}件${action}`;
  });
}
