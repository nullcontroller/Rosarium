import { load } from "cheerio";
import { referenceSymbols } from "../src/lib/reference-search.mjs";
import { referenceClassification } from "../src/lib/reference-categories.mjs";
export function referenceText($, element) {
  const copy = $(element).clone(); copy.find(".katex-mathml,script,style").remove(); copy.find("br").replaceWith(" ");
  return copy.text().replace(/\s+/g, " ").trim();
}
export function extractReferenceItems(html, source) {
  const $ = load(html), body = $("main article[data-pagefind-body] .prose").first();
  if (!body.length) throw new Error(`Reference body missing: ${source.url}`);
  const items = []; let block, pendingAnchors = [], pendingContext = "", classification;
  const meaningful = nodes => nodes.some(node => referenceText($, node) || $(node).is(".katex,img,svg") || $(node).find(".katex,img,svg").length);
  const anchorIds = nodes => nodes.flatMap(node => [$(node).attr("id"), ...$(node).find("[id]").map((_, e) => $(e).attr("id")).get()].filter(Boolean));
  function add(title, titleHtml, answer, anchor, aliases = [], extraNames = [], suffix = "とは？", metadata = block?.classification) {
    const content = load(`<div>${answer}</div>`); content("script,style,form,button,iframe").remove();
    const operators = [...answer.matchAll(/\\operatorname\{([^}]+)\}/g)].flatMap(match => [match[1], match[1].split("@")[0]]);
    const names = [...new Set([title, ...operators, ...(title.match(/[A-Za-z][A-Za-z0-9_-]*(?:[ \t]+[A-Za-z][A-Za-z0-9_-]*)*/g) ?? []), title.replace(/[A-Za-z].*$/, "").trim(), ...title.split(/[（()）・、,／;；]/).map(s => s.trim()), ...extraNames].filter(Boolean))];
    content('a[href^="#"]').each((_, el) => { const hash = content(el).attr("href"); content(el).attr("href", source.url + hash); });
    const text = referenceText(content, content("div").first());
    const formula = content("annotation").map((_, el) => content(el).text()).get().join(" ");
    items.push({ key: `${source.id}:${anchor}:${items.length}`, title, titleHtml, questionSuffix: suffix, names, text: `${title} ${text} ${formula}`, html: content("div").first().html(), beforeHtml: pendingContext, anchorIds: aliases, document: source.title, documentId: source.id, url: source.url + (anchor ? "#" + encodeURIComponent(anchor) : ""), ...metadata });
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
      if (!block.nodes.length && block.level > 2) pendingContext += `<p class="reference-faq-context">${block.html}</p>`;
    }
  }
  for (const node of body.contents().toArray()) {
    if (node.type === "comment") {
      const metadata = referenceClassification(node.data);
      if (metadata) { flush(); block = undefined; classification = metadata; continue; }
    }
    if (node.type === "text" && !node.data.trim()) continue;
    if (/^h[2-4]$/.test(node.tagName ?? "")) {
      flush();
      block = { title: referenceText($, node), html: $(node).html(), anchor: $(node).attr("id") || "", aliases: [...pendingAnchors, $(node).attr("id")].filter(Boolean), level: Number(node.tagName.slice(1)), classification, nodes: [] };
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
