import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { gunzipSync } from 'node:zlib';
import { load } from 'cheerio';
import { runAnalytics } from './analytics-runtime.mjs';

const root = process.argv[2] || 'dist';
const route = '/tools/client-id/';
const html = fs.readFileSync(path.join(root, route, 'index.html'), 'utf8');
const $ = load(html);
assert.match($('meta[name=robots]').attr('content'), /noindex/);
assert.equal($('link[rel=canonical]').attr('href'), 'https://rosarium-tech.com' + route);
assert.equal($('[data-client-identity]').length, 1);
assert.equal($('[data-pagefind-body]').length, 0);
const measurementId = fs.readFileSync('src/components/GoogleAnalytics.astro', 'utf8').match(/const measurementId = "(G-[A-Z0-9]+)";/)?.[1];
assert.equal($('[data-client-identity]').attr('data-measurement-id'), measurementId);
const initializer = $('script[data-analytics-init]').text();
if (root === 'dist') {
  assert(initializer, 'Normal build must retain the shared explicit analytics exclusion');
  const runtime = runAnalytics(initializer);
  assert.equal(runtime.events.length, 0, 'Diagnostic page must not queue events');
  assert.equal(runtime.loaders.length, 0, 'Diagnostic page must not load Google tags');
}
assert.equal($('script[src*="googletagmanager"]').length, 0);
assert(!fs.readFileSync(root + '/sitemap.xml', 'utf8').includes('https://rosarium-tech.com' + route));
const worker = fs.readFileSync(root + (fs.existsSync(root + '/sw.js') ? '/sw.js' : '/sw-staging.js'), 'utf8');
const config = JSON.parse(worker.match(/const CONFIG = (.+);/)[1]);
assert(!config.paths.includes(route), 'Do not cache the diagnostic document for offline reuse');
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
for (const file of walk(root).filter(f => f.endsWith('.html'))) {
  const page = load(fs.readFileSync(file, 'utf8'));
  assert.equal(page('a[href]').filter((_, e) => new URL(page(e).attr('href'), 'https://rosarium-tech.com').pathname === route).length, 0, 'No navigational discovery link: ' + file);
}
for (const file of fs.readdirSync(root + '/pagefind/fragment')) {
  const text = gunzipSync(fs.readFileSync(root + '/pagefind/fragment/' + file)).toString('utf8');
  const fragment = JSON.parse(text.slice(text.indexOf('{')));
  assert.notEqual(new URL(fragment.url, 'https://rosarium-tech.com').pathname, route, 'No diagnostic search result');
}
console.log('Client ID diagnostic: noindex, no sitemap/search/navigation/PWA document, existing measurement ID, no tag loader or measurement events.');
