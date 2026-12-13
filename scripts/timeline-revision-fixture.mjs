import {beforeSystemDepth} from './system-depth-fixture.mjs';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
export const timelineRevision=JSON.parse(fs.readFileSync(new URL('../migration/customer-support-timeline.json',import.meta.url),'utf8'));
export const timelineHash=s=>createHash('sha256').update(s).digest('hex');
// Historical assertions replay only the exact later revision; current-state assertions validate the manifest separately.
export function beforeTimelineRevision(file,source){source=beforeSystemDepth(file,source);const e=timelineRevision.entries.find(e=>e.file===file);if(!e)return source;if(e.after_sha256===null){if(source)return source;assert(!fs.existsSync(file),file+': author-approved deletion returned');}else if(timelineHash(source)!==e.after_sha256)return source;const old=execFileSync('git',['show',timelineRevision.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');assert.equal(timelineHash(old),e.before_sha256);return old;}
