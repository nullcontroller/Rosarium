import { recentGrowth, growthChangeText } from "../src/data/recent-growth.ts";
import { compareCreationDate } from '../src/lib/creation-date.mjs';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {load} from 'cheerio';
import YAML from 'yaml';
import {essayCategories,essayCategoryPath,essayCategoryEntries} from '../src/data/essay-categories.mjs';
import {compatibilityUrls,compatibilityFor} from '../src/data/compatibility-urls.mjs';
import {aiKnowledgeGroups} from '../src/data/ai-knowledge-groups.mjs';
import {primaryDomain,domainEntries} from '../src/data/knowledge-domains.mjs';
const root=process.argv[2]||'dist';
const projectCaseIds=['cases/customer-support-ai-dx','cases/system-understanding'];
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const page=id=>load(fs.readFileSync(path.join(root,id,'index.html'),'utf8'));
const sources=walk('src/content').filter(f=>f.endsWith('.md')).map(f=>({id:path.relative('src/content',f).replaceAll('\\','/').replace(/\.md$/,''),data:YAML.parse(fs.readFileSync(f,'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)[1])}));
const active=sources.filter(e=>e.data.public!==false&&['published','stable'].includes(e.data.status)&&(e.data.lifecycle??'active')==='active'&&!compatibilityFor(e.id));
const caseContentsAudit=[];
for(const entry of sources.filter(e=>e.data.public!==false&&['published','stable'].includes(e.data.status)&&!compatibilityFor(e.id)&&(!e.data.series||e.data.order===0)&&(e.id.startsWith('cases/')||e.id==='software-engineering/engineering-judgment-in-ai-code-review'))){
 const $=page(entry.id),frame=$('main [data-case-contents]');
 assert.equal(frame.length,1,entry.id+': one always-visible case structure');
 assert.equal(frame.closest('details').length,0);assert.equal($('main details.book-toc-mobile').length,0,entry.id+': no duplicate contents');
 const chapters=sources.filter(e=>e.data.series&&e.data.series===entry.data.series&&(e.data.order??0)>0&&e.data.public!==false&&e.data.lifecycle!=='retired'&&!compatibilityFor(e.id)&&['published','stable'].includes(e.data.status)).sort((a,b)=>a.data.order-b.data.order);
 if(chapters.length){assert.equal(frame.find('h2').text(),`全${chapters.length}章の構成`);assert.deepEqual(frame.find('a').map((_,a)=>$(a).attr('href')).get(),chapters.map(e=>'/'+e.id+'/'));assert.deepEqual(frame.find('a').map((_,a)=>$(a).text()).get(),chapters.map(e=>e.data.title));}
 else {assert.equal(frame.find('h2').text(),'事例の構成');assert(frame.find('a').length,entry.id);for(const a of frame.find('a').toArray()){const href=$(a).attr('href');assert(href.startsWith('#'));const target=$('[id]').filter((_,e)=>$(e).attr('id')===decodeURIComponent(href.slice(1)));assert.equal(target.length,1);assert.equal($(a).text(),target.text());}}
 caseContentsAudit.push({id:entry.id,title:entry.data.title,chapters:chapters.length,items:frame.find('a').length,result:'pass'});
}
if(process.env.ROSARIUM_CASE_CONTENTS_AUDIT)fs.writeFileSync(process.env.ROSARIUM_CASE_CONTENTS_AUDIT,JSON.stringify(caseContentsAudit,null,2));
console.log(`Case contents: all ${caseContentsAudit.length} published case entrances verified`);
const visibleBooks=sources.filter(entry=>entry.data.public!==false&&entry.data.status!=='draft'&&entry.data.lifecycle!=='retired'&&!compatibilityFor(entry.id)&&entry.data.series&&entry.data.order===0&&entry.data.publication_format!=='series');
let verifiedChapters=0;
for(const cover of visibleBooks){
 const chapters=sources.filter(entry=>entry.data.series===cover.data.series&&entry.data.order>0&&entry.data.public!==false&&entry.data.status!=='draft'&&entry.data.lifecycle!=='retired'&&!compatibilityFor(entry.id)).sort((a,b)=>a.data.order-b.data.order);
 const $=page(cover.id),frame=$('main [data-book-contents],main [data-case-contents="chapters"]');
 assert.equal(frame.length,1,cover.id+': one full chapter frame on the cover');assert.equal(frame.find('h2').text(),`全${chapters.length}章の構成`);assert.equal(frame.closest('details').length,0);
 assert.deepEqual(frame.find('a[href]').map((_,a)=>$(a).attr('href')).get(),chapters.map(entry=>'/'+entry.id+'/'));
 assert.deepEqual(frame.find('a[href]').map((_,a)=>$(a).text()).get(),chapters.map(entry=>entry.data.title));
 for(const [index,entry]of chapters.entries()){
  const chapter=page(entry.id);assert.equal(chapter('main [data-book-contents],main [data-case-contents="chapters"]').length,0,entry.id+': no full chapter frame on details');
  assert.equal(chapter('[data-book-return]').length,0,entry.id+': no dedicated cover return');
  assert.deepEqual(chapter('nav.pagination a[href]').map((_,a)=>chapter(a).attr('href')).get(),[...(chapters[index-1]?['/'+chapters[index-1].id+'/']:[]),...(chapters[index+1]?['/'+chapters[index+1].id+'/']:[])],entry.id+': previous and next chapters unchanged');
  for(const a of chapter('[data-page-heading-toc] a').toArray())assert(chapter(a).attr('href').startsWith('#'),entry.id+': local chapter contents only');
  verifiedChapters++;
 }
}
console.log(`Book contents: ${visibleBooks.length} covers and ${verifiedChapters} detail pages verified`);

const sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
for(const entry of sources){
 if(entry.data.public===false||entry.data.status==='draft')continue;
 const id=entry.id==='career/overview'?'career':entry.id;
 const $=page(id);
 if(compatibilityFor(id)){assert.equal($('[data-pagefind-body]').length,0);continue;}
 assert.equal($('h1').first().text(),entry.data.title,id);
 assert.equal($('[data-pagefind-meta="summary"]').text().trim(),entry.data.summary,id);
 if(entry.id!=='career/overview')assert.equal($('[data-pagefind-meta="last_updated"]').text(),entry.data.last_updated,id);
 assert.equal($('[data-pagefind-body]').length,1,id);
 assert.equal($('.katex-error').length,0,id);
 assert.equal($('link[rel="canonical"]').attr('href'),`https://rosarium-tech.com/${id}/`,id);
}
for(const record of compatibilityUrls){const $=page(record.from.slice(1,-1));
 assert.match($('meta[name="robots"]').attr('content'),/noindex/);assert.equal($('[data-pagefind-body]').length,0);
 assert.equal($('meta[http-equiv="refresh"]').attr('content'),'0;url='+record.to);
 assert.equal($('link[rel="canonical"]').attr('href'),'https://rosarium-tech.com'+new URL(record.to,'https://rosarium-tech.com').pathname);
 assert(!sitemap.includes(`<loc>https://rosarium-tech.com${record.from}</loc>`));
 for(const to of [record.to,...Object.values(record.fragments)]){const u=new URL(to,'https://rosarium-tech.com');assert(!compatibilityUrls.some(r=>r.from===u.pathname));const target=page(u.pathname);if(u.hash)assert(target('[id]').toArray().some(e=>target(e).attr('id')===decodeURIComponent(u.hash.slice(1))),to);}
}
for(const domain of ['planning','dx','system-design','ai','reference','retired','obsolete'])
 assert(!fs.existsSync(path.join(root,domain,'index.html')),`Abolished index remains: ${domain}`);
for(const role of ['cases','projects',...essayCategories.map(essayCategoryPath)]) {
 const $=page(role);
 const expected=sources.filter(e=>e.data.public!==false && e.data.status!=='draft' &&
  e.id!=='career/overview' && (!e.data.series || e.data.order===0) &&
  (role==='projects' ? e.id.startsWith('cases/asset-management-app-a-architecture') :
   role==='cases' ? e.id.startsWith('cases/')&&!e.id.startsWith('cases/asset-management-app-a-architecture') :
   essayCategories.find(category=>essayCategoryPath(category)===role).ids.includes(e.id)));
 const links=$('main [data-content-id]').map((_,el)=>$(el).attr('data-content-id')).get();
 assert.equal(new Set(links).size,links.length,`${role}: duplicate content`);
 assert.deepEqual([...links].sort(),expected.map(e=>e.id).sort(),`${role}: missing or misplaced content`);
 assert.deepEqual(links,(role==='cases' ? [ ...expected.filter(e=>projectCaseIds.includes(e.id)).sort(compareCreationDate), ...expected.filter(e=>!projectCaseIds.includes(e.id)).sort(compareCreationDate)] : role.startsWith('essays/') ? essayCategoryEntries(essayCategories.find(category=>essayCategoryPath(category)===role),expected) : expected.sort(compareCreationDate)).map(e=>e.id),`${role}: creation date descending, then stable ID`);
}
const career=page('career');
const expertiseSources=career('[data-career-diagram="expertise"] img').map((_,el)=>career(el).attr('src')).get().sort();
assert.deepEqual(expertiseSources,['wide','narrow'].flatMap(layout=>['light','dark'].map(theme=>`/diagrams/editorial/career-expertise-${layout}-${theme}.svg`)).sort(),'Career must serve the revised dedicated diagram, not an older generated alias');
assert.equal(career('[data-career-case]').length,5);assert.equal(career('[data-career-case] a[href^="/cases/"]').length,5);assert(career('a[href*="linkedin.com"]').length);
assert.equal(page('cases')('main [data-lifecycle=obsolete]').length,0,'Obsolete publication classification is abolished');
for(const [group,ids] of [['project-cases',projectCaseIds],['contribution-cases',['cases/three-ai-maintenance','cases/ai-technical-investigation','cases/specification-debt-review']]]) assert.deepEqual(page('cases')(`section[aria-labelledby=${group}] [data-content-id]`).map((_,el)=>page('cases')(el).attr('data-content-id')).get().sort(),[...ids].sort(),group);
const essays=page('essays');
const publicEssayIds=essayCategories.flatMap(category=>essayCategoryEntries(category,sources.filter(e=>e.data.status!=='draft'&&e.data.public!==false)).map(e=>e.id));
assert.deepEqual(essays('main [data-content-id]').map((_,el)=>essays(el).attr('data-content-id')).get(),publicEssayIds,'Four essay groups contain every public essay once in editorial order');
assert.deepEqual(essays('main [data-essay-category]').map((_,el)=>essays(el).attr('data-essay-category')).get(),essayCategories.map(c=>c.slug));
for(const category of essayCategories)assert.equal(essays(`main a[href="/${essayCategoryPath(category)}/"]`).length,1);
assert.equal(page('')('main .growth-entry:not([data-growth-compact="true"])').length,0,'Home must not contain full history');
assert.equal(page('')('main [data-content-id]').length,4,'Home includes the author-approved business architecture representative');
assert.equal(page('')('main [data-content-id][data-lifecycle="obsolete"]').length,0,'Home representatives must be current');
assert.equal(page('cases')('[data-content-id="cases/design-studies"]').length,0,'Virtual design is related material, not a primary work card');
assert.equal(page('cases/customer-support-ai-dx')('main [data-case-contents] > ol > li').length,active.filter(e=>e.data.series==='customer-support-ai-dx'&&(e.data.order??0)>0).length,'Show all content-defined real-work chapters without a self-link');
for(const file of walk(root).filter(f=>f.endsWith('.html')&&!f.endsWith('google57af630fc0ce16af.html'))){const $=load(fs.readFileSync(file,'utf8'));if($('meta[http-equiv=refresh]').length)continue;assert.equal($('h1').length,1,file);assert.equal($('header.masthead > a.brand').length,1,file);assert.equal($('.katex-error,adf-directive').length,0,file);assert.equal($('.header-primary').length,1,file);assert.equal($('.global-search').length,1,file);assert.equal($('#theme,[data-theme-toggle]').length,0,file);}
console.log(`Portfolio acceptance: ${sources.length} retained sources, role indexes, Career evidence, chapters and shared UI verified.`);

const destinations=['','cases','projects','essays','career','about','garden-notes'];
for(const id of destinations){
 const $=page(id);
 for(const destination of destinations.filter(destination=>destination!=="garden-notes")){
  const href=destination?`/${destination}/`:'/';
  assert($(`.sidebar a[href="${href}"]`).length, `${id}: missing sidebar destination ${href}`);
  assert($(`.sidebar a[href="${href}"]`).length, `${id}: missing mobile destination ${href}`);
 }
}
assert.equal(page('career')('h1').text(),'著者について');
const projectListing = page('projects');
assert(!projectListing('main').text().includes('この開発で担ったこと'), 'Personal project responsibility is inside its case card');
projectListing('main .content-entry').each((_, card) => {
 assert.deepEqual(projectListing(card).find('dt').map((_, dt) => projectListing(dt).text()).get(), ['担当・設計判断', '成果・評価']);
 assert.equal(projectListing(card).find('.content-title').next('.content-summary').length, 1);
 assert.equal(projectListing(card).find('.content-created-at time').length, 1);
 assert.equal(projectListing(card).find('.content-last-updated time').length, 1);
});
assert.equal(page('')('main #home-destinations, main nav[aria-labelledby="home-destinations"]').length,0,'Home must reuse shared navigation instead of duplicating a menu below the content');
for(const id of ['何をする人か','技術的バックグラウンド'])assert.equal(page('career')(`[id="${id}"]`).length,1,`Preserved Career anchor ${id}`);

const groupIds=['rosarium','profile','works','thoughts'];
const groupLinks=[['/','/about/'],['/career/'],['/cases/','/projects/'],['/essays/']];
const groupLabels=['Rosarium','プロフィール','実績','思想'];
for(const id of destinations){const $=page(id);for(const surface of ['.sidebar nav']){
 const groups=$(`${surface} > .nav-group`);assert.deepEqual(groups.map((_,el)=>$(el).attr('data-nav-group')).get(),groupIds,`${id}: navigation hierarchy`);
 groups.each((index,el)=>assert.deepEqual($(el).find('a').map((_,link)=>$(link).attr('href')).get(),groupLinks[index],`${id}: grouped destinations`));
 assert.deepEqual(groups.find('.nav-group-title').map((_,el)=>$(el).text()).get(),groupLabels,`${id}: PC/mobile category labels`);
 const first=groups.first().find('a').first();assert.equal(first.find('.nav-copy > span').text() || first.text().trim(),'庭');
 assert.equal(groups.last().find('a').attr('href'),'/essays/');
}}
assert.equal(page('')('h1').text(),'業務価値から、企業の仕組みを設計する。');
assert.equal(page('')('meta[http-equiv="refresh"]').length,0,'Home remains the default page');

for(const id of destinations){const $=page(id);assert.equal($('.global-frame > .sidebar').length,1,id);assert.equal($('.global-frame > .content-frame > main').length,1,id);assert.equal($('[data-mobile-navigation]').length,0,'Top-expanding menu must not return');}
for(const id of ['home-thoughts','home-capabilities','home-aspirations']){const $=page('');assert.equal($(`section.information-panel[aria-labelledby="${id}"]`).length,1,'Each portfolio question has its own frame');}

const home = page('');
const notes = home('[aria-labelledby="home-garden-notes"]');
assert.equal(notes.length, 1, 'Home Garden Notes frame');
assert.equal(notes.find('a[href="/garden-notes/"]').text(), '全履歴を見る');
const latest = [...recentGrowth].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3);
const preview = notes.find('[data-growth-entry]');
assert.equal(preview.length, 3, 'Show exactly three official records');
preview.each((i, el) => {
 assert.equal(home(el).find('time').attr('datetime'), latest[i].date);
 assert.equal(home(el).find('h3').text(), latest[i].title);
 assert.equal(home(el).find('p.content-summary').text(), latest[i].summaryChanges?.[0] ?? growthChangeText(latest[i].changes[0]));
  const targetCount=home(el).find('[data-growth-targets] a').length;
 assert.equal(home(el).find('[data-growth-target-details]').length, targetCount > 3 ? 1 : 0, 'Only long target lists collapse');
 assert.equal(home(el).find('details time,details h3,details p.content-summary').length,0,'Date, title and summary remain outside disclosure');
});

await import("./verify-growth-links.mjs");
