import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import YAML from "yaml";
import { caseContext, independentCases } from "../src/lib/case-context.mjs";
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
const draft=fixture("cases/private-example",{public:false,status:"draft",published_at:null});
test("private draft fixtures require exact review selection",()=>{assert.equal(isDraftPreview(draft,""),false);assert.equal(isDraftPreview(draft,draft.id),true);});
