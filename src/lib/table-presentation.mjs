// One server-rendered table rule for Markdown, HTML and existing diagram tables.
export const isTableQuantity = value => /^(?:約)?[+−±-]?[0-9０-９]+(?:[,，.．][0-9０-９]+)*(?:\s*(?:％|%|円|件|人日|人|時間|分|秒|ポイント|倍|h|ms|s|GB|MB|KB))?(?:[／/](?:月|年|件))?(?:以上|以下|未満|超)?$/u.test(value.trim());
export function formatArticleTables($, route, titles, models) {
  let count = 0;
  $("table, [data-case-diagram], [data-support-dx-diagram]").each((_, element) => {
    const node = $(element), id = node.attr("data-case-diagram") || "support-overview";
    if (!node.is("table") && models[id]?.explanation?.format !== "table") return;
    const index = count++, existing = node.is("table") ? node.children("caption").text().trim() : node.attr("data-table-caption");
    const previous = node.prev(), authored = previous.is("p") && /^表\s*\d+[　\s]/u.test(previous.text().trim());
    const title = existing || (authored ? previous.text().trim() : `表${index + 1}　${titles[route]?.[index] || ""}`);
    if (!existing && !authored && !titles[route]?.[index]) throw new Error(`Missing table title: ${route} #${index + 1}`);
    if (authored) previous.remove();
    if (!node.is("table")) { node.attr("data-table-caption", title); return; }
    if (!existing) node.prepend($("<caption></caption>").text(title));
    node.find("td").each((_, cell) => { if (isTableQuantity($(cell).text())) $(cell).attr("data-numeric", "true"); });
    if (!node.parent().hasClass("table-scroll")) node.wrap('<div class="table-scroll" tabindex="0" role="region"></div>');
    node.parent().attr("aria-label", title);
  });
  return count;
}
