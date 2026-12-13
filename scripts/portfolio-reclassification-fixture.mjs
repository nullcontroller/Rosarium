import {beforeTimelineRevision} from './timeline-revision-fixture.mjs';
import fs from 'node:fs';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';import {execFileSync} from 'node:child_process';
export const portfolioRevision=JSON.parse(fs.readFileSync(new URL('../migration/portfolio-case-reclassification.json',import.meta.url),'utf8'));
const hash=s=>createHash('sha256').update(s).digest('hex');
export function beforePortfolioRevision(file,source){source=beforeTimelineRevision(file,source);const record=portfolioRevision.entries.find(e=>e.file===file);if(!record)return source;if(record.after_sha256)assert.equal(hash(source),record.after_sha256,file+': authorized portfolio revision changed');else assert(!fs.existsSync(file),file+': abolished implementation returned');const previous=execFileSync('git',['show',portfolioRevision.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');assert.equal(hash(previous),record.before_sha256);return previous;}
