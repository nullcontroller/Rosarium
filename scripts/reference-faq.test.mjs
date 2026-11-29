import test from "node:test";
import assert from "node:assert/strict";
import { load } from "cheerio";
import { extractReferenceItems } from "./reference-faq-extract.mjs";
import { renderReferenceFaq, referenceFaqPrefix } from "../src/lib/reference-faq.mjs";
const source = { id: "reference/test", title: "資料", url: "/reference/test/" };
test("FAQ retains intro, table fields, postconditions, citations, and original heading/explicit anchors", () => {
  const input = `<main><article data-pagefind-body><div class="prose"><h2 id="cover">資料</h2><p>対象と目的。</p><h3 id="group">状態</h3><p>特定の版を対象とする。</p><table><thead><tr><th>状態名</th><th>意味</th><th>記録</th></tr></thead><tbody><tr><td>検証済み<br>Verified</td><td>機械検査に合格</td><td>検査条件</td></tr></tbody></table><p>変更時は再確認。<a href="https://example.com/spec">根拠</a></p><span id="old-term"></span><h4 id="term">用語</h4><p>定義と条件。</p></div></article></main>`;
  const items = extractReferenceItems(input, source), html = renderReferenceFaq(items, { headingLevel: 2, sourceLinks: false, anchors: true }), $ = load(html);
  assert.equal($("table,details").length, 0);
  for (const id of ["cover", "group", "old-term", "term"]) assert.equal($(`[id="${id}"]`).length, 1);
  for (const value of ["対象と目的", "特定の版", "機械検査に合格", "検査条件", "変更時は再確認", "定義と条件", "意味", "記録"]) assert.ok($.text().includes(value), value);
  assert.equal($("a[href='https://example.com/spec']").length, 1);
  assert.ok($("h2").toArray().every(el => $(el).text().endsWith("？")));
  assert.ok(items.find(item => item.title === "用語").anchorIds.includes("old-term"));
});
test("normal and searched items share exactly the same question/answer rendering", () => {
  const item = { key: "reference/test:a:0", title: "温度", titleHtml: "温度（Temperature）", html: "<p>確率分布を調整する。</p>", document: "資料", documentId: source.id, url: source.url + "#a", anchorIds: ["a"] };
  const normal = load(renderReferenceFaq([item], { sourceLinks: false }));
  const result = load(renderReferenceFaq([item], { sourceLinks: true }));
  assert.equal(normal(".reference-faq-question").html(), result(".reference-faq-question").html());
  assert.equal(normal(".reference-faq-answer").html(), result(".reference-faq-answer").html());
  assert.notEqual(referenceFaqPrefix("panel", "reference/test"), referenceFaqPrefix("panel", "reference/other"));
});
test("formulas in question and answer stay as rendered mathematics", () => {
  const math = '<span class="katex"><annotation>x</annotation></span>';
  const html = renderReferenceFaq([{ key:"x", title:"x", titleHtml:math, html:math, documentId:source.id }]);
  assert.equal(load(html)(".katex").length, 2);
});
