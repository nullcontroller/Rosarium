import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { load } from "cheerio";
import { referenceSymbols } from "../src/lib/reference-search.mjs";
function text($, element) {
  const copy = $(element).clone();
  copy.find(".katex-mathml,script,style").remove();
  copy.find("br").replaceWith(" ");
  return copy.text().replace(/\s+/g, " ").trim();
}
export function extractReferenceItems(html, source) {
  const $ = load(html), body = $("main article[data-pagefind-body] .prose").first();
  if (!body.length) throw new Error(`Reference body missing: ${source.url}`);
  const items = []; let section, chunks = [];
  function add(title, html, anchor, extraNames = [], titleHtml = null) {
    const content = load(`<div>${html}</div>`);
    content("script,style,form,button,iframe").remove();
    const meaningful = content("div").first().clone(); meaningful.find("a").remove();
    if (!text(content, meaningful) && !meaningful.find(".katex,img,svg").length) return;
    const explanation = text(content, content("div").first());
    if (!explanation && !content(".katex,img,svg").length) return;
    const operators = [...(html.matchAll(/\\operatorname\{([^}]+)\}/g))].flatMap(match => [match[1], match[1].split("@")[0]]);
    const names = [...new Set([title, ...operators, ...(title.match(/[A-Za-z][A-Za-z0-9_-]*(?:[ \t]+[A-Za-z][A-Za-z0-9_-]*)*/g) ?? []), title.replace(/[A-Za-z].*$/, "").trim(), ...title.split(/[（()）・、,／;；]/).map(s => s.trim()).filter(Boolean), ...extraNames])];
    const formula = content("annotation").map((_, el) => content(el).text()).get().join(" ");
    items.push({ key: `${source.id}:${anchor}:${items.length}`, title, titleHtml, names: names.filter(Boolean), text: `${title} ${explanation} ${formula}`, html: content("div").first().html(), document: source.title, url: source.url + (anchor ? "#" + encodeURIComponent(anchor) : "") });
  }
  function flush() {
    if (!section) return;
    const fragment = load(`<div>${chunks.join("")}</div>`), container = fragment("div").first();
    container.find("table").each((_, table) => {
      const headers = fragment(table).find("thead th").toArray();
      fragment(table).find("tbody tr").each((_, row) => {
        const cells = fragment(row).children("td,th").toArray();
        if (cells.length < 2) return;
        const first = fragment(cells[0]);
        const title = text(fragment, first);
        const symbols = first.find("annotation").map((_, el) => fragment(el).text()).get().flatMap(referenceSymbols);
        const definition = cells.length === 2 ? fragment(cells[1]).html()
          : `<table><thead><tr>${headers.slice(1).map(h => fragment.html(h)).join("")}</tr></thead><tbody><tr>${cells.slice(1).map(c => fragment.html(c)).join("")}</tr></tbody></table>`;
        add(title, definition, section.anchor, symbols, first.html());
      });
      fragment(table).remove();
    });
    add(section.title, container.html(), section.anchor, [], section.html);
  }
  for (const node of body.children().toArray()) {
    if (/^h[2-4]$/.test(node.tagName)) {
      flush(); chunks = [];
      section = /^h[34]$/.test(node.tagName) ? { title: text($, node), html: $(node).html(), anchor: $(node).attr("id") || "" } : undefined;
    } else if (section) chunks.push($.html(node));
  }
  flush();
  return items;
}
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
      items.push(...extractReferenceItems(await fs.readFile(file, "utf8"), source));
    }
    const json = JSON.stringify({ schemaVersion: 1, sources, items });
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
