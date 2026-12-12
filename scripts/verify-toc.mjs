import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { load } from "cheerio";

const walk = (directory) => fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
  const file = path.join(directory, entry.name);
  return entry.isDirectory() ? walk(file) : [file];
});
const rows = [];
for (const file of walk("dist").filter((file) => file.endsWith(".html"))) {
  const $ = load(fs.readFileSync(file, "utf8"));
  if (!$("main").length) continue; // Verification token, not a reading page.
  const body = $("main").clone();
  body.find("details.book-toc-mobile,[data-case-contents],[data-book-contents],nav,aside,[hidden],[aria-hidden='true'],[data-toc-exclude]").remove();
  const majorCount = body.find("h2").length;
  const hasToc = $("main details.book-toc-mobile,main [data-case-contents],main [data-book-contents]").length > 0;
  const policy = $("main").attr("data-toc-policy");
  const reason = $("main").attr("data-toc-reason");
  const mobileTargets = $("main [data-page-heading-toc] a,main [data-case-contents] a[href^='#']").map((_, node) => $(node).attr("href")).get();
  const desktopTargets = mobileTargets;
  const mobileDepth=Number($("main details[data-page-heading-toc]").attr("data-page-toc-depth") ?? 3);
  assert([2,3].includes(mobileDepth),`Unsupported mobile TOC depth: ${file}`);
  assert.equal($("main [data-page-heading-toc],main [data-case-contents]").length, hasToc && mobileTargets.length ? 1 : $("main [data-case-contents]").length, `Unique top contents: ${file}`);
  for(const detail of $("main details.book-toc-mobile").toArray())assert($(detail).find('a[href]').length>0,`Empty mobile contents: ${file}`);
  if(file.replaceAll('\\','/').endsWith('garden-notes/index.html')){
    assert($("main details[data-page-heading-toc]").is('[open]'),'Garden Notes month links must be initially exposed');
    assert(mobileTargets.length>0 && mobileTargets.every(href=>href.startsWith('#notes-')),'Garden Notes mobile TOC must link its real months');
  }
  if (policy !== "never" && majorCount >= 2) assert(hasToc, `Multiple major headings without contents: ${file}`);
  if (policy !== "never" && body.find("h3").length >= 2 && body.text().replace(/\s/g, "").length >= 1000) assert(hasToc, `Long sections without contents: ${file}`);
  if (policy === "never") assert(!hasToc, `Explicit TOC exclusion: ${file}`);
  assert.equal($("#right-sidebar,[data-right-sidebar-toggle],#page-toc-panel,#page-toc-tab,#reference-sidebar-tab").length, 0, `Retired right panel remains: ${file}`);
  if (hasToc) assert($("main details.book-toc-mobile a,main [data-case-contents] a,main [data-book-contents] a").length > 0, `Empty top contents: ${file}`);
  for (const href of desktopTargets) {
    const id = decodeURIComponent(href.slice(1));
    const target = $("[id]").filter((_, node) => $(node).attr("id") === id);
    assert.equal(target.length, 1, `Unique anchor ${id}: ${file}`);
    assert(!target.is("h4,h5,h6"), `Too-deep contents: ${file}`);
  }
  for (const card of body.find("[data-history-id]").toArray()) {
    if (policy === "never") {
      assert.equal($(card).closest('details[data-archive-category]').length, 1, `Archive disclosure missing: ${file}`);
      assert($(card).find('h4 a[href]').length, `Archive article link missing: ${file}`);
    } else assert(desktopTargets.includes("#" + $(card).attr("id")), `Missing archive entry: ${file}`);
  }
  const route = "/" + path.relative("dist", file).replaceAll("\\", "/").replace(/index\.html$/, "");
  rows.push({route,title:$("main h1").first().text().trim(),indexable:!($('meta[name="robots"]').attr("content")??'').includes('noindex'),toc:hasToc,reason,majorCount,items:$("main details.book-toc-mobile a").length,words:body.text().replace(/\s/g,'').length});
}
rows.sort((a,b)=>a.route.localeCompare(b.route));
const yes = (value) => value ? "あり" : "なし";
const reasons = {"multiple-h2":"主要見出しが複数", "multiple-list-entries":"一覧の移動単位が複数", "explicit-index":"アーカイブ個別項目", "long-page-sections":"長文の複数h3セクション", "short-page":"短いページまたは移動見出し不足", "explicit-exclusion":"入口・検索・404・診断ページ・互換リダイレクト"};
const report = ["# 本文上部の目次・章一覧の全ページ監査", "", "本文レイアウトを持つ全ページについて、上部目次・章一覧とアンカーを検査。右補助パネルと開閉UIの不在も検証する。", "", `対象 ${rows.length}ページ。上部目次・章一覧あり ${rows.filter(r=>r.toc).length}、なし ${rows.filter(r=>!r.toc).length}。`, "", "| URL | ページ | indexable | 上部目次・章一覧 | 項目数 | 判定 |", "|---|---|---|---|---:|---|", ...rows.map(r=>`| ${r.route} | ${r.title.replaceAll('|','／')} | ${yes(r.indexable)} | ${yes(r.toc)} | ${r.items} | ${r.toc && r.reason==='short-page' ? 'Book章構造' : reasons[r.reason]??r.reason} |`), ""];
fs.writeFileSync("docs/toc-audit.md",report.join("\n"));
if (process.env.ROSARIUM_TOC_AUDIT_JSON) fs.writeFileSync(process.env.ROSARIUM_TOC_AUDIT_JSON,JSON.stringify(rows,null,2));
console.log(`TOC audit: ${rows.length} pages; contents=${rows.filter(r=>r.toc).length}; unique anchors, nonempty top contents, no retired right panel.`);
console.log("No-TOC reading candidates:",JSON.stringify(rows.filter(r=>!r.toc&&r.reason!=='explicit-exclusion'&&r.words>1500)));
