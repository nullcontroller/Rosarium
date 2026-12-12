import { load } from "cheerio";

/** @typedef {{depth: number, slug: string, text: string}} Heading */

/**
 * Extract reading navigation from the rendered body, never from a route name.
 * Existing ids and curated index targets remain authoritative.
 * @param {string} html
 * @param {{headings?: Heading[], mode?: "auto" | "never" | "always", includeEntries?: boolean}} options
 */
export function pageContents(html, { headings = [], mode = "auto", includeEntries = false } = {}) {
  const $ = load(html, {}, false);
  const excluded = "nav, aside, [hidden], [aria-hidden='true'], [data-toc-exclude]";
  const nodes = $(includeEntries ? "h2,h3,[data-toc-entry]" : "h2,h3").filter((_, node) => !$(node).closest(excluded).length);
  const majorCount = nodes.filter("h2").length;
  if (mode === "never") return { html, headings: [], majorCount, entryCount: 0, reason: "explicit-exclusion" };

  const readingText = $.root().clone();
  readingText.find("script,style,nav,aside,[hidden],[aria-hidden='true']").remove();
  const longSections = nodes.filter("h3").length >= 2 && readingText.text().replace(/\s/g, "").length >= 1000;
  const used = new Set($("[id]").map((_, node) => $(node).attr("id")).get());
  const uniqueId = (base) => {
    let id = base;
    let suffix = 2;
    while (used.has(id)) id = `${base}-${suffix++}`;
    used.add(id);
    return id;
  };
  /** @type {Heading[]} */
  const extracted = [];
  const entryIds = new Set();
  const curatedTargets = headings.filter(h => h.depth >= 2 && h.depth <= 3).map(h => ({heading: h, target: $("[id]").filter((_, node) => $(node).attr("id") === h.slug).first()})).filter(item => item.target.length);
  nodes.each((_, node) => {
    const heading = $(node);
    const copy = heading.clone();
    copy.find("small,[hidden],[aria-hidden='true']").remove();
    const text = (heading.attr("data-toc-label") ?? copy.text()).replace(/\s+/g, " ").trim();
    if (!text) return;
    const entry = heading.closest("[data-content-id],[data-history-id],[data-growth-entry]");
    const entryId = entry.attr("data-content-id") ?? entry.attr("data-history-id") ?? entry.find("time").first().attr("datetime");
    if (entryId) entryIds.add(entryId);
    const preferred = includeEntries ? curatedTargets.find(item => item.target.get(0) === node || item.target.find("h2,h3,[data-toc-entry]").first().get(0) === node)?.heading : undefined;
    let slug = preferred?.slug ?? heading.attr("id");
    if (!slug) {
      const labelSlug = text.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/^-+|-+$/g, "");
      slug = uniqueId(entryId ? `toc-entry-${entryId}` : `toc-${labelSlug || "section"}`);
      heading.attr("id", slug);
    }
    heading.attr("data-toc-target", "");
    const parentSection = heading.parents("section").first();
    const hasParentHeading = entry.length && parentSection.find("h2").first().get(0) !== node && parentSection.find("h2").length > 0;
    const depth = hasParentHeading ? 3 : node.tagName === "h2" || majorCount === 0 ? 2 : 3;
    if (!includeEntries || !headings.length || preferred || entryId) extracted.push({ depth: preferred?.depth ?? depth, slug, text });
  });

  // Existing metadata-generated index links may point at a card wrapper or h1.
  const ids = new Set($("[id]").map((_, node) => $(node).attr("id")).get());
  const curated = headings.filter((heading) => heading.depth >= 2 && heading.depth <= 3 && ids.has(heading.slug));
  const candidates = includeEntries ? extracted : curated.length ? curated : extracted;
  const useful = mode === "always" || (includeEntries && entryIds.size > 0) || majorCount >= 2 || entryIds.size >= 2 || longSections;
  const selected = useful ? candidates.map((heading) => ({ ...heading, depth: majorCount === 0 ? 2 : heading.depth })) : [];
  for (const heading of selected) $("[id]").filter((_, node) => $(node).attr("id") === heading.slug).attr("data-toc-target", "");
  // H3-only imported articles already use top-level TOC entries; match the HTML hierarchy.
  if (majorCount === 0 && nodes.length) {
    $("h3,h4,h5,h6").filter((_, node) => !$(node).closest(excluded).length)
      .each((_, node) => { node.name = "h" + (Number(node.tagName.slice(1)) - 1); });
  }
  return {
    html: $.html(), headings: selected, majorCount, entryCount: entryIds.size,
    reason: selected.length ? (mode === "always" ? "explicit-index" : majorCount >= 2 ? "multiple-h2" : entryIds.size >= 2 ? "multiple-list-entries" : "long-page-sections") : "short-page",
  };
}

/** Place shared reading controls after the title; metadata occupies one prelude. */
export function pageOpening(html, headings = [], bookNavigation, { expanded = false, mobileDepth = 3, caseOverview = false, dateHtml = "" } = {}) {
  const $ = load(html, {}, false);
  const breadcrumb = $(".breadcrumb").first();
  const breadcrumbHtml = breadcrumb.length ? $.html(breadcrumb) : "";
  breadcrumb.remove();
  const controls = [];
  if (!caseOverview && bookNavigation?.items.length && (bookNavigation.isCover || bookNavigation.tocLabel)) {
    const detail = $('<section class="information-panel" data-book-contents><h2></h2><ol></ol></section>');
    detail.find('h2').text(bookNavigation.tocLabel ?? ('全' + bookNavigation.chapterCount + '章の構成'));
    for (const item of bookNavigation.items.filter(item => !bookNavigation.isCover || !item.current)) {
      const li = $('<li></li>').toggleClass('current', !!item.current);
      const link = $('<a></a>').attr('href', item.href).text(item.title);
      if (item.current) link.attr('aria-current', 'page');
      li.append(link); detail.find('ol').append(li);
    }
    controls.push(detail);
  }
  const mobileHeadings = headings.filter(heading => heading.depth <= mobileDepth && heading.text.trim() && $("[id]").toArray().some(node => $(node).attr("id") === heading.slug));
  if (!caseOverview && mobileHeadings.length) {
    const detail = $('<details class="book-toc-mobile" data-page-heading-toc><summary></summary><ol></ol></details>');
    detail.attr("data-page-toc-depth", String(mobileDepth));
    detail.find('summary').text(`目次（${mobileHeadings.length}項目）`);
    if (expanded) detail.attr("open", "");
    for (const heading of mobileHeadings) detail.find('ol').append($('<li></li>').toggleClass('sub', heading.depth === 3).append($('<a></a>').attr('href', '#' + heading.slug).text(heading.text)));
    controls.push(detail);
  }
  const introduction = $('[data-book-introduction]').first();
  if (introduction.length) {
    const metadata = $('<div class="book-introduction-metadata"></div>');
    $('.document-header > .meta:not([data-article-dates]), .document-header > .tags, .document-header > .content-purpose, .series-position-inline').appendTo(metadata);
    introduction.after(metadata);
  }
  const opening = introduction.length ? introduction : $('.page-heading,.document-header,.hero,.document-title-row').first();
  if (caseOverview) {
    const chapters = bookNavigation?.items.filter(item => !item.current) ?? [];
    const existing = $('h2').filter((_, node) => /^全\d+章の構成$/.test($(node).text().trim())).first();
    const frame = $('<section class="information-panel" data-case-contents><h2></h2><ol></ol></section>');
    if (chapters.length) frame.attr('data-case-contents','chapters');
    const title = frame.find('h2').text(chapters.length ? `全${chapters.length}章の構成` : '事例の構成');
    if (existing.attr('id')) title.attr('id', existing.attr('id'));
    const items = chapters.length ? chapters : mobileHeadings.filter(heading => heading.depth === 2 && heading.slug !== title.attr('id')).map(heading => ({title:heading.text, href:'#' + heading.slug}));
    for (const item of items) frame.find('ol').append($('<li></li>').append($('<a></a>').attr('href',item.href).text(item.title)));
    // Replace only the existing chapter index in rendered HTML; source prose and old anchors stay intact.
    if (existing.length) { existing.next('ol').remove(); existing.replaceWith(frame); }
    else {
      const abstract = $('h2').filter((_, node) => /^(要旨|概要|事例の概要|開発概要)$/.test($(node).text().trim())).first();
      if (abstract.length) {
        const nextSection = abstract.nextAll('h2').first();
        if (nextSection.length) nextSection.before(frame); else abstract.parent().append(frame);
      } else if ($('.document-header,.page-heading,.hero,.document-title-row').length) $('.document-header,.page-heading,.hero,.document-title-row').first().after(frame);
      else $('h1').first().after(frame);
    }
  }
  const controlsOpening = $('.page-heading,.document-header,.hero,.document-title-row').first();
  if (controlsOpening.length) controlsOpening.after(...controls);
  else if (opening.length) opening.after(...controls);
  else if (controls.length) $('h1').first().after(...controls);
  // Opt in only at portfolio entrances. Wrap already-rendered semantic groups,
  // preserving heading ids, interactive controls, order and the existing TOC.
  $('[data-section-panels]').each((_, node) => {
    const host = $(node);
    const sections = host.children('h2').toArray();
    for (const headingNode of host.attr('data-section-panels') === 'all' ? sections : sections.slice(0, 2)) {
      const heading = $(headingNode);
      const siblings = [];
      for (let next = headingNode.nextSibling; next && !(next.type === 'tag' && (next.name === 'h2' || next.attribs?.['data-case-contents'] !== undefined)); next = next.nextSibling) siblings.push(next);
      const following = $(siblings);
      if (!following.length || following.is('.career-case-grid') || following.find('.career-case-grid').length) continue;
      const panel = $('<section class="information-panel"></section>');
      if (heading.attr('id')) panel.attr('aria-labelledby', heading.attr('id'));
      panel.insertBefore(heading).append(heading, following);
    }
    host.removeAttr('data-section-panels');
  });
  const header = $('.page-heading,.document-header,.hero').first();
  if (header.length) {
    const title = header.find('.document-title-row,.page-title-with-status').first();
    const titleBlock = title.length ? title : header.find('h1').first();
    const dates = header.find('[data-article-dates],.site-last-updated').first();
    const visibleDates = dates.length ? dates : $(dateHtml);
    const overview = header.find('.lead').removeAttr('hidden');
    titleBlock.remove(); visibleDates.remove(); overview.remove();
    const icon = header.children('.icon').first();
    if (icon.length && !titleBlock.is('h1')) titleBlock.prepend(icon);
    const attributes = header.children('.eyebrow,.meta').remove();
    header.find('div').filter((_,el)=>!$(el).text().trim()&&!$(el).children().length).remove();
    const remaining = header.contents().remove();
    header.addClass('page-opening').attr('data-page-opening','').append(titleBlock,visibleDates,attributes,overview,remaining);
  }
  return {html: $.html(), breadcrumbHtml};
}
