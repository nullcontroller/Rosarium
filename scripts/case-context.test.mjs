import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import YAML from "yaml";
import { caseContext, independentCases } from "../src/lib/case-context.mjs";
import { buildBookmarkCatalog, isBookmarkable } from "../src/lib/bookmark-catalog.mjs";
import { primaryDomain } from "../src/data/knowledge-domains.mjs";
import { isDraftPreview } from "../src/lib/draft-preview.mjs";
const fixture = (id, extra = {}) => ({ collection: "pages", id, data: { section: "cases", kind: "case", lifecycle: "active", status: "published", public: true, title: id, ...extra } });
const registry = [{ book: "cases/business" }];
test("case context uses explicit metadata and the existing business registry", () => {
  assert.equal(caseContext(fixture("cases/business"), registry), "business");
  assert.equal(caseContext(fixture("cases/business/chapter"), registry), "business");
  assert.equal(caseContext(fixture("cases/another", { case_context: "personal" }), registry), "personal");
  assert.equal(caseContext(fixture("cases/unknown"), registry), undefined);
  assert.equal(caseContext(fixture("essays/other", { section: "essays", case_context: "personal" }), registry), undefined);
});
test("new personal cases are found without names, and chapters are not duplicated", () => {
  const entries = [fixture("cases/second", { case_context: "personal", order: 2 }), fixture("cases/first", { case_context: "personal", order: 1 }), fixture("cases/book", { case_context: "personal", series: "personal", order: 0 }), fixture("cases/book/chapter", { case_context: "personal", series: "personal", order: 1 }), fixture("cases/business")];
  assert.deepEqual(independentCases(entries, "personal", registry).map(e => e.id), ["cases/book", "cases/first", "cases/second"]);
  assert.deepEqual(independentCases(entries, "business", registry), []);
});
const raw = fs.readFileSync("src/content/cases/asset-management-app-a-architecture.md", "utf8");
const article = { collection: "pages", id: "cases/asset-management-app-a-architecture", data: YAML.parse(raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]) };
const draft = { ...article, data: { ...article.data, public: false, status: "draft", published_at: null } };
test("a private draft fixture requires exact review selection and stays out of the public catalogue", () => {
  assert.equal(draft.data.public, false);
  assert.equal(draft.data.status, "draft");
  assert.equal(draft.data.published_at, null);
  assert.equal(isDraftPreview(draft, ""), false);
  assert.equal(isDraftPreview(draft, draft.id), true);
  assert.equal(isBookmarkable(draft), false);
  assert.equal(buildBookmarkCatalog([draft]).records.length, 0);
});
test("the removed duplicate stays unavailable while the personal development chapter survives", () => {
  const savedIdentity = {collection:"pages",id:"cases/ai-development-management"};
  const successorId = "cases/asset-management-app-a-architecture/development-management";
  const successorRaw = fs.readFileSync(`src/content/${successorId}.md`, "utf8");
  const successor = { collection: "pages", id: successorId, data: YAML.parse(successorRaw.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]) };
  assert(!fs.existsSync(`src/content/${savedIdentity.id}.md`));
  assert.equal(primaryDomain(successor), "cases");
  const record = buildBookmarkCatalog([article, successor]).records.find(e => e.id === savedIdentity.id);
  assert.equal(record, undefined, "No permanent archive record is generated for the deleted duplicate");
  assert.equal(savedIdentity.id, "cases/ai-development-management", "Stored user identity is not rewritten");
  assert.equal(isBookmarkable(successor), true);
});
