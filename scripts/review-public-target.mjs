import assert from "node:assert/strict";
import { load } from "cheerio";

const robots = $ => new Set(($('meta[name="robots"]').attr("content") ?? "").split(",").map(value => value.trim()));
export function verifyPublicReviewTarget({ id, data, productionHtml, reviewHtml, compatibility, readTarget }) {
  const production = load(productionHtml), review = load(reviewHtml);
  const historical = ["obsolete", "retired"].includes(data.lifecycle);
  const noindex = data.lifecycle === "retired";
  for (const $ of [production, review]) {
    assert(robots($).has("follow"), `${id}: follow required`);
    assert.equal($("h1").length, 1, `${id}: one H1 required`);
  }
  assert(robots(review).has("noindex") && !robots(review).has("index"), `${id}: review must be noindex`);
  assert(robots(production).has(noindex ? "noindex" : "index"), `${id}: lifecycle indexing`);
  assert(!robots(production).has(noindex ? "index" : "noindex"), `${id}: conflicting indexing`);
  if (compatibility) {
    assert.equal(data.lifecycle, "retired", `${id}: only retired content may be replaced by compatibility HTML`);
    assert.equal(compatibility.from, `/${id}/`);
    const target = new URL(compatibility.to, "https://rosarium-tech.com");
    assert.equal(target.origin, "https://rosarium-tech.com");
    for (const $ of [production, review]) {
      assert.equal($("h1").text(), "移転先のご案内");
      assert.equal($('link[rel="canonical"]').attr("href"), target.origin + target.pathname);
      assert.equal($('meta[http-equiv="refresh"]').attr("content"), `0;url=${compatibility.to}`);
      assert.equal($("a").first().attr("href"), compatibility.to);
      assert.match($("script").text(), /location\.replace/);
    }
    const destination = load(readTarget(target.pathname));
    assert.equal(destination('meta[http-equiv="refresh"]').length, 0, `${id}: no redirect chain`);
    if (target.hash) assert(destination("[id]").toArray().some(el => destination(el).attr("id") === decodeURIComponent(target.hash.slice(1))), `${id}: successor anchor missing`);
    return;
  }
  for (const $ of [production, review]) {
    assert.equal($("h1").text(), data.title, `${id}: article title`);
    assert.equal($('link[rel="canonical"]').attr("href"), (data.canonical && new URL(data.canonical).origin === "https://rosarium-tech.com" ? data.canonical : `https://rosarium-tech.com/${id}/`));
    if (historical) {
      assert.equal($(".content-lifecycle-note").attr("data-lifecycle"), data.lifecycle);
      assert($(".content-lifecycle-note").text().includes(data.lifecycle_reason));
    }
  }
}
