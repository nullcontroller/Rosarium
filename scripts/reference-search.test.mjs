import test from "node:test";
import assert from "node:assert/strict";
import { normalizeReference, searchReference, referenceSymbols } from "../src/lib/reference-search.mjs";
import { extractReferenceItems } from "./reference-search-build.mjs";
const item = (title, names = [title], text = title) => ({ title, names, text });
test("English aliases retain exact matches after typographic quote rendering", () => {
  const entry = item("DRY原則", ["Don’t Repeat Yourself"]);
  assert.equal(searchReference([entry], "Don't Repeat Yourself")[0].item, entry);
  assert.equal(normalizeReference("Don’t"), normalizeReference("Don't"));
});
test("reference normalization preserves mathematical distinctions and normalizes case, width, TeX and existing aliases", () => {
  assert.equal(normalizeReference("ＴｅＭｐｅｒａｔｕｒｅ"), "temperature");
  assert.equal(normalizeReference("\\tau"), "τ");
  assert.equal(normalizeReference("Large Language Model"), normalizeReference("LLM"));
  assert.equal(normalizeReference("Retrieval-Augmented Generation"), normalizeReference("RAG"));
  assert.equal(normalizeReference("コンテキスト"), normalizeReference("Context"));
  assert.notEqual(normalizeReference("⊢"), normalizeReference("⊨"));
});
test("item search ranks exact name, prefix, partial name, then explanation", () => {
  const items = [item("説明", [], "AI"), item("生成AI"), item("AIシステム"), item("AI")];
  assert.deepEqual(searchReference(items, "ａｉ").map(x => x.item.title), ["AI", "AIシステム", "生成AI", "説明"]);
});
test("Japanese, English and abbreviations lead to the same item; terms use AND", () => {
  const items = [item("大規模言語モデル", ["大規模言語モデル", "LLM", "Large Language Model"], "条件付き確率による生成"), item("条件付き確率")];
  for (const query of ["大規模言語モデル", "llm", "Large Language Model", "LLM 確率"]) assert.equal(searchReference(items, query)[0].item, items[0]);
  assert.equal(searchReference(items, "LLM 未収録").length, 0);
  assert.equal(searchReference(items, " ").length, 0);
});
test("HTML extraction creates individual table rows and leaf definitions, retaining rendered mathematics and real source anchors", () => {
  const html = `<main><article data-pagefind-body><div class="prose"><h2>資料</h2><h3 id="terms">共通語</h3><table><thead><tr><th>用語</th><th>定義</th></tr></thead><tbody><tr><td>大規模言語モデル（LLM）</td><td>条件付き確率を扱う</td></tr><tr><td>温度（Temperature）</td><td>分布を調整する</td></tr></tbody></table><h4 id="entropy">エントロピー（Entropy）</h4><p>分布の情報量</p><span class="katex"><span class="katex-mathml"><annotation>H(p)</annotation></span><span class="katex-html">H(p)</span></span></div></article></main>`;
  const items = extractReferenceItems(html, { id: "reference/test", title: "テスト", url: "/reference/test/" });
  assert.equal(items.length, 3);
  assert.equal(searchReference(items, "LLM")[0].item.title, "大規模言語モデル（LLM）");
  assert.equal(searchReference(items, "Temperature")[0].item.url, "/reference/test/#terms");
  assert.match(searchReference(items, "Entropy")[0].item.html, /class="katex"/);
  assert.equal(new Set(items.map(x => x.key)).size, items.length);
});

test("line-broken state labels and semicolon abbreviations retain exact-name priority", () => {
  const html = `<main><article data-pagefind-body><div class="prose"><h3 id="state">状態</h3><table><tbody><tr><td>検証済み<br/><span>Verified</span></td><td>機械検査に合格</td></tr><tr><td>選好学習（Reinforcement Learning from Human Feedback; RLHF）</td><td>人間の選好を利用</td></tr></tbody></table></div></article></main>`;
  const items = extractReferenceItems(html, { id: "reference/test", title: "テスト", url: "/reference/test/" });
  assert.equal(searchReference(items, "Verified")[0].rank, 0);
  assert.equal(searchReference(items, "検証済み")[0].rank, 0);
  assert.equal(searchReference(items, "ＲＬＨＦ")[0].rank, 0);
});

test("symbol aliases come from the actual TeX, including Greek commands and single-letter variables", () => {
  const aliases = referenceSymbols("\\mathbb E_p[f(X)] + \\tau");
  for (const expected of ["E", "p", "f", "X", "τ"]) assert.ok(aliases.includes(expected), expected);
  assert.ok(!aliases.includes("mathbb"));
});
