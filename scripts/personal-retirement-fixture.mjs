import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
export const personalRetirement=JSON.parse(fs.readFileSync(new URL('../docs/reviews/personal-retirement-20261229/removal.json',import.meta.url),'utf8'));
export const retirementChanges=JSON.parse(fs.readFileSync(new URL('../docs/reviews/personal-retirement-20261229/source-changes.json',import.meta.url),'utf8'));
const hash=s=>createHash('sha256').update(s).digest('hex');
export const removedPersonalManuscripts=personalRetirement.removed.filter(r=>r.kind==='manuscript');
export const isRemovedPersonalFile=file=>personalRetirement.removed.some(r=>r.file===file);
export const isRemovedPersonalHref=href=>personalRetirement.routes.some(route=>new URL(href,'https://rosarium-tech.com').pathname===route);
export function beforePersonalRetirement(file,source){
 const deleted=personalRetirement.removed.find(r=>r.file===file),row=retirementChanges.files.find(r=>r.file===file);
 if(deleted){assert(!fs.existsSync(file),file+': withdrawn asset/source must stay absent');assert.equal(source,'');return execFileSync('git',['show',personalRetirement.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');}
 if(!row||hash(source)!==row.afterSha256)return source;
 const original=execFileSync('git',['show',personalRetirement.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');assert.equal(hash(original),row.beforeSha256,file+': withdrawal baseline');return original;
}
export const preservedSource=file=>fs.existsSync(file)?fs.readFileSync(file,'utf8'):beforePersonalRetirement(file,'');
export function verifyPersonalRetirementSources(){
 for(const r of personalRetirement.removed){assert(!fs.existsSync(r.file),r.file);assert.equal(hash(execFileSync('git',['show',personalRetirement.baseline+':'+r.file],{maxBuffer:16*1024*1024})),r.sha256,r.file+': source preserved in Git');}
 for(const r of retirementChanges.files)assert.equal(hash(fs.readFileSync(r.file,'utf8').replaceAll('\r\n','\n')),r.afterSha256,r.file+': unrecognized retirement change');
}
