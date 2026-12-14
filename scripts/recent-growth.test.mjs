import {dateLineage} from './date-lineage-fixture.mjs';
import {restoredEssayIds} from './investment-restoration-fixture.mjs';
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import YAML from "yaml";
import { contentHistory } from "../src/data/content-history.ts";
import { recentGrowth, growthChangeText, growthChangeTargets, growthPublishedTargets, growthSummary, validateRecentGrowth, validateRecordedRevisionDates } from "../src/data/recent-growth.ts";
import { originalHistory, contentExists, changeText, changeTargets } from './renewal-test-helpers.mjs';
const previous=originalHistory();
const priorDay=date=>previous.find(row=>row.date===date);
const retainedTargets=(date,action)=>priorDay(date).changes.filter(c=>!action||c.action===action).flatMap(changeTargets).filter(id=>!restoredEssayIds().includes(id)||dateLineage.restoredHistoryIds.includes(id)).filter(id=>id==='cases/design-studies'||id.startsWith('cases/design-studies/')||contentExists(id)&&YAML.parse(fs.readFileSync(`src/content/${id}.md`,"utf8").split("---")[1]).public!==false);
const entry = changes => ({ date: "2026-10-06", type: "integrated", title: "Integration", changes, category: "Rosarium" });
test("recorded revisions reject stale dates and unpublished targets", () => {
  const records = [entry([{ action: "revised", text: "revision", contentIds: ["cases/example"] }])];
  const content = data => new Map([["cases/example", data]]);
  assert.throws(() => validateRecordedRevisionDates(records, content({ last_updated: "2026-10-05" })));
  assert.throws(() => validateRecordedRevisionDates(records, new Map()));
  for (const visibility of [{ public: false }, { status: "draft" }]) {
    assert.throws(() => validateRecordedRevisionDates(records, content({ last_updated: "2026-10-06", ...visibility })));
  }
  validateRecordedRevisionDates(records, content({ last_updated: "2026-11-24", public: true }));
  validateRecordedRevisionDates([entry(["Shared UI only"])], new Map());
});

test("article history uses canonical last_updated before legacy updated_at", () => {
  const events = contentHistory("cases/example", { published_at: "2026-09-28", last_updated: "2026-11-24", updated_at: "2026-10-19", update_note: "Revision" });
  assert.equal(events[0].date, "2026-09-28");
  assert.equal(events.at(-1).date, "2026-11-24");
});
test("plain history stays compatible and today's seven substantive revisions are linked once", () => {
  assert.equal(growthChangeText("UI adjustment"), "UI adjustment");
  assert.deepEqual(growthChangeTargets("UI adjustment"), []);
  const today = recentGrowth.find(item => item.date === "2026-10-06");
  const ids = today.changes.flatMap(growthChangeTargets);
  assert.deepEqual(ids,retainedTargets("2026-10-06"));
  assert.equal(new Set(ids).size, ids.length);
  validateRecentGrowth(recentGrowth);
});
test("history rejects duplicate dates or content links across change items", () => {
  assert.throws(() => validateRecentGrowth([entry([]), entry([])]));
  assert.throws(() => validateRecentGrowth([entry([{ text: "first", contentIds: ["cases/example"] }, { text: "again", contentIds: ["cases/example"] }])]));
});

test("November renovation records public changes without announcing review-only drafts", () => {
  const item = recentGrowth.find(item => item.date === "2026-11-24");
  assert.equal(item.date, "2026-11-24");
  assert.equal(recentGrowth.filter(entry => entry.date === item.date).length, 1);
  assert.equal(item.type, "revised");
  assert.deepEqual(growthPublishedTargets(item), []);
  assert.deepEqual(growthSummary(item, () => false), item.summaryChanges);
  assert.equal(item.summaryChanges.length, 3);
  assert.deepEqual(item.changes.flatMap(growthChangeTargets),retainedTargets(item.date));
  const links = item.relatedLinks.map(link => link.path);
  assert.deepEqual(links, ["cases/customer-support-ai-dx", "cases", "career", "about"]);
  assert.doesNotMatch(JSON.stringify(item), /design-studies|what-is-ai|cognitive-surrender|認知的降伏|AIは何者/);
  assert(recentGrowth.every((entry, i) => i === 0 || recentGrowth[i - 1].date > entry.date));
  for (const path of ["https://example.com", "../cases", "cases/../secret", "/cases", "cases/design.md"]) {
    assert.throws(() => validateRecentGrowth([{ ...entry([]), relatedLinks: [{ path, title: "Page" }] }]));
  }
  assert.throws(() => validateRecentGrowth([{ ...entry([]), relatedLinks: [{ path: "ai", title: "AI" }, { path: "ai", title: "Again" }] }]));
});
test("content links cannot become external URLs or parent traversal paths", () => {
  for (const id of ["https://example.com", "../cases/example", "/cases/example", "cases/../example"]) {
    assert.throws(() => validateRecentGrowth([entry([{ text: "revision", contentIds: [id] }])]));
  }
});

test("Garden Notes links newly published content without a per-date flag", () => {
  assert.deepEqual(growthPublishedTargets(recentGrowth.find(item => item.date === "2026-10-16")), [
    "essays/from-ai-efficiency-to-value",
  ]);
  assert.deepEqual(growthPublishedTargets(recentGrowth.find(item => item.date === "2026-10-12")), []);
  assert.deepEqual(growthPublishedTargets(entry([
    { action: "revised", text: "revised", contentIds: ["essays/old"] },
    { action: "published", text: "new", contentIds: ["essays/new"] },
    "UI only",
  ])), ["essays/new"]);
});

test("October 18 highlights the design revision and reported investigation", () => {
  const rows = recentGrowth.filter(item => item.date === "2026-10-18");
  assert.equal(rows.length, 1);
  const item = rows[0];
  assert.equal(item.title, "顧客サポートDXの設計説明を改訂");
  assert.equal(item.type, "revised");
  assert.deepEqual(growthSummary(item, id => id.startsWith("cases/")), item.summaryChanges);
  assert.equal(item.summaryChanges.length, 3);
  assert(item.summaryChanges[0].includes("顧客サポートDX"));
  assert(item.summaryChanges[1].includes("担当範囲・方式判断・到達点"));
  assert.equal(item.summaryChanges[2], "終了順序の記事を、本人が確認した調査・判断の記録に整理");
  assert.equal(item.changes[0].contentIds[0], "cases/customer-support-ai-dx");
  assert.equal(new Set(item.changes.flatMap(growthChangeTargets)).size, item.changes.flatMap(growthChangeTargets).length);
  for (const id of item.changes.flatMap(growthChangeTargets)) assert(fs.existsSync(`src/content/${id}.md`), id);
  validateRecentGrowth(recentGrowth);
});

test('deleted article revision stays in formal daily history without an individual page',()=>{
 const id='software-engineering/engineering-judgment-in-ai-code-review';assert(!contentExists(id));
 for(const date of ['2026-10-16','2026-10-18','2026-11-27']){
  const before=priorDay(date).changes.filter(c=>changeTargets(c).includes(id)).map(changeText);
  const after=recentGrowth.find(r=>r.date===date).changes.map(changeText);
  for(const text of before)assert(after.includes(text),date+' '+text);
 }
});

test('PoC publication text remains after the obsolete notice page is removed',()=>{
 const date='2026-10-18',id='evaluation-hitl/customer-support-qa-poc';assert(!contentExists(id));
 assert(!growthPublishedTargets(recentGrowth.find(r=>r.date===date)).includes(id));
 for(const text of priorDay(date).changes.filter(c=>changeTargets(c).includes(id)).map(changeText))assert(recentGrowth.find(r=>r.date===date).changes.map(changeText).includes(text));
 for(const id of ['cases/customer-support-ai-dx/poc-effect-evaluation','cases/customer-support-ai-dx/poc-metadata-improvement'])assert(contentExists(id));
});

test("public histories focus on PoC failures and improvements", () => {
  const id = "cases/customer-support-ai-dx/poc-evaluation";
  const items = recentGrowth.flatMap(entry => entry.changes).filter(change => growthChangeTargets(change).includes(id));
  assert(items.some(change => growthChangeText(change).includes("初回PoCの目標未達・誤自動回答")));
  for (const change of items) assert(!/三つの処理経路|テスター・業務専門家|合格条件|独立した500件/.test(growthChangeText(change)));
  const day = recentGrowth.find(entry => entry.date === "2026-10-18");
  assert(day.summaryChanges.some(text => text.includes("PoCによる方式改善")));
});

test("multiple topics preserve the single daily record and reject invalid topic links", () => {
  const day = recentGrowth.find(item => item.date === "2026-11-25");
  assert.equal(day.topics.length, 4);
  assert.deepEqual(growthPublishedTargets(day),retainedTargets(day.date,"published"));
  for (const topics of [[{title:"",summary:"summary"}], [{title:"title",summary:"summary",links:[{path:"https://example.com",title:"external"}]}], [day.topics[0], day.topics[0]]]) assert.throws(() => validateRecentGrowth([{...entry([]), topics}]));
});

test("topic destinations are optional and category updates can link both affected categories", () => {
  validateRecentGrowth([{...entry([]),topics:[{title:"Shared UI",summary:"Display improved"}]}]);
  const topics=recentGrowth.find(item=>item.date==="2026-11-25").topics;
  assert.equal(recentGrowth.find(item=>item.date==="2026-11-27").topics.find(topic=>topic.title==="オフライン閲覧と記事のブックマークに対応").links,undefined);
  assert.deepEqual(topics.flatMap(topic=>(topic.links??[]).map(link=>link.path)),["cases/customer-support-ai-dx","sitemap","career"]);
  assert.throws(()=>validateRecentGrowth([{...entry([]),topics:[{title:"title",summary:"summary",links:[{path:"ai",title:"AI"},{path:"ai",title:"AI"}]}]}]));
});

test('the 26 November revised Book topic links only to its overview and preserves the previous daily record',()=>{
 const day=recentGrowth.find(e=>e.date==='2026-11-26');assert.equal(day.type,'revised');const book=day.topics.find(t=>t.title.includes('障害調査'));assert.equal(book.details,undefined);assert.equal(book.summary,"複数ソフトウェアにまたがる障害調査を全9章で説明し、仮説・判断・実施事項・結果と責務分担を整理しました。");assert.deepEqual(book.links.map(e=>e.path),['cases/ai-technical-investigation']);assert.equal(day.showPublicationLinks,false);assert.deepEqual(growthPublishedTargets(day),retainedTargets(day.date,'published'));
 assert(!recentGrowth.find(e=>e.date==='2026-11-25').topics.some(t=>t.title.includes('障害調査')));
});


test("same-day publication and integration preserve both events without duplicate event records", () => {
  const published = { action: "published", text: "Publication", contentIds: ["cases/example"] };
  const integrated = { action: "integrated", text: "Integration", contentIds: ["cases/example"] };
  validateRecentGrowth([entry([published, integrated])]);
  assert.throws(() => validateRecentGrowth([entry([published, published])]));
  assert.throws(() => validateRecentGrowth([entry([integrated, integrated])]));
  const events = contentHistory("cases/example", { published_at: "2026-11-28", last_updated: "2026-11-28" });
  assert.equal(events.filter(e => e.type === "published").length, 1);
  assert(!contentExists('cases/ai-development-management'));
  const day=recentGrowth.find(r=>r.date==='2026-11-28');
  assert.deepEqual(day.changes.map(changeText),priorDay(day.date).changes.map(changeText));
});

test("same-day asset application topics represent the final Book while retaining original events", () => {
  const day = recentGrowth.find(item => item.date === "2026-11-28");
  assert.equal(day.title, "個人資産管理Webアプリの設計・開発事例を公開");
  assert.equal(day.topics.length, 1);
  assert.equal(day.topics[0].title, day.title);
  assert.deepEqual(day.topics[0].links.map(link => link.path), ["cases/asset-management-app-a-architecture"]);
  const original = day.changes.filter(change => growthChangeTargets(change).includes("cases/ai-development-management"));
  assert.deepEqual(original, []);
  assert.deepEqual(day.changes.map(changeText),priorDay(day.date).changes.map(changeText));
  assert.equal(day.changes.length, 3);
});

test("history topics allow the Home destination while retaining invalid-path checks", () => {
  validateRecentGrowth([{...entry([]), topics:[{title:"Home revision",summary:"Revised",links:[{path:"",title:"トップページ"}]}]}]);
  for (const path of ["/", "https://example.com", "../", "#home"]) {
    assert.throws(() => validateRecentGrowth([{...entry([]), topics:[{title:"Home revision",summary:"Revised",links:[{path,title:"Invalid"}]}]}]));
  }
});
