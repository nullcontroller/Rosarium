import test from "node:test";
import assert from "node:assert/strict";
import { effectiveSearchSort, searchDate, sortSearchResults } from "../src/lib/search-sort.ts";
const entry = (id, title, updated, published) => ({ url: "/essays/" + id + "/", meta: { title, last_updated: updated, published_at: published } });

test("automatic sorting follows the query until a user explicitly chooses; explicit choice survives empty queries", () => {
  assert.equal(effectiveSearchSort(""), "updated-desc");
  assert.equal(effectiveSearchSort("  "), "updated-desc");
  assert.equal(effectiveSearchSort("AI"), "relevance");
  for (const q of ["", "AI", "設計"]) for (const sort of ["relevance", "updated-desc", "updated-asc", "published-desc", "published-asc", "title"]) assert.equal(effectiveSearchSort(q, sort), sort);
});
test("all six orders use formal dates, preserve engine ranking and never mutate the result set", () => {
  const data = [entry("b", "い", "2026-03-01", "2026-01-01"), entry("c", "う", "2026-01-01", "2026-03-01"), entry("a", "あ", "2026-02-01", "2026-02-01")];
  const original = structuredClone(data);
  const ids = sort => sortSearchResults(data, sort).map(x => x.url.split("/")[2]);
  assert.deepEqual(ids("relevance"), ["b", "c", "a"]);
  assert.deepEqual(ids("updated-desc"), ["b", "a", "c"]);
  assert.deepEqual(ids("updated-asc"), ["c", "a", "b"]);
  assert.deepEqual(ids("published-desc"), ["c", "a", "b"]);
  assert.deepEqual(ids("published-asc"), ["b", "a", "c"]);
  assert.deepEqual(ids("title"), ["a", "b", "c"]);
  assert.deepEqual(data, original);
});
test("missing and invalid dates are last in either direction; equal dates have a stable URL tie break", () => {
  const data = [entry("z", "同題", "2026-01-01", "2026-01-01"), entry("missing", "無日付"), entry("a", "同題", "2026-01-01", "2026-01-01"), entry("bad", "不正", "2026-02-30", "not-a-date")];
  for (const order of ["updated-desc", "updated-asc", "published-desc", "published-asc"]) assert.deepEqual(sortSearchResults(data, order).map(x=>x.url.split("/")[2]), ["a", "z", "bad", "missing"]);
  assert.deepEqual(sortSearchResults([data[0], data[2]], "title").map(x=>x.url.split("/")[2]), ["a", "z"]);
  assert.equal(searchDate("2026-02-30"), undefined);
  assert.equal(searchDate("2026-12"), undefined);
  assert.equal(searchDate(""), undefined);
  assert.equal(searchDate(undefined), undefined);
  assert(Number.isFinite(searchDate("2024-02-29")));
});
test("the best dated result outside the first eight can become the first displayed item", () => {
  const data = Array.from({length:12}, (_,i)=>entry(String(i), "記事" + i, "2026-01-01", "2026-01-01"));
  data[11].meta.last_updated = "2026-12-09";
  data[10].meta.published_at = "2026-12-08";
  assert.equal(sortSearchResults(data,"updated-desc").slice(0,8)[0].url,"/essays/11/");
  assert.equal(sortSearchResults(data,"published-desc").slice(0,8)[0].url,"/essays/10/");
});
