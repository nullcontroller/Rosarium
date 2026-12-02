const escape = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
import { referenceCategoryLabel } from "./reference-categories.mjs";
export function renderReferenceFaq(items, { headingLevel = 3, groupDocuments = false, groupCategories = false, categoryLabels = false, sourceLinks = true, anchors = false, searchAttributes = true } = {}) {
  let previousDocument, previousCategory;
  return items.map(item => {
    const group = groupDocuments && previousDocument !== item.document ? `<p class="reference-faq-document">${escape(item.document)}</p>` : "";
    previousDocument = item.document;
    const label = referenceCategoryLabel(item.category);
    const categoryGroup = groupCategories && previousCategory !== item.category ? `<p class="reference-faq-document">${escape(label)}</p>` : "";
    previousCategory = item.category;
    const category = categoryLabels && label ? `<p class="reference-search-source reference-category-label">${escape(label)}</p>` : "";
    const aliases = anchors ? (item.anchorIds ?? []).map(id => `<span id="${escape(id)}"></span>`).join("") : "";
    const question = (item.titleHtml || escape(item.title)) + escape(item.questionSuffix ?? "とは？");
    const source = sourceLinks ? `<p class="reference-search-source"><a href="${escape(item.url)}" data-reference-page>${escape(item.document)}</a></p>` : "";
    const searchData = searchAttributes ? ` data-reference-result="${escape(item.key)}" data-reference-document-id="${escape(item.documentId)}"` : "";
    return `${categoryGroup}${group}<section class="reference-faq-item"${searchData}>${item.beforeHtml || ""}${aliases}<h${headingLevel} class="reference-faq-question">${question}</h${headingLevel}>${category}<div class="reference-faq-answer">${item.html}</div>${source}</section>`;
  }).join("");
}

export const referenceFaqPrefix = (viewId, documentId) => `${viewId}-${documentId.replace(/[^a-zA-Z0-9_-]/g, "-")}-`;

// Omit only a derived field whose existing renderer fallback is byte-identical.
export function compactReferenceItems(items) {
  return items.map(item => {
    if (item.titleHtml !== escape(item.title)) return item;
    const compact = { ...item };
    delete compact.titleHtml;
    return compact;
  });
}
