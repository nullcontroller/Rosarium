import {beforeEssayEditorial} from './investment-restoration-fixture.mjs';
import fs from 'node:fs';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';import {execFileSync} from 'node:child_process';
export const presentationRevision=JSON.parse(fs.readFileSync(new URL('../migration/presentation-standard-revision.json',import.meta.url),'utf8'));
export const presentationHash=s=>createHash('sha256').update(s).digest('hex');
export function beforePresentationRevision(file,source){source=beforeEssayEditorial(file,source);const r=presentationRevision.entries.find(r=>r.file===file);if(!r||presentationHash(source)!==r.after_sha256)return source;if(r.before_sha256===null)return '';const old=execFileSync('git',['show',presentationRevision.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');assert.equal(presentationHash(old),r.before_sha256,file);return old;}
