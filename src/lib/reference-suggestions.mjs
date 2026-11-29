// All labels originate in the generated FAQ index.
export const normalizeSuggestion = value => String(value).replace(/[\uFF01-\uFFEF\u3000]+/g, part => part.normalize("NFKC"))
  .replace(/[A-Z]/g, c => c.toLowerCase()).replace(/[‘’]/g, "'")
  .replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60)).trim();
function distance(a, b) {
  const x = [...a], y = [...b]; let row = y.map((_, i) => i + 1); row.unshift(0);
  for (let i = 0; i < x.length; i++) {
    const next = [i + 1];
    for (let j = 0; j < y.length; j++) next.push(Math.min(next[j] + 1, row[j + 1] + 1, row[j] + (x[i] === y[j] ? 0 : 1)));
    row = next;
  }
  return row[y.length];
}
export function suggestReference(items, query) {
  const q = normalizeSuggestion(query);
  if (!q || q.length > 80) return [];
  const candidates = items.flatMap((item, order) => {
    const labels = [...new Set([item.title, ...item.names])].filter(label => label && label.length <= 100);
    const matches = labels.map(label => {
      const n = normalizeSuggestion(label);
      const rank = n === q ? 0 : n.startsWith(q) ? 1 : n.includes(q) ? 2 : 3;
      // Symbols and short abbreviations are eligible for literal matches only.
      const fuzzy = q.length >= 4 && q.length <= 48 && /^[a-z]+$|^[ァ-ヺー]+$/.test(q)
        && /^[a-z]+$|^[ァ-ヺー]+$/.test(n) && Math.abs(n.length - q.length) <= 2;
      const edits = rank < 3 ? 0 : fuzzy ? distance(q, n) : Infinity;
      return { label, rank, edits };
    }).filter(m => m.rank < 3 || m.edits <= (q.length >= 8 ? 2 : 1))
      .sort((a, b) => a.rank - b.rank || a.edits - b.edits || a.label.length - b.label.length);
    if (!matches.length) return [];
    return [{ item, ...matches[0], order, correction: matches[0].rank === 3 }];
  }).sort((a, b) => a.rank - b.rank || a.edits - b.edits || a.order - b.order);
  const seen = new Set();
  const exact = candidates.some(c => c.rank === 0);
  return candidates.filter(c => (!exact || !c.correction) && !seen.has(c.item.title) && seen.add(c.item.title)).slice(0, 5);
}
