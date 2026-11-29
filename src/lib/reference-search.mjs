import { referenceSearchText } from "./reference.ts";
import { browseReference } from "./reference-categories.mjs";
// Labels and definitions are generated from Reference, never maintained here.
const mathNames = { tau: "τ", theta: "θ", eta: "η", alpha: "α", beta: "β", gamma: "γ", pi: "π", sigma: "σ", sum: "∑", prod: "∏", infty: "∞", approx: "≈", propto: "∝", vdash: "⊢", models: "⊨" };
export function normalizeReference(value) {
  return referenceSearchText(String(value))
    .replace(/\\([a-z]+)/g, (_all, name) => mathNames[name] ?? name)
    .replace(/[{}]/g, "").replace(/\s+/g, " ").trim();
}
export function searchReference(items, query) {
  const normalized = normalizeReference(query);
  const terms = normalized.split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return items.flatMap((item, order) => {
    const names = item.names.map(normalizeReference);
    const text = normalizeReference(item.text);
    if (!terms.every(term => names.some(name => name.includes(term)) || text.includes(term))) return [];
    const rank = names.includes(normalized) || terms.every(term => names.includes(term)) ? 0
      : names.some(name => name.startsWith(normalized)) ? 1
      : names.some(name => name.includes(normalized)) || terms.every(term => names.some(name => name.includes(term))) ? 2 : 3;
    return [{ item, rank, order }];
  }).sort((a, b) => a.rank - b.rank || a.order - b.order);
}

export function referenceSymbols(formula) {
  const letters = formula.match(/(?<![A-Za-z\\])[A-Za-z](?![A-Za-z])/g) ?? [];
  const commands = (formula.match(/\\[A-Za-z]+/g) ?? []).map(normalizeReference).filter(value => [...value].length === 1);
  return [...new Set([formula, ...letters, ...commands])];
}

// Search and suggestions always receive all items; category applies only to browsing.
export function selectReferenceItems(items, query, category = "all") {
  return query.trim() ? searchReference(items, query).map(({ item }) => item) : browseReference(items, category);
}
