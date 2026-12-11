import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import {load} from "cheerio";
import {domainLabels,domainResponsibilities} from "../src/data/knowledge-domains.mjs";
const root=process.argv[2]||"dist";
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const $=load(fs.readFileSync(path.join(root,"sitemap/index.html"),"utf8"));
const guide=$("[data-architecture-guide]");assert.equal(guide.length,1);
const expected=["/","/cases/","/projects/","/essays/","/career/","/obsolete/","/about/","/garden-notes/"];
const links=guide.find("a[href]").map((_,el)=>$(el).attr("href")).get();
assert.deepEqual(links,expected,"Portfolio sitemap must cover five primary and three supporting routes");
assert.equal(new Set(links).size,links.length,"Duplicate sitemap destination");
assert.equal(guide.find("details,button,[data-sitemap-expand],[data-sitemap-collapse]").length,0,"No new catalogue UI");
assert.equal(guide.find('a[href="/reference/"],a[href="/retired/"],a[href="/ai/"]').length,0,"Abolished indexes must not return");
for(const file of walk(root).filter(f=>f.endsWith(".html"))){
 const page=load(fs.readFileSync(file,"utf8"));if(!page("main").length)continue;
 assert.equal(page('header .header-actions > a[href="/sitemap/"]').length,1,file);
 assert.equal(page('footer a[href="/sitemap/"]').length,0,file);
 assert.equal(page('.mobile-navigation a[href="/sitemap/"]').length,1,file);
 assert.equal(page('footer > p').length,1,file);
 assert.equal(page('footer > p.meta').length,1,file);
 assert(page('footer').text().includes('Google Analytics'),file);
 assert.equal(page('footer a[href="https://policies.google.com/technologies/partner-sites?hl=ja"]').length,1,file);
 assert.equal(page('.header-primary a[href="/sitemap/"]').length,0,file);
 const dom=page('header *').toArray();
 assert(dom.indexOf(page('.global-search-toggle')[0])<dom.indexOf(page('.mobile-navigation > summary')[0]),`${file}: search must precede menu in DOM`);
}
console.log("Portfolio sitemap and shared header/mobile/footer navigation verified.");
