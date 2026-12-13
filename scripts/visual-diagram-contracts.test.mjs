import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {load} from 'cheerio';

test('integrating duplicate notices preserves every specific SVG label and geometry',()=>{
 const rows=JSON.parse(fs.readFileSync('docs/visual-quality/duplicate-notice-integrations.json'));
 assert.equal(rows.length,30);
 for(const row of rows){
  const $=load(fs.readFileSync('public'+row.asset,'utf8'),{xmlMode:true});
  assert(row.retainedCaption.length>0);
  for(const removed of row.removedLabels)assert(!$('text').toArray().some(n=>$(n).text()===removed));
  assert(+$('svg').attr('height')<=row.oldHeight);
  $('svg').removeAttr('height').removeAttr('viewBox');
  assert.equal(createHash('sha256').update($.xml()).digest('hex'),row.preservedGeometryAndSpecificLabelsSha256,row.asset);
 }
});

test('absorbing-mask illustration encodes the unchanged probabilities in bar widths',()=>{
 for(const theme of ['light','dark']){
  const $=load(fs.readFileSync(`public/diagrams/math-phase-three/diffusion-mask-${theme}.svg`,'utf8'),{xmlMode:true});
  const rows=[[130,[.6,.4]],[250,[.3,.2,.5]],[370,[1]]];
  for(const [y,probabilities] of rows){
   const widths=$(`rect[y="${y}"]`).toArray().map(n=>+$(n).attr('width'));
   assert.equal(widths.length,probabilities.length);
   assert(Math.abs(widths.reduce((a,b)=>a+b,0)-412)<1e-9);
   widths.forEach((w,i)=>assert(Math.abs(w/412-probabilities[i])<1e-12));
  }
  for(const values of ['A: 0.6 / B: 0.4 / M: 0.0','A: 0.3 / B: 0.2 / M: 0.5','A: 0.0 / B: 0.0 / M: 1.0'])assert($('text').text().includes(values));
 }
});
import {caseDiagrams} from '../src/data/case-diagrams.ts';

test('maintenance flow places separate policy and specification approvals before implementation',()=>{
 const model=caseDiagrams['maintenance-delivery-flow'];
 assert.deepEqual(model.nodes.map(n=>n.id),['premise','policy','policyApproval','investigate','document','review','correct','approve','implement','test','externalEvaluation']);
 const incoming=id=>model.edges.filter(e=>e.to===id);
 assert.deepEqual(incoming('implement').map(e=>e.from),['approve']);
 assert.deepEqual(incoming('test').map(e=>e.from),['implement']);
 assert(model.edges.some(e=>e.from==='policy'&&e.to==='policyApproval'));
 assert(model.edges.some(e=>e.from==='policyApproval'&&e.to==='investigate'));
 assert(model.edges.some(e=>e.from==='correct'&&e.to==='review'));
 assert(!model.edges.some(e=>e.from==='review'&&e.to==='implement'));
 assert.deepEqual(model.edges.filter(e=>e.dashed).map(e=>[e.from,e.to]),[['test','externalEvaluation']]);assert(model.nodes.find(n=>n.id==='implement').label.includes('UTコード'));assert(model.nodes.find(n=>n.id==='test').label.includes('結果評価'));assert(model.groups.find(g=>g.ids.includes('externalEvaluation')).title==='外部委託');
});
