import presentations from '../data/visual-code-presentations.json' with { type: 'json' };

const normalize = value => value.replaceAll('\r\n', '\n').trimEnd();
const byBody = new Map(presentations.map(row => [normalize(row.body), row]));
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
export const hasVisualCodeForArticle = id => presentations.some(row => row.id.startsWith(`src/content/${id}.md::`));

// Only individually classified explanatory blocks are transformed. Real code,
// logs and prompt templates never enter this allowlist. Markdown stays canonical.
export function renderVisualCode(body) {
  const row = byBody.get(normalize(body));
  if (!row) return null;
  const p = row.presentation;
  const attr = `data-visual-code="${escape(row.id)}"`;
  if (p.kind === 'flow') return `<ol class="visual-flow" ${attr}>${p.steps.map(step => `<li>${escape(step)}</li>`).join('')}</ol>`;
  if (p.kind === 'prose') return `<p ${attr}>${escape(p.text)}</p>`;
  return `<div class="visual-correspondence" ${attr}><table><thead><tr>${p.rows[0].map(cell => `<th scope="col">${escape(cell)}</th>`).join('')}</tr></thead><tbody>${p.rows.slice(1).map(cells => `<tr>${cells.map(cell => `<td>${escape(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>${p.after ? `<p>${escape(p.after)}</p>` : ''}</div>`;
}
