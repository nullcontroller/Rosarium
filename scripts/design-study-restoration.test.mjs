import {beforeDesignRevision} from './design-revision-fixture.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import YAML from 'yaml';
import ts from 'typescript';
import { designStudies, designStudyIds, designStudyCoverId, designStudyRestorationSource } from '../src/data/design-studies.mjs';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:16*1024*1024});
const read=p=>fs.readFileSync(p,'utf8').replaceAll('\r\n','\n');
const parse=raw=>{const m=raw.match(/^---\n([\s\S]*?)\n---\n/);return {data:YAML.parse(m[1]),body:raw.slice(m[0].length)};};
const moduleFrom=async raw=>import('data:text/javascript;base64,'+Buffer.from(ts.transpileModule(raw,{compilerOptions:{module:ts.ModuleKind.ESNext}}).outputText).toString('base64'));
test('restore precisely the approved cover and six original virtual cases, preserving every body byte and original metadata',()=>{
 assert.equal(designStudies.length,5);assert.equal(designStudyIds.length,6);assert.equal(new Set(designStudyIds).size,6);
 const order=[designStudyCoverId,...designStudies.map(s=>s.id)];
 for(const [i,id] of order.entries()){
  const file=`src/content/${id}.md`,old=parse(git('show',`${designStudyRestorationSource}:${file}`)),current=parse(beforeDesignRevision(file,read(file)));
  assert.equal(current.body,old.body,id);
  assert.equal(current.data.publication_format,'book');assert.equal(current.data.series,'design-studies');assert.equal(parse(read(file)).data.order,i);
  assert.equal(current.data.created_at,i===0?'2026-11-25':'2026-11-23');
  const {created_at,series,series_title,order,publication_format,...retained}=current.data;
  const {publication_format:oldFormat,...original}=old.data;
  assert.deepEqual(retained,original,id);assert.equal(series_title,'実務から広げるシステム設計ケーススタディ');assert.equal(oldFormat,'article');
  assert.match(current.body,/仮想設計ケーススタディ/);
 }
});
test('six restored interactive models retain their original nodes, connections, labels and descriptions',async()=>{
 const file='src/data/design-study-diagrams.ts',raw=read(file);
 assert.equal(beforeDesignRevision(file,raw),git('show',`${designStudyRestorationSource}:${file}`).replaceAll('\r\n','\n'));
 const {designStudyDiagrams}=await moduleFrom(raw);
 const used=designStudyIds.flatMap(id=>[...read(`src/content/${id}.md`).matchAll(/data-case-diagram="([^"]+)"/g)].map(m=>m[1]));
 assert.equal(used.length,4);assert.deepEqual([...used].sort(),Object.keys(designStudyDiagrams).sort());
 for(const [id,model] of Object.entries(designStudyDiagrams)){
  const ids=new Set(model.nodes.map(n=>n.id));assert.equal(ids.size,model.nodes.length,id);
  for(const edge of model.edges){assert(ids.has(edge.from),id);assert(ids.has(edge.to),id);}
  for(const layout of Object.values(model.layouts))for(const node of ids)assert(layout.nodes[node],id+':'+node);
 }
});
test('real work and virtual cases are separated without restoring legacy pages or dependencies',()=>{
 const listing=read('src/pages/cases.astro');assert.match(listing,/title: "プロジェクト実績"/);assert.match(listing,/title: "実務改善事例"/);assert.doesNotMatch(listing,/id="virtual-cases"/);
 for(const file of ['src/components/DesignStudiesList.astro','src/components/DesignStudiesGateway.astro','src/pages/cases/design-studies.astro'])assert(!fs.existsSync(file),file);
 for(const file of ['package.json','package-lock.json'])assert.equal(read(file),git('show',`f0336535838f10fb3b37156e0c3ef4bc83934dfc:${file}`).replaceAll('\r\n','\n'));
});
