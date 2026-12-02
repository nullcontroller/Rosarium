import { load } from "cheerio";
import { referenceSymbols } from "../src/lib/reference-search.mjs";
import { referenceClassification } from "../src/lib/reference-categories.mjs";
export function referenceText($, element) {
  const copy = $(element).clone(); copy.find(".katex-mathml,script,style").remove(); copy.find("br").replaceWith(" ");
  return copy.text().replace(/\s+/g, " ").trim();
}
function extractRawItems(html, source) {
  const $ = load(html), body = $("main article[data-pagefind-body] .prose").first();
  if (!body.length) throw new Error(`Reference body missing: ${source.url}`);
  const items = []; let block, pendingAnchors = [], pendingContext = "", classification, structure;
  const meaningful = nodes => nodes.some(node => referenceText($, node) || $(node).is(".katex,img,svg") || $(node).find(".katex,img,svg").length);
  const anchorIds = nodes => nodes.flatMap(node => [$(node).attr("id"), ...$(node).find("[id]").map((_, e) => $(e).attr("id")).get()].filter(Boolean));
  function add(title, titleHtml, answer, anchor, aliases = [], extraNames = [], suffix = "とは？", metadata = block?.classification) {
    const content = load(`<div>${answer}</div>`); content("script,style,form,button,iframe").remove();
    const operators = [...answer.matchAll(/\\operatorname\{([^}]+)\}/g)].flatMap(match => [match[1], match[1].split("@")[0]]);
    const names = [...new Set([title, ...operators, ...(title.match(/[A-Za-z][A-Za-z0-9_-]*(?:[ \t]+[A-Za-z][A-Za-z0-9_-]*)*/g) ?? []), title.replace(/[A-Za-z].*$/, "").trim(), ...title.split(/[（()）・、,／;；]/).map(s => s.trim()), ...extraNames, ...(block?.extraNames ?? [])].filter(Boolean))];
    content('a[href^="#"]').each((_, el) => { const hash = content(el).attr("href"); content(el).attr("href", source.url + hash); });
    const text = referenceText(content, content("div").first());
    const formula = content("annotation").map((_, el) => content(el).text()).get().join(" ");
    items.push({ key: `${source.id}:${anchor}:${items.length}`, title, titleHtml, questionSuffix: suffix, names, text: `${title} ${text} ${formula}`, html: content("div").first().html(), beforeHtml: pendingContext, anchorIds: aliases, document: source.title, documentId: source.id, url: source.url + (anchor ? "#" + encodeURIComponent(anchor) : ""), ...metadata, structure: block?.structure });
    pendingContext = "";
  }
  function flush() {
    if (!block) return;
    let aliases = [...block.aliases], chunks = [], part = 0;
    function takeAliases() { const result = aliases; aliases = []; return result; }
    function prose() {
      if (!meaningful(chunks)) { aliases.push(...anchorIds(chunks)); chunks = []; return; }
      const suffix = block.level === 2 ? "で扱う範囲は？" : part ? "の補足は？" : "とは？";
      add(block.title, block.html, chunks.map(node => $.html(node)).join(""), block.anchor, takeAliases(), [], suffix);
      chunks = []; part++;
    }
    for (const node of block.nodes) {
      if (node.tagName !== "table") { chunks.push(node); continue; }
      prose();
      const headers = $(node).find("thead th").toArray();
      const tableId = $(node).attr("id"); if (tableId) aliases.push(tableId);
      $(node).find("tbody tr").each((_, row) => {
        const cells = $(row).children("td,th").toArray();
        if (cells.length < 2) throw new Error(`Reference table needs a definition column: ${source.id}`);
        const first = $(cells[0]);
        let metadata = block.classification;
        for (const node of first.contents().toArray()) {
          if (node.type !== "comment") continue;
          const override = referenceClassification(node.data);
          if (override) { metadata = override; $(node).remove(); }
        }
        const title = referenceText($, first);
        first.find("br").replaceWith(" ");
        const rowId = $(row).attr("id"); if (rowId) aliases.push(rowId);
        const symbols = first.find("annotation").map((_, el) => $(el).text()).get().flatMap(referenceSymbols);
        let answer = cells.length === 2 ? $(cells[1]).html() : `<dl>${cells.slice(1).map((cell, i) => `<dt>${$(headers[i + 1]).html() ?? "補足"}</dt><dd>${$(cell).html()}</dd>`).join("")}</dl>`;
        if (cells.length === 2 && $(cells[1]).attr("id")) aliases.push($(cells[1]).attr("id"));
        add(title, first.html(), answer, block.anchor, takeAliases(), symbols, "とは？", metadata);
        part++;
      });
      const caption = $(node).find("caption");
      if (caption.length) chunks.push(...caption.contents().toArray());
    }
    prose();
    if (aliases.length || !block.nodes.length) {
      pendingContext += aliases.map(id => `<span id="${id}"></span>`).join("");
    }
  }
  for (const node of body.contents().toArray()) {
    if (node.type === "comment") {
      const value = node.data.trim();
      if (value.startsWith("reference-aliases:")) {
        const aliases = JSON.parse(value.slice("reference-aliases:".length).trim());
        if (!block || !Array.isArray(aliases) || aliases.some(value => typeof value !== "string" || !value.trim())) throw new Error("Invalid Reference aliases");
        block.extraNames = [...(block.extraNames ?? []), ...aliases];
        continue;
      }
      if (value.startsWith("reference-structure:")) {
        const match = value.match(/^reference-structure:\s*(introduction|navigation|sources|references|note)\s*(?:;\s*into:\s*(.+))?$/);
        if (!match || (match[1] === "note" && !match[2])) throw new Error(`Invalid Reference structure: ${value}`);
        structure = { role: match[1], into: match[2] }; continue;
      }
      const metadata = referenceClassification(node.data);
      if (metadata) { flush(); block = undefined; classification = metadata; continue; }
    }
    if (node.type === "text" && !node.data.trim()) continue;
    if (/^h[2-4]$/.test(node.tagName ?? "")) {
      flush();
      block = { title: referenceText($, node), html: $(node).html(), anchor: $(node).attr("id") || "", aliases: [...pendingAnchors, $(node).attr("id")].filter(Boolean), level: Number(node.tagName.slice(1)), classification, structure, nodes: [] };
      structure = undefined;
      pendingAnchors = [];
    } else if (!referenceText($, node) && !$(node).find(".katex,img,svg").length && !$(node).is(".katex,img,svg")) {
      pendingAnchors.push(...anchorIds([node]));
    } else {
      if (!block) block = { title: source.title, html: source.title, anchor: "", aliases: [], level: 2, classification, nodes: [] };
      if (pendingAnchors.length) { block.aliases.push(...pendingAnchors); pendingAnchors = []; }
      block.nodes.push(node);
    }
  }
  flush();
  const tail = [...pendingAnchors.map(id => `<span id="${id}"></span>`), pendingContext].join("");
  if (tail && items.length) items.at(-1).html += tail;
  return items;
}

// Editorial roles live beside the source headings, never in a second term dictionary.
export function extractReferenceDocument(html, source) {
  const raw = extractRawItems(html, source), items = [], audit = [];
  let introduction = "", footer = "";
  const anchors = item => (item.anchorIds ?? []).map(id => `<span id="${id}"></span>`).join("");
  const pageContent = item => (item.beforeHtml || "") + anchors(item) + item.html;
  const removedNavigation = [];
  for (const item of raw) {
    const role = item.structure?.role;
    if (["introduction", "navigation", "sources", "references"].includes(role)) {
      const content = load(`<div>${pageContent(item)}</div>`);
      if (role === "navigation") {
        content("ul,ol").each((_, el) => { removedNavigation.push(content.html(el)); content(el).remove(); });
      }
      const markup = content("div").first().html();
      if (["introduction", "navigation"].includes(role)) introduction += markup;
      else footer += `<section><h2>${item.titleHtml}</h2>${markup}</section>`;
      audit.push({ key: item.key, title: item.title, action: role, reason: "資料全体の説明・案内・出典をFAQから分離" });
    } else {
      items.push(item);
    }
  }
  for (const item of [...items]) {
    if (item.questionSuffix !== "の補足は？") continue;
    const into = item.structure?.into;
    if (!into) throw new Error(`Reference supplement needs an editorial target: ${item.key}`);
    if (into === "introduction") introduction += pageContent(item);
    else {
      const target = items.find(candidate => candidate !== item && candidate.title === into && candidate.questionSuffix !== "の補足は？");
      if (!target) throw new Error(`Reference supplement target missing: ${into}`);
      target.html += pageContent(item);
      target.text += " " + item.text;
      target.names = [...new Set([...target.names, ...item.names.filter(name => name !== item.title)])];
    }
    items.splice(items.indexOf(item), 1);
    audit.push({ key: item.key, title: item.title, action: "merged", into, reason: "成立条件・補足・出典を関連する回答に統合" });
  }
  for (const item of items) {
    delete item.structure;
    audit.push({ key: item.key, title: item.title, action: "definition", category: item.category, reason: "用語・概念・数式・指標・状態の定義" });
  }
  return { items, introduction, footer, removedNavigation, audit };
}

export const extractReferenceItems = (html, source) => extractReferenceDocument(html, source).items;
