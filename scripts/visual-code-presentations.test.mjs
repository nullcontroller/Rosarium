import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { load } from 'cheerio';
import { renderVisualCode } from '../src/lib/visual-code-presentations.mjs';

const rows = JSON.parse(fs.readFileSync('src/data/visual-code-presentations.json', 'utf8'));
const classified = JSON.parse(fs.readFileSync('docs/visual-quality/code-block-classification.json', 'utf8'));
test('every presentation is tied to a real canonical fenced example', () => {
  assert.equal(new Set(rows.map(row => row.body)).size, rows.length);
  for (const row of rows) {
    const file = row.id.split('::')[0];
    const source = fs.readFileSync(file, 'utf8').replaceAll('\r\n', '\n');
    assert(source.includes(row.body), row.id);
    assert(classified.some(item => item.id === row.id && item.presentation), row.id);
  }
});
test('flows retain every step and tables retain every cell without executable markup', () => {
  for (const row of rows) {
    const html = renderVisualCode(row.body);
    const $ = load(html);
    assert.equal($('script,iframe,pre').length, 0);
    assert.equal($('[data-visual-code]').attr('data-visual-code'), row.id);
    if (row.presentation.kind === 'flow') assert.deepEqual($('li').toArray().map(node => $(node).text()), row.presentation.steps);
    if (row.presentation.kind === 'table') assert.deepEqual($('tr').toArray().map(node => $(node).children().toArray().map(cell => $(cell).text())), row.presentation.rows);
    assert.equal(renderVisualCode(row.body.replaceAll('\n', '\r\n') + '\r\n'), html);
  }
});
test('all retained real code, templates and unknown blocks remain untouched', () => {
  for (const row of classified.filter(row => !row.presentation)) assert.equal(renderVisualCode(row.body), null, row.id);
  assert.equal(renderVisualCode('<script>alert(1)</script>'), null);
  assert.equal(renderVisualCode('AI A：調査\n  ↓\nAI B：仕様化\n未知の処理'), null);
});
