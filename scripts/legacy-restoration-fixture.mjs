import {portfolioRevision,beforePortfolioRevision} from './portfolio-reclassification-fixture.mjs';
import {beforeCustomerRevision} from './customer-revision-fixture.mjs';
import {beforeDesignRevision} from './design-revision-fixture.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
export const factualCorrection=JSON.parse(fs.readFileSync(new URL('../migration/legacy-factual-correction.json',import.meta.url),'utf8'));
export const restoration=JSON.parse(fs.readFileSync(new URL('../migration/legacy-zenn-restoration.json',import.meta.url),'utf8'));
export const digest=s=>createHash('sha256').update(s).digest('hex');
export const splitSource=s=>{const m=s.match(/^---\n([\s\S]*?)\n---\n/);assert(m);return {frontmatter:m[1],body:s.slice(m[0].length)};};
export function verifyLegacyRestoration(file,source){
 const record=restoration.entries.find(e=>e.file===file);if(!record)return;
 assert.equal(digest(source),record.after_sha256,file+': authorized restored file changed');
 let body=splitSource(source).body;
 for(const change of record.placement_changes??[]){assert(body.includes(change.replacement));body=body.replace(change.replacement,change.original);}
 for(const change of [...record.heading_changes].reverse()){
  assert(body.includes(change.replacement));body=body.replace(change.replacement,change.original);
 }
 for(const change of record.image_changes){assert(body.includes(change.replacement));body=body.replace(change.replacement,change.original);}
 assert.equal(digest(body),record.source_body_sha256,file+': Zenn text, order, headings or tables differ');
 return record;
}
// Historical guards still protect all other sources. Only exactly verified restored files use their pre-restoration baseline.
export function beforeLegacyRestoration(file,source){
 source=beforeFactualCorrection(file,beforeDesignRevision(file,beforeCustomerRevision(file,source)));
 const record=verifyLegacyRestoration(file,source);if(!record)return source;
 const original=execFileSync('git',['show',restoration.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');
 assert.equal(digest(original),record.before_sha256,file+': baseline changed');return original;
}

export function beforeFactualCorrection(file,source){
 source=beforePortfolioRevision(file,source);
 // Reverse only the authorized shared icon contrast fix for historical equality guards.
 if(file==='src/styles/global.css')source=source.replace('.global-search-field input::placeholder { color:var(--muted); opacity:1; }\n','').replace('/* Brand tokens. */','/* Rose, petal and gold tones share one palette across portfolio and reading pages. */').replace('.icon-section {\n  color: inherit;\n','.icon-section {\n').replace('/* Shared text roles. */','/* Shared text roles; content and navigation labels are unchanged. */');
 const record=factualCorrection.entries.find(e=>e.file===file);if(!record)return source;
 assert.equal(digest(source),record.after_sha256,file+': approved factual correction changed');
 const previous=execFileSync('git',['show',factualCorrection.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');
 assert.equal(digest(previous),record.before_sha256);return previous;
}
export function approvedFactualModel(id,model){if(id===portfolioRevision.model.id){assert.equal(digest(JSON.stringify(model)),portfolioRevision.model.after_sha256);return true;}const record=factualCorrection.diagrams.find(e=>e.id===id&&e.changed);if(!record)return false;assert.equal(digest(JSON.stringify(model)),record.after_sha256,id+': approved correction model changed');return true;}
