import assert from 'node:assert/strict';
export const visualPublicationTitle = '全公開記事の図解拡充と視覚的な情報伝達の改善';
export const visualPublicationDate = '2026-12-03';
/** Historical fixture assertions remain exact after proving the one newly approved event. */
export function beforeApprovedVisualPublication(events) {
 const added = events.filter(e => e.date === visualPublicationDate && e.type === 'revised' && e.text === visualPublicationTitle);
 assert.equal(added.length, 1, 'Exactly one approved visual revision must be present');
 return events.filter(e => e !== added[0]);
}
