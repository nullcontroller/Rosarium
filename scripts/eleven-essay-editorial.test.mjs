import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {investmentRestoration,verifyInvestmentRestoration,beforeEssayEditorial} from './investment-restoration-fixture.mjs';
const works=JSON.parse(fs.readFileSync('docs/reviews/eleven-essay-editorial-20261214/works.json','utf8'));
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r\n','\n');
const original=f=>execFileSync('git',['show','1f9585abe1ed2fc96cbbbf551863f013b0225992:'+f],{encoding:'utf8'}).replaceAll('\r\n','\n');
const body=s=>s.replace(/^---\n[\s\S]*?\n---\n/,'');
test('Celine editorial plan keeps nine core and two supporting works without E03 or E41 revival',()=>{
 assert.equal(works.length,11);assert.equal(works.filter(w=>w.role==='中核').length,9);assert.equal(works.filter(w=>w.role==='補助').length,2);assert.equal(new Set(works.map(w=>w.id)).size,11);
 for(const w of works)assert.equal(createHash('sha256').update(read(w.file)).digest('hex'),w.sha256,w.id);
 assert(!fs.existsSync('src/content/essays/ai-career-market.md'));
 assert.equal(read('src/content/essays/trust-in-ai-generated-content.md'),original('src/content/essays/trust-in-ai-generated-content.md'));
});
test('review candidates preserve original source provenance, draft isolation and exact current hashes',()=>{
 verifyInvestmentRestoration();assert.equal(investmentRestoration.additionalRestorations.length,3);
 assert.throws(()=>beforeEssayEditorial('src/content/essays/ai-capability-and-organization.md','unapproved mutation'),/unrecognized historical/);
 for(const n of [4,10,11]){const w=works[n-1];assert.equal(body(read(w.file)),body(original(w.file)),w.id);}
});
test('E03 experience judgment and E41 author responsibility have focused successors',()=>{
 const role=read(works[1].file),review=read(works[8].file);
 for(const text of ['担当工程','判断','責任','成果','Enablement','UTコード','評価工程'])assert(role.includes(text),text);
 for(const text of ['Verification','Validation','110','108','同じ誤った仕様','著者が理解し、公開する内容を確定する'])assert(review.includes(text),text);
 assert(!role.includes('2028年'));assert(!role.includes('70%'));
});
test('cases, personal projects, hypothetical studies and pending source publications are unchanged',()=>{
 const files=execFileSync('git',['ls-tree','-r','--name-only','1f9585abe1ed2fc96cbbbf551863f013b0225992','--','src/content/cases','src/content/career'],{encoding:'utf8'}).trim().split('\n');
 for(const file of files)assert.equal(read(file),original(file),file);
 for(const file of Object.keys(investmentRestoration.protectedFiles))assert.equal(read(file),original(file),file);
});
