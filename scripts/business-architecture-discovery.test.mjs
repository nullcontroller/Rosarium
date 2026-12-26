import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {businessArchitectureId as id,businessArchitectureVisible as visible,businessArchitectureRelated} from '../src/lib/business-architecture-discovery.mjs';
test('business architecture discovery is opt-in during review and automatic only after publication',()=>{
 const draft={id,data:{status:'draft',public:false,lifecycle:'active'}};
 assert.equal(visible(draft),false);assert.equal(visible(draft,'other/draft'),false);assert.equal(visible(draft,id),true);
 assert.equal(visible({...draft,id:'other/draft'},'other/draft'),false);
 assert.equal(visible({...draft,data:{status:'published',public:true,lifecycle:'active'}}),true);
 assert.equal(visible({...draft,data:{status:'published',public:false}}),false);
 assert.equal(visible({...draft,data:{status:'published',public:true,lifecycle:'retired'}}),false);
 assert.equal(businessArchitectureRelated.size,3);assert(!businessArchitectureRelated.has('cases/customer-support-ai-dx'));
});
test('profile hierarchy has four supports, a separate foundation and a scoped fixed two-column grid',()=>{
 const source=fs.readFileSync('src/content/career/overview.md','utf8');
 assert(source.indexOf('data-career-center')<source.indexOf('data-career-specialties'));
 assert(source.indexOf('data-career-specialties')<source.indexOf('data-career-foundation'));
 assert(!/FDE|AIエンジニア|AI導入支援者/.test(source));
 const component=fs.readFileSync('src/components/CareerPage.astro','utf8');
 assert(component.includes('[data-career-specialties]) { grid-template-columns:repeat(2,minmax(0,1fr))'));
 assert(component.includes('@media (max-width:48rem)'));
 assert(source.includes('2016年からのC# / .NET'));
});
