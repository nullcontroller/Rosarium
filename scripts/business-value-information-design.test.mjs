import {beforePersonalRetirement} from "./personal-retirement-fixture.mjs";
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {load} from 'cheerio';
import YAML from 'yaml';
const baseline='a1036335143c268cec8c15c2640648f92c02ea0c';
const file='src/content/essays/business-value-and-business-architecture.md';
const read=f=>beforePersonalRetirement(f,fs.readFileSync(f,'utf8').replaceAll('\r\n','\n'));
let original=execFileSync('git',['show',baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');
const approvedReplacements=JSON.parse(read('docs/reviews/business-value-architecture-20261226/r3/essay-approved-replacements.json'));
for(const row of approvedReplacements)original=original.replace(row.before,row.after);

test('information design retains every original argumentative paragraph, source and heading',()=>{
 const current=read(file);
 const paragraphs=original.replace(/^---\n[\s\S]*?\n---\n/,'').replace(/<figure[\s\S]*?<\/figure>/g,'').replace(/<table[\s\S]*?<\/table>/g,'').split(/\n\s*\n/).map(s=>s.trim()).filter(Boolean);
 for(const paragraph of paragraphs)assert(current.includes(paragraph),'Original argument removed: '+paragraph.slice(0,80));
 for(const match of original.matchAll(/<table>[\s\S]*?<\/table>/g))assert(current.replace(/表4　/g,'表3　').includes(match[0]),'Original comparison table lost');
 assert.equal((current.match(/^> \*\*/gm)||[]).length,7);
 const $=load(current);assert.equal($('figure').length,6);assert.equal($('table').length,4);
 assert.deepEqual($('caption').map((_,el)=>$(el).text().match(/^表\d/)[0]).get(),['表1','表2','表3','表4']);
 for(const kind of ['outcomes','constraints','design','learning'])for(const layout of ['wide','narrow'])for(const theme of ['light','dark']){
  const src='/diagrams/editorial/business-value-'+kind+'-'+layout+'-'+theme+'.svg';
  assert.equal($('img[src="'+src+'"]').length,1);const svg=load(read('public'+src),{xmlMode:true});
  assert(svg('title').text());assert(svg('desc').text());assert.equal(svg('script,foreignObject').length,0);
 }
});
test('profile specialties pair actual experience with future direction and preserve all five evidence cards',()=>{
 const career=read('src/content/career/overview.md'),$=load(career);
 assert.equal($('[data-career-specialties] > section').length,4);
 for(const card of $('[data-career-specialties] > section').toArray())assert.deepEqual($(card).find('dt').map((_,e)=>$(e).text()).get(),['現在の実務経験','今後深める領域']);
 const previous=execFileSync('git',['show',baseline+':src/content/career/overview.md'],{encoding:'utf8'}).replaceAll('\r\n','\n');
 for(const match of previous.matchAll(/<section class="career-case"[^>]*data-career-case="[\s\S]*?<\/section>/g))assert(career.includes(match[0]));
 assert.equal($('table caption').text(),'表1　中心となるキャリア志向と、それを支える専門性');
});
test('dates follow actual initial Git addition and revision rather than an inherited historical date',()=>{
 const essay=YAML.parse(read(file).match(/^---\n([\s\S]*?)\n---/)[1]);
 const first=execFileSync('git',['log','--reverse','--format=%aI','--diff-filter=A','--',file],{encoding:'utf8'}).trim().split('\n')[0];
 assert.equal(essay.created_at,first.slice(0,10));assert.equal(essay.last_updated,'2026-12-26');assert.equal(essay.status,'published');assert.equal(essay.public,true);assert.equal(essay.published_at,'2026-12-26');
 const profile=YAML.parse(read('src/content/career/overview.md').match(/^---\n([\s\S]*?)\n---/)[1]);
 assert.equal(profile.created_at,'2026-09-19');assert.equal(profile.published_at,'2026-09-22');assert.equal(profile.last_updated,'2026-12-26');
});
