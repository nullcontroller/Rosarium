import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import YAML from 'yaml';
const dir='docs/it-investment-book-20261206';
const ids=JSON.parse(fs.readFileSync(dir+'/review-ids.json','utf8'));
const parse=s=>{const m=s.replace(/\r\n/g,'\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)/);return {data:YAML.parse(m[1]),body:m[2]};};
const source=parse(fs.readFileSync(dir+'/source-integrated.md','utf8'));
const entries=ids.map(id=>({id,...parse(fs.readFileSync('src/content/'+id+'.md','utf8'))}));
const normalize=s=>s.replace(/^#{2,4} /gm,'# ').replaceAll('本書','本稿').replace(/\s+/g,' ').trim();
test('Book preserves every source block, including formulas and references',()=>{
 const joined=normalize(entries.map(e=>e.body).join('\n\n'));
 for(const block of source.body.split(/\n\s*\n/).filter(s=>s.trim())) assert(joined.includes(normalize(block)),block.slice(0,120));
 assert.deepEqual(entries.slice(1).map(e=>e.data.order),Array.from({length:14},(_,i)=>i+1));
});
test('Book is nonpublic and all twelve illustrations occur once',()=>{
 for(const e of entries){assert.equal(e.data.status,'draft');assert.equal(e.data.public,false);assert.equal(e.data.publication_format,'book');assert.equal(e.data.series,'ai-investment-strategy');}
 const get=s=>[...s.matchAll(/<figure class="diagram diagram-static editorial-figure">/g)].length;
 assert.equal(get(source.body),12);assert.equal(entries.reduce((n,e)=>n+get(e.body),0),12);
});
test('all 45 migration proposals have direct Book destinations',()=>{
 const rows=JSON.parse(fs.readFileSync(dir+'/anchor-migration.json','utf8'));assert.equal(rows.length,45);
 for(const r of rows){assert(r.destination.startsWith('/essays/ai-investment-strategy/'));assert(r.destination.includes('#'));assert(ids.includes(r.destination.split('#')[0].replace(/^\/|\/$/g,'')));}
});
