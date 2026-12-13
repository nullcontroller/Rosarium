import {beforeStaticRevision} from './static-revision-fixture.mjs';
import fs from 'node:fs';import {createHash}from'node:crypto';import{execFileSync}from'node:child_process';import assert from'node:assert/strict';
export const conceptualRevision=JSON.parse(fs.readFileSync(new URL('../migration/conceptual-diagram-integration.json',import.meta.url),'utf8'));
export const conceptualHash=s=>createHash('sha256').update(s).digest('hex');
export function beforeConceptualRevision(file,source){source=beforeStaticRevision(file,source);const e=conceptualRevision.entries.find(e=>e.file===file);if(!e||conceptualHash(source)!==e.after_sha256)return source;const prior=execFileSync('git',['show',conceptualRevision.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');assert.equal(conceptualHash(prior),e.before_sha256);return prior;}
