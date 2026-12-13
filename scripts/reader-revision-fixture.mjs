import {beforePresentationRevision} from './presentation-revision-fixture.mjs';
import fs from 'node:fs';import assert from'node:assert/strict';import{createHash}from'node:crypto';import{execFileSync}from'node:child_process';
export const readerRevision=JSON.parse(fs.readFileSync(new URL('../migration/reader-quality-revision.json',import.meta.url),'utf8'));
export const readerHash=s=>createHash('sha256').update(s).digest('hex');
export function beforeReaderRevision(file,source){source=beforePresentationRevision(file,source);const r=readerRevision.entries.find(r=>r.file===file);if(!r)return source;if(r.after_sha256===null){if(source)return source;assert(!fs.existsSync(file));}else if(readerHash(source)!==r.after_sha256)return source;if(r.before_sha256===null)return '';const old=execFileSync('git',['show',readerRevision.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');assert.equal(readerHash(old),r.before_sha256);return old;}
