import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import {execFileSync} from 'node:child_process';import {load} from 'cheerio';import YAML from 'yaml';
import {dateLineage,verifyDateRestoration} from './date-lineage-fixture.mjs';
const sourceOnly=process.argv.includes('--source-only'),root=sourceOnly?null:process.argv[2]??'dist';
const rows=verifyDateRestoration(),dates=new Map(rows.map(r=>[r.id,r.createdAfter]));
const jst=value=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(value));
for(const row of rows){
 assert.match(row.createdAfter,/^\d{4}-\d{2}-\d{2}$/);assert.equal(new Date(row.createdAfter+'T00:00:00Z').toISOString().slice(0,10),row.createdAfter);
 const p=row.evidence.find(e=>e.repository==='rosarium');assert(p,row.id);
 assert.equal(execFileSync('git',['rev-parse',p.commit+':'+p.path],{encoding:'utf8'}).trim(),p.blob,row.id);
 if(row.creationBasis==='git-first-manuscript')assert.equal(row.createdAfter,jst(p.authorTimestamp),row.id);
 if(row.creationBasis==='predecessor-profile'){
  const e=row.evidence.find(e=>e.repository==='career');assert(e);assert.equal(row.createdAfter,jst(e.authorTimestamp));
  const first=execFileSync('git',['show',p.commit+':'+p.path],{encoding:'utf8'});assert(first.includes('career-profile'),row.id+': predecessor identity');
 }
 if(row.creationBasis==='author-zenn-fallback')assert.equal(row.createdAfter,dateLineage.policy.zennUnknownCreation);
 assert(row.createdAfter<=row.lastUpdated,row.id);
 if(!root)continue;
 const route=row.id==='career/overview'?'career':row.id,target=path.join(root,route,'index.html');
 if(fs.existsSync(target)){const $=load(fs.readFileSync(target,'utf8'));if(row.id==='career/overview'){assert.equal($('meta[name="last-updated"]').attr('content'),row.lastUpdated);continue;}if(!$('meta[http-equiv="refresh"]').length){assert.equal($('.document-header .content-created-at time,.book-introduction-metadata .content-created-at time,.career-profile .content-created-at time,main > header .content-created-at time,main .content-created-at time').first().attr('datetime'),row.createdAfter,row.id);}}
}
if(root){const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);for(const file of walk(root).filter(f=>f.endsWith('.html'))){const $=load(fs.readFileSync(file,'utf8'));$('[data-content-id]').each((_,el)=>{const id=$(el).attr('data-content-id');assert.equal($(el).find('.content-created-at time').attr('datetime'),dates.get(id),file+': '+id);});assert.equal($('.masthead a[href="/garden-notes/"],.sidebar a[href="/garden-notes/"],.sidebar [data-nav-group="records"]').length,0,file);}}
console.log(`${rows.length} creation dates verified against original identities and explicit author fallback; publication/update/body preservation and ${root??'source-only'} dates verified.`);
