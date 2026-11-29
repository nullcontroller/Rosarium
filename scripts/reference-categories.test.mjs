import test from "node:test";
import assert from "node:assert/strict";
import { load } from "cheerio";
import { referenceCategories, referenceClassification, referenceCategoryCounts } from "../src/lib/reference-categories.mjs";
import { selectReferenceItems } from "../src/lib/reference-search.mjs";
import { extractReferenceItems } from "./reference-faq-extract.mjs";
import { renderReferenceFaq } from "../src/lib/reference-faq.mjs";

const source = { id: "reference/example", title: "原稿", url: "/reference/example/" };
const wrap = content => `<main><article data-pagefind-body><div class="prose">${content}</div></article></main>`;
test("source metadata classifies blocks and mixed rows without changing facts, keys or anchors", () => {
  const body = '<h2 id="root">参照</h2><p>導入。</p><h3 id="terms">共通項目</h3><table><tbody><tr><td>通信</td><td>通信の定義</td></tr><tr><td>モデル</td><td>モデルの定義</td></tr></tbody></table><h4 id="condition">成立条件</h4><p>条件と<a href="#root">出典</a>。</p>';
  const annotated = '<!-- reference-category: gen-ai; tags: ai-ml -->' + body.replace('<td>通信</td>', '<td><!-- reference-category: network; tags: security -->通信</td>');
  const baseline = extractReferenceItems(wrap(body), source), classified = extractReferenceItems(wrap(annotated), source);
  assert.deepEqual(classified.map(({ category, tags, ...item }) => item), baseline);
  assert.deepEqual(classified.map(item => item.category), ["gen-ai", "network", "gen-ai", "gen-ai"]);
  assert.equal(referenceCategoryCounts(classified).reduce((sum, category) => sum + category.count, 0), classified.length);
  assert.ok(!renderReferenceFaq(classified).includes("reference-category:"));
});
test("heading classification changes only the following block, including its trailing conditions", () => {
  const items = extractReferenceItems(wrap('<!-- reference-category: security --><h3 id="one">確認</h3><p>以前の条件。</p><!-- reference-category: quality --><h3 id="two">検証</h3><p>次の条件。</p>'), source);
  assert.deepEqual(items.map(item => item.category), ["security", "quality"]);
  assert.match(items[0].html, /以前の条件/);
  assert.match(items[1].html, /次の条件/);
});
test("all categories are unique, metadata rejects unknown, unclassified or redundant assignments", () => {
  assert.equal(new Set(referenceCategories.map(category => category.id)).size, referenceCategories.length);
  assert.equal(referenceClassification("unrelated comment"), undefined);
  for (const comment of ["reference-category: unknown", "reference-category: quality; tags: quality", "reference-category: quality; tags: invalid", "reference-category: "])
    assert.throws(() => referenceClassification(comment));
  assert.throws(() => referenceCategoryCounts([{ key: "missing" }]));
  assert.throws(() => selectReferenceItems([], "", "missing"));
});
test("browsing filters only primary category; search remains global and clearing restores the supplied browse category", () => {
  const items = [
    { key: "a", title: "SQL", names: ["SQL"], text: "SQL データベース", category: "database", tags: ["web"] },
    { key: "b", title: "Transformer", names: ["Transformer"], text: "Attention モデル", category: "gen-ai", tags: ["ai-ml"] },
  ];
  assert.deepEqual(selectReferenceItems(items, "", "web"), []);
  assert.deepEqual(selectReferenceItems(items, "", "database"), [items[0]]);
  assert.deepEqual(selectReferenceItems(items, "Transformer", "database"), [items[1]]);
  assert.deepEqual(selectReferenceItems(items, "", "database"), [items[0]]);
  assert.deepEqual(items.map(item => item.key), ["a", "b"]);
});
test("result category label and browse grouping do not change the FAQ question or answer", () => {
  const item = { key: "x", title: "SQL", html: "<p>定義。</p>", category: "database" };
  const normal = load(renderReferenceFaq([item], { sourceLinks: false }));
  const searched = load(renderReferenceFaq([item], { categoryLabels: true, sourceLinks: false }));
  assert.equal(normal(".reference-faq-answer").html(), searched(".reference-faq-answer").html());
  assert.equal(normal(".reference-faq-question").html(), searched(".reference-faq-question").html());
  assert.equal(searched(".reference-category-label").text(), "データベース");
  const grouped = load(renderReferenceFaq([item, item], { groupCategories: true, sourceLinks: false }));
  assert.equal(grouped(".reference-faq-document").length, 1);
});
