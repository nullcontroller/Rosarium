import fs from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { recentGrowth } from '../src/data/recent-growth.ts';

test('daily revision text remains after the deleted article link is removed', () => {
  const rows=recentGrowth.filter(entry=>entry.date==='2026-10-18');
  assert.equal(rows.length,1);
  assert(rows[0].changes.some(change => (typeof change==='string'?change:change.text)==='改訂。終了順序の記事を、本人が確認した調査・判断の記録に整理した'));
});

test('approved duplicate is absent and the real investigation Book remains', () => {
  assert(!fs.existsSync('src/content/software-engineering/engineering-judgment-in-ai-code-review.md'));
  assert(fs.existsSync('src/content/cases/ai-technical-investigation.md'));
});
