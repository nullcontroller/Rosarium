import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import YAML from 'yaml';
export const investmentRestoration=JSON.parse(fs.readFileSync(new URL('../migration/it-investment-essay-restoration.json',import.meta.url),'utf8'));
const hash=s=>createHash('sha256').update(s).digest('hex');
export function verifyInvestmentRestoration(){
 const m=investmentRestoration;
 assert.equal(m.id,'essays/ai-investment-and-organizational-judgment');
 assert.equal(m.file,'src/content/'+m.id+'.md');
 assert.equal(m.publicationStatus,'draft-review-only');
 const source=fs.readFileSync(m.file,'utf8').replaceAll('\r\n','\n');
 assert.equal(hash(source),m.draftSha256,'Exact review draft changed');
 const d=YAML.parse(source.match(/^---\n([\s\S]*?)\n---/)[1]);
 assert.equal(d.status,'draft');assert.equal(d.public,false);assert.equal(d.lifecycle,'active');
 assert.equal(d.published_at,'2026-12-06');assert.equal(d.created_at,'2026-12-06');
 const original=execFileSync('git',['show',m.sourceCommit+':'+m.file],{encoding:'utf8'}).replaceAll('\r\n','\n');
 assert.equal(hash(original),m.sourceSha256,'Restoration must use the same historical identity');
 for(const [file,sha] of Object.entries(m.protectedFiles))assert.equal(hash(fs.readFileSync(file,'utf8').replaceAll('\r\n','\n')),sha,file);
 for(const asset of m.assets)assert.equal(hash(fs.readFileSync('public'+asset.path,'utf8').replaceAll('\r\n','\n')),asset.sha256,asset.path);
 return m;
}
