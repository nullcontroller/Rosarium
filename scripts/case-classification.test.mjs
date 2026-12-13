import {beforeDesignRevision,readBeforeDesignRevision} from './design-revision-fixture.mjs';
import {beforeLegacyRestoration, beforeFactualCorrection} from './legacy-restoration-fixture.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {execFileSync} from 'node:child_process';import {registerHooks} from 'node:module';import YAML from 'yaml';
const base='35eeb17c5a10343b439e53dfe78d3528ed9b7bbd';const git=(...a)=>execFileSync('git',a,{encoding:'utf8',maxBuffer:32*1024*1024});const read=p=>fs.readFileSync(p,'utf8').replaceAll('\r\n','\n');
const hook=registerHooks({resolve(specifier,context,next){return next(specifier.startsWith('.')&&!path.extname(specifier)?specifier+'.ts':specifier,context);}});
const {caseStudies}=await import('../src/lib/navigation.ts');hook.deregister();
test('the existing evidence registry classifies precisely two project cases and three individual contributions',()=>{
 assert.deepEqual(caseStudies.filter(s=>s.caseType==='project').map(s=>s.book).sort(),['cases/customer-support-ai-dx','cases/system-understanding']);
 assert.deepEqual(caseStudies.filter(s=>s.caseType==='contribution').map(s=>s.book).sort(),['cases/ai-technical-investigation','cases/specification-debt-review','cases/three-ai-maintenance']);
 assert.equal(caseStudies.length,5);
 const raw=beforeFactualCorrection('src/lib/navigation.ts',read('src/lib/navigation.ts')).replace(/^  caseType:.*\n/m,'').replace(/^    caseType:.*\n/gm,'');assert.equal(raw,git('show',base+':src/lib/navigation.ts').replaceAll('\r\n','\n'),'Card descriptions, responsibilities, results and global navigation unchanged');
});
test('all 84 manuscripts retain classification and dates; only hash-verified author-approved Zenn restoration is excepted',()=>{
 const paths=git('ls-tree','-r','--name-only',base,'--','src/content').trim().split('\n').filter(p=>p.endsWith('.md'));assert.equal(paths.length,84);
 for(const p of paths)assert.equal(beforeLegacyRestoration(p,fs.existsSync(p)?read(p):''),git('show',base+':'+p).replaceAll('\r\n','\n'),p);
 const d=YAML.parse(read('src/content/cases/system-understanding.md').split('---')[1]);assert.equal(d.lifecycle,'active');
 const personal=paths.filter(p=>fs.existsSync(p)).filter(p=>YAML.parse(read(p).split('---')[1]).case_context==='personal'&&YAML.parse(read(p).split('---')[1]).order===0);assert.deepEqual(personal,['src/content/cases/asset-management-app-a-architecture.md']);
});
test('related design links are restricted to the original covers and reuse the existing relationship registry',()=>{
 const raw=read('src/pages/[...id].astro');assert.match(raw,/designStudyGroups.find\(group => group.caseId === entry.id\)/);assert.match(raw,/designStudyGroups.find\(group => group.indexId === entry.id\)/);assert.match(raw,/data-related-design/);assert.match(raw,/data-source-case/);
 for(const p of ['src/data/design-studies.mjs','src/data/design-study-diagrams.ts','src/pages/obsolete.astro','src/pages/projects.astro','src/layouts/Site.astro','src/styles/global.css','package.json','package-lock.json'])assert.equal(beforeLegacyRestoration(p,fs.existsSync(p)?read(p):''),git('show',base+':'+p).replaceAll('\r\n','\n'),p);
});
