import { normalizeReference, searchReference } from "./reference-search.mjs";
import { prefixIdentifiers, fitReferenceMath } from "./reference-panel.mjs";
type Item = { key: string; title: string; titleHtml?: string; names: string[]; text: string; html: string; document: string; url: string };
let pending: Promise<Item[]> | undefined;
function loadIndex() {
  if (!pending) pending = (async () => {
    const url = document.querySelector<HTMLMetaElement>('meta[name="reference-search-index"]')?.content;
    if (!url) throw new Error("Reference index missing");
    const response = await fetch(url);
    if (!response.ok) throw new Error("Reference unavailable");
    const bytes = await response.arrayBuffer();
    const signature = new Uint8Array(bytes, 0, Math.min(2, bytes.byteLength));
    const decoded = signature[0] === 0x1f && signature[1] === 0x8b
      ? await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).text()
      : new TextDecoder().decode(bytes);
    const data = JSON.parse(decoded);
    if (data.schemaVersion !== 1 || !Array.isArray(data.items)) throw new Error("Reference format invalid");
    return data.items as Item[];
  })().catch(error => { pending = undefined; throw error; });
  return pending;
}
function highlight(root: HTMLElement, query: string) {
  const terms = query.normalize("NFKC").toLowerCase().split(/\s+/).filter(Boolean);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    if (!node.parentElement?.closest(".katex,svg,script,style")) nodes.push(node);
  }
  for (const node of nodes) {
    const original = node.data, offsets: number[] = []; let folded = "";
    let position = 0;
    for (const char of original) { const part = char.normalize("NFKC").toLowerCase(); folded += part; for (let i = 0; i < part.length; i++) offsets.push(position); position += char.length; }
    const ranges: [number, number][] = [];
    for (const term of terms) { let at = folded.indexOf(term); while (at >= 0) { const last = offsets[at + term.length - 1]; ranges.push([offsets[at], last + (original.codePointAt(last)! > 0xffff ? 2 : 1)]); at = folded.indexOf(term, at + term.length); } }
    ranges.sort((a, b) => a[0] - b[0]); const merged: [number, number][] = [];
    for (const range of ranges) { const previous = merged.at(-1); if (previous && range[0] <= previous[1]) previous[1] = Math.max(previous[1], range[1]); else merged.push(range); }
    if (!merged.length) continue;
    const fragment = document.createDocumentFragment(); let from = 0;
    for (const [start, end] of merged) { fragment.append(original.slice(from, start)); const mark = document.createElement("mark"); mark.textContent = original.slice(start, end); fragment.append(mark); from = end; }
    fragment.append(original.slice(from)); node.replaceWith(fragment);
  }
  root.querySelectorAll<HTMLElement>(".katex").forEach(math => { if (terms.some(term => normalizeReference(math.querySelector("annotation")?.textContent ?? math.textContent).includes(normalizeReference(term)))) math.classList.add("reference-search-math-match"); });
}
export function initializeReferenceSearch(root: HTMLElement) {
  const input = root.querySelector<HTMLInputElement>("input")!;
  const clear = root.querySelector<HTMLButtonElement>("[data-reference-clear]")!;
  const status = root.querySelector<HTMLElement>("[data-reference-search-status]")!;
  const results = document.getElementById(root.dataset.referenceResults!)!;
  const browse = document.getElementById(root.dataset.referenceBrowse ?? "");
  const observer = new ResizeObserver(() => { if (!results.hidden) fitReferenceMath(results); });
  observer.observe(results);
  document.fonts.ready.then(() => { if (!results.hidden) fitReferenceMath(results); });
  let generation = 0;
  async function update() {
    const current = ++generation, query = input.value.trim();
    clear.disabled = !input.value;
    results.hidden = !query;
    if (browse) browse.toggleAttribute("data-reference-browse-hidden", !!query);
    if (!query) { results.replaceChildren(); status.textContent = ""; return; }
    status.textContent = "検索しています。";
    try {
      const items = await loadIndex(); if (current !== generation) return;
      const matches = searchReference(items, query);
      const fragment = document.createDocumentFragment();
      matches.forEach(({ item, rank }: { item: Item; rank: number }, index: number) => {
        const result = document.createElement("section"); result.className = "reference-search-result";
        result.dataset.referenceResult = item.key;
        const heading = document.createElement("h3");
        if (item.titleHtml) heading.innerHTML = item.titleHtml; else heading.textContent = item.title;
        prefixIdentifiers(heading, `${root.dataset.referenceResults}-${index}-heading-`);
        const definition = document.createElement("div"); definition.className = "reference-search-definition";
        // Only build-generated same-site Reference HTML is inserted; the query is always text.
        definition.innerHTML = item.html;
        prefixIdentifiers(definition, `${root.dataset.referenceResults}-${index}-`);
        const source = document.createElement("p"); source.className = "reference-search-source";
        const link = document.createElement("a"); link.textContent = item.document; link.href = item.url; link.dataset.referencePage = "";
        link.addEventListener("click", event => {
          const target = new URL(link.href);
          if (target.pathname !== location.pathname || target.origin !== location.origin || !target.hash) return;
          event.preventDefault(); input.value = "";
          void update().then(() => { location.hash = target.hash; document.getElementById(decodeURIComponent(target.hash.slice(1)))?.scrollIntoView(); });
        });
        source.append(link); result.append(heading, definition, source); highlight(result, query);
        if (rank < 3 && !heading.querySelector("mark,.katex,svg,img")) { const mark = document.createElement("mark"); mark.textContent = heading.textContent; heading.replaceChildren(mark); }
        fragment.append(result);
      });
      results.replaceChildren(fragment); status.textContent = matches.length ? `${matches.length}件の項目` : "該当する項目はありません。";
      fitReferenceMath(results);
      const scroll = results.closest<HTMLElement>(".reference-panel-scroll");
      if (scroll) scroll.scrollTop = 0;
      root.dispatchEvent(new CustomEvent("reference-results-updated", { bubbles: true }));
    } catch { if (current === generation) { results.replaceChildren(); status.textContent = "検索データを取得できません。接続後にもう一度お試しください。"; } }
  }
  input.addEventListener("input", update);
  input.addEventListener("focus", () => { void loadIndex().catch(() => {}); });
  clear.addEventListener("click", () => { input.value = ""; void update(); input.focus({ preventScroll: true }); });
  input.addEventListener("keydown", event => { if (event.key === "Escape" && input.value) { event.preventDefault(); event.stopPropagation(); input.value = ""; void update(); } });
  void update();
}
