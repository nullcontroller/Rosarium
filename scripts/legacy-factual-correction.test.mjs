import {beforePresentationRevision} from './presentation-revision-fixture.mjs';
import {stripTypeScriptTypes} from 'node:module';
import {beforeStaticRevision} from './static-revision-fixture.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {execFileSync} from 'node:child_process';
const historicalModels=beforePresentationRevision('src/data/case-diagrams.ts',fs.readFileSync('src/data/case-diagrams.ts','utf8').replaceAll('\r\n','\n'));
const {caseDiagrams}=await import('data:text/javascript;base64,'+Buffer.from(stripTypeScriptTypes(historicalModels)).toString('base64'));import {factualCorrection,digest,splitSource,approvedFactualModel,beforeFactualCorrection} from './legacy-restoration-fixture.mjs';
const read=p=>beforeStaticRevision(p,fs.readFileSync(p,'utf8').replaceAll('\r\n','\n'));
test('the seven approved Zenn chapters and their metadata remain byte-identical to the reviewed restoration',()=>{
 const paths=execFileSync('git',['ls-tree','-r','--name-only',factualCorrection.baseline,'--','src/content/cases/three-ai-maintenance'],{encoding:'utf8'}).trim().split('\n');assert.equal(paths.length,7);
 for(const p of paths)assert.equal(read(p),execFileSync('git',['show',factualCorrection.baseline+':'+p],{encoding:'utf8'}).replaceAll('\r\n','\n'),p);
});
test('the cover retains the config.yaml synopsis verbatim apart from shared headings, the diagram and Markdown line breaks',()=>{
 const cover=read('src/content/cases/three-ai-maintenance.md');let body=splitSource(cover).body.replace(/^## [^\n]+\n\n/gm,'').replace(/<div data-case-diagram="three-ai-maintenance"><\/div>\n\n/,'').replaceAll('  \n','\n').replace(/^- (?=(?:GPT|GitHub Copilot|Microsoft 365 Copilot)：)/gm,'').replace(/^\n/,'').replace(/\n$/,'');assert.equal(digest(body),factualCorrection.config_summary_sha256);
 assert.equal(splitSource(cover).frontmatter,splitSource(beforeFactualCorrection('src/content/cases/three-ai-maintenance.md',cover)).frontmatter);
});
test('all twelve diagrams are accounted for and the six corrected models have exact reviewed hashes',()=>{
 assert.equal(factualCorrection.diagrams.length,12);assert.equal(factualCorrection.diagrams.filter(e=>e.changed).length,6);
 for(const row of factualCorrection.diagrams){const m=caseDiagrams[row.id];assert.equal(digest(JSON.stringify(m)),row.after_sha256);if(row.changed)assert(approvedFactualModel(row.id,m));assert(!/過去資料|過去背景|背景事情|過去経緯|過去の経緯|初期値へ|ビルド|プロンプトも人が確認/.test(JSON.stringify(m)),row.id);}
});
test('the chapter five chain preserves the unreviewed prompt handoff and validates the generated artifact later',()=>{
 const m=caseDiagrams['maintenance-reviewed-handoff'];assert.deepEqual(m.nodes.map(n=>n.id),['code','prompt','unchanged','structure','verify','deliver','excel','review','approve']);
 assert.deepEqual(m.edges.map(e=>[e.from,e.to]),m.nodes.slice(1).map((n,i)=>[m.nodes[i].id,n.id]));assert(m.nodes.find(n=>n.id==='unchanged').description.includes('そのまま次の工程で利用'));assert(m.nodes.find(n=>n.id==='verify').description.includes('実際のコードと照合'));
});
