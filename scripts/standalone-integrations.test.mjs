import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import YAML from 'yaml';
import {standaloneIntegrationPlans as plans} from '../src/data/standalone-integrations.mjs';
import {compatibilityFor,compatibilityDestination,compatibilityUrls} from '../src/data/compatibility-urls.mjs';
import {buildBookmarkCatalog} from '../src/lib/bookmark-catalog.mjs';
import {resolveBookmark} from '../src/lib/bookmarks.mjs';
import {contentHistory} from '../src/data/content-history.ts';
const read=id=>fs.readFileSync('src/content/'+id+'.md','utf8');
const data=raw=>YAML.parse(raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
const body=raw=>raw.replaceAll('\r\n','\n').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/,'');
const base='f132bb5fb2bfe2c893dc68def282d8bc681e8ec4';
test('seven approved sources keep original body, publication date and identity while retiring',()=>{
 assert.equal(plans.length,7);assert.equal(new Set(plans.map(p=>p.sourceId)).size,7);
 for(const p of plans){const raw=read(p.sourceId),old=execFileSync('git',['show',base+':src/content/'+p.sourceId+'.md'],{encoding:'utf8'});assert.equal(body(raw),body(old));assert.equal(data(raw).published_at,data(old).published_at);assert.equal(data(raw).lifecycle,'retired');assert.equal(data(read(p.targetId)).lifecycle??'active','active');assert.deepEqual(compatibilityFor(p.sourceId),p.compatibility);}
});
test('every registered old fragment goes directly to its preserved section without redirect chains',()=>{
 for(const p of plans){assert(Object.keys(p.compatibility.fragments).length>0);for(const [fragment,target] of Object.entries(p.compatibility.fragments)){assert.equal(compatibilityDestination(p.compatibility,new URL('https://rosarium-tech.com/'+p.sourceId+'/?q=kept#'+encodeURIComponent(fragment))).pathname,'/'+p.targetId+'/');assert(!compatibilityUrls.some(r=>r.from===new URL(target,'https://rosarium-tech.com').pathname));assert(read(p.targetId).includes('id="'+decodeURIComponent(target.split('#')[1])+'"'));}}
});
test('existing bookmark identity and saved object survive; successor opens the corresponding section',()=>{
 for(const p of plans){const entries=[p.sourceId,p.targetId].map(id=>({collection:'pages',id,data:data(read(id))}));const catalog=buildBookmarkCatalog(entries);const saved={collection:'pages',id:p.sourceId,addedAt:'2026-11-01T00:00:00.000Z',titleSnapshot:'保存済み',urlSnapshot:'https://rosarium-tech.com/'+p.sourceId+'/'};const before=JSON.stringify(saved);assert.equal(resolveBookmark(saved,catalog).url,p.compatibility.to);assert.equal(JSON.stringify(saved),before);assert.equal(catalog.records.find(r=>r.id===p.sourceId).canAdd,false);assert.equal(catalog.records.find(r=>r.id===p.targetId).canAdd,true);}
});
test('the original integration history survives subsequent revisions and dates match latest lifecycle events',()=>{
 for(const p of plans){for(const [id,type] of [[p.sourceId,'integrated'],[p.targetId,'revised']]){const d=data(read(id)),history=contentHistory(id,d);assert.equal(history[0].type,'published');assert(history.some(e=>e.date==='2026-12-04'&&e.type===type));assert.equal(d.last_updated,history.filter(e=>e.type===type).map(e=>e.date).sort().at(-1));if(type==='integrated')assert.equal(d.last_updated,'2026-12-04');}}
});
