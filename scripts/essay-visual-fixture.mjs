import {beforePersonalRetirement,preservedSource,verifyPersonalRetirementSources} from "./personal-retirement-fixture.mjs";
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
export const visualPlan=JSON.parse(fs.readFileSync(new URL('../docs/reviews/concept-visuals-20261214/design.json',import.meta.url),'utf8'));
export const visualChanges=JSON.parse(fs.readFileSync(new URL('../docs/reviews/concept-visuals-20261214/source-changes.json',import.meta.url),'utf8'));
export const visualHash=source=>createHash('sha256').update(source).digest('hex');
const headerLegibility=JSON.parse(fs.readFileSync(new URL('../docs/reviews/header-navigation-20261228/source-changes.json',import.meta.url),'utf8'));
export function beforeHeaderLegibility(file,source){
 source=beforePersonalRetirement(file,source);
 const row=headerLegibility.files.find(row=>row.file===file);
 if(!row||visualHash(source)!==row.afterSha256)return source;
 const original=execFileSync('git',['show',headerLegibility.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');
 assert.equal(visualHash(original),row.beforeSha256,file+': header legibility baseline');return original;
}

export const homeCareerRevision=JSON.parse(fs.readFileSync(new URL('../docs/reviews/home-career-20261227/source-changes.json',import.meta.url),'utf8'));
const homeFinalRevision=JSON.parse(fs.readFileSync(new URL('../docs/reviews/home-career-20261227/final-changes.json',import.meta.url),'utf8'));
function beforeHomeFinalRevision(file,source){
 source=beforeHeaderLegibility(file,source);
 const row=homeFinalRevision.files.find(row=>row.file===file);
 if(!row||visualHash(source)!==row.afterSha256)return source;
 const original=execFileSync('git',['show',homeFinalRevision.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');
 assert.equal(visualHash(original),row.beforeSha256,file+': final Home review baseline');return original;
}
export function beforeHomeCareerRevision(file,source){
 source=beforeHomeFinalRevision(file,source);
 const row=homeCareerRevision.files.find(row=>row.file===file);
 if(!row||visualHash(source)!==row.afterSha256)return source;
 const original=execFileSync('git',['show',homeCareerRevision.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');
 assert.equal(visualHash(original),row.beforeSha256,file+': Home revision baseline');return original;
}
export const careerRedesign=JSON.parse(fs.readFileSync(new URL('../docs/reviews/business-value-architecture-20261226/profile-changes.json',import.meta.url),'utf8'));
export function beforeCareerRedesign(file,source){
 source=beforeHomeCareerRevision(file,source);
 const row=careerRedesign.files.find(row=>row.file===file);
 if(!row||visualHash(source)!==row.afterSha256)return source;
 const original=execFileSync('git',['show',careerRedesign.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');
 assert.equal(visualHash(original),row.beforeSha256,file+': profile baseline');return original;
}
// Normalize only the exact additions needed for the author-requested new draft.
const beforeBusinessArchitectureDraft=(file,source)=>{
 source=beforeCareerRedesign(file,source);
 if(file==='scripts/creation-date.test.mjs')source=source.replace(" && f.replaceAll('\\\\','/') !== 'essays/business-value-and-business-architecture.md'",'');
 if(file==='scripts/verify-listing-order.mjs')source=source.replace("entries.filter(e=>e.id!=='essays/business-value-and-business-architecture')",'entries');
 if(file==='src/data/knowledge-domains.mjs')source=source.replace('  "essays/business-value-and-business-architecture": { primary: "planning", reason: "業務価値から必要な業務能力を定め、プロセス・組織・情報・システムを具体化する設計判断を扱う。" },\n','');
 return source;
};
export function beforeEssayVisuals(file,source){
 source=beforeBusinessArchitectureDraft(file,source);
 const row=visualChanges.files.find(row=>row.file===file);
 if(!row||visualHash(source)!==row.afterSha256)return source;
 const original=execFileSync('git',['show',visualChanges.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');
 assert.equal(visualHash(original),row.beforeSha256,file+': visual baseline');return original;
}
export function originalEssayProse(entry,source){
 for(const item of [...entry.images,...(entry.chart?[entry.chart]:[])]){assert.equal(source.split(item.block).length-1,1,entry.id+': exact image insertion');source=source.replace(item.block,'');}
 return source;
}
export function verifyEssayVisualSources(){
 verifyPersonalRetirementSources();
 for(const row of headerLegibility.files)assert.equal(visualHash(beforePersonalRetirement(row.file,preservedSource(row.file).replaceAll('\r\n','\n'))),row.afterSha256,row.file+': authorized header legibility');
 for(const row of homeFinalRevision.files)assert.equal(visualHash(beforeHeaderLegibility(row.file,preservedSource(row.file).replaceAll('\r\n','\n'))),row.afterSha256,row.file+': approved final Home review');
 for(const row of homeCareerRevision.files)assert.equal(visualHash(beforeHomeFinalRevision(row.file,preservedSource(row.file).replaceAll('\r\n','\n'))),row.afterSha256,row.file+': approved Home revision');
 for(const row of careerRedesign.files)assert.equal(visualHash(beforeHomeCareerRevision(row.file,preservedSource(row.file).replaceAll('\r\n','\n'))),row.afterSha256,row.file+': approved profile revision');
 for(const row of visualChanges.files){const raw=beforeBusinessArchitectureDraft(row.file,preservedSource(row.file).replaceAll('\r\n','\n'));assert.equal(visualHash(raw),row.afterSha256,row.file+': unknown visual change');assert.equal(visualHash(beforeEssayVisuals(row.file,raw)),row.beforeSha256,row.file);}
 for(const entry of visualPlan.articles){const raw=fs.readFileSync(entry.file,'utf8').replaceAll('\r\n','\n');assert.equal(visualHash(originalEssayProse(entry,raw)),entry.beforeSha256,entry.id+': original manuscript changed');}
}
