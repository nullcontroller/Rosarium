import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import YAML from 'yaml';
import { essayCategories, essayCategoryFor, essayCategoryPath } from '../src/data/essay-categories.mjs';
import { buildBreadcrumbs } from '../src/lib/breadcrumbs.mjs';
const sources=fs.readdirSync('src/content',{recursive:true}).filter(file=>file.endsWith('.md')).map(file=>({id:file.replaceAll('\\','/').slice(0,-3),data:YAML.parse(fs.readFileSync('src/content/'+file,'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)[1])}));
test('all retained essay entrances belong to exactly one reading purpose; chapters inherit the cover',()=>{
 const essays=sources.filter(e=>!e.id.startsWith('cases/')&&!e.id.startsWith('career/')&&e.data.status!=='draft'&&e.data.public!==false);
 const roots=essays.filter(e=>!e.data.series||e.data.order===0);
 const ids=essayCategories.flatMap(category=>category.ids);
 assert.equal(new Set(ids).size,ids.length);
 assert.deepEqual([...ids].sort(),roots.map(e=>e.id).sort());
 for(const entry of essays){const category=essayCategoryFor(entry);assert(category,entry.id);if(entry.data.series){const cover=roots.find(e=>e.data.series===entry.data.series);assert.equal(category,essayCategoryFor(cover),entry.id);}}
 assert.equal(essayCategoryFor({id:'cases/system-understanding',data:{}}),undefined);
});
test('essay categories and Obsolete have real breadcrumb parents without changing article URLs',()=>{
 const labels={essays:'論考',obsolete:'Obsolete',...Object.fromEntries(essayCategories.map(c=>[essayCategoryPath(c),c.title]))};
 const trail=entry=>buildBreadcrumbs({pathname:`/${entry.id}/`,title:entry.data.title,entries:sources,labels,primaryPath:e=>e.data.lifecycle==='obsolete'?'obsolete':'essays',archiveGroup:e=>e.data.lifecycle==='obsolete'?'obsolete-cases':undefined,designStudyIds:[]});
 const article=sources.find(e=>e.id==='essays/ai-operation-management-improvement');
 assert.deepEqual(trail(article).map(x=>x.path),['','essays','essays/work-and-ai','essays/ai-essence',article.id]);
 const old=sources.find(e=>e.id==='cases/system-understanding');assert.deepEqual(trail(old).map(x=>x.path),['','obsolete',old.id]);
});
