/** Sort the complete filtered Pagefind result set before applying the display limit. */
export const searchSorts = ["relevance", "updated-desc", "updated-asc", "published-desc", "published-asc", "title"] as const;
export type SearchSort = typeof searchSorts[number];
export type SortableSearchResult = { url: string; meta: Record<string, string> };
const titleOrder = new Intl.Collator("ja", { numeric: true });
export const isSearchSort = (value: string): value is SearchSort => searchSorts.some(sort => sort === value);
export const effectiveSearchSort = (query: string, explicit?: SearchSort): SearchSort =>
  explicit ?? (query.trim() ? "relevance" : "updated-desc");

// Only formal, complete calendar dates participate. Never infer from filesystem or build time.
export function searchDate(value?: string): number | undefined {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const date = new Date(value + "T00:00:00Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value ? date.getTime() : undefined;
}

export function sortSearchResults<T extends SortableSearchResult>(results: readonly T[], sort: SearchSort): T[] {
  if (sort === "relevance") return [...results]; // Preserve Pagefind's complete ranking.
  return [...results].sort((a, b) => {
    const stable = () => a.url < b.url ? -1 : a.url > b.url ? 1 : 0;
    if (sort === "title") return titleOrder.compare(a.meta.title || "", b.meta.title || "") || stable();
    const key = sort.startsWith("updated") ? "last_updated" : "published_at";
    const left = searchDate(a.meta[key]), right = searchDate(b.meta[key]);
    // Missing/invalid dates are last for both ascending and descending order.
    if (left === undefined || right === undefined) {
      if (left !== right) return left === undefined ? 1 : -1;
      return stable();
    }
    return (sort.endsWith("desc") ? right - left : left - right) || stable();
  });
}
