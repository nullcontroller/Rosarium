import {beforeStaticRevision} from './static-revision-fixture.mjs';
import {beforeCustomerRevision} from './customer-revision-fixture.mjs';
import {beforeDesignRevision,readBeforeDesignRevision} from './design-revision-fixture.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {execFileSync} from 'node:child_process';import YAML from 'yaml';
import {restoration,verifyLegacyRestoration,splitSource,beforeFactualCorrection} from './legacy-restoration-fixture.mjs';
const read=p=>fs.readFileSync(p,'utf8').replaceAll('\r\n','\n');
test('all seven Zenn chapters match exactly after reversing only documented image and heading syntax changes',()=>{
 assert.equal(restoration.entries.length,7);
 for(const record of restoration.entries){const source=beforeStaticRevision(record.file,read(record.file));verifyLegacyRestoration(record.file,source);assert.equal(YAML.parse(splitSource(source).frontmatter).title,record.title);assert.throws(()=>verifyLegacyRestoration(record.file,source+'unapproved text'));}
});
test('restoration preserves every other metadata field, all eleven diagrams and all unrelated manuscripts',()=>{
 let count=0;
 const paths=execFileSync('git',['ls-tree','-r','--name-only',restoration.baseline,'--','src/content'],{encoding:'utf8'}).trim().split('\n').filter(p=>p.endsWith('.md'));
 for(const file of paths){const before=execFileSync('git',['show',restoration.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n'),after=beforeFactualCorrection(file,beforeCustomerRevision(file,readBeforeDesignRevision(file))),record=restoration.entries.find(e=>e.file===file);
  if(!record){assert.equal(after,before,file);continue;}
  const a=YAML.parse(splitSource(before).frontmatter),b=YAML.parse(splitSource(after).frontmatter);delete a.title;delete b.title;assert.deepEqual(b,a,file);
  const diagrams=s=>[...s.matchAll(/<div data-case-diagram="([^"]+)"><\/div>/g)].map(m=>m[1]);assert.deepEqual(diagrams(after),diagrams(before));count+=diagrams(after).length;
 }assert.equal(count,11);
 for(const file of ['src/data/case-diagrams.ts','src/styles/global.css','src/lib/navigation.ts'])assert.equal(beforeFactualCorrection(file,read(file)),execFileSync('git',['show',restoration.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n'),file);
});
