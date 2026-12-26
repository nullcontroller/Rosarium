import {publicEntry} from '../src/lib/site.ts';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import YAML from 'yaml';
import { essayCategories, essayCategoryFor, essayCategoryPath } from '../src/data/essay-categories.mjs';
import { buildBreadcrumbs } from '../src/lib/breadcrumbs.mjs';
const sources=fs.readdirSync('src/content',{recursive:true}).filter(file=>file.endsWith('.md')).map(file=>({id:file.replaceAll('\\','/').slice(0,-3),data:YAML.parse(fs.readFileSync('src/content/'+file,'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)[1])}));
test('all retained essay entrances belong to exactly one reading purpose; chapters inherit the cover',()=>{
 const essays=sources.filter(e=>!e.id.startsWith('cases/')&&!e.id.startsWith('career/')&&publicEntry(e));
 const roots=essays.filter(e=>!e.data.series||e.data.order===0);
 const ids=essayCategories.flatMap(category=>category.ids);
 assert.equal(ids.length,12);assert(ids.includes("essays/business-value-and-business-architecture"));assert.equal(new Set(ids).size,ids.length);
 assert.deepEqual(ids.filter(id=>sources.some(e=>e.id===id&&publicEntry(e))).sort(),roots.map(e=>e.id).sort());
 for(const entry of essays){const category=essayCategoryFor(entry);assert(category,entry.id);if(entry.data.series){const cover=roots.find(e=>e.data.series===entry.data.series);assert.equal(category,essayCategoryFor(cover),entry.id);}}
 assert.equal(essayCategoryFor({id:'cases/system-understanding',data:{}}),undefined);
});
test('essay categories and development cases have real breadcrumb parents without changing article URLs',()=>{
 const labels={essays:'論考',cases:'開発事例',...Object.fromEntries(essayCategories.map(c=>[essayCategoryPath(c),c.title]))};
 const trail=entry=>buildBreadcrumbs({pathname:`/${entry.id}/`,title:entry.data.title,entries:sources,labels,primaryPath:e=>e.id.startsWith('cases/')?'cases':'essays',archiveGroup:()=>undefined,designStudyIds:[]});
 const article=sources.find(e=>e.id==='essays/ai-capability-and-organization');
 assert.deepEqual(trail(article).map(x=>x.path),['','essays','essays/organization-design',article.id]);
 const old=sources.find(e=>e.id==='cases/system-understanding');assert.deepEqual(trail(old).map(x=>x.path),['','cases',old.id]);
});

test('four essay categories follow the approved names, sequence and unique twelve-work placement',()=>{
 assert.deepEqual(essayCategories.map(c=>c.title),['AI時代のIT戦略','AI時代の業務設計・業務改革','AI時代の組織設計','AI時代のシステム設計']);
 assert.deepEqual(essayCategories.map(c=>c.ids.length),[3,3,3,3]);
 assert.equal(essayCategories[1].ids[0],'essays/business-value-and-business-architecture');
 const placement={
  'essays/ai-investment-and-organizational-judgment':0,'essays/ai-verification-cost-and-learning':0,'essays/it-strategy-and-not-building':0,
  'essays/business-value-and-business-architecture':1,'essays/from-ai-efficiency-to-value':1,'foundations/ai-business-design/evaluating-business-efficiency':1,
  'essays/ai-roles-beyond-fde':2,'essays/ai-capability-and-organization':2,'essays/ai-case-sharing-and-judgment':2,
  'essays/ai-technical-debt-and-maintenance':3,'essays/legacy-change-and-retirement':3,'essays/human-ai-collaborative-review':3};
 for(const [id,index] of Object.entries(placement))assert.equal(essayCategoryFor({id,data:{}}),essayCategories[index]);
});
