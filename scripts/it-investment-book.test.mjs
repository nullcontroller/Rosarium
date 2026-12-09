import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import YAML from 'yaml';
import { compatibilityFor, compatibilityDestination } from '../src/data/compatibility-urls.mjs';
const dir='docs/it-investment-book-20261206';
const ids=JSON.parse(fs.readFileSync(dir+'/review-ids.json','utf8'));
const parse=s=>{const m=s.replace(/\r\n/g,'\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)/);return {data:YAML.parse(m[1]),body:m[2]};};
const source=parse(fs.readFileSync(dir+'/source-integrated.md','utf8'));
const entries=ids.map(id=>({id,...parse(fs.readFileSync('src/content/'+id+'.md','utf8'))}));
// The approved ECRS retitling changes this link label only; preserve the historical source.
const normalize=s=>s.replaceAll('[AI化する前に、業務そのものを疑う](/essays/rethink-work-before-ai/)','[AI導入の前に、業務を再設計せよ ― ECRSによる業務改革](/essays/rethink-work-before-ai/)').replace(/^## まとめ\n/gm,'').replace(/<span id="まとめ" aria-hidden="true"><\/span>/g,'').replace(/^#{2,4} /gm,'# ').replaceAll('本書','本稿').replace(/\s+/g,' ').trim();
test('Book preserves source blocks except the withdrawn checklist and approved ECRS link retitling',()=>{
 const joined=normalize(entries.map(e=>e.body).join('\n\n'));
 assert(entries.find(e=>e.id.endsWith('/to-be-and-requirements')).body.includes('[AI導入の前に、業務を再設計せよ ― ECRSによる業務改革](/essays/rethink-work-before-ai/)'));
 for(const block of source.body.replace(/### IT投資と業務改革の判断チェック[\s\S]*?(?=## まとめ)/, "").split(/\n\s*\n/).filter(s=>s.trim() && s.trim()!=="## まとめ")) assert(joined.includes(normalize(block)),block.slice(0,120));
 assert.deepEqual(entries.slice(1).map(e=>e.data.order),Array.from({length:13},(_,i)=>i+1));
});
test('Approved Book is public and all twelve illustrations occur once',()=>{
 for(const e of entries){assert.equal(e.data.status,'published');assert.equal(e.data.public,true);assert.equal(e.data.publication_format,'book');assert.equal(e.data.series,'ai-investment-strategy');}
 const get=s=>[...s.matchAll(/<figure class="diagram diagram-static editorial-figure">/g)].length;
 assert.equal(get(source.body),12);assert.equal(entries.reduce((n,e)=>n+get(e.body),0),12);
});
test('all 45 migration proposals have direct Book destinations',()=>{
 const rows=JSON.parse(fs.readFileSync(dir+'/anchor-migration.json','utf8'));assert.equal(rows.length,45);
 for(const r of rows){assert(r.destination.startsWith('/essays/ai-investment-strategy/'));assert(r.destination.includes('#'));assert(ids.includes(r.destination.split('#')[0].replace(/^\/|\/$/g,'')));}
});

test("author-withdrawn chapter and cover stay outside Book publication",()=>{ assert(!ids.includes("essays/ai-investment-strategy/checklist")); assert(!fs.existsSync("src/content/essays/ai-investment-strategy/checklist.md")); assert(!fs.existsSync("public/assets/ai-investment-strategy-cover.svg")); assert.equal(entries[0].data.cover,undefined); });

test("all 45 approved legacy anchors use the registered direct Book migration",()=>{ const rows=JSON.parse(fs.readFileSync(dir+"/anchor-migration.json","utf8")); for(const r of rows){const record=compatibilityFor(r.sourceId); assert(record,r.sourceId); assert.equal(record.fragments[r.oldAnchor],r.destination); const url=compatibilityDestination(record,new URL("https://rosarium-tech.com/"+r.sourceId+"/?kept=1#"+encodeURIComponent(r.oldAnchor))); const expected=new URL(r.destination,"https://rosarium-tech.com"); assert.equal(url.pathname,expected.pathname); assert.equal(url.hash,expected.hash); assert.equal(url.searchParams.get("kept"),"1"); }});
