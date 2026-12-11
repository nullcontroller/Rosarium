import test from "node:test";
import assert from "node:assert/strict";
import { contentHistory } from "../src/data/content-history.ts";
import { recentGrowth, growthSummary } from "../src/data/recent-growth.ts";
import { inRecentWindow, japanToday } from "../src/lib/history-window.ts";

test("publication starts history and preserves original date precision", () => {
  const id = "foundations/ai-business-design/evaluating-business-efficiency";
  const events = contentHistory(id, { source: { publication_month: "2026-08" } });
  assert.deepEqual(events[0], { date: "2026-08", type: "published", text: undefined });
  assert.equal(events[1].date, "2026-10-08");
  assert.equal(events[1].type, "revised");
  assert(events[1].text.includes("実務経験"));
  assert.equal(contentHistory("example/article", { published_at: "2026-08-22 10:28" })[0].date, "2026-08-22");
  assert.equal(contentHistory("example/article", {})[0].date, "2026-09-23");
  assert.equal(contentHistory("career/overview", { layer: "career" })[0].date, "2026-09-23", "Career uses the common operational fallback");
  assert.equal(contentHistory("example/article", { source: { published_at: "2026-06-10" } })[0].date, "2026-06-10");
});

test("new publication is not duplicated as a revision; revisions stay chronological", () => {
  const events = contentHistory("cases/specification-debt-review", { published_at: "2026-10-07" });
  assert.equal(events.length, 6);
  assert.equal(events[5].date, "2026-12-04");
  assert.equal(events[5].type, "revised");
  assert(events[5].text.includes("図解と本文"));
  assert.equal(events[2].date, "2026-10-19");
  assert.equal(events[2].type, "revised");
  assert.equal(events[0].type, "published");
  assert.equal(events[1].date, "2026-10-08");
  assert.equal(events[1].type, "revised");
  assert(events[1].text.includes("人間の最終判断・修正"));
  assert(events[1].text.includes("約3時間"));
  assert(!/ROI|未評価|未測定/.test(events[1].text));
  assert.equal(events[3].date, "2026-11-25");
  assert.equal(events[3].type, "revised");
  assert(events[3].text.includes("Word仕様書（約3万文字・68ページ）"));
  assert(events[3].text.includes("Markdown（68ファイル）"));
  assert.equal(events[4].date, "2026-11-26");
  assert.equal(events[4].type, "revised");
  assert(events[4].text.includes("AIと人間の役割分担を図解"));
  const adoptionEvents = contentHistory("practices/ai-adoption-and-effective-use", {});
  assert.equal(adoptionEvents.length, 1, "Deleted sources no longer need individual article history data");
  assert(recentGrowth.some(day=>day.changes.some(change=>typeof change==="string" && change.includes("統合"))), "Formal integration history remains in Garden Notes");
});

test("aggregate counts separate publication, revision and Case without titles", () => {
  assert.deepEqual(growthSummary(recentGrowth.find(entry => entry.date === "2026-10-08"), id => id === "cases/specification-debt-review"), ["AI設計に関する記事を22件改訂", "AI設計に関する記事を9件統合", "AI設計に関するCaseを1件改訂"]);
  assert.deepEqual(growthSummary(recentGrowth.find(entry => entry.date === "2026-10-07"), id => id === "cases/specification-debt-review"), ["Caseを1件新規公開", "記事を1件新規公開", "記事を1件改訂"]);
  assert.equal(growthSummary(recentGrowth.find(entry => entry.date === "2026-10-03"), () => false).length, 1);
});

test("update_note is preserved in the dated revision without duplicating an event", () => {
  const id = "example/article";
  const data = { updated_at: "2026-10-08", update_note: "価値・Riskに加え、検証・修正・復旧の負担を含む委任判断を追加" };
  const events = contentHistory(id, data);
  assert.equal(events.filter(event => event.date === "2026-10-08").length, 1);
  assert(events.find(event => event.date === "2026-10-08").text.includes(data.update_note));
  assert.equal(events.at(-1).date, "2026-10-08");
  assert.equal(contentHistory("example/article", data).at(-1).type, "revised");
  const long = contentHistory("example/second", { updated_at: "2026-10-09", update_note: "追加の実質改訂" });
  assert.equal(long.length, 2);
  assert(long.some(event => event.date === "2026-10-09" && event.type === "revised"));
  assert.equal(long[0].type, "published");
});

test("Home includes today through day 29, excluding future, old and month-only dates", () => {
  assert(inRecentWindow("2026-09-09", "2026-10-08"));
  assert(inRecentWindow("2026-10-08", "2026-10-08"));
  assert(!inRecentWindow("2026-09-08", "2026-10-08"));
  assert(!inRecentWindow("2026-10-09", "2026-10-08"));
  assert(!inRecentWindow("2026-09", "2026-10-08"));
  assert(inRecentWindow("2024-02-29", "2024-03-29"));
  assert.equal(japanToday(new Date("2026-10-07T15:00:00Z")), "2026-10-08");
});

 test("confirmed source dates supersede operational fallback without changing revisions", () => {
  const data = { published_at: "2026-09-23", publication_date_basis: "fallback", source: { published_at: "2026-08-15 08:42" } };
  assert.equal(contentHistory("example/article", data)[0].date, "2026-08-15");
  assert.equal(contentHistory("example/article", { ...data, published_at: "2026-07-01", publication_date_basis: undefined })[0].date, "2026-07-01");
 });
