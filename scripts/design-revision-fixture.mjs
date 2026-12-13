import {beforeTimelineRevision} from './timeline-revision-fixture.mjs';
import fs from 'node:fs';import assert from 'node:assert/strict';import{execFileSync}from'node:child_process';import{createHash}from'node:crypto';
export const designRevision=JSON.parse(fs.readFileSync(new URL('../migration/design-study-revision.json',import.meta.url),'utf8'));
const hash=s=>createHash('sha256').update(s).digest('hex');
export function beforeDesignRevision(file,source){source=beforeTimelineRevision(file,source);const record=designRevision.entries.find(e=>e.file===file),removed=designRevision.deleted.find(e=>e.file===file);if(!record&&!removed)return source;if(removed)assert(!fs.existsSync(file),file+': approved deletion resurrected');else assert.equal(hash(source),record.after_sha256,file+': authorized revision changed');const old=execFileSync('git',['show',designRevision.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');assert.equal(hash(old),(record||removed).before_sha256);return old;}
export const readBeforeDesignRevision=file=>beforeDesignRevision(file,fs.existsSync(file)?fs.readFileSync(file,'utf8').replaceAll('\r\n','\n'):'');
