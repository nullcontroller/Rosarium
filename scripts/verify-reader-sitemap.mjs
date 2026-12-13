import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import {load} from "cheerio";
import {domainLabels,domainResponsibilities} from "../src/data/knowledge-domains.mjs";
import YAML from 'yaml';
import {compatibilityFor} from '../src/data/compatibility-urls.mjs';
import {essayCategories,essayCategoryFor,essayCategoryPath} from '../src/data/essay-categories.mjs';
import {compareCreationDate} from '../src/lib/creation-date.mjs';
const root=process.argv[2]||"dist";
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const $=load(fs.readFileSync(path.join(root,"sitemap/index.html"),"utf8"));
const guide=$("[data-architecture-guide]");assert.equal(guide.length,1);
const expected=["/","/about/","/career/","/cases/","/projects/","/essays/"];
const links=guide.find("a[href]").map((_,el)=>$(el).attr("href")).get();
const sections=guide.find('[data-sitemap-section]');
assert.deepEqual(sections.map((_,el)=>$(el).attr('data-sitemap-section')).get(),['about','career','cases','projects','essays/strategy-and-design','essays/work-and-ai','garden-notes']);
const itemLinks=sections.find('ul a[href]').map((_,el)=>$(el).attr('href')).get();
assert.equal(new Set(itemLinks).size,itemLinks.length,'No duplicated catalogue entries');
for(const section of sections.toArray()) {
 const group=$(section),count=group.find('li').length;
 assert(group.find('h2').text().includes(`（${count}件）`),'Section count matches rendered links');
 assert.equal(group.find('time,.content-summary,details').length,0,'Compact catalogue, without dates or summaries');
}
assert.equal(guide.find('[data-sitemap-section="garden-notes"] li').length,1);
assert.equal($('[data-toc],.toc').length,0,'No dedicated sitemap table of contents');
assert.equal(guide.find("details,button,[data-sitemap-expand],[data-sitemap-collapse]").length,0,"No new catalogue UI");
assert.equal(guide.find('a[href="/reference/"],a[href="/retired/"],a[href="/ai/"]').length,0,"Abolished indexes must not return");
const sourceEntries=walk('src/content').filter(file=>file.endsWith('.md')).map(file=>({id:path.relative('src/content',file).replaceAll('\\','/').replace(/\.md$/,''),data:YAML.parse(fs.readFileSync(file,'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)[1])}));
const covers=sourceEntries.filter(entry=>entry.data.status!=='draft'&&entry.data.public!==false&&entry.data.lifecycle!=='retired'&&!compatibilityFor(entry.id)&&(!entry.data.series||entry.data.order===0)).sort(compareCreationDate);
const cases=covers.filter(entry=>entry.id.startsWith('cases/')&&!entry.id.startsWith('cases/asset-management-app-a-architecture'));
const groups=[['cases',cases.filter(entry=>(entry.data.lifecycle??'active')==='active')],['projects',covers.filter(entry=>entry.id.startsWith('cases/asset-management-app-a-architecture'))],...essayCategories.map(category=>[essayCategoryPath(category),covers.filter(entry=>essayCategoryFor(entry)?.slug===category.slug)])];
for(const [key,entries] of groups){
 const actual=guide.find(`[data-sitemap-section="${key}"] li a`);
 assert.deepEqual(actual.map((_,a)=>$(a).attr('href')).get(),entries.map(entry=>'/'+entry.id+'/'),key+': all public covers, in creation-date order');
 assert.deepEqual(actual.map((_,a)=>$(a).text().trim()).get(),entries.map(entry=>entry.data.title),key+': full formal titles');
}
const listed=groups.flatMap(([,entries])=>entries.map(entry=>entry.id));
assert.equal(new Set(listed).size,listed.length,'Every article belongs to one catalogue group');
assert.deepEqual([...listed].sort(),covers.filter(entry=>entry.id.startsWith('cases/')||essayCategoryFor(entry)).map(entry=>entry.id).sort(),'No public case or essay cover omitted');
for(const file of walk(root).filter(f=>f.endsWith(".html"))){
 const page=load(fs.readFileSync(file,"utf8"));if(!page("main").length)continue;
 const home=file===path.join(root,'index.html');
 if(home){assert.equal(page('main > .home-introduction h1').text(),'考え、設計し、価値につなげる。');assert.equal(page('main > .home-introduction p').length,2);assert.equal(page('main .site-last-updated,main .breadcrumb,main [data-page-heading-toc]').length,0);}
 const opening=page(home?'main > .home-introduction':'main [data-page-opening]');
 assert.equal(opening.length,1,file+': one common page opening');
 assert.equal(opening.find('h1').length,1,file+': title in shared opening');
 if(!home)assert.equal(opening.find('.lead').length,1,file+': original overview in shared opening');
 assert.equal(page('.page-prelude .site-last-updated').length,0,file+': dates follow the title');
 const date=opening.find('[data-article-dates],.site-last-updated');
 assert(date.length<=1,file+': no duplicate date information');
 if(date.length){const html=opening.html();assert(html.indexOf('<h1')<html.indexOf(page.html(date))&&html.indexOf(page.html(date))<html.indexOf(page.html(opening.find('.lead').first())),file+': title, dates, overview order');}
 assert.equal(page('[data-book-contents]').closest('details').length,0,file+': chapters always expanded');
 for(const frame of page('[data-book-contents]').toArray())assert(page(frame).find('h2,ol a[href]').length>1,file+': real chapter heading and links');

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
 assert.deepEqual(mobileRows.map((_,row)=>[page(row).find('a').map((_,a)=>page(a).attr('href')).get()]).get(), [['/','/about/','/career/'],['/cases/','/essays/','/projects/']],file+': explicit mobile rows');
 for(const row of mobileRows.toArray()) for(const a of page(row).find('a').toArray()) {
  const desktop = page('.header-primary-group > a').toArray().find(link=>page(link).attr('href')===page(a).attr('href'));
  assert(desktop,file); assert.equal(page(a).text(),page(desktop).text(),file); assert.equal(page(a).attr('aria-current'),page(desktop).attr('aria-current'),file);
 }
 assert.equal(page('[data-mobile-navigation]').length,0,`${file}: navigation stays in the left frame`);
 const header=page('.header-primary-group > a'),sidebar=page('.sidebar .nav-group > .nav-item > a');
 assert.deepEqual(header.map((_,a)=>page(a).attr('href')).get(),expected.filter(path=>path!=='/obsolete/'),file+': shared header order, excluding history');
 assert.deepEqual(header.map((_,a)=>page(a).text().trim()).get(),sidebar.filter((_,a)=>page(a).attr('href')!=='/obsolete/').map((_,a)=>page(a).find('.nav-copy > span').text()).get(),file+': identical navigation labels');
 assert.equal(header.filter('[href="/obsolete/"]').length,0);
 assert.equal(sidebar.last().attr('href'),'/essays/',file+': final sidebar group is thoughts');
 assert.equal(page('a[href="/obsolete/"],.sidebar [data-nav-group="history"]').length,0,file+': obsolete entrance removed');
 assert.equal(page('[data-theme-toggle]').length,1,file+': one shared theme switch');
 assert.equal(page('.header-actions > #theme[role="switch"][aria-checked="false"][aria-label]').length,1,file+': accessible switch');
 assert.equal(page('#theme').nextAll('.global-search').length,1,file+': switch precedes search');
 assert.equal(page('#theme').prevAll('.global-search').length,0,file+': no search before switch');
 assert.equal(page('.sidebar [data-theme-toggle]').length,0,file);
 assert(!page('.masthead,.sidebar').text().includes('配色切替'),file+': no legacy text button');
}
console.log("Portfolio sitemap and shared header/mobile/footer navigation verified.");
