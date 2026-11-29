// Reader categories are independent of the four source manuscripts.
export const referenceCategories = [
  ["strategy", "IT戦略・経営戦略"], ["business", "DX・業務設計"],
  ["requirements", "要求定義・要件定義"], ["architecture", "システムアーキテクチャ"],
  ["software", "ソフトウェア工学"], ["computer-science", "コンピュータ科学"],
  ["algorithms", "アルゴリズム・データ構造"], ["database", "データベース"],
  ["web", "Web技術"], ["network", "ネットワーク・インフラ"],
  ["security", "セキュリティ"], ["ai-ml", "AI・機械学習"],
  ["gen-ai", "生成AI・AIエージェント"], ["mathematics", "数学・数式"],
  ["statistics", "確率・統計"], ["quality", "品質保証・テスト"],
  ["project", "プロジェクト管理"], ["operations", "開発・運用保守"],
  ["governance", "組織設計・ガバナンス"],
].map(([id, label]) => ({ id, label }));
const positions = new Map(referenceCategories.map((category, index) => [category.id, index]));
export const referenceCategoryLabel = id => referenceCategories.find(category => category.id === id)?.label ?? "";

// Assignments live only in source comments, never in a second term dictionary.
export function referenceClassification(comment) {
  const match = String(comment).trim().match(/^reference-category:\s*([a-z-]+)(?:;\s*tags:\s*([a-z, -]+))?$/);
  if (!match) {
    if (String(comment).includes("reference-category:")) throw new Error("Malformed Reference classification");
    return undefined;
  }
  const category = match[1], tags = [...new Set((match[2] ?? "").split(",").map(tag => tag.trim()).filter(Boolean))];
  if (!positions.has(category) || tags.some(tag => !positions.has(tag) || tag === category))
    throw new Error("Unknown or redundant Reference category/tag");
  return { category, tags };
}

export function browseReference(items, category = "all") {
  if (category !== "all" && !positions.has(category)) throw new Error("Unknown Reference category");
  return items.filter(item => category === "all" || item.category === category)
    .sort((a, b) => (positions.get(a.category) ?? Infinity) - (positions.get(b.category) ?? Infinity));
}

export function referenceCategoryCounts(items) {
  for (const item of items) {
    if (!positions.has(item.category)) throw new Error(`Unclassified Reference item: ${item.key}`);
    if (!Array.isArray(item.tags) || new Set(item.tags).size !== item.tags.length ||
        item.tags.some(tag => !positions.has(tag) || tag === item.category)) throw new Error(`Invalid Reference tags: ${item.key}`);
  }
  return referenceCategories.map(category => ({ ...category, count: items.filter(item => item.category === category.id).length }));
}
