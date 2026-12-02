import test from "node:test";
import assert from "node:assert/strict";
import { load } from "cheerio";
import { extractReferenceItems, extractReferenceDocument } from "./reference-faq-extract.mjs";
import { renderReferenceFaq, referenceFaqPrefix, compactReferenceItems } from "../src/lib/reference-faq.mjs";
const source = { id: "reference/test", title: "資料", url: "/reference/test/" };
test("FAQ retains table fields, conditions and anchors while document introduction stays outside FAQ", () => {
  const input = `<main><article data-pagefind-body><div class="prose"><h2 id="cover">資料</h2><p>対象と目的。</p><h3 id="group">状態</h3><p>特定の版を対象とする。</p><table><thead><tr><th>状態名</th><th>意味</th><th>記録</th></tr></thead><tbody><tr><td>検証済み<br>Verified</td><td>機械検査に合格</td><td>検査条件</td></tr></tbody></table><p>変更時は再確認。<a href="https://example.com/spec">根拠</a></p><span id="old-term"></span><h4 id="term">用語</h4><p>定義と条件。</p></div></article></main>`;
  const annotated = input.replace('<h2 id="cover">', '<!-- reference-structure: introduction --><h2 id="cover">').replace('<h3 id="group">', '<!-- reference-structure: note; into: 状態 --><h3 id="group">');
  const document = extractReferenceDocument(annotated, source), items = document.items;
  const html = document.introduction + renderReferenceFaq(items, { headingLevel: 2, sourceLinks: false, anchors: true }), $ = load(html);
  assert.equal($("table,details").length, 0);
  for (const id of ["cover", "group", "old-term", "term"]) assert.equal($(`[id="${id}"]`).length, 1);
  for (const value of ["対象と目的", "特定の版", "機械検査に合格", "検査条件", "変更時は再確認", "定義と条件", "意味", "記録"]) assert.ok($.text().includes(value), value);
  assert.equal($("a[href='https://example.com/spec']").length, 1);
  assert.ok($("h2").toArray().every(el => $(el).text().endsWith("？")));
  assert.ok(items.find(item => item.title === "用語").anchorIds.includes("old-term"));
  assert(!items.some(item => item.title === "資料" || item.questionSuffix === "の補足は？"));
  assert.match(items.find(item => item.title === "状態").html, /変更時は再確認/);
});

test("obsolete category lists are excluded, citations stay page-only and empty headings retain only anchors", () => {
  const html = `<main><article data-pagefind-body><div class="prose"><!-- reference-structure: navigation --><h2 id="old">分類</h2><p>適用範囲。</p><ul><li><a href="#group">旧分類</a></li></ul><h3 id="group">旧見出し</h3><h4 id="term">用語</h4><p>定義。</p><!-- reference-structure: sources --><h2 id="sources">出典</h2><p><a href="https://example.com">根拠</a></p></div></article></main>`;
  const document = extractReferenceDocument(html, source);
  assert.deepEqual(document.items.map(item => item.title), ["用語"]);
  assert(!document.introduction.includes("<ul>"));
  assert.match(document.footer, /https:\/\/example.com/);
  assert.match(document.items[0].beforeHtml, /id="group"/);
  assert(!document.items[0].beforeHtml.includes("旧見出し"));
  assert.throws(() => extractReferenceDocument(html.replace("sources -->", "invalid -->"), source), /Invalid Reference structure/);
});

test("unassigned supplements fail rather than silently lose technical conditions", () => {
  const html = `<main><article data-pagefind-body><div class="prose"><h3>用語</h3><table><tbody><tr><td>A</td><td>定義</td></tr></tbody></table><p>成立条件。</p></div></article></main>`;
  assert.throws(() => extractReferenceItems(html, source), /needs an editorial target/);
  assert.throws(() => extractReferenceItems(html.replace('<h3>', '<!-- reference-structure: note; into: 不明 --><h3>'), source), /target missing/);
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

// Static HTML must retain its no-JS content and anchors; only dynamic results need lookup attributes.
test("static and dynamic FAQ preserve identical semantic content and legacy anchors", () => {
 const item = { key: "reference/test:term:1", documentId: "reference/test", title: "用語", html: '<p>定義と成立条件。<a href="https://example.com/spec">出典</a></p><math><mi>x</mi></math>', anchorIds: ["legacy", "term"], url: "/reference/test/#term" };
 const dynamic = load(renderReferenceFaq([item], { anchors: true, sourceLinks: false }));
 const statik = load(renderReferenceFaq([item], { anchors: true, sourceLinks: false, searchAttributes: false }));
 assert.equal(statik("[data-reference-result], [data-reference-document-id]").length, 0);
 assert.equal(dynamic("[data-reference-result]").attr("data-reference-result"), item.key);
 assert.equal(dynamic("[data-reference-document-id]").attr("data-reference-document-id"), item.documentId);
 for (const doc of [dynamic,statik]) doc("section").removeAttr("data-reference-result").removeAttr("data-reference-document-id");
 assert.equal(statik.html(), dynamic.html());
});

test("wire compaction preserves escaped titles and rendered math without dropping distinct markup", () => {
 const items = [{title:"A & B",titleHtml:"A &amp; B",html:"<p>定義・成立条件・出典</p>"},{title:"数式",titleHtml:"<math><mi>x</mi></math>",html:"<p>条件</p>"},{title:"別表記",titleHtml:"<em>別表記</em>",html:"<p>補足</p>"}];
 const compact = compactReferenceItems(items);
 assert.equal(compact[0].titleHtml, undefined);
 assert.equal(compact[1].titleHtml, items[1].titleHtml);
 assert.equal(compact[2].titleHtml, items[2].titleHtml);
 assert.equal(renderReferenceFaq(compact), renderReferenceFaq(items));
 assert.equal(items[0].titleHtml, "A &amp; B");
});

test("source-owned legacy aliases remain searchable without exposing control metadata", () => {
 const input = `<main><article data-pagefind-body><div class="prose"><h3 id="new">新名</h3><!-- reference-aliases: ["旧名; Old name"] --><p>定義。</p></div></article></main>`;
 const item=extractReferenceItems(input,source)[0];
 assert.ok(item.names.includes("旧名; Old name"));
 assert.ok(!item.html.includes("reference-aliases"));
 assert.throws(()=>extractReferenceItems(input.replace(`["旧名; Old name"]`, `[1]`),source),/Invalid Reference aliases/);
});
