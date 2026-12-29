import {execFileSync} from "node:child_process";
import {investmentRestoration,verifyInvestmentRestoration} from './investment-restoration-fixture.mjs';
import { primaryDomain, domainAssignments } from "../src/data/knowledge-domains.mjs";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import YAML from "yaml";
import { recentGrowth, validateRecordedRevisionDates } from "../src/data/recent-growth.ts";
import { checkWorkingRevisionDates } from "./revision-date-check.mjs";

const root = "src/content";
const report = fs.readFileSync("docs/content-modernization-report.md", "utf8");
const files = [];
const walk = (dir) => {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full);
    else if (name.endsWith(".md")) files.push(full.replaceAll("\\", "/"));
  }
};
walk(root);
checkWorkingRevisionDates(files);

const parse = (file) => {
  const text = fs
    .readFileSync(file, "utf8")
    .replace(/^\uFEFF/, "")
    .replace(/\r\n/g, "\n");
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  assert.ok(match, `Missing front matter: ${file}`);
  return { data: YAML.parse(match[1]), body: text.slice(match[0].length) };
};

const titles = new Map();
const publicEntries = [];
const contentDates = new Map();
for (const file of files) {
  const { data, body } = parse(file);
  contentDates.set(file.replace(/^src\/content\//, "").replace(/\.md$/, ""), data);
  assert.ok(data.title?.trim(), `Missing title: ${file}`);
  assert.ok(data.summary?.trim(), `Missing summary: ${file}`);
  assert.notEqual(
    data.status,
    "evolving",
    `Deprecated evolving status: ${file}`,
  );
  assert.match(
    String(data.last_updated),
    /^\d{4}-\d{2}-\d{2}$/,
    `Invalid last_updated: ${file}`,
  );
  assert.ok(
    !/^last_updated:/m.test(body),
    `last_updated must remain in front matter: ${file}`,
  );
  if (data.updated_at != null)
    assert.match(
      String(data.updated_at),
      /^\d{4}-\d{2}-\d{2}/,
      `Invalid updated_at: ${file}`,
    );

  const duplicate = titles.get(data.title);
  assert.ok(
    !duplicate,
    `Duplicate title: ${data.title} (${duplicate}, ${file})`,
  );
  titles.set(data.title, file);
  assert.ok(report.includes(`\`${file}\``), `Audit decision missing: ${file}`);

  if (data.public !== false) {
    publicEntries.push({ file, data, body });
    const legacy = body.match(
      /このWiki|Wiki全体|公開Wiki|100[〜～-]600章|本アカウント|Zenn/,
    );
    assert.ok(
      data.lifecycle === "retired" || !legacy,
      `Legacy publication wording '${legacy?.[0]}' remains in ${file}`,
    );
  }
}

// Formal history is immutable; exact author-approved removals are validated by the timeline manifest.
const timeline = JSON.parse(fs.readFileSync("migration/customer-support-timeline.json", "utf8"));
const abolished = new Set(timeline.entries.filter(e => e.after_sha256 === null && e.file.startsWith("src/content/")).map(e => e.file.slice(12, -3)));
for(const file of execFileSync('git',['log','HEAD','--grep=^Content-Removal-Approved: author$','--format=','--name-only','--diff-filter=D','--','src/content'],{encoding:'utf8'}).split(/\r?\n/).filter(Boolean)) abolished.add(file.slice(12,-3));
validateRecordedRevisionDates(recentGrowth.map(entry => ({...entry, changes:entry.changes.map(change => typeof change === "string" ? change : {...change,contentIds:change.contentIds.filter(id => !abolished.has(id))})})), contentDates);

const canonicalReferences = publicEntries.filter(
  ({ file, data }) =>
    data.layer === "reference" && file.startsWith("src/content/reference/"),
);
const canonicalPractices = publicEntries.filter(
  ({ data }) => data.layer === "practice",
);
const entryPointEntries = publicEntries.filter(
  ({ file, data }) => !file.includes("/career/") && data.layer !== "reference",
);
const entryPointsOf = ({ data }) => data.entry_points ?? ["ai"];
const aiOnly = entryPointEntries.filter(({ data }) => {
  const entryPoints = data.entry_points ?? ["ai"];
  return entryPoints.length === 1 && entryPoints[0] === "ai";
});
const dxOnly = entryPointEntries.filter(({ data }) => {
  const entryPoints = data.entry_points ?? ["ai"];
  return entryPoints.length === 1 && entryPoints[0] === "dx";
});
const aiAndDx = entryPointEntries.filter(
  (entry) =>
    entryPointsOf(entry).includes("ai") && entryPointsOf(entry).includes("dx"),
);
for (const entry of aiAndDx)
  assert.ok(
    entry.data.primaryCategory,
    `DX topic missing: ${entry.file}`,
  );
for (const entry of publicEntries.filter((entry) => entryPointsOf(entry).includes("dx"))) {
  assert(entry.data.primaryCategory, `DX primary category missing: ${entry.file}`);
  const secondary = entry.data.secondaryCategories ?? [];
  assert.equal(new Set(secondary).size, secondary.length, `Duplicate secondary categories: ${entry.file}`);
  assert(!secondary.includes(entry.data.primaryCategory), `Primary repeated as secondary: ${entry.file}`);
  assert(!entry.data.dx_topic && !entry.data.dx_topics, `Legacy DX classification remains: ${entry.file}`);
}
for (const id of [
  "foundations/conditional-probability.md",
  "foundations/temperature-design.md",
  "knowledge-context/prompt-structure.md",
  "evaluation-hitl/datasets-and-regression.md",
  "architecture/agents-tools-and-workflows.md",
]) {
  const entry = entryPointEntries.find(({ file }) => file.endsWith(id));
  assert.equal(entry, undefined, `Author-approved general explanation must remain removed: ${id}`);
}
assert.ok(
  canonicalReferences.length === 0,
  "Independent glossary, mathematics, metrics and responsibility dictionaries are abolished",
);
assert.ok(
  canonicalPractices.length === 0,
  "General adoption, education and transfer guides have been removed by the author",
);
assert(!fs.existsSync(`${root}/software-engineering/development-workflow.md`), "General development workflow guide must remain removed");
assert.equal(aiOnly.length, 30, "Retained entries preserve AI entry metadata after nine personal manuscripts were withdrawn");
assert.equal(
  dxOnly.length,
  2,
  "Legacy lifecycle and author-approved business architecture essays have DX entry points",
);
assert.equal(aiAndDx.length, 39, "Author-selected two standalone essays remain public; four rejected originals are removed");
assert.equal(files.length, 72, "All retained manuscripts after nine author-approved personal removals");
const bookPages = files.filter(file => file.includes("essays/ai-investment-strategy"));
assert.equal(bookPages.length, 14);
for (const file of bookPages) { const {data} = parse(file); assert.equal(data.status, "published"); assert.equal(data.public, true); assert.equal(data.publication_format, "book"); assert.equal(data.series, "ai-investment-strategy"); }
for (const id of ["essays/ai-investment-and-organizational-judgment", "essays/ai-operational-reform-and-strategist"]) {
  if (id === investmentRestoration.id) verifyInvestmentRestoration();
  else assert(!fs.existsSync(`${root}/${id}.md`), "Integrated duplicate must remain removed; the investment Book is retained");
}
for (const id of ["what-is-ai", "cognitive-surrender"]) {
  assert(!fs.existsSync(`${root}/essays/${id}.md`), `Rejected manuscript must stay removed: ${id}`);
}

console.log(
  `Verified content health: ${files.length} audited Markdown pages, ${publicEntries.length} public pages, ${canonicalReferences.length} canonical references, ${canonicalPractices.length} canonical practices; entry points AI-only=${aiOnly.length}, DX-only=${dxOnly.length}, AI+DX=${aiAndDx.length}.`,
);

// Main domains are separate from legacy entry_points and DX subthemes.
for(const file of files){
 const {data}=parse(file); const id=file.replace(/^src\/content\//, "").replace(/\.md$/, "");
 const owner=primaryDomain({id,data});
 assert(["ai","dx","planning","system-design","cases","career","reference"].includes(owner),id);
 if(domainAssignments[id])assert(domainAssignments[id].reason.length>15,id+": classification rationale");
 if(data.public!==false && data.status!=="draft" && (data.lifecycle??"active")==="active" && owner==="ai")assert(["foundations/conditional-probability","foundations/temperature-design","foundations/hallucination-mechanisms","foundations/language-model-loss","foundations/attention-information-flow","foundations/test-time-compute-allocation","foundations/attention-efficiency","foundations/policy-gradient-learning","foundations/preference-learning-dpo","foundations/verifiable-reward-reasoning","foundations/compute-optimal-scaling","foundations/speculative-decoding","foundations/in-context-learning","foundations/mixture-of-experts","foundations/state-space-sequence-models","foundations/diffusion-language-models","foundations/mechanistic-interpretability","foundations/transformer-computational-limits","foundations/neural-symbolic-proof"].includes(id),id+": core AI scope requires body review");
}
console.log("Verified explicit primary domains for all manuscripts; legacy metadata does not determine ownership.");
