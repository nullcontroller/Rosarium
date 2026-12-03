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

test('vertical maintenance flow preserves all stages and reference paths at readable widths',()=>{
 const model=caseDiagrams['maintenance-delivery-flow'];
 assert.deepEqual(model.nodes.map(n=>n.id),['premise','investigate','review','correct','implement','approve','existing']);
 assert.deepEqual(model.edges.map(e=>`${e.from}:${e.to}`),['premise:investigate','investigate:review','review:correct','correct:implement','correct:review','review:approve','correct:approve','implement:existing']);
 const layout=model.layouts.mobile;
 assert.equal(layout.width,320);
 for(const node of Object.values(layout.nodes))assert(node.x>=0&&node.y>=0&&node.x+node.w<=layout.width&&node.y+node.h<=layout.height);
 const stages=['premise','investigate','review','correct','implement'];
 for(const [i,id] of stages.entries()){
  assert(layout.nodes[id].w>=176);
  if(i)assert(layout.nodes[id].y>layout.nodes[stages[i-1]].y+layout.nodes[stages[i-1]].h);
  const node=model.nodes.find(n=>n.id===id);
  assert.equal((node.mobileLabel||node.label).replace(/[\n・]/g,''),node.label.replace(/・/g,''),'Retain the complete stage names');
 }
 for(const e of model.edges)assert(layout.edges[`${e.from}:${e.to}`].path);
 assert.equal(model.edges.find(e=>e.from==='correct'&&e.to==='implement').label,'差分なし');
 assert.equal(model.edges.find(e=>e.from==='correct'&&e.to==='review').label,'差分あり');
});
