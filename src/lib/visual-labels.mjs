/** Preserve Japanese words and mathematical tokens when arranging diagram labels. */
const segmenter = new Intl.Segmenter('ja', {granularity:'word'});
/** @param {string} text @returns {string[]} */
export function visualLabelTokens(text) {
 const boundaries = new Set([0, text.length]);
 for (const part of segmenter.segment(text)) boundaries.add(part.index + part.segment.length);
 for (const match of text.matchAll(/[A-Za-z]\([^()\n]*\)|[A-Z]{2,4}|[+−-]?\d+(?:\.\d+)?|[A-Za-z][⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻½⁄₀-₉]+/gu)) {
  for (let i=match.index+1;i<match.index+match[0].length;i++) boundaries.delete(i);
 }
 const points=[...boundaries].sort((a,b)=>a-b);
 return points.slice(1).map((end,i)=>text.slice(points[i],end));
}
