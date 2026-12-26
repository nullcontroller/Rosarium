// Reading purposes and author-approved argument order; tags and technical domains are independent.
export const essayCategories = [
  {slug:"strategy-and-design",title:"AI時代のIT戦略",summary:"何に投資し、どこへ経営資源を配分するべきか。価値と総コスト、技術検証、維持できる範囲から判断します。",ids:["essays/ai-investment-and-organizational-judgment","essays/ai-verification-cost-and-learning","essays/it-strategy-and-not-building"]},
  {slug:"work-and-ai",title:"AI時代の業務設計・業務改革",summary:"何のために、どのような業務を設計するべきか。業務価値から必要な能力と構造を考え、実現と評価へつなげます。",ids:["essays/business-value-and-business-architecture","essays/from-ai-efficiency-to-value","foundations/ai-business-design/evaluating-business-efficiency"]},
  {slug:"organization-design",title:"AI時代の組織設計",summary:"誰が何を担い、どのような能力を組織に蓄積するべきか。責任分担、業務能力、判断の継承を考えます。",ids:["essays/ai-roles-beyond-fde","essays/ai-capability-and-organization","essays/ai-case-sharing-and-judgment"]},
  {slug:"system-design",title:"AI時代のシステム設計",summary:"業務価値を実現する仕組みを、どう構築・評価・維持するべきか。技術的負債、システムの終結、受入条件から考えます。",ids:["essays/ai-technical-debt-and-maintenance","essays/legacy-change-and-retirement","essays/human-ai-collaborative-review"]},
];
export const essayCategoryFor = (entry) => essayCategories.find(category => category.ids.includes(entry.id) || (entry.data.series && category.ids.includes(`essays/${entry.data.series}`)));
export const essayCategoryPath = (category) => `essays/${category.slug}`;
export const essayCategoryEntries = (category, entries) => category.ids.flatMap(id => entries.filter(entry => entry.id === id && (!entry.data.series || entry.data.order === 0)));
