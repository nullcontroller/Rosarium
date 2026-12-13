import {beforeReaderRevision} from './reader-revision-fixture.mjs';
import { standaloneIntegrationPlans } from "../src/data/standalone-integrations.mjs";
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import YAML from 'yaml';
import {createHash} from 'node:crypto';
import {recentGrowth} from '../src/data/recent-growth.ts';
import { originalHistory, changeText } from './renewal-test-helpers.mjs';

const baseline='38ccce9fb4329e472281e4a8f8c1fb69d3d0d217';
const id='software-engineering/engineering-judgment-in-ai-code-review';
const read=f=>beforeReaderRevision(f,fs.readFileSync(f,'utf8').replaceAll('\r\n','\n'));
const old=f=>execFileSync('git',['show',`${baseline}:${f}`],{encoding:'utf8'}).replaceAll('\r\n','\n');
const metadata=t=>YAML.parse(t.match(/^---\n([\s\S]*?)\n---/)[1]);
const body=t=>t.replace(/^---\n[\s\S]*?\n---/,'').replace(/\[([^\]]+)\]\([^)]*\)/g,'$1');

test('approved duplicate investigation article is removed; the original Book URL remains',()=>{
 assert(!fs.existsSync('src/content/'+id+'.md'));
 const file='src/content/cases/ai-technical-investigation.md';
 assert.equal(metadata(read(file)).published_at,metadata(old(file)).published_at);
});

test('the Book preserves historical bodies outside the explicitly recorded editorial revisions and all first-publication dates',()=>{
 const revisions=JSON.parse(read('docs/visual-editorial/investigation-body-revisions.json'));
 assert.deepEqual(revisions.map(r=>r.file.split('/').at(-1)),['crash-resolution.md','memory-leak-investigation.md','reusable-method.md']);
 const files=execFileSync('git',['ls-tree','-r','--name-only',baseline,'src/content/cases/ai-technical-investigation.md','src/content/cases/ai-technical-investigation'],{encoding:'utf8'}).trim().split('\n');
 for(const f of files.filter(f=>fs.existsSync(f))){const revision=revisions.find(r=>r.file===f);if(revision){const prior=execFileSync('git',['show','9fa597b0dc8f9b213fe629e12c5ec2ec49f25977:'+f],{encoding:'utf8'}).replaceAll('\r\n','\n');assert.equal(body(read(f)),body(prior),f);}else assert.equal(body(read(f)),body(old(f)),f);assert.equal(metadata(read(f)).published_at,metadata(old(f)).published_at,f);}
});

test('November 27 retirement text and prior records remain without a dead article link',()=>{
 const day=recentGrowth.filter(e=>e.date==='2026-11-27');assert.equal(day.length,1);
 assert.equal(day[0].topics.find(t=>t.title.includes('障害調査')).title,'障害調査に関する旧記事をBookへ集約');
 for(const date of ['2026-10-16','2026-10-18','2026-11-27'])assert.deepEqual(recentGrowth.find(e=>e.date===date).changes.map(changeText),originalHistory().find(e=>e.date===date).changes.map(changeText));
 assert.equal(recentGrowth.find(e=>e.date==='2026-11-26').topics.length,5);
});
