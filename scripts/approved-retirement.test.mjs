import {beforeEssayEditorial} from './investment-restoration-fixture.mjs';
import { standaloneIntegrationPlans } from "../src/data/standalone-integrations.mjs";
import { compatibilityFor } from "../src/data/compatibility-urls.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import YAML from "yaml";
import { recentGrowth } from "../src/data/recent-growth.ts";
const ids=["essays/dx-and-value","essays/ai-use-and-operation","practices/transferring-practices"];
const baseline="647b89f2f020168e37dbd99179bcae2bb676f4e0";
const read=id=>fs.readFileSync(`src/content/${id}.md`,"utf8").replace(/\r\n/g,"\n");
const before=id=>execFileSync("git",["show",`${baseline}:src/content/${id}.md`],{encoding:"utf8"}).replace(/\r\n/g,"\n");
const data=t=>YAML.parse(t.split("---")[1]);
const body=t=>t.slice(t.indexOf("\n---",4)+4);
test('approved retired duplicates are removed while retained source publication dates survive',()=>{
 for(const id of ids) assert(!fs.existsSync('src/content/'+id+'.md'),id);
 for(const id of ['essays/ai-case-sharing-and-judgment','essays/ai-capability-and-organization']) assert.equal(data(read(id)).published_at,data(before(id)).published_at);
});

test("the historical integration remains in Git after the author restored supplied standalone originals",()=>{
 const snapshot=id=>execFileSync("git",["show",`f22b65fb:src/content/${id}.md`],{encoding:"utf8"});
 const third=snapshot("essays/ai-case-sharing-and-judgment"),sixth=snapshot("essays/ai-capability-and-organization");
 for(const phrase of ["約1時間の社内共有会","情報環境","承認者、許容誤差","品質、時間、コスト、レビュー負荷、例外率","今後の評価方法としての提案"])assert(third.includes(phrase),phrase);
 for(const phrase of ["異なる周期","判断能力の不足を隠し","少数の担当者へ集中する可能性","仮説である","ECRS"])assert(sixth.includes(phrase),phrase);
 assert(third.indexOf("約1時間の社内共有会")<third.indexOf("## 1."));assert(sixth.indexOf("少数の担当者")<sixth.indexOf("## 5."));
 for(const id of ["essays/ai-case-sharing-and-judgment","essays/ai-capability-and-organization"]){assert.equal(data(read(id)).published_at,data(before(id)).published_at);assert.equal(data(beforeEssayEditorial("src/content/"+id+".md",read(id))).last_updated,"2026-12-12");}
});
test('deleted duplicate URLs have no dedicated redirect; formal history text remains',()=>{
 for(const id of ids) assert.equal(compatibilityFor(id),undefined);
 const day=recentGrowth.find(e=>e.date==='2026-11-26');assert.equal(day.topics.length,5);
 assert(day.topics.some(t=>t.title==='企画判断の解説と既存論考を統合・整理'&&t.summary.includes('退役')));
 for(const id of ids) assert(!day.changes.some(c=>typeof c!=='string'&&c.contentIds.includes(id)));
});
