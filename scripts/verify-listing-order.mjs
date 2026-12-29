import {isRemovedPersonalHref} from "./personal-retirement-fixture.mjs";
import {beforeEssayVisuals,careerRedesign,homeCareerRevision} from "./essay-visual-fixture.mjs";
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {load} from 'cheerio';
import YAML from 'yaml';
import {essayCategories,essayCategoryEntries,essayCategoryPath} from '../src/data/essay-categories.mjs';
import {businessArchitectureId,businessArchitectureRelated} from '../src/lib/business-architecture-discovery.mjs';
import {recentGrowth} from '../src/data/recent-growth.ts';
import {compareCreationDate} from '../src/lib/creation-date.mjs';
const root=process.argv[2]??'dist';
const homeOrder=homeCareerRevision.representativeIds.map(id=>id==='cases/asset-management-app-a-architecture'?'cases/three-ai-maintenance':id);
const baseline=JSON.parse(fs.readFileSync('docs/reviews/creation-date-order-20261214/before-listings.json','utf8'));
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const entries=walk('src/content').filter(f=>f.endsWith('.md')).map(f=>({id:path.relative('src/content',f).replaceAll('\\','/').replace(/\.md$/,''),data:YAML.parse(fs.readFileSync(f,'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)[1])}));
const byId=new Map(entries.map(e=>[e.id,e]));
const idFor=href=>href?.startsWith('/')&&!href.includes('#')&&!href.includes('?')?decodeURIComponent(href).replace(/^\/+|\/+$/g,''):undefined;
const check=(ids,label,category)=>{if(ids.length<2||ids.some(id=>!byId.has(id)))return;const rows=ids.map(id=>byId.get(id));if(rows.every(e=>e.data.series&&e.data.series===rows[0].data.series))return;if(label==='index.html: card order'){assert.deepEqual(ids,homeOrder,label);return;}assert.deepEqual(ids,(category?essayCategoryEntries(category,rows):[...rows].sort(compareCreationDate)).map(e=>e.id),label);};
const records=[];
for(const [file,before] of Object.entries(baseline)){
 if(isRemovedPersonalHref('/'+file.replace(/index\.html$/,'')))continue;
 const $=load(fs.readFileSync(path.join(root,file),'utf8'));
 const category=essayCategories.find(c=>file===essayCategoryPath(c)+'/index.html');
 const publicEntries=entries.filter(e=>e.data.status!=='draft'&&e.data.public!==false);
 const expectedCards=file==='index.html'?homeOrder:(businessArchitectureRelated.has(file.replace(/\/index\.html$/,'')))?before.cards.concat(businessArchitectureId):category?essayCategoryEntries(category,publicEntries).map(e=>e.id):file==='essays/index.html'?essayCategories.flatMap(c=>essayCategoryEntries(c,publicEntries).map(e=>e.id)):before.cards;
 const cards=$('main [data-content-id]').map((_,e)=>$(e).attr('data-content-id')).get();
 assert.deepEqual([...cards].sort(),[...expectedCards].filter(id=>!isRemovedPersonalHref('/'+id+'/')).sort(),file+': membership');
 assert.deepEqual($('[data-case-contents] a[href],.pagination a[href]').map((_,e)=>$(e).attr('href')).get(),before.chapters,file+': chapter navigation');
 let expectedLinks=file==='career/index.html' ? before.links.filter(href=>!careerRedesign.listingLinksRemoved.includes(href)).concat(careerRedesign.listingLinksAdded).sort() : before.links;
 if(category)expectedLinks=before.links.filter(href=>!before.cards.some(id=>href==='/'+id+'/')).concat(expectedCards.map(id=>'/'+id+'/')).sort();
 if(file==='essays/index.html')expectedLinks=before.links.concat(essayCategories.slice(2).map(c=>'/'+essayCategoryPath(c)+'/'),expectedCards.map(id=>'/'+id+'/')).sort();
 if(file==='sitemap/index.html')expectedLinks=before.links.concat(essayCategories.slice(2).map(c=>'/'+essayCategoryPath(c)+'/')).sort();
 const currentEntry=byId.get(file.replace(/\/index\.html$/,''));
 const currentEssayCategory=currentEntry&&essayCategories.find(c=>c.ids.includes(currentEntry.id)||currentEntry.data.series&&c.ids.includes('essays/'+currentEntry.data.series));
 if(currentEssayCategory){
  const oldBreadcrumb=expectedLinks.find(href=>['/essays/strategy-and-design/','/essays/work-and-ai/'].includes(href));
  if(oldBreadcrumb){const index=expectedLinks.indexOf(oldBreadcrumb);expectedLinks=[...expectedLinks];expectedLinks[index]='/'+essayCategoryPath(currentEssayCategory)+'/';expectedLinks.sort();}
 }
 if(file==='index.html'||file==='career/index.html'||file==='sitemap/index.html'||businessArchitectureRelated.has(file.replace(/\/index\.html$/,'')))expectedLinks=expectedLinks.concat('/'+businessArchitectureId+'/').sort();
 if(file==='index.html')expectedLinks=expectedLinks.filter(href=>href!=='/essays/it-strategy-and-not-building/').concat('/essays/ai-investment-and-organizational-judgment/').sort();
 if(file==='garden-notes/index.html')expectedLinks=expectedLinks.concat('/'+businessArchitectureId+'/', '/'+businessArchitectureId+'/', '/career/').sort();
 const priorGrowthLinks=JSON.parse(fs.readFileSync('docs/reviews/business-value-architecture-20261226/release/before-growth-links.json','utf8'))[file];
 if(priorGrowthLinks){expectedLinks=[...expectedLinks];for(const href of priorGrowthLinks){const index=expectedLinks.indexOf(href);assert(index>=0,file+': known previous history link');expectedLinks.splice(index,1);}}
 expectedLinks=expectedLinks.filter(href=>!isRemovedPersonalHref(href));
 if(file==='index.html')expectedLinks.push('/cases/three-ai-maintenance/');
 assert.deepEqual($('main a[href]').filter((_,e)=>!priorGrowthLinks||$(e).closest('[data-growth-entry]').length===0).map((_,e)=>$(e).attr('href')).get().sort(),expectedLinks.sort(),file+': link membership outside separately audited history');
 const growth=$('[data-growth-date]').map((_,e)=>$(e).attr('data-growth-date')).get();const expectedGrowth=file==='garden-notes/index.html'?recentGrowth.map(e=>e.date):file==='index.html'?recentGrowth.slice(0,3).map(e=>e.date):before.growth;assert.deepEqual(growth,expectedGrowth,file+': Garden Notes history');assert.deepEqual(growth,[...growth].sort().reverse(),file+': Garden Notes descending');
 let groups=0;
 $('main .document-list').each((_,el)=>{const ids=$(el).find('[data-content-id]').map((_,e)=>$(e).attr('data-content-id')).get();check(ids,file+': card order',essayCategories.find(c=>c.slug===$(el).attr('data-essay-category')));if(ids.length)groups++;});
 $('main ul,main ol,main .career-case-grid').each((_,el)=>{if($(el).closest('[data-growth-entry]').length)return;const ids=$(el).children().toArray().map(node=>{const links=$(node).find('a[href]');return links.length===1?idFor(links.attr('href')):undefined;});check(ids,file+': article links',essayCategories.find(c=>$(el).closest('[data-sitemap-section]').attr('data-sitemap-section')===essayCategoryPath(c)));if(ids.length>1&&ids.every(id=>byId.has(id)))groups++;});
 records.push({file,cards,groups,chapterOrderPreserved:true,membershipPreserved:true});
}
for(const entry of entries.filter(e=>e.id!=='essays/business-value-and-business-architecture')){const file='src/content/'+entry.id+'.md';const raw=beforeEssayVisuals(file,fs.readFileSync(file,'utf8').replaceAll('\r\n','\n'));assert.equal(raw,execFileSync('git',['show','a31ec6405d9de9c6dabc6a854950b24cf59ac89f:'+file],{encoding:'utf8'}).replaceAll('\r\n','\n'),file+': original content and metadata');}
console.log(`Listing order: ${records.length} HTML pages; creation-date order outside curated essays, approved essay argument order, membership, chapter navigation, history order and all content metadata preserved.`);
if(process.env.LISTING_AUDIT_OUTPUT)fs.writeFileSync(process.env.LISTING_AUDIT_OUTPUT,JSON.stringify(records,null,2)+'\n');
