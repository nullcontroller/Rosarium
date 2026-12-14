import {beforeEssayVisuals} from "./essay-visual-fixture.mjs";
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
export const listingOrder=JSON.parse(fs.readFileSync(new URL('../docs/reviews/creation-date-order-20261214/source-changes.json',import.meta.url),'utf8'));
const hash=s=>createHash('sha256').update(s).digest('hex');
export function beforeListingOrder(file,source){
 source=beforeEssayVisuals(file,source);
 const row=listingOrder.files.find(row=>row.file===file);
 if(!row||hash(source)!==row.afterSha256)return source;
 const original=execFileSync('git',['show',listingOrder.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');
 assert.equal(hash(original),row.beforeSha256,file+': listing baseline');return original;
}
export function verifyListingOrderSources(){
 for(const row of listingOrder.files){const raw=beforeEssayVisuals(row.file,fs.readFileSync(row.file,'utf8').replaceAll('\r\n','\n'));assert.equal(hash(raw),row.afterSha256,row.file+': unapproved listing change');assert.equal(hash(beforeListingOrder(row.file,raw)),row.beforeSha256,row.file);}
}
