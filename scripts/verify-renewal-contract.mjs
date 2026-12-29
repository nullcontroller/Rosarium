import {removedPersonalManuscripts} from "./personal-retirement-fixture.mjs";
import {investmentRestoration,verifyInvestmentRestoration,restoredEssayIds} from './investment-restoration-fixture.mjs';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { gunzipSync } from 'node:zlib';
import { load } from 'cheerio';

const root = process.argv[2] ?? 'dist';
// The author-approved checkpoint is immutable evidence, not a new deletion registry.
const removed = execFileSync('git', ['diff', '--diff-filter=D', '--name-only', '4ccaf28^', '4ccaf28', '--', 'src/content'], { encoding: 'utf8' }).trim().split('\n');
assert.equal(removed.length, 93);
const sourceFiles = fs.readdirSync('src/content', { recursive: true }).filter(file => file.endsWith('.md'));
// The former twelfth legacy-analysis chapter is now part of the final chapter.
assert.equal(sourceFiles.length, 81-removedPersonalManuscripts.length);
verifyInvestmentRestoration();
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const sitemap = load(read('sitemap.xml'), { xml: true });
const rss = load(read('rss.xml'), { xml: true });
const publishedRoutes = new Set([
  ...sitemap('loc').toArray().map(el => new URL(sitemap(el).text()).pathname),
  ...rss('item > link').toArray().map(el => new URL(rss(el).text()).pathname),
  ...JSON.parse(read('feed.json')).items.map(item => new URL(item.url).pathname),
]);
const fragments = fs.readdirSync(path.join(root, 'pagefind/fragment')).map(file => {
  const raw = gunzipSync(fs.readFileSync(path.join(root, 'pagefind/fragment', file))).toString('utf8');
  return JSON.parse(raw.slice(raw.indexOf('{')));
});
for (const file of removed) {
  const id = file.slice('src/content/'.length, -3), href = `/${id}/`;
  if (restoredEssayIds().includes(id)) {
    assert(fs.existsSync(path.join(root,id,"index.html")),href);
    assert(publishedRoutes.has(href),href);assert(fragments.some(fragment=>fragment.url===href),href);continue;
  } else {
    assert(!fs.existsSync(file), file);
    assert(!fs.existsSync(path.join(root, id, "index.html")), href);
  }
  assert(!publishedRoutes.has(href), href);
  assert(!fragments.some(fragment => fragment.url === href), href);
}
for (const id of ['reference', 'reference/glossary', 'retired', 'planning', 'dx', 'ai', 'system-design']) assert(!fs.existsSync(path.join(root, id, 'index.html')), id);
for (const id of ['', 'cases',  'essays', 'career', 'about', 'garden-notes', 'essays/strategy-and-design', 'essays/work-and-ai']) {
  const $ = load(fs.readFileSync(path.join(root, id, 'index.html'), 'utf8'));
  assert.equal($('h1').length, 1, id);
  assert.equal($('a[href="/reference/"],a[href^="/reference/glossary"],[data-reference-search]').length, 0, id);
}
assert(fs.existsSync(path.join(root, '404.html')));
console.log(`Renewal contract: ${sourceFiles.length} retained sources; four author-authorized same-identity publications are present in HTML, feeds and search; all other checkpoint removals remain absent.`);
