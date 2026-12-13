import {beforeReaderRevision} from './reader-revision-fixture.mjs';
import fs from 'node:fs';import assert from 'node:assert/strict';import {createHash}from'node:crypto';import{execFileSync}from'node:child_process';
export const staticRevision=JSON.parse(fs.readFileSync(new URL('../migration/static-usecase-revision.json',import.meta.url),'utf8'));
export const staticHash=s=>createHash('sha256').update(s).digest('hex');
export function beforeStaticRevision(file,source){source=beforeReaderRevision(file,source);const r=staticRevision.entries.find(r=>r.file===file);if(!r)return source;if(r.after_sha256===null){if(source)return source;assert(!fs.existsSync(file));}else if(staticHash(source)!==r.after_sha256)return source;const old=execFileSync('git',['show',staticRevision.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');assert.equal(staticHash(old),r.before_sha256);return old;}
