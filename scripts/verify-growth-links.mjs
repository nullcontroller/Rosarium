import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import{load}from'cheerio';import YAML from'yaml';
import{recentGrowth,growthChangeTargets}from'../src/data/recent-growth.ts';import{manualRoutes}from'../src/lib/public-routes.ts';import{publicEntry,activeEntry,url}from'../src/lib/site.ts';
const root=process.argv[2]??'dist';
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const entries=walk('src/content').filter(f=>f.endsWith('.md')).map(f=>{const id=path.relative('src/content',f).replaceAll('\\','/').replace(/\.md$/,'');return{id,collection:id.startsWith('career/')?'career':'pages',data:YAML.parse(fs.readFileSync(f,'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)[1])};});
const current=new Set(entries.filter(e=>publicEntry(e)&&activeEntry(e)).map(e=>e.id==='career/overview'?'career':e.id));
const allowed=p=>current.has(p)||manualRoutes.includes(p);
let total=0;const report=[];
for(const file of ['index.html','garden-notes/index.html']){
 const $=load(fs.readFileSync(root+'/'+file));
 for(const node of $('[data-growth-date]').toArray()){
  const date=$(node).attr('data-growth-date'),entry=recentGrowth.find(e=>e.date===date);assert(entry,date);
  const expected=[...(entry.topics??[]).flatMap(t=>(t.links??[]).map(l=>l.path)),...(entry.relatedLinks??[]).map(l=>l.path),...entry.changes.flatMap(growthChangeTargets).map(id=>id==='career/overview'?'career':id)].filter(allowed);
  const actual=$(node).find('a[href]').map((_,e)=>$(e).attr('href')).get();
  for(const p of expected)assert(actual.includes(url(p)),file+': '+date+' missing '+p);
  for(const href of actual){const p=href.replace(/^\/+|\/+$/g,'');assert(allowed(p),file+': unpublished/unknown target '+href);assert(fs.existsSync(path.join(root,p,'index.html')),href);}
  assert($(node).find('a').toArray().every(e=>$(e).text().trim()));
  if(date==='2026-12-26')for(const p of ['essays/business-value-and-business-architecture','essays','career'])assert(actual.includes(url(p)),file+': latest three targets');
  const list=$(node).find('[data-growth-targets]'),links=list.find('a').length,compact=$(node).attr('data-growth-compact')==='true',disclosure=$(node).find('[data-growth-target-details]');
  assert.equal(disclosure.length,compact && links>3 ? 1 : 0,file+': bounded disclosure');
  if(disclosure.length){assert.equal(disclosure.attr('open'),undefined);assert.equal(disclosure.find('[data-growth-targets]').length,1);assert(disclosure.find('summary').text().includes(String(links)));}
  assert.equal($(node).find('[data-growth-target-details] time,[data-growth-target-details] h3,[data-growth-target-details] p.content-summary').length,0);
  total+=actual.length;report.push({file,date,links:actual});
 }
}
console.log(`Garden Notes: ${report.length} rendered daily records and ${total} current-public target links; explicit IDs only, no draft/deleted/unknown destinations.`);
if(process.env.GROWTH_LINK_AUDIT_OUTPUT)fs.writeFileSync(process.env.GROWTH_LINK_AUDIT_OUTPUT,JSON.stringify(report,null,2)+'\n');
