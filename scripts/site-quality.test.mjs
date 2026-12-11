import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import YAML from "yaml";
test('Home states the three portfolio questions and routes evidence and aspirations to existing pages',()=>{
 const home=fs.readFileSync('src/pages/index.astro','utf8');
 for(const term of ['何を考えているか','何ができるか','どのような仕事がしたいか','navigation.flat()','url(item.path)'])assert(home.includes(term),term);
 const career=fs.readFileSync('src/content/career/overview.md','utf8');
 for(const id of ['customer-support-ai-dx','specification-debt-review','three-ai-maintenance','ai-technical-investigation'])assert(career.includes('/cases/'+id+'/'));
 assert(career.includes('担当チームが修正・効果検証を実施しました'));
 const d=YAML.parse(career.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);assert.equal(d.published_at,'2026-09-23');assert.equal(d.last_updated,'2026-12-10');assert.equal(d.title,'著者について');
});
