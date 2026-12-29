import {isRemovedPersonalFile} from "./personal-retirement-fixture.mjs";
import {beforeListingOrder} from "./listing-order-fixture.mjs";
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import YAML from 'yaml';
export const dateLineage=JSON.parse(fs.readFileSync(new URL('../docs/reviews/content-date-lineage-20261214/lineage.json',import.meta.url),'utf8'));
const hash=s=>createHash('sha256').update(s).digest('hex');
const read=f=>beforeListingOrder(f,fs.readFileSync(f,'utf8').replaceAll('\r\n','\n'));
const old=f=>execFileSync('git',['show',dateLineage.baseline+':'+f],{encoding:'utf8'}).replaceAll('\r\n','\n');
const split=s=>{const m=s.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)/);assert(m);return {data:YAML.parse(m[1]),body:m[2]};};
const rows=()=>[...dateLineage.entries.filter(e=>e.state==='current'),...dateLineage.supportingChanges];
export function beforeDateRestoration(file,source){
 source=beforeListingOrder(file,source);
 const row=rows().find(e=>e.file===file);if(!row||row.beforeSha256===row.afterSha256)return source;
 const digest=hash(source);if(digest===row.beforeSha256||row.historicalInputSha256?.includes(digest))return source;
 assert.equal(digest,row.afterSha256,file+': unrecognized date-restoration input');
 const sourceBefore=old(file);assert.equal(hash(sourceBefore),row.beforeSha256,file);return sourceBefore;
}
export function verifyDateRestoration(){
 const current=dateLineage.entries.filter(e=>e.state==='current'&&!isRemovedPersonalFile(e.file));
 const files=fs.readdirSync('src/content',{recursive:true}).filter(f=>f.endsWith('.md')).map(f=>'src/content/'+f.replaceAll('\\','/')).filter(f=>f!=='src/content/essays/business-value-and-business-architecture.md').sort();
 assert.deepEqual(current.map(e=>e.file).sort(),files,'Every current manuscript needs lineage evidence');
 for(const row of current){
  const raw=read(row.file),previous=old(row.file);assert.equal(hash(raw),row.afterSha256,row.file);assert.equal(hash(previous),row.beforeSha256,row.file);
  const a=split(raw),b=split(previous);assert.equal(a.body,b.body,row.file+': body changed');assert.equal(hash(a.body),row.bodySha256);
  assert.equal(a.data.created_at,row.createdAfter);assert.equal(a.data.published_at??null,row.publication.after??null);assert.equal(a.data.last_updated,row.lastUpdated);
  const strip=({created_at,republished_at,...rest})=>{if(row.publication.before!==row.publication.after){assert.equal(row.publication.basis,'verified-deployment');delete rest.published_at;delete rest.publication_date_basis;}return rest;};assert.deepEqual(strip(a.data),strip(b.data),row.file+': non-date metadata changed');
  assert.equal(a.data.republished_at??null,row.republishedAt);
  if(row.creationBasis==='author-zenn-fallback')assert.equal(a.data.created_at,'2026-09-21');
  if(row.republishedAt){assert(row.deletions.some(e=>e.date<row.republishedAt),row.id);assert(row.history.some(e=>e.date===row.republishedAt&&e.action==='published'),row.id);}
 }
 for(const row of dateLineage.supportingChanges){assert.equal(hash(read(row.file)),row.afterSha256,row.file);assert.equal(hash(old(row.file)),row.beforeSha256,row.file);}
 return current;
}
