import {beforeReaderRevision} from './reader-revision-fixture.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import YAML from 'yaml';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import { load } from 'cheerio';
import { compatibilityFor, compatibilityDestination } from '../src/data/compatibility-urls.mjs';
const dir='docs/it-investment-book-20261206';
const ids=JSON.parse(fs.readFileSync(dir+'/review-ids.json','utf8'));
const parse=s=>{const m=s.replace(/\r\n/g,'\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)/);return {data:YAML.parse(m[1]),body:m[2]};};
const source=parse(fs.readFileSync(dir+'/source-integrated.md','utf8'));
const entries=ids.map(id=>({id,...parse(beforeReaderRevision('src/content/'+id+'.md',fs.readFileSync('src/content/'+id+'.md','utf8').replaceAll('\r\n','\n')))}));
const normalize=s=>s.replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/^## まとめ\n/gm,'').replace(/<span id="まとめ" aria-hidden="true"><\/span>/g,'').replace(/^#{2,4} /gm,'# ').replaceAll('本書','本稿').replace(/\s+/g,' ').trim();
test('Book preserves source blocks except the author-withdrawn checklist',()=>{
 const joined=normalize(entries.map(e=>e.body).join('\n\n'));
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

test('Book destination anchors remain while removed duplicate URLs use the shared not-found policy',async()=>{
 const rows=JSON.parse(fs.readFileSync(dir+'/anchor-migration.json','utf8'));
 const processor=await createMarkdownProcessor();
 const rendered=new Map(await Promise.all(entries.map(async e=>[e.id,load((await processor.render(e.body)).code)])));
 for(const row of rows){
  if(row.sourceId==='essays/rethink-work-before-ai')assert(compatibilityFor(row.sourceId));else assert.equal(compatibilityFor(row.sourceId),undefined,row.sourceId);
  const [route,anchor]=row.destination.split('#');
  const target=entries.find(e=>e.id===route.replace(/^\/|\/$/g,''));
  assert(target,row.destination);const $=rendered.get(target.id);assert($('[id]').toArray().some(el=>$(el).attr('id')===decodeURIComponent(anchor)),row.destination);
 }
});

test("author-withdrawn chapter and cover stay outside Book publication",()=>{assert(!ids.includes('essays/ai-investment-strategy/checklist'));assert(!fs.existsSync('src/content/essays/ai-investment-strategy/checklist.md'));assert(!fs.existsSync('public/assets/ai-investment-strategy-cover.svg'));assert.equal(entries[0].data.cover,undefined);});
