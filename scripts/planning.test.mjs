import {beforeTimelineRevision} from './timeline-revision-fixture.mjs';
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import YAML from "yaml";
import { isPlanningKnowledge, planningPublishedAt } from "../src/lib/planning.ts";
import { contentHistory } from "../src/data/content-history.ts";
const entry = (tags, extra = {}) => ({ data: { tags, kind: "essay", section: "essays", ...extra } });
test("historical pre-timeline: removed domain index is absent; experience and Career do not link its old handoff", () => {
  assert(!fs.existsSync("src/pages/planning.astro"));
  for (const file of ["src/content/career/overview.md", "src/content/cases/customer-support-ai-dx.md"]) assert(!fs.readFileSync(file,"utf8").includes("/planning/#handoff"));
});

test("historical pre-timeline: planning reader purpose derives existing knowledge tags and excludes Case experience", () => {
  for (const tag of ["IT戦略", "システム企画", "ECRS"]) assert(isPlanningKnowledge(entry([tag])));
  assert(!isPlanningKnowledge(entry(["DX", "PoC", "KPI"])));
  assert(!isPlanningKnowledge(entry(["システム企画"], { kind: "case" })));
  assert(!isPlanningKnowledge(entry(["IT戦略"], { section: "cases" })));
});
test("historical pre-timeline: planning references preserve existing classification; support QA records the SA boundary", () => {
  for (const id of ["essays/it-strategy-and-not-building", "essays/rethink-work-before-ai"]) {
    const text = fs.readFileSync(`src/content/${id}.md`, "utf8");
    const data = YAML.parse(text.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
    assert(isPlanningKnowledge({ data }));
    assert.equal(data.section, "essays");
    assert.equal(data.layer, "publication");
  }
  const text = beforeTimelineRevision("src/content/cases/customer-support-ai-dx.md",fs.readFileSync("src/content/cases/customer-support-ai-dx.md", "utf8").replaceAll("\r\n","\n"));
  assert(text.includes("実際に携わった顧客サポートDX"));
  const introduction = beforeTimelineRevision("src/content/cases/customer-support-ai-dx/executive-summary.md",fs.readFileSync("src/content/cases/customer-support-ai-dx/executive-summary.md", "utf8").replaceAll("\r\n","\n"));
  const requirements = beforeTimelineRevision("src/content/cases/customer-support-ai-dx/why-ai.md",fs.readFileSync("src/content/cases/customer-support-ai-dx/why-ai.md", "utf8").replaceAll("\r\n","\n"));
  assert(introduction.includes("企画部門から業務改善の提案を受け"));
  assert(introduction.includes("システムアーキテクトとして"));
  assert(requirements.includes("月400時間から300時間以下"));
  assert(requirements.includes("750件／月のうち600件／月以上"));
  assert(contentHistory("cases/customer-support-ai-dx", {}).some(event => event.date === "2026-10-12"));
  assert(contentHistory("cases/customer-support-ai-dx", {}).some(event => event.date === "2026-11-25"));
  assert(contentHistory("cases/customer-support-ai-dx", {}).some(event => event.date === "2026-12-10"));
  assert.equal(contentHistory("cases/customer-support-ai-dx", {}).at(-1).date, "2026-12-13");
  assert(contentHistory("cases/customer-support-ai-dx", {}).at(-1).text.includes("実務上の事実と成果"));
});

test("historical pre-timeline: planning publication and Career aspirations retain distinct histories", () => {
  assert.equal(contentHistory("planning", { published_at: planningPublishedAt })[0].date, "2026-10-10");
  const text = fs.readFileSync("src/content/career/overview.md", "utf8");
  const data = YAML.parse(text.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
  const events = contentHistory("career/overview", data);
  assert.equal(events[0].date, "2026-09-22");
  assert(events.some(event => event.date === "2026-10-12"));
  assert(events.some(event => event.date === "2026-11-24"));
  assert(events.some(event => event.date === "2026-11-26"));
  assert(events.some(event => event.date === "2026-12-04" && event.text?.includes("技術判断")), "Previous published Career revision is preserved");
  assert.equal(events.at(-1).date, "2026-12-26");
  assert(events.at(-1).text?.includes("著者プロフィール"));
  assert(events.some(event => event.text?.includes("今後深めたい")));
  const direction = text.split("## 目指すキャリア")[1]?.split("\n## ")[0];
  assert(direction, "Career must distinguish the desired career from current experience");
  assert.match(direction, /ビジネスアーキテクト/);
  assert.match(direction, /中心となるキャリア志向と、それを支える専門性/);
  assert.match(direction, /ITストラテジスト/);
  assert.match(direction, /システムアーキテクト/);
  assert.match(direction, /技術専門職/);
  assert.match(direction, /一つのシステムやサービスに継続して関わる/);
  assert.match(direction, /これから判断領域を広げたい/);
  assert(!/^## (今後広げたい判断領域|希望するRole)$/m.test(text));
  assert(!/未経験|実績がない|Caseがない|実務Caseはありません|十分な経験がない/.test(text));
});
