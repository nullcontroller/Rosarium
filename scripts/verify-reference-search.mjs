import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { gunzipSync } from "node:zlib";
import { load } from "cheerio";
import YAML from "yaml";
import { referenceCategoryCounts } from "../src/lib/reference-categories.mjs";
const root = process.argv[2] ?? "dist";
const page = load(fs.readFileSync(path.join(root, "reference/index.html"), "utf8"));
const url = page('meta[name="reference-search-index"]').attr("content");
assert.match(url, /^\/_astro\/reference-search\.[a-f0-9]{16}\.json\.gz$/);
const bytes = fs.readFileSync(path.join(root, url.slice(1)));
assert.ok(bytes.length <= 256 * 1024);
const decoded = gunzipSync(bytes, { maxOutputLength: 2 * 1024 * 1024 });
const data = JSON.parse(decoded);
assert.equal(data.schemaVersion, 1);
assert.deepEqual(data.categories, referenceCategoryCounts(data.items));
assert.equal(data.categories.reduce((sum, category) => sum + category.count, 0), data.items.length);
assert.ok(data.categories.every(category => category.count > 0), "No empty reader categories");
const expected = fs.readdirSync("src/content/reference").filter(f => f.endsWith(".md")).filter(file => {
  const raw = fs.readFileSync("src/content/reference/" + file, "utf8");
  const d = YAML.parse(raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
  return d.status !== "draft" && d.public !== false && (!d.lifecycle || d.lifecycle === "active");
}).map(file => "reference/" + file.replace(/\.md$/, "")).sort();
assert.deepEqual(data.sources.map(s => s.id).sort(), expected);
assert.equal(new Set(data.items.map(item => item.key)).size, data.items.length);
const originals = [], indexed = [];
for (const source of data.sources) {
  const $ = load(fs.readFileSync(path.join(root, source.url, "index.html"), "utf8"));
  originals.push(...$("main article .prose annotation").map((_, e) => $(e).text()).get());
  assert.equal($("main article .prose table,main article .prose details").length, 0);
  assert.equal($("main article .prose annotation").length, source.protection.formulaCount);
  assert.ok(source.protection.informationPreserved);
  const ids = new Set($("[id]").map((_, e) => $(e).attr("id")).get());
  for (const id of source.protection.anchors) assert.ok(ids.has(id), source.id + ": " + id);
  const items = data.items.filter(item => item.key.startsWith(source.id + ":"));
  assert.ok(items.length > 0, source.id);
  assert.equal(new Set(items.map(item => item.title)).size, items.length, `${source.id}: duplicate FAQ titles`);
  assert.equal($(".reference-introduction").length, 1, source.id);
  assert.equal($(".reference-introduction .reference-faq-item,.reference-sources .reference-faq-item").length, 0);
  assert.equal($(".reference-faq-context").length, 0, "Legacy classification headings must not be displayed");
  for (const item of items) {
    assert.equal(item.questionSuffix, "とは？", `${item.key}: only definitions belong in the search index`);
    assert.ok(!item.structure && !item.html.includes("reference-structure:"));
    assert.equal(item.document, source.title);
    assert.ok(item.url.startsWith(source.url));
    const fragment = item.url.split("#")[1];
    if (fragment) assert.ok(ids.has(decodeURIComponent(fragment)), item.url);
    const content = load((item.titleHtml || "") + item.html);
    indexed.push(...load(item.beforeHtml || "")("annotation").map((_, e) => load(item.beforeHtml || "")(e).text()).get());
    indexed.push(...content("annotation").map((_, e) => content(e).text()).get());
    assert.equal(content("script,iframe,form").length, 0);
  }
}
assert.deepEqual(indexed.sort(), originals.sort(), "all source mathematics retained exactly once");
assert.ok(!page("[data-reference-sources]").length, "build-only source registry must not be repeated in output");
console.log(`Reference search audit: ${expected.length} public sources, ${data.items.length} unique items, ${originals.length} source formulas retained, valid original anchors; ${bytes.length} compressed / ${decoded.length} decoded bytes.`);
