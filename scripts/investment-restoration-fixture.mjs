import {beforeDateRestoration,verifyDateRestoration} from './date-lineage-fixture.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import YAML from 'yaml';
export const investmentRestoration=JSON.parse(fs.readFileSync(new URL('../migration/it-investment-essay-restoration.json',import.meta.url),'utf8'));
const hash=s=>createHash('sha256').update(s).digest('hex');
export function verifyInvestmentRestoration(){
 const m=investmentRestoration;
 verifyDateRestoration();
 verifyEssayRelease();
 for(const r of m.additionalRestorations??[]){
  assert.equal(r.file,"src/content/"+r.id+".md");
  const raw=beforeEssayRelease(r.file,fs.readFileSync(r.file,"utf8").replaceAll("\r\n","\n"));assert.equal(hash(raw),r.draftSha256,r.file);
  const data=YAML.parse(raw.match(/^---\n([\s\S]*?)\n---/)[1]);assert.equal(data.status,"draft");assert.equal(data.public,false);
  const original=execFileSync("git",["show",r.sourceCommit+":"+r.file],{encoding:"utf8"}).replaceAll("\r\n","\n");assert.equal(hash(original),r.sourceSha256,r.file);
 }
 for(const r of m.editorialChanges??[])assert.equal(hash(beforeEssayRelease(r.file,fs.readFileSync(r.file,"utf8").replaceAll("\r\n","\n"))),r.afterSha256,r.file);
 assert.equal(m.id,'essays/ai-investment-and-organizational-judgment');
 assert.equal(m.file,'src/content/'+m.id+'.md');
 assert.equal(m.publicationStatus,'draft-review-only');
 const source=beforeEssayRelease(m.file,fs.readFileSync(m.file,'utf8').replaceAll('\r\n','\n'));
 assert.equal(hash(source),m.draftSha256,'Exact review draft changed');
 const d=YAML.parse(source.match(/^---\n([\s\S]*?)\n---/)[1]);
 assert.equal(d.status,'draft');assert.equal(d.public,false);assert.equal(d.lifecycle,'active');
 assert.equal(d.published_at,'2026-12-06');assert.equal(d.created_at,'2026-12-06');
 const original=execFileSync('git',['show',m.sourceCommit+':'+m.file],{encoding:'utf8'}).replaceAll('\r\n','\n');
 assert.equal(hash(original),m.sourceSha256,'Restoration must use the same historical identity');
 for(const [file,sha] of Object.entries(m.protectedFiles))assert.equal(hash(beforeEssayRelease(file,fs.readFileSync(file,'utf8').replaceAll('\r\n','\n'))),sha,file);
 for(const asset of m.assets)assert.equal(hash(fs.readFileSync('public'+asset.path,'utf8').replaceAll('\r\n','\n')),asset.sha256,asset.path);
 return m;
}

export const restoredEssayIds=()=>[investmentRestoration.id,...(investmentRestoration.additionalRestorations??[]).map(r=>r.id)];
export function beforeEssayEditorial(file,source){
 source=beforeEssayRelease(file,source);
 const row=investmentRestoration.editorialChanges?.find(r=>r.file===file);
 if(!row)return source;
 if(hash(source)!==row.afterSha256){assert(row.historicalInputSha256.includes(hash(source)),file+": unrecognized historical test input");return source;}
 const old=execFileSync('git',['show',investmentRestoration.editorialBaseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');assert.equal(hash(old),row.beforeSha256,file);return old;
}

// A release changes publication metadata only; reviewed prose remains byte-exact.
export function beforeEssayRelease(file,source){
 source=beforeDateRestoration(file,source);
 const row=[...(investmentRestoration.release?.entries??[]),...(investmentRestoration.release?.supportingChanges??[])].find(r=>r.file===file);
 if(!row)return source;
 if(hash(source)===row.beforeSha256||row.historicalInputSha256?.includes(hash(source)))return source;
 assert.equal(hash(source),row.afterSha256,file+': unrecognized release input');
 const old=execFileSync('git',['show',investmentRestoration.release.reviewedCommit+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');
 assert.equal(hash(old),row.beforeSha256,file);return old;
}
export function verifyEssayRelease(){
 const release=investmentRestoration.release;if(!release)return;
 assert.equal(release.entries.length,4);
 for(const row of release.supportingChanges){const raw=beforeDateRestoration(row.file,fs.readFileSync(row.file,'utf8').replaceAll('\r\n','\n'));assert.equal(hash(raw),row.afterSha256,row.file);const old=beforeEssayRelease(row.file,raw);if(row.bodySha256){const body=s=>s.replace(/^---\n[\s\S]*?\n---\n/,'');assert.equal(body(raw),body(old),row.file);assert.equal(hash(body(raw)),row.bodySha256);}}
 for(const row of release.entries){
  const raw=beforeDateRestoration(row.file,fs.readFileSync(row.file,'utf8').replaceAll('\r\n','\n'));assert.equal(hash(raw),row.afterSha256,row.file);
  const old=beforeEssayRelease(row.file,raw);const split=s=>s.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)/);
  assert.equal(split(raw)[2],split(old)[2],row.file+': reviewed body changed');assert.equal(hash(split(raw)[2]),row.bodySha256);
  const current=YAML.parse(split(raw)[1]),previous=YAML.parse(split(old)[1]);assert.equal(current.status,'published');assert.equal(current.public,true);
  for(const key of Object.keys(previous).filter(k=>!['status','public'].includes(k)))assert.deepEqual(current[key],previous[key],row.file+' '+key);
  if(!previous.published_at)assert.equal(current.published_at,release.date);
 }
}
