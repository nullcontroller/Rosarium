import {isRemovedPersonalFile} from "./personal-retirement-fixture.mjs";
import {dateLineage} from './date-lineage-fixture.mjs';
import {investmentRestoration,verifyInvestmentRestoration,restoredEssayIds} from './investment-restoration-fixture.mjs';
import test from'node:test';import assert from'node:assert/strict';import fs from'node:fs';import{recentGrowth,validateRecentGrowth}from'../src/data/recent-growth.ts';import{compatibilityFor,resolveCompatibilityHref}from'../src/data/compatibility-urls.mjs';
import {changeText,changeTargets,contentExists,originalHistory} from './renewal-test-helpers.mjs';
const dir='docs/garden-notes-reader-history-20261206',before=JSON.parse(fs.readFileSync(dir+'/before.json','utf8'));
test('all 25 dates and 147 raw publication/revision events remain exact',()=>{verifyInvestmentRestoration();assert.equal(before.length,25);assert.equal(before.reduce((n,r)=>n+r.changes.length,0),147);for(const old of before){const r=recentGrowth.find(r=>r.date===old.date);assert(r,old.date);assert.deepEqual(r.changes.slice(0,old.changes.length).map(changeText),old.changes.map(changeText));
for(let i=0;i<old.changes.length;i++){assert.deepEqual(changeTargets(r.changes[i]),changeTargets(old.changes[i]).filter(id=>((!restoredEssayIds().includes(id)||dateLineage.restoredHistoryIds.includes(id))&&(contentExists(id)||isRemovedPersonalFile("src/content/"+id+".md")))||id==='cases/design-studies'||id.startsWith('cases/design-studies/')));if(changeTargets(r.changes[i]).length)assert.equal(r.changes[i].action,old.changes[i].action);}assert.equal(r.type,old.type);assert.equal(r.category,old.category);}});
test('Book release is a single final-state topic without erasing the two earlier publication events',()=>{const r=recentGrowth.find(r=>r.date==='2026-12-06');const topics=r.topics.filter(t=>t.links?.some(l=>l.path==='essays/ai-investment-strategy'));assert.equal(topics.length,1);assert.equal(topics[0].summary,'IT投資戦略と業務改革に関する論考を統合し、専門書『AI時代のIT投資戦略 ― 企業が蓄積すべきは技術ではなく判断力である』として再構成しました。');assert.deepEqual(topics[0].links.map(l=>l.path),['essays/ai-investment-strategy']);const originalIds=new Set(['essays/ai-investment-strategy','essays/ai-investment-and-organizational-judgment','essays/ai-operational-reform-and-strategist']);assert.equal(r.changes.filter(c=>typeof c!=='string'&&c.action==='published'&&c.contentIds.some(id=>originalIds.has(id))).length,2);assert(!r.readerDetails.some(t=>/表紙削除|チェック章削除|レビュービルド/.test(t)));});
test('reader summaries are explicit and correction evidence remains visible',()=>{for(const r of recentGrowth){assert(r.topics.length>0);assert(Array.isArray(r.readerDetails));for(const t of r.topics){assert(t.summary.endsWith('。'));if(r.date==='2026-11-26'||r.date==='2026-11-27')assert(!/強化計画を完了|全109記事のタイトルを監査/.test(t.title+t.summary));}}const r=recentGrowth.find(r=>r.date==='2026-10-19');assert.equal(r.readerDetails.length,1);assert(r.readerDetails[0].includes('【訂正】'));assert(r.readerDetails[0].includes('72％'));assert(r.readerDetails[0].includes('96％'));assert.equal(recentGrowth.find(r=>r.date==='2026-09').date,'2026-09');});
test('reader detail schema rejects empty and duplicate records',()=>{const r=recentGrowth[0];assert.throws(()=>validateRecentGrowth([{...r,readerDetails:['']} ]));assert.throws(()=>validateRecentGrowth([{...r,readerDetails:['same','same']} ]));validateRecentGrowth([{...r,readerDetails:[]}]);});
test('reader topic links use direct destinations instead of compatibility hops',()=>{for(const r of recentGrowth)for(const t of r.topics)for(const l of t.links??[])assert.equal(compatibilityFor(resolveCompatibilityHref(l.path ? '/'+l.path.replace(/^\/+|\/+$/g,'')+'/' : '/').split('#')[0]),undefined,l.path);});

test('all pre-renewal daily text, dates, topics, corrections and displayed counts survive',()=>{
 for(const old of originalHistory()){
  const row=recentGrowth.find(r=>r.date===old.date);assert(row,old.date);
  for(const key of ['title','type','category','readerDetails'])assert.deepEqual(row[key],old[key],old.date+' '+key);
  assert.deepEqual(row.changes.map(changeText),old.changes.map(changeText),old.date);
  assert.deepEqual(row.topics.map(({links,...topic})=>topic),old.topics.map(({links,...topic})=>topic),old.date);
  assert(Array.isArray(row.summaryChanges));
 }
});
