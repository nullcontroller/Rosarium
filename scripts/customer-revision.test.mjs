import {beforeTimelineRevision} from './timeline-revision-fixture.mjs';
import {beforePortfolioRevision} from './portfolio-reclassification-fixture.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {execFileSync}from'node:child_process';import YAML from'yaml';import{customerRevision,beforeCustomerRevision}from'./customer-revision-fixture.mjs';
const read=p=>beforeTimelineRevision(p,fs.readFileSync(p,'utf8').replaceAll('\r\n','\n')),body=s=>s.replace(/^---\n[\s\S]*?\n---\n/,''),meta=s=>YAML.parse(s.match(/^---\n([\s\S]*?)\n---/)[1]);
test('historical pre-timeline: customer support revision preserves protected metadata, every table and existing diagram references',()=>{
 assert.equal(customerRevision.entries.length,12);
 for(const e of customerRevision.entries){const current=read(e.file),prior=beforeCustomerRevision(e.file,current);const a=meta(current),b=meta(prior);delete a.summary;delete b.summary;delete a.last_updated;delete b.last_updated;assert.deepEqual(a,b,e.file);const tables=s=>[...body(s).matchAll(/^\|.*$/gm)].map(m=>m[0]);assert.deepEqual(tables(current),tables(prior),e.file);const diagrams=s=>[...s.matchAll(/<div data-(?:case-diagram="[^"]+"|support-dx-diagram)><\/div>/g)].map(m=>m[0]);assert.deepEqual(diagrams(current),diagrams(prior));for(const fragment of e.retained_fragments||[])assert(current.includes('id="'+fragment.from+'"'));}
});
test('historical pre-timeline: current author-confirmed PoC outcomes and new-system scope remain distinct from projections',()=>{
 const cover=read('src/content/cases/customer-support-ai-dx.md'),result=read('src/content/cases/customer-support-ai-dx/poc-metadata-improvement.md');for(const text of ['72％','96％','24パーセントポイント','4％','720件','400時間','280時間','実測ではなく','新規設計・構築'])assert(cover.includes(text),text);for(const text of ['94％','100％','125時間','120時間','本番での回答品質と業務削減効果は確認していません'])assert(result.includes(text),text);assert(!cover.includes('不適切な自動回答'));assert(!cover.includes('全面導入を見送'));
 for(const file of ['src/data/case-diagrams.ts','src/data/flow-connections.json'])assert.equal(beforePortfolioRevision(file,read(file)),execFileSync('git',['show',customerRevision.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n'),file);
});
