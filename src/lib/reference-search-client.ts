import { renderReferenceFaq, referenceFaqPrefix } from "./reference-faq.mjs";
import { normalizeReference, selectReferenceItems } from "./reference-search.mjs";
import { suggestReference, normalizeSuggestion } from "./reference-suggestions.mjs";
import { prefixIdentifiers, fitReferenceMath } from "./reference-panel.mjs";
import { referenceCategories } from "./reference-categories.mjs";
type Item = { key: string; title: string; titleHtml?: string; names: string[]; text: string; html: string; document: string; documentId: string; url: string; anchorIds?: string[]; questionSuffix?: string; beforeHtml?: string; category: string; tags: string[] };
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
  const category = root.querySelector<HTMLSelectElement>("[data-reference-category]")!;
  for (const entry of referenceCategories) category.append(new Option(entry.label, entry.id));
  const status = root.querySelector<HTMLElement>("[data-reference-search-status]")!;
  const suggestions = root.querySelector<HTMLUListElement>("[role=listbox]")!;
  let choices: { item: Item; label: string; correction: boolean }[] = [];
  let active = -1, composing = false, assist = false;
  function closeSuggestions() {
    suggestions.hidden = true; active = -1;
    input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant");
  }
  function selectSuggestion(index: number) {
    const choice = choices[index]; if (!choice) return;
    input.value = choice.item.title; assist = false; closeSuggestions();
    void update(); input.focus({ preventScroll: true });
  }
  function showSuggestions(items: Item[], query: string) {
    choices = assist && !composing ? suggestReference(items, query) : [];
    suggestions.replaceChildren(); closeSuggestions();
    choices.forEach((choice, index) => {
      const option = document.createElement("li"); option.id = `${suggestions.id}-${index}`;
      option.setAttribute("role", "option"); option.setAttribute("aria-selected", "false");
      option.textContent = `${choice.correction ? "もしかして：" : ""}${choice.item.title}${!normalizeSuggestion(choice.item.title).includes(normalizeSuggestion(choice.label)) ? `（${choice.label}）` : ""}`;
      option.addEventListener("pointerdown", event => event.preventDefault());
      option.addEventListener("click", () => selectSuggestion(index)); suggestions.append(option);
    });
    if (choices.length) { suggestions.hidden = false; input.setAttribute("aria-expanded", "true"); }
  }
  const results = document.getElementById(root.dataset.referenceResults!)!;
  const showAll = root.dataset.referenceAll === "true";
  const browse = document.getElementById(root.dataset.referenceBrowse ?? "");
  const observer = new ResizeObserver(() => { if (!results.hidden) fitReferenceMath(results); });
  observer.observe(results);
  if (browse) { new ResizeObserver(() => fitReferenceMath(browse)).observe(browse); document.fonts.ready.then(() => fitReferenceMath(browse)); }
  document.fonts.ready.then(() => { if (!results.hidden) fitReferenceMath(results); });
  let ready = false;
  let browseCategory = "all", browsingScroll = 0, searching = false;
  let generation = 0;
  async function update() {
    const current = ++generation, query = input.value.trim();
    const scroll = results.closest<HTMLElement>(".reference-panel-scroll");
    if (query && !searching) browsingScroll = scroll ? scroll.scrollTop : window.scrollY;
    const restoreScroll = !query && searching;
    searching = !!query;
    // Show the actual global search scope, retaining the prior browse choice.
    category.value = query ? "all" : browseCategory;
    category.disabled = !!query;
    closeSuggestions();
    clear.disabled = !input.value;
    const filteredBrowse = browseCategory !== "all";
    results.hidden = !query && !showAll && !filteredBrowse;
    if (browse) browse.toggleAttribute("data-reference-browse-hidden", !!query || filteredBrowse || (showAll && ready));
    if (!query && showAll && root.closest<HTMLElement>("#reference-panel")?.hidden) { status.textContent = ""; return; }
    if (!query && !showAll && !filteredBrowse) {
      results.replaceChildren(); status.textContent = "";
      if (restoreScroll) requestAnimationFrame(() => window.scrollTo({ top: browsingScroll, behavior: "instant" }));
      return;
    }
    status.textContent = query ? "検索しています。" : "用語・数式集を読み込んでいます。";
    try {
      const items = await loadIndex(); if (current !== generation) return;
      showSuggestions(items, query);
      ready = true;
      if (showAll && browse) browse.setAttribute("data-reference-browse-hidden", "");
      const selected = selectReferenceItems(items, query, browseCategory);
      results.innerHTML = renderReferenceFaq(selected, { headingLevel: root.closest("#reference-panel") ? 3 : 2, groupCategories: !query && !filteredBrowse, categoryLabels: !!query, sourceLinks: !!query, anchors: true });
      for (const item of results.querySelectorAll<HTMLElement>(".reference-faq-item")) prefixIdentifiers(item, referenceFaqPrefix(root.dataset.referenceResults!, item.dataset.referenceDocumentId!));
      if (query) highlight(results, query);
      for (const link of results.querySelectorAll<HTMLAnchorElement>("a[href]")) link.addEventListener("click", event => {
        const target = new URL(link.href);
        if (target.pathname !== location.pathname || target.origin !== location.origin || !target.hash || showAll) return;
        event.preventDefault(); input.value = ""; browseCategory = "all"; searching = false;
        void update().then(() => { location.hash = target.hash; document.getElementById(decodeURIComponent(target.hash.slice(1)))?.scrollIntoView(); });
      });
      status.textContent = query ? (selected.length ? `${selected.length}件の項目` : "該当する項目はありません。") : "";
      fitReferenceMath(results);
      if (scroll && query) scroll.scrollTop = 0;
      if (restoreScroll) requestAnimationFrame(() => {
        if (current !== generation) return;
        if (scroll) scroll.scrollTop = browsingScroll;
        else window.scrollTo({ top: browsingScroll, behavior: "instant" });
      });
      root.dispatchEvent(new CustomEvent("reference-results-updated", { bubbles: true }));
    } catch { if (current === generation) { results.replaceChildren(); status.textContent = "検索データを取得できません。接続後にもう一度お試しください。"; } }
  }
  root.addEventListener("reference-reveal", event => {
    const target = (event as CustomEvent<URL>).detail;
    input.value = ""; browseCategory = "all"; searching = false;
    void update().then(() => {
      const hash = decodeURIComponent(target.hash.slice(1));
      const element = hash ? results.querySelector<HTMLElement>(`#${CSS.escape(referenceFaqPrefix(root.dataset.referenceResults!, target.pathname.replace(/^\/|\/$/g, "")) + hash)}`) : results.querySelector<HTMLElement>(`[data-reference-result^="${target.pathname.replace(/^\/|\/$/g, "")}:"]`);
      const scroll = results.closest<HTMLElement>(".reference-panel-scroll");
      if (element && scroll) scroll.scrollTop += element.getBoundingClientRect().top - scroll.getBoundingClientRect().top;
    });
  });
  input.addEventListener("compositionstart", () => { composing = true; generation++; closeSuggestions(); });
  input.addEventListener("compositionend", () => { composing = false; assist = true; void update(); });
  input.addEventListener("input", event => { if (composing || (event as InputEvent).isComposing) return; assist = true; void update(); });
  root.addEventListener("focusout", () => { setTimeout(() => { if (!root.contains(document.activeElement)) { assist = false; closeSuggestions(); } }, 0); });
  input.addEventListener("focus", () => { void loadIndex().catch(() => {}); });
  category.addEventListener("change", () => { browseCategory = category.value; void update(); });
  clear.addEventListener("click", () => { input.value = ""; void update(); input.focus({ preventScroll: true }); });
  input.addEventListener("keydown", event => {
    if (composing || event.isComposing) return;
    if (event.key === "Escape" && !suggestions.hidden) { event.preventDefault(); event.stopPropagation(); assist = false; closeSuggestions(); return; }
    if (!suggestions.hidden && ["ArrowDown", "ArrowUp"].includes(event.key)) {
      event.preventDefault(); active = active < 0 ? (event.key === "ArrowDown" ? 0 : choices.length - 1) : (active + (event.key === "ArrowDown" ? 1 : -1) + choices.length) % choices.length;
      [...suggestions.children].forEach((option, i) => option.setAttribute("aria-selected", String(i === active)));
      suggestions.children[active].scrollIntoView({ block: "nearest" });
      input.setAttribute("aria-activedescendant", suggestions.children[active].id); return;
    }
    if (event.key === "Enter" && !suggestions.hidden && active >= 0) { event.preventDefault(); selectSuggestion(active); return; }
    if (event.key === "Escape" && input.value) { event.preventDefault(); event.stopPropagation(); input.value = ""; assist = false; void update(); }
  });
  void update();
}
