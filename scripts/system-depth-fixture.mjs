import {beforeConceptualRevision} from './conceptual-revision-fixture.mjs';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
export const systemDepth=JSON.parse(fs.readFileSync(new URL('../migration/system-understanding-source-depth.json',import.meta.url),'utf8'));
export const sourceDepthHash=s=>createHash('sha256').update(s).digest('hex');
export function beforeSystemDepth(file,source){source=beforeConceptualRevision(file,source);const e=systemDepth.entries.find(e=>e.file===file);if(!e||sourceDepthHash(source)!==e.after_sha256)return source;const old=execFileSync('git',['show',systemDepth.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');assert.equal(sourceDepthHash(old),e.before_sha256);return old;}
