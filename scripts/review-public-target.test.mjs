import test from "node:test";
import assert from "node:assert/strict";
import { verifyPublicReviewTarget } from "./review-public-target.mjs";
const id = "reference/example";
const article = (robots, lifecycle = "active", title = "記事") => `<head><meta name="robots" content="${robots}"><link rel="canonical" href="https://rosarium-tech.com/${id}/"></head><h1>${title}</h1>${lifecycle !== "active" ? `<aside class="content-lifecycle-note" data-lifecycle="${lifecycle}">履歴の理由</aside>` : ""}`;
test("review verification follows active, obsolete and directly readable retired lifecycle rules", () => {
  for (const lifecycle of ["active", "obsolete", "retired"]) {
    const data = { title: "記事", lifecycle, lifecycle_reason: "履歴の理由" };
    const input = { id, data, productionHtml: article(lifecycle === "retired" ? "noindex,follow" : "index, follow", lifecycle), reviewHtml: article("noindex, follow", lifecycle) };
    verifyPublicReviewTarget(input);
    assert.throws(() => verifyPublicReviewTarget({ ...input, reviewHtml: article("index, follow", lifecycle) }));
    assert.throws(() => verifyPublicReviewTarget({ ...input, reviewHtml: article("noindex,follow", lifecycle, "誤ったタイトル") }));
  }
});
test("integrated content verifies the registered successor, canonical, redirect and destination anchor", () => {
  const compatibility = { from: `/${id}/`, to: "/successor/#definition" };
  const html = '<head><meta name="robots" content="noindex,follow"><link rel="canonical" href="https://rosarium-tech.com/successor/"><meta http-equiv="refresh" content="0;url=/successor/#definition"></head><h1>移転先のご案内</h1><a href="/successor/#definition">統合先</a><script>location.replace(target)</script>';
  const input = { id, data: { title: "旧タイトル", lifecycle: "retired" }, compatibility, productionHtml: html, reviewHtml: html, readTarget: () => '<h1>後継</h1><p id="definition">定義</p>' };
  verifyPublicReviewTarget(input);
  assert.throws(() => verifyPublicReviewTarget({ ...input, data: { lifecycle: "active" } }));
  assert.throws(() => verifyPublicReviewTarget({ ...input, readTarget: () => '<h1>アンカーなし</h1>' }));
  assert.throws(() => verifyPublicReviewTarget({ ...input, reviewHtml: html.replace('0;url=/successor/#definition', '0;url=/wrong/') }));
  assert.throws(() => verifyPublicReviewTarget({ ...input, readTarget: () => '<meta http-equiv="refresh" content="0;url=/other/"><p id="definition"></p>' }));
});
