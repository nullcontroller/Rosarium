import { designStudyIds } from "../data/design-studies.mjs";
import { publicationDate as resolvePublicationDate } from "./publication-date";
import type { CollectionEntry } from "astro:content";
import { label } from "./site";
import { iconForPath } from "./icons";
import { archiveTitle } from "./archive";
import { dxCategories } from "./dx";
import { caseContext } from "./case-context.mjs";
import { domainLabels, primaryDomain, domainResponsibilities } from "../data/knowledge-domains.mjs";
export type Entry = CollectionEntry<"pages">;

export type NavigationItem = {
  path: string;
  title: string;
  shortLabel?: string;
  summary: string;
  icon: ReturnType<typeof iconForPath>;
  question?: string;
  hash?: string;
  sections?: readonly string[];
  children?: readonly NavigationItem[];
};

export const readingCategories = [
  {
    path: "ai-design",
    title: "AI設計",
    question: "AIを仕事やシステムにどう組み込む？",
    summary: "AIを業務やシステムへ組み込むための設計原則。",
    icon: iconForPath("ai-design"),
  },
  {
    path: "ai-mathematics",
    title: "数学",
    question: "確率や分布から何が分かる？",
    summary: "生成AIの理解を支える、条件付き確率・分布・数式の基礎。",
    icon: iconForPath("ai-mathematics"),
  },
  {
    path: "ai-theory",
    title: "AI理論",
    question: "生成AIはなぜそう振る舞う？",
    summary: "生成原理、もっともらしい誤答、コード生成モデルの仕組み。",
    icon: iconForPath("ai-theory"),
  },
  {
    path: "practices",
    title: "実践知",
    question: "AIを仕事や開発でどう使う？",
    summary: "AIを実務・開発・組織で使うための実践知。",
    icon: iconForPath("practices"),
  },
  {
    path: "cases",
    title: "事例",
    question: "実際の課題にどう適用した？",
    summary: "専門領域を横断する、実務経験と仮想設計の事例集。",
    icon: iconForPath("cases"),
  },
] as const satisfies readonly NavigationItem[];

// Display groups only: paths and content identities remain unchanged.
export const navigationGroups: readonly { id: string; label: string; items: readonly NavigationItem[] }[] = [
  { id: "rosarium", label: "Rosarium", items: [
    {path:"",title:"庭",summary:"著者の概要と代表実績",icon:iconForPath("")},
    {path:"about",title:"Rosariumとは？",summary:"薔薇園の世界観と公開方針",icon:iconForPath("about")},
  ] },
  { id: "profile", label: "プロフィール", items: [
    {path:"career",title:"著者について",summary:"経験・専門性・希望する仕事",icon:iconForPath("career")},
  ] },
  { id: "works", label: "実績", items: [
    {path:"cases",title:"開発事例",summary:"実務での課題と設計判断",icon:iconForPath("cases")},
    {path:"projects",title:"個人開発",summary:"要求分析から開発・運用まで",icon:iconForPath("cases")},
  ] },
  { id: "thoughts", label: "思想", items: [{path:"essays",title:"論考",summary:"IT戦略・業務改革・設計思想",icon:iconForPath("essays")}] },
  { id: "history", label: "過去の実績", items: [{path:"obsolete",title:"Obsolete",summary:"過去の技術環境での実践経験",icon:iconForPath("obsolete")}] },
];
export const navigation: readonly (readonly NavigationItem[])[] = navigationGroups.map(group => group.items);
export const designTopics = [
  [
    "applicability",
    "AI適用判断",
    "AIでできるかだけでなく、任せるべきかを判断します。影響・確認のしやすさ・戻せるかから任せ方を決めます。",
  ],
  [
    "responsibility-control",
    "責任境界・制御",
    "AIの提案を誰が確認し、誰が実行を承認するかを決めます。責任の境界と、危険な処理を止めるGuardrailを設計します。",
  ],
  [
    "architecture",
    "システムアーキテクチャ",
    "AI・人間・既存システムをどうつなぐかを考えます。処理の流れ、権限、安全性を含むシステムアーキテクチャを設計します。",
  ],
  [
    "knowledge-context",
    "ナレッジ / コンテキスト",
    "AIへ何を指示し、何を根拠に渡し、その場の条件をどう伝えるかを分けます。ナレッジ / コンテキストの役割と更新方法を設計します。",
  ],
  [
    "evaluation-hitl",
    "評価・ヒューマンレビュー",
    "AIの答えをどこまで機械で評価し、どこから人間が判断するかを決めます。評価・ヒューマンレビューで、採用と改善の基準を設計します。",
  ],
  [
    "software-engineering",
    "ソフトウェア開発",
    "コードを作る速さだけでなく、安全に変更を採用できるかを考えます。開発・保守の工程へAIを組み込む方法を扱います。",
  ],
  [
    "lifecycle-operations",
    "ライフサイクル・運用",
    "導入後に何を監視し、変更時に何を確認し、いつ停止するかを考えます。ライフサイクル・運用として改善・移行・終了まで設計します。",
  ],
] as const;
export const topicLabel = (key?: string) =>
  designTopics.find((x) => x[0] === key)?.[1];
export const contentCategory = (e: Entry) => domainLabels[primaryDomain(e)];
export const layerPath = (layer: string) =>
  ({
    "ai-design": "ai-design",
    "ai-mathematics": "ai-mathematics",
    "ai-theory": "ai-theory",
    practice: "practices",
    case: "cases",
    publication: "ai",
    career: "career",
    reference: "reference",
  })[layer] || "about";
export const entryPrimaryPath = (entry: Entry) => entry.id.startsWith("cases/asset-management-app-a-architecture") ? "projects" : entry.id.startsWith("cases/") ? entry.data.lifecycle === "obsolete" ? "obsolete" : "cases" : "essays";
export const publicationType = (e: Entry) =>
  !e.data.publication_format && e.data.kind === "case" ? "Case" :
  ({ article: "Article", book: "Book", series: "連載", essay: "Essay" })[
    e.data.publication_format || "article"
  ];
export const isPublication = (e: Entry) =>
  !!e.data.publication_format ||
  (e.data.layer === "publication" && (!e.data.series || e.data.order === 0));
export const publicationTiming = (e: Entry) => {
  const date = resolvePublicationDate(e.data);
  const month = date.match(/^(\d{4})-(\d{2})$/);
  return {
    label: "公開",
    value: month ? `${month[1]}年${Number(month[2])}月` : date,
    datetime: date,
  };
};
export const publicationStatus = (e: Entry) =>
  e.data.publication_status
    ? ({ ongoing: "連載中", published: "公開" } as const)[
        e.data.publication_status
      ]
    : undefined;
export const publicationDate = (e: Entry) => publicationTiming(e).value;
export const topicPublications: Record<string, string[]> = {
  applicability: [
        "essays/rethink-work-before-ai",
        "essays/ai-case-sharing-and-judgment",
        "practices/adoption-governance",
        "foundations/ai-business-design",
        "evaluation-hitl/responsibility-and-hitl",
        "cases/customer-support-ai-dx",
      ],
  "responsibility-control": [
    "evaluation-hitl/responsibility-and-hitl",
    "foundations/ai-business-design",
    "cases/customer-support-ai-dx",
  ],
  architecture: [
    "software-engineering/multi-ai-orchestration",
    "foundations/ai-business-design",
    "cases/three-ai-maintenance",
  ],
  "knowledge-context": [
    "knowledge-context/context-before-model-performance",
    "cases/system-understanding",
    "cases/customer-support-ai-dx",
  ],
  "evaluation-hitl": [
    "evaluation-hitl/responsibility-and-hitl",
    "cases/system-understanding",
    "cases/customer-support-ai-dx",
  ],
  "software-engineering": [
    "cases/three-ai-maintenance",
  ],
  "lifecycle-operations": [
        "essays/it-strategy-and-not-building",
        "essays/legacy-change-and-retirement",
        "cases/system-understanding",
        "cases/three-ai-maintenance",
        "cases/customer-support-ai-dx",
      ],
};
export const relatedPublications = (all: Entry[], topic?: string) =>
  (topicPublications[topic || ""] || [])
    .map((id) => all.find((e) => e.id === id))
    .filter((e): e is Entry => !!e && isPublication(e));
// OBSOLETE retains reference value but is no longer the recommended configuration.
// RETIRED has ended its role and is excluded from normal discovery paths.
type CaseStudy = {
  book: string;
  caseType: "project" | "contribution";
  referenceNote?: string;
  topics: string[];
  challenge: string;
  designSummary: string;
  result: string;
  chapters: string[];
  design: string[];
};
const caseStudyEntries: CaseStudy[] = [
  {
    book: "cases/ai-technical-investigation",
    caseType: "contribution",
    referenceNote: "実務経験を公開用に抽象化した調査記録",
    topics: ["障害解析・品質保証", "仮説検証 / 技術判断"],
    challenge: "共通コンポーネント更新後のクラッシュと、別に残ったメモリリークの原因候補を調べる。",
    designSummary: "担当領域からコード確認・証拠の収集・版間比較を進め、未確定の候補と根拠を担当チームへ引き継ぐ。",
    result: "私の稼働工数は2人日。私の調査・技術判断・修正依頼と担当者の修正・検証により、残存メモリリークが解消した。経過日数や総工数とは区別し、比較データがなく工数削減効果は不明。",
    chapters: ["cases/ai-technical-investigation/background", "cases/ai-technical-investigation/investigation-scope", "cases/ai-technical-investigation/investigation-input", "cases/ai-technical-investigation/initial-investigation", "cases/ai-technical-investigation/shared-library-investigation", "cases/ai-technical-investigation/crash-resolution", "cases/ai-technical-investigation/memory-leak-investigation", "cases/ai-technical-investigation/findings-and-evaluation", "cases/ai-technical-investigation/reusable-method"],
    design: ["knowledge-context/prompt-structure", "evaluation-hitl/responsibility-and-hitl"],
  },
  {
    book: "cases/specification-debt-review",
    caseType: "contribution",
    referenceNote: "実務実績",
    topics: ["Documentation Debt", "Context / Human Review"],
    challenge: "変換レビューで、長期保守された仕様書と現在の実装の整合確認が必要になった。",
    designSummary: "仕様書と現在のコードをAIが横断調査し、人間が根拠と変更前後を確認して修正を判断した。",
    result: "約40件の問題を確認し、修正するものと現状維持するものを人間が判断した。工数削減率は未測定。",
    chapters: [],
    design: ["knowledge-context/context-before-model-performance", "evaluation-hitl/responsibility-and-hitl"],
  },
  {
    book: "cases/system-understanding",
    caseType: "project",
    referenceNote: "旧AI環境を前提とした参考事例",
    topics: ["QA / RAG", "ナレッジ再構築"],
    challenge:
      "仕様書だけでは内部仕様を追えず、知識が長期担当者に依存していた。",
    designSummary:
      "コード・UI・実動作を突き合わせて仕様を復元し、人とAIがそれぞれ使いやすい形に整理した。",
    result:
      "問い合わせ対応、仕様確認、変更判断に再利用できる状態へ変えた。",
    chapters: [
      "cases/system-understanding/recovering-code-structure",
      "cases/system-understanding/human-and-ai-knowledge",
      "cases/system-understanding/rag-implementation",
      "cases/system-understanding/qa-evaluation",
    ],
    design: [
      "knowledge-context/human-and-ai-documentation",
      "evaluation-hitl/qa-evaluation",
    ],
  },
  {
    book: "cases/three-ai-maintenance",
    caseType: "contribution",
    referenceNote: "実務実績",
    topics: ["AIオーケストレーション", "既存ソフトウェア開発・改善"],
    challenge:
      "コード、過去資料、仕様検討に必要な情報が分散し、一つのAIだけでは保守判断に必要な情報が揃わなかった。",
    designSummary:
      "コードはGitHub Copilot、過去資料はMicrosoft 365 Copilot、仕様検討はGPTを中心に使い分け、人が確認して結果をつないだ。",
    result: "要件整理から単体テストまで内製し、外部委託を不要にした。当初想定の開発期間と比べ約7割短縮。各AI単体の効果を切り分けた値ではない。",
    chapters: [
      "cases/three-ai-maintenance/cryptography-and-failure-modes",
      "cases/three-ai-maintenance/structuring-failure-handling",
      "cases/three-ai-maintenance/sharing-current-specifications",
      "cases/three-ai-maintenance/results-and-reflections",
    ],
    design: [
      "software-engineering/multi-ai-orchestration",
      "evaluation-hitl/responsibility-and-hitl",
    ],
  },
  {
    book: "cases/customer-support-ai-dx",
    caseType: "project",
    referenceNote: "実務に基づく設計事例：第1回PoCの回答正答率72％を受けRAG管理基盤を構築し、第2回PoCで96％を確認。業務効果は試算です。",
    topics: ["Applied AI / DX", "RAG / HITL / UX"],
    challenge:
      "企画から与えられた工数削減・自己解決の目標を、回答と有人対応をつなぐシステム要件へ落とす。",
    designSummary:
      "追加質問で条件を特定し、検索対象を制限してRAGへ渡す。回答項目の許可・適用条件を別に検証し、根拠不足・専門判断では人へ引き継ぐ。",
    result:
      "RAG管理基盤と対象条件の整備後、PoCで回答正答率72％から96％への改善を確認した。本番品質・業務効果とは区別する。",
    chapters: [
      "cases/customer-support-ai-dx/responsibility-boundary",
      "cases/customer-support-ai-dx/poc-evaluation",
      "cases/customer-support-ai-dx/knowledge-design",
      "cases/customer-support-ai-dx/human-handoff",
    ],
    design: [
      "foundations/applicability-and-delegation",
      "evaluation-hitl/responsibility-and-hitl",
      "knowledge-context/prompt-structure",
    ],
  },
];
export const representativeCaseIds = [
  "cases/customer-support-ai-dx",
  "cases/specification-debt-review",
  "cases/three-ai-maintenance",
] as const;
export const representativeCaseRank = (id: string) => {
  const rank = representativeCaseIds.indexOf(id as typeof representativeCaseIds[number]);
  return rank < 0 ? representativeCaseIds.length : rank;
};
export const caseStudies = [...caseStudyEntries].sort((a, b) => representativeCaseRank(a.book) - representativeCaseRank(b.book));

export const mathematicsReadingIds = [
  "foundations/conditional-probability",
] as const;

export const publicationTopic = (e: Entry) =>
  e.data.layer === "ai-mathematics" ? "数学" : e.data.layer === "ai-theory" ? "AI理論" : label(e.data.section);

export const publicationTopics = (entry: Entry) => [
  ...new Set([
    publicationTopic(entry),
    ...designTopics
      .filter(([key]) => topicPublications[key]?.includes(entry.id))
      .map(([, title]) => title),
    ...(entry.data.tags.some((tag) => ["aiエージェント", "mcp"].includes(tag))
      ? ["AI Agent"]
      : []),
    ...(entry.data.tags.includes("キャリア") ? ["キャリア"] : []),
  ]),
];

// Display chapter labels independently from the internal cover order (0).
export const bookChapterNumber = (entry: Entry) => {
  const number = entry.data.title.match(/^(\d{2})\.\s/);
  return number ? Number(number[1]) : (entry.data.order ?? 0);
};

// Shared lookup; navigation remains the authoritative display/icon definition.
export const navigationItemForPath = (path: string) =>
  navigation.flat().find((item) => item.path === path);

// Reader-facing types use explicit evidence registries, never titles or kind: case alone.
export const contentType = (entry: Entry) => {
  if (designStudyIds.includes(entry.id)) return "仮想設計";
  if (caseContext(entry, caseStudies) === "personal") return "個人開発事例";
  if (entry.id === "software-engineering/engineering-judgment-in-ai-code-review") return "実務事例";
  if (caseStudies.some(study => entry.id === study.book || entry.id.startsWith(study.book + "/"))) return "実務事例";
  if (entry.data.kind === "case" || entry.data.layer === "case" || entry.data.section === "cases") return "事例";
  if (entry.data.kind === "essay" || entry.data.publication_format === "essay") return "論考";
  if (entry.data.layer === "reference") return "参照資料";
  return "技術解説";
};

// DX placement is independent of the subject label used on general article cards.
export const contentDisplayCategory = (entry: Entry) => {
  const type = contentType(entry);
  return type === "技術解説" ? contentCategory(entry) : type;
};

// Shared active-domain resolution for header, sidebar and mobile navigation.
export const navigationMatches = (item: NavigationItem, section?: string) =>
  section !== undefined && (section === item.path || item.sections?.some(path => section === path || section.startsWith(path + "/")) === true);
