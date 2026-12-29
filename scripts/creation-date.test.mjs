import {removedPersonalManuscripts} from "./personal-retirement-fixture.mjs";
import {investmentRestoration,verifyInvestmentRestoration,restoredEssayIds} from './investment-restoration-fixture.mjs';
import {beforeParagraphLayout} from './paragraph-layout-fixture.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {execFileSync} from 'node:child_process';import YAML from 'yaml';import {compareCreationDate,compareEssayOrder} from '../src/lib/creation-date.mjs';
const entry=(id,created_at,last_updated='2099-12-31',published_at='2099-12-31')=>({id,data:{created_at,last_updated,published_at}});
test('creation sort ignores update/publication dates and sorts newest first',()=>{const a=entry('old','2020-01-01'),b=entry('new','2021-01-01','2000-01-01','2000-01-01');assert.deepEqual([a,b].sort(compareCreationDate).map(e=>e.id),['new','old']);});
test('same creation dates have a deterministic ID order; missing dates never borrow publication dates',()=>{assert.deepEqual([entry('b','2021-01-01'),entry('a','2021-01-01'),entry('missing',undefined)].sort(compareCreationDate).map(e=>e.id),['a','b','missing']);});
test('all retained article bodies, original publication dates and last updates are unchanged by adding creation metadata',()=>{const files=fs.readdirSync('src/content',{recursive:true}).filter(f=>f.endsWith('.md') && f.replaceAll('\\','/') !== 'essays/business-value-and-business-architecture.md');assert.equal(files.length,80-removedPersonalManuscripts.length);verifyInvestmentRestoration();for(const f of files.filter(f=>!restoredEssayIds().includes(f.replaceAll("\\","/").replace(/\.md$/,"")))){const file='src/content/'+f.replaceAll('\\','/');const current=beforeParagraphLayout(file,fs.readFileSync(file,'utf8').replaceAll('\r\n','\n'));const previous=execFileSync('git',['show','5540ee16:'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');assert.equal(current.replace(/^created_at:.*\n/m,''),previous,file);const d=YAML.parse(current.match(/^---\n([\s\S]*?)\n---/)[1]);assert.match(d.created_at,/^\d{4}-\d{2}-\d{2}$/);assert(d.created_at<=d.last_updated,file);}});

test("essay ordering interleaves books and standalone works by creation date",()=>{
 const serial=(id,date)=>({...entry(id,date),data:{...entry(id,date).data,series:id,order:0}});
 const rows=[entry("single-b","2030-01-01"),serial("series-old","2020-01-01"),entry("single-a","2030-01-01"),serial("series-new","2021-01-01"),entry("single-old","2019-01-01")];
 assert.deepEqual(rows.sort(compareEssayOrder).map(e=>e.id),["single-a","single-b","series-new","series-old","single-old"]);
 assert.deepEqual(rows.sort(compareCreationDate).map(e=>e.id),["single-a","single-b","series-new","series-old","single-old"]);
});
