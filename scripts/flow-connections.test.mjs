import {approvedFactualModel} from './legacy-restoration-fixture.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {execFileSync} from 'node:child_process';import ts from 'typescript';import {load} from 'cheerio';import {preTimelineDiagrams as caseDiagrams} from './timeline-diagram-fixture.mjs';import {layoutFlow} from '../src/lib/flow-layout.mjs';
const old=ts.transpileModule(execFileSync('git',['show','c5877d83:src/data/case-diagrams.ts'],{encoding:'utf8'}),{compilerOptions:{module:ts.ModuleKind.ESNext}}).outputText;
const baseline=(await import('data:text/javascript;base64,'+Buffer.from(old).toString('base64'))).caseDiagrams;
test('connection improvements retain every interactive node, explanation and directed relation',()=>{
 for(const[id,model]of Object.entries(caseDiagrams)){if(approvedFactualModel(id,model))continue;assert.deepEqual(model.nodes,baseline[id].nodes,id);
  const explanation=m=>m.explanation?{...m.explanation,connections:undefined,checks:m.explanation.checks?.map(({yesCondition,noCondition,...check})=>check)}:undefined;assert.deepEqual(explanation(model),explanation(baseline[id]),id+': explanation facts');assert.deepEqual((model.edges||[]).map(e=>[e.from,e.to]),(baseline[id].edges||[]).map(e=>[e.from,e.to]),id);
  for(const e of model.edges||[]){assert(e.label.trim().length>2,id);assert(!/^(?:連携|処理|データ|はい|いいえ|Yes|No|参照|補助)$/.test(e.label),id);}
 }
});
test('all routed paths remain in bounds and every visible connection has a meaning',()=>{
 const models=JSON.parse(fs.readFileSync('src/data/flow-connections.json','utf8'));
 for(const m of [...models,...Object.values(caseDiagrams).filter(m=>m.edges?.length)])for(const width of[320,640]){
  const layout=layoutFlow(m.nodes,m.edges,width);
  for(const n of Object.values(layout.nodes))assert(n.x>=0&&n.y>=0&&n.x+n.w<=layout.width&&n.y+n.h<=layout.height);
  for(const e of m.edges){const p=layout.edges[e.from+':'+e.to];assert(p.path.startsWith('M'));assert(Number.isFinite(p.x)&&Number.isFinite(p.y));assert(e.label.trim());}
 }
});
test('editable SVG variants preserve the modeled labels, directions and line meanings',()=>{
 const models=JSON.parse(fs.readFileSync('src/data/flow-connections.json','utf8'));
 for(const m of models)for(const shape of['wide','narrow'])for(const theme of['light','dark']){
 const file='public/diagrams/connected/'+m.key.replaceAll('/','--')+'-'+shape+'-'+theme+'.svg',$=load(fs.readFileSync(file,'utf8'),{xmlMode:true});
 assert.equal($('[data-node]').length,m.nodes.length,file);assert.equal($('[data-edge]').length,m.edges.length,file);
 for(const e of m.edges){const g=$('[data-edge="'+e.from+':'+e.to+'"]');assert.equal(g.attr('data-meaning'),e.label);assert(g.find('path').attr('marker-end'));assert.equal(!!g.find('path').attr('stroke-dasharray'),!!e.dashed);}
 assert.equal($('script,foreignObject,image').length,0);
 }
});
test('personal asset handoff stays manual and adds no transaction or API operation',()=>{
 const m=JSON.parse(fs.readFileSync('src/data/flow-connections.json','utf8')).find(m=>m.key==='personal-asset/responsibilities');assert(m.nodes.some(n=>n.label.includes('手動で提供')));assert(m.edges.some(e=>e.label==='Markdown出力'));assert(!JSON.stringify(m).match(/APIリクエスト|送金を実行|注文を実行/));
});

test('support arrows name the existing handoff and decision branches use concrete conditions',()=>{
 for(const model of Object.values(caseDiagrams).filter(m=>m.explanation)){
  const ex=model.explanation;
  for(const panel of ex.panels||[])for(const ids of [panel.nodeIds,...(panel.branches||[]).map(b=>b.nodeIds)])for(let i=0;i<ids.length-1;i++){const label=ex.connections?.[ids[i]+':'+ids[i+1]];assert(label?.length>2);assert(!/^(連携|処理|データ)$/.test(label));}
  for(const check of ex.checks||[])assert(check.yesCondition&&check.noCondition);
 }
 assert.equal(caseDiagrams['maintenance-documentation-debt'].edges.find(e=>e.from==='research').dashed,false);
 assert(!caseDiagrams['maintenance-implementation-cycle'].nodes.some(n=>n.id==='retry'),'No unrecorded retry stage');
});
