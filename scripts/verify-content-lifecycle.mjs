import {restoredEssayIds,verifyInvestmentRestoration} from './investment-restoration-fixture.mjs';
import {beforePresentationRevision} from './presentation-revision-fixture.mjs';
import { compatibilityFor } from "../src/data/compatibility-urls.mjs";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import assert from "node:assert/strict";
import YAML from "yaml";
import { verifyRecoveredBody } from "./recovered-body.mjs";
import { getArchiveGroup, archiveLifecycles } from "../src/lib/archive.ts";
import { load } from "cheerio";
import { archiveReason } from "../src/lib/archive-presentation.ts";
import { publicEntry, publishedEntry } from "../src/lib/site.ts";
const report = JSON.parse(fs.readFileSync("migration/zenn-recovery-2026-10-05.json", "utf8"));
const digest = (raw) => crypto.createHash("sha256").update(raw).digest("hex");
const sitemap = fs.readFileSync("dist/sitemap.xml", "utf8");
const feeds = ["feed.xml", "feed.json", "rss.xml"].map((name) => fs.readFileSync(`dist/${name}`, "utf8"));
const counts = {};
const integrationTargets = {
  "practices/ai-adoption-and-effective-use": "dx/#practice-adoption",
  "practices/ai-education-principles": "practices/education-and-capability",
  "practices/transferring-ai-practices": "essays/ai-case-sharing-and-judgment",
  "essays/what-not-to-build-with-ai": "essays/it-strategy-and-not-building",
  "architecture/agents-tools-and-workflows": "software-engineering/multi-ai-orchestration",
  "foundations/generation-and-acceptance": "evaluation-hitl/responsibility-and-hitl",
  "cases/understanding-systems-as-capability": "cases/system-understanding",
  "software-engineering/code-generation-and-work-design": "software-engineering/development-workflow",
  "software-engineering/ai-driven-development": "software-engineering/development-workflow"
};
const integratedEntries = new Set(Object.keys(integrationTargets));
assert(!fs.existsSync("dist/retired/index.html"), "The author-abolished archive index must not be generated");
const approvedRemoved = new Set(execFileSync("git", ["log", "HEAD", "--grep=^Content-Removal-Approved: author$", "--format=", "--name-only", "--diff-filter=D", "--", "src/content"], {encoding:"utf8"}).split(/\r?\n/).filter(Boolean));
const archiveTop = load("");
const retiredIndex=archiveTop;
const historical = fs.readdirSync("src/content", { recursive: true })
  .filter((file) => file.endsWith(".md"))
  .map((file) => ({ id: file.replaceAll("\\", "/").replace(/\.md$/, ""), data: YAML.parse(fs.readFileSync(`src/content/${file}`, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]) }))
  .filter((entry) => publishedEntry(entry) && !entry.data.source?.chapter_slug && entry.data.lifecycle === "retired");
for(const entry of historical) {
  assert(fs.existsSync(`dist/${entry.id}/index.html`), `Retained historical experience missing: ${entry.id}`);
  assert(entry.data.lifecycle_reason?.trim(), `Historical context must remain explained: ${entry.id}`);
}
for (const record of report.entries) {
  counts[record.lifecycle] = (counts[record.lifecycle] ?? 0) + 1;
  if (record.lifecycle === "DELETE") { assert.equal(record.original_slug, "test"); assert.equal(record.recovered, true); continue; }
  assert.equal(digest(fs.readFileSync(record.source_snapshot)), record.source_sha256);
  if (!fs.existsSync(`src/content/${record.destination}.md`)) {
    assert(approvedRemoved.has(`src/content/${record.destination}.md`), `Unapproved source removal: ${record.destination}`);
    assert(!fs.existsSync(`dist/${record.destination}/index.html`), `Removed source still served: ${record.destination}`);
    assert(!sitemap.includes(`https://rosarium-tech.com/${record.destination}/`));
    for (const feed of feeds) assert(!feed.includes(`https://rosarium-tech.com/${record.destination}/`));
    continue;
  }
  if(restoredEssayIds().includes(record.destination)){
    verifyInvestmentRestoration();
    const current=YAML.parse(fs.readFileSync(`src/content/${record.destination}.md`,"utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
    assert.equal(current.status,"published");assert.equal(current.public,true);
    assert(fs.existsSync(`dist/${record.destination}/index.html`));
    assert(sitemap.includes(`https://rosarium-tech.com/${record.destination}/`));
    for(const feed of feeds)assert(feed.includes(`https://rosarium-tech.com/${record.destination}/`));
    continue;
  }
  const raw = beforePresentationRevision(`src/content/${record.destination}.md`, fs.readFileSync(`src/content/${record.destination}.md`, "utf8").replace(/\r\n/g, "\n"));
  const match = raw.match(/^---\n([\s\S]*?)\n---\n/);
  const data = YAML.parse(match[1]);
  // Integration changes lifecycle metadata, not the immutable recovered body or appendix.
  verifyRecoveredBody(raw.slice(match[0].length), record, integratedEntries.has(record.destination) && record.local_appendix ? record.local_appendix.date : data.last_updated);
  const lifecycle = integratedEntries.has(record.destination) ? "RETIRED" : record.lifecycle === "OBSOLETE" ? "ACTIVE" : record.lifecycle;
  assert.equal(data.lifecycle, lifecycle.toLowerCase());
  if (record.original_published_at) assert.equal(data.published_at, record.original_published_at);
  else if (data.publication_date_basis === "fallback") {
    assert.equal(data.published_at, "2026-09-23");
    assert.equal(data.source?.published_at ?? data.source?.publication_month ?? null, null);
  } else assert.equal(data.published_at ?? null, data.source?.published_at ?? data.source?.publication_month ?? null);
  assert.equal(publishedEntry({ data }), true);
  const html = fs.readFileSync(`dist/${record.destination}/index.html`, "utf8");
  const $ = load(html);
  const canonical = `https://rosarium-tech.com/${record.destination}/`;
  if(compatibilityFor(record.destination) && !integratedEntries.has(record.destination)){
    const route=compatibilityFor(record.destination);assert.match($('meta[name="robots"]').attr('content'),/noindex/);
    assert.equal($('meta[http-equiv="refresh"]').attr('content'),'0;url='+route.to);
    assert(!sitemap.includes(canonical));for(const feed of feeds)assert(!feed.includes(canonical));continue;
  }
  if (!integratedEntries.has(record.destination)) assert.equal($("h1").text(), data.title);
  if (!integratedEntries.has(record.destination)) assert.equal($('link[rel="canonical"]').attr("href"), canonical);
  if (integratedEntries.has(record.destination)) {
    assert.match($('meta[name="robots"]').attr("content"), /noindex/);
    assert.equal($('meta[http-equiv="refresh"]').attr("content"), `0;url=${compatibilityFor(record.destination).to}`);
    assert.equal(retiredIndex(`[data-retired-id="${record.destination}"]`).length, 1);
    assert(!sitemap.includes(canonical));
    for (const feed of feeds) assert(!feed.includes(canonical));
    continue;
  }
  const note = $(".content-lifecycle-note");
  if (lifecycle === "ACTIVE") assert.equal(note.length, 0);
  else {
    assert.equal(note.length, 1);
    assert.ok(data.lifecycle_reason?.trim(), "Reader-facing lifecycle reason required");
    assert(note.text().includes(data.lifecycle_reason));
    assert.equal(note.attr("data-lifecycle"), data.lifecycle);
  }
  if (lifecycle === "RETIRED") {
    const item = retiredIndex(`[data-retired-id="${record.destination}"]`);
    assert.equal(item.length, 1);
    assert.equal(item.find("h4 a").attr("href"), `/${record.destination}/`);
    assert(item.text().includes(archiveReason(data.lifecycle_reason)));
    assert.equal(item.find("time").length, 0);
    assert.equal(publicEntry({ data }), false);
    assert.match($('meta[name="robots"]').attr("content"), /noindex/);
    assert.equal($("[data-pagefind-body]").length, 1);
    assert.equal($("main[data-pagefind-ignore], article[data-pagefind-ignore]").length, 0);
    assert.equal($('[data-pagefind-filter="lifecycle[content]"]').attr("content"), "retired");
    assert.equal($('meta[http-equiv="refresh"]').length, 0);
    assert(!sitemap.includes(canonical));
    for (const feed of feeds) assert(!feed.includes(canonical));
    for (const route of ["", "ai", "dx", "practices", "essays", "books"]) {
      const index = load(fs.readFileSync(`dist/${route ? route + "/" : ""}index.html`, "utf8"));
      assert.equal(index(`[data-content-id="${record.destination}"]`).length, 0);
    }
  } else {
    assert(sitemap.includes(canonical));
    assert(!$('meta[name="robots"]').attr("content").includes("noindex"));
    assert.equal($("[data-pagefind-body]").length, 1);
  }
}
assert.deepEqual(counts, { ACTIVE: 9, OBSOLETE: 3, RETIRED: 4, DELETE: 1 });
assert.equal(report.unrecoverable.length, 0);
console.log("Lifecycle audit: retained source snapshots, publication dates and visible historical context verified; approved removals absent from serving, sitemap and feeds.");
