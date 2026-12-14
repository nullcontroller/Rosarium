import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
export const visualPlan=JSON.parse(fs.readFileSync(new URL('../docs/reviews/essay-visual-expression-20261214/design.json',import.meta.url),'utf8'));
export const visualChanges=JSON.parse(fs.readFileSync(new URL('../docs/reviews/essay-visual-expression-20261214/source-changes.json',import.meta.url),'utf8'));
export const visualHash=source=>createHash('sha256').update(source).digest('hex');
export function beforeEssayVisuals(file,source){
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
 for(const row of visualChanges.files){const raw=fs.readFileSync(row.file,'utf8').replaceAll('\r\n','\n');assert.equal(visualHash(raw),row.afterSha256,row.file+': unknown visual change');assert.equal(visualHash(beforeEssayVisuals(row.file,raw)),row.beforeSha256,row.file);}
 for(const entry of visualPlan.articles){const raw=fs.readFileSync(entry.file,'utf8').replaceAll('\r\n','\n');assert.equal(visualHash(originalEssayProse(entry,raw)),entry.beforeSha256,entry.id+': original manuscript changed');}
}
