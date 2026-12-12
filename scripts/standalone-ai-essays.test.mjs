import {beforeParagraphLayout} from './paragraph-layout-fixture.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import YAML from 'yaml';
import {essayCategories} from '../src/data/essay-categories.mjs';
const read=n=>beforeParagraphLayout(`src/content/essays/${n}.md`,fs.readFileSync(`src/content/essays/${n}.md`,'utf8').replaceAll('\r\n','\n'));
const data=t=>YAML.parse(t.match(/^---\n([\s\S]*?)\n---/)[1]);
const body=t=>t.replace(/^---\n[\s\S]*?\n---\n/,'');
const hash=t=>createHash('sha256').update(t).digest('hex');
test('three author-selected essays are standalone with their original URLs and publication date',()=>{
 for(const n of ['ai-capability-and-organization','ai-case-sharing-and-judgment','ai-verification-cost-and-learning']){
  const d=data(read(n));assert.equal(d.status,'published');assert.equal(d.public,true);assert.equal(d.published_at,'2026-11-25');assert.equal(d.last_updated,'2026-12-12');
  for(const k of ['series','series_title','order'])assert.equal(d[k],undefined);
  assert.equal(essayCategories.filter(c=>c.ids.includes('essays/'+n)).length,1);
 }
});
test('the supplied sharing manuscript has no body edits and capability changes only the series-dependent sentence',()=>{
 assert.equal(hash(body(read('ai-case-sharing-and-judgment'))),'0969667b90993b3903dd398348079ad05ba6017ec46b531067779cb9ace2c0e9');
 const restored=body(read('ai-capability-and-organization')).replace('最後に、本稿で考えてきた問いを、組織のあり方へ向けたい。','最後に、連載全体を通じて考えてきた問いを、組織のあり方へ向けたい。');
 assert.equal(hash(restored),'959210ee2741eb32ca20153db53c4b3b6619bd6d3af5db6565520f136bfb28d5');
});
test('the verification strategy keeps all five original arguments and makes nonadoption and stopping explicit',()=>{
 const t=read('ai-verification-cost-and-learning');assert.equal(data(t).title,'AI時代の技術検証戦略 ― 何を試し、何を学び、いつ撤退するか');
 for(const text of ['総工数','機会費用','製品固有の知識','学習価値','中止条件','時間、人材、予算','採用しないと決めて検証を終えることも成果'])assert(t.includes(text),text);
});
test('four author-rejected manuscripts and their classification entries are removed',()=>{
 for(const n of ['ai-adoption-success-and-value','ai-essence','ai-intellectual-collaboration','ai-operation-management-improvement']){
 assert(!fs.existsSync(`src/content/essays/${n}.md`));assert(!essayCategories.some(c=>c.ids.includes('essays/'+n)));
 }
});
