import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { load } from "cheerio";
export { extractReferenceItems } from "./reference-faq-extract.mjs";
import { extractReferenceItems, referenceText } from "./reference-faq-extract.mjs";
import { renderReferenceFaq } from "../src/lib/reference-faq.mjs";
import { referenceCategoryCounts } from "../src/lib/reference-categories.mjs";
export function referenceSearchBuild() {
  return { name: "rosarium-reference-search", hooks: { "astro:build:done": async ({ dir }) => {
    const root = fileURLToPath(dir), pages = [];
    async function walk(folder) { for (const entry of await fs.readdir(folder, { withFileTypes: true })) {
      const file = path.join(folder, entry.name);
      if (entry.isDirectory()) await walk(file); else if (file.endsWith(".html")) pages.push(file);
    } }
    await walk(root); let sources;
    for (const file of pages) {
      const match = (await fs.readFile(file, "utf8")).match(/data-reference-sources="([^"]+)"/);
      if (match) { sources = JSON.parse(load(`<div ${match[0]}></div>`)("div").attr("data-reference-sources")); break; }
    }
    if (!sources?.length) throw new Error("Public Reference search sources missing");
    const items = [];
    for (const source of sources) {
      const file = path.resolve(root, source.url.replace(/^\//, ""), "index.html");
      if (!file.startsWith(path.resolve(root) + path.sep)) throw new Error("Invalid Reference path");
      const html = await fs.readFile(file, "utf8");
      const entries = extractReferenceItems(html, source);
      items.push(...entries);
      const $ = load(html), body = $("main article[data-pagefind-body] .prose").first();
      const originalIds = body.find("[id]").map((_, el) => $(el).attr("id")).get();
      const formulas = body.find("annotation").map((_, el) => $(el).text()).get().sort();
      const resolveLink = href => new URL(href, "https://reference.invalid" + source.url).href;
      const originalLinks = [...new Set(body.find("a[href]").map((_, el) => resolveLink($(el).attr("href"))).get())];
      const facts = body.find("p,li,td,caption").map((_, el) => referenceText($, el)).get().filter(Boolean);
      body.html(renderReferenceFaq(entries, { headingLevel: 2, sourceLinks: false, anchors: true }));
      assert.equal(body.find("table,details").length, 0, `${source.id}: FAQ must not contain tables or disclosures`);
      const ids = body.find("[id]").map((_, el) => $(el).attr("id")).get();
      assert.equal(new Set(ids).size, ids.length, `${source.id}: duplicate FAQ anchors`);
      for (const id of originalIds) assert.ok(ids.includes(id), `${source.id}: missing anchor ${id}`);
      assert.deepEqual(body.find("annotation").map((_, el) => $(el).text()).get().sort(), formulas, `${source.id}: changed mathematics`);
      const links = new Set(body.find("a[href]").map((_, el) => resolveLink($(el).attr("href"))).get());
      for (const href of originalLinks) assert.ok(links.has(href), `${source.id}: lost citation or reference ${href}`);
      const visible = referenceText($, body);
      for (const fact of facts) assert.ok(visible.includes(fact), `${source.id}: lost definition or condition ${fact.slice(0, 80)}`);
      source.protection = { anchors: originalIds, formulaCount: formulas.length, factUnitsChecked: facts.length, referenceLinksChecked: originalLinks.length, informationPreserved: true };
      await fs.writeFile(file, $.html());
    }
    const categories = referenceCategoryCounts(items);
    const json = JSON.stringify({ schemaVersion: 1, sources, categories, items });
    const hash = createHash("sha256").update(json).digest("hex").slice(0, 16);
    const url = `/_astro/reference-search.${hash}.json.gz`;
    await fs.mkdir(path.join(root, "_astro"), { recursive: true });
    await fs.writeFile(path.join(root, url.slice(1)), gzipSync(json, { level: 9 }));
    for (const file of pages) {
      const html = await fs.readFile(file, "utf8");
      if (!html.includes("data-reference-search")) continue;
      await fs.writeFile(file, html.replace(/ data-reference-sources="[^"]*"/g, "").replace("</head>", `<meta name="reference-search-index" content="${url}"></head>`));
    }
    console.log(`Reference search: ${sources.length} public documents, ${items.length} items, ${Buffer.byteLength(json)} decoded bytes; ${gzipSync(json, { level: 9 }).length} transfer bytes; ${url}`);
  } } };
}
