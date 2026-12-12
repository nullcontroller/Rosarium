import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import {load} from "cheerio";
import {domainLabels,domainResponsibilities} from "../src/data/knowledge-domains.mjs";
const root=process.argv[2]||"dist";
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const $=load(fs.readFileSync(path.join(root,"sitemap/index.html"),"utf8"));
const guide=$("[data-architecture-guide]");assert.equal(guide.length,1);
const expected=["/","/about/","/career/","/cases/","/projects/","/essays/","/obsolete/"];
const links=guide.find("a[href]").map((_,el)=>$(el).attr("href")).get();
assert.deepEqual(links,expected,"Portfolio sitemap must follow the shared navigation hierarchy");
assert.equal(new Set(links).size,links.length,"Duplicate sitemap destination");
assert.equal(guide.find("details,button,[data-sitemap-expand],[data-sitemap-collapse]").length,0,"No new catalogue UI");
assert.equal(guide.find('a[href="/reference/"],a[href="/retired/"],a[href="/ai/"]').length,0,"Abolished indexes must not return");
for(const file of walk(root).filter(f=>f.endsWith(".html"))){
 const page=load(fs.readFileSync(file,"utf8"));if(!page("main").length)continue;
 assert.equal(page('header a[href="/sitemap/"]').length,0,file);
 assert.equal(page('header a[href="/garden-notes/"], .sidebar a[href="/garden-notes/"], .sidebar [data-nav-group="records"]').length,0,file);
 assert.equal(page('footer a[href="/sitemap/"]').length,0,file);
 assert.equal(page('.sidebar a[href="/sitemap/"]').length,0,file);
 const homePage = file === path.join(root, 'index.html');
 assert.equal(page('main > p:last-child > a.sitemap-entry[href="/sitemap/"]').length, homePage ? 1 : 0, file);
 assert.equal(page('footer > p').length,1,file);
 assert.equal(page('footer > p.meta').length,1,file);
 assert(page('footer').text().includes('Google Analytics'),file);
 assert.equal(page('footer a[href="https://policies.google.com/technologies/partner-sites?hl=ja"]').length,1,file);
 assert.equal(page('.header-primary-group a[href="/sitemap/"]').length,0,file);
 const mobileRows = page('.header-primary-mobile > .header-primary-row');
 assert.deepEqual(mobileRows.map((_,row)=>[page(row).find('a').map((_,a)=>page(a).attr('href')).get()]).get(), [['/','/about/'],['/essays/','/cases/','/projects/'],['/career/']],file+': explicit mobile rows');
 for(const row of mobileRows.toArray()) for(const a of page(row).find('a').toArray()) {
  const desktop = page('.header-primary-group > a').toArray().find(link=>page(link).attr('href')===page(a).attr('href'));
  assert(desktop,file); assert.equal(page(a).text(),page(desktop).text(),file); assert.equal(page(a).attr('aria-current'),page(desktop).attr('aria-current'),file);
 }
 assert.equal(page('[data-mobile-navigation]').length,0,`${file}: navigation stays in the left frame`);
 const header=page('.header-primary-group > a'),sidebar=page('.sidebar .nav-group > .nav-item > a');
 assert.deepEqual(header.map((_,a)=>page(a).attr('href')).get(),expected.filter(path=>path!=='/obsolete/'),file+': shared header order, excluding history');
 assert.deepEqual(header.map((_,a)=>page(a).text().trim()).get(),sidebar.filter((_,a)=>page(a).attr('href')!=='/obsolete/').map((_,a)=>page(a).find('.nav-copy > span').text()).get(),file+': identical navigation labels');
 assert.equal(header.filter('[href="/obsolete/"]').length,0);
 assert.equal(sidebar.last().attr('href'),'/obsolete/',file+': history retained in sidebar');
 assert.equal(page('[data-theme-toggle]').length,1,file+': one shared theme switch');
 assert.equal(page('.header-actions > #theme[role="switch"][aria-checked="false"][aria-label]').length,1,file+': accessible switch');
 assert.equal(page('#theme').nextAll('.global-search').length,1,file+': switch precedes search');
 assert.equal(page('#theme').prevAll('.global-search').length,0,file+': no search before switch');
 assert.equal(page('.sidebar [data-theme-toggle]').length,0,file);
 assert(!page('.masthead,.sidebar').text().includes('配色切替'),file+': no legacy text button');
}
console.log("Portfolio sitemap and shared header/mobile/footer navigation verified.");
