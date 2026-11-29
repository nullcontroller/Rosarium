const escape = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
export function renderReferenceFaq(items, { headingLevel = 3, groupDocuments = false, sourceLinks = true, anchors = false } = {}) {
  let previousDocument;
  return items.map(item => {
    const group = groupDocuments && previousDocument !== item.document ? `<p class="reference-faq-document">${escape(item.document)}</p>` : "";
    previousDocument = item.document;
    const aliases = anchors ? (item.anchorIds ?? []).map(id => `<span id="${escape(id)}"></span>`).join("") : "";
    const question = item.questionSuffix === "で扱う範囲は？" ? "この資料で扱う範囲は？" : (item.titleHtml || escape(item.title)) + escape(item.questionSuffix ?? "とは？");
    const source = sourceLinks ? `<p class="reference-search-source"><a href="${escape(item.url)}" data-reference-page>${escape(item.document)}</a></p>` : "";
    return `${group}<section class="reference-faq-item" data-reference-result="${escape(item.key)}" data-reference-document-id="${escape(item.documentId)}">${item.beforeHtml || ""}${aliases}<h${headingLevel} class="reference-faq-question">${question}</h${headingLevel}><div class="reference-faq-answer">${item.html}</div>${source}</section>`;
  }).join("");
}

export const referenceFaqPrefix = (viewId, documentId) => `${viewId}-${documentId.replace(/[^a-zA-Z0-9_-]/g, "-")}-`;
