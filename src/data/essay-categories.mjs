// Curated reading purposes for the retained essays; titles/summaries stay in content.
export const essayCategories = [
  {
    slug: "strategy-and-design",
    title: "IT戦略・システム設計",
    summary: "何に投資し、どこまで作り、いつ役割を終えるか。価値と維持負担から技術を選ぶ判断を考えます。",
    ids: ["essays/ai-investment-and-organizational-judgment", "essays/ai-technical-debt-and-maintenance", "essays/it-strategy-and-not-building", "essays/ai-verification-cost-and-learning", "essays/legacy-change-and-retirement"],
  },
  {
    slug: "work-and-ai",
    title: "業務改革・AI活用",
    summary: "AIを導入して、仕事と判断をどう変えるか。業務の見直し、人間の責任、成果の評価を考えます。",
    ids: ["essays/ai-roles-beyond-fde", "essays/ai-capability-and-organization", "essays/ai-case-sharing-and-judgment", "essays/from-ai-efficiency-to-value", "essays/human-ai-collaborative-review", "foundations/ai-business-design/evaluating-business-efficiency"],
  },
];
export const essayCategoryFor = (entry) => essayCategories.find(category => category.ids.includes(entry.id) || (entry.data.series && category.ids.includes(`essays/${entry.data.series}`)));
export const essayCategoryPath = (category) => `essays/${category.slug}`;
