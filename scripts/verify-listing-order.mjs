import {beforeEssayVisuals,careerRedesign} from "./essay-visual-fixture.mjs";
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {load} from 'cheerio';
import YAML from 'yaml';
import {compareCreationDate} from '../src/lib/creation-date.mjs';
const root=process.argv[2]??'dist';
const baseline=JSON.parse(fs.readFileSync('docs/reviews/creation-date-order-20261214/before-listings.json','utf8'));
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const entries=walk('src/content').filter(f=>f.endsWith('.md')).map(f=>({id:path.relative('src/content',f).replaceAll('\\','/').replace(/\.md$/,''),data:YAML.parse(fs.readFileSync(f,'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)[1])}));
const byId=new Map(entries.map(e=>[e.id,e]));
const idFor=href=>href?.startsWith('/')&&!href.includes('#')&&!href.includes('?')?decodeURIComponent(href).replace(/^\/+|\/+$/g,''):undefined;
const check=(ids,label)=>{if(ids.length<2||ids.some(id=>!byId.has(id)))return;const rows=ids.map(id=>byId.get(id));if(rows.every(e=>e.data.series&&e.data.series===rows[0].data.series))return;assert.deepEqual(ids,[...rows].sort(compareCreationDate).map(e=>e.id),label);};
const records=[];
for(const [file,before] of Object.entries(baseline)){
 const $=load(fs.readFileSync(path.join(root,file),'utf8'));
 const cards=$('main [data-content-id]').map((_,e)=>$(e).attr('data-content-id')).get();
 assert.deepEqual([...cards].sort(),[...before.cards].sort(),file+': membership');
 assert.deepEqual($('[data-case-contents] a[href],.pagination a[href]').map((_,e)=>$(e).attr('href')).get(),before.chapters,file+': chapter navigation');
 const expectedLinks=file==='career/index.html' ? before.links.filter(href=>!careerRedesign.listingLinksRemoved.includes(href)).concat(careerRedesign.listingLinksAdded).sort() : before.links;
 assert.deepEqual($('main a[href]').map((_,e)=>$(e).attr('href')).get().sort(),expectedLinks,file+': link membership');
 const growth=$('[data-growth-date]').map((_,e)=>$(e).attr('data-growth-date')).get();assert.deepEqual(growth,before.growth,file+': Garden Notes history');assert.deepEqual(growth,[...growth].sort().reverse(),file+': Garden Notes descending');
 let groups=0;
 $('main .document-list').each((_,el)=>{const ids=$(el).find('[data-content-id]').map((_,e)=>$(e).attr('data-content-id')).get();check(ids,file+': card order');if(ids.length)groups++;});
 $('main ul,main ol,main .career-case-grid').each((_,el)=>{if($(el).closest('[data-growth-entry]').length)return;const ids=$(el).children().toArray().map(node=>{const links=$(node).find('a[href]');return links.length===1?idFor(links.attr('href')):undefined;});check(ids,file+': article links');if(ids.length>1&&ids.every(id=>byId.has(id)))groups++;});
 records.push({file,cards,groups,chapterOrderPreserved:true,membershipPreserved:true});
}
for(const entry of entries.filter(e=>e.id!=='essays/business-value-and-business-architecture')){const file='src/content/'+entry.id+'.md';const raw=beforeEssayVisuals(file,fs.readFileSync(file,'utf8').replaceAll('\r\n','\n'));assert.equal(raw,execFileSync('git',['show','a31ec6405d9de9c6dabc6a854950b24cf59ac89f:'+file],{encoding:'utf8'}).replaceAll('\r\n','\n'),file+': original content and metadata');}
console.log(`Listing order: ${records.length} HTML pages; creation-date order, membership, chapter navigation, history order and all content metadata preserved.`);
if(process.env.LISTING_AUDIT_OUTPUT)fs.writeFileSync(process.env.LISTING_AUDIT_OUTPUT,JSON.stringify(records,null,2)+'\n');
