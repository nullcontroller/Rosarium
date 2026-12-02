import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {performance} from 'node:perf_hooks';
const root=path.resolve('../review-artifacts/backlog-20261202/scalability-'+Date.now());
fs.mkdirSync(root,{recursive:true});
const sizeOf=dir=>fs.readdirSync(dir,{withFileTypes:true}).reduce((n,e)=>n+(e.isDirectory()?sizeOf(path.join(dir,e.name)):fs.statSync(path.join(dir,e.name)).size),0);
const rows=[];
for(const count of [500,1000,3000]){
 const folder=path.join(root,String(count));fs.mkdirSync(folder);
 const paragraph='これは負荷試験専用の架空記事です。要求定義、システム設計、品質保証、データ構造、検索、運用保守の条件を説明します。';
 const start=performance.now();
 for(let i=0;i<count;i++)fs.writeFileSync(path.join(folder,`article-${i}.html`),`<!doctype html><html lang="ja"><head><meta charset="utf-8"><title>架空記事${i}</title></head><body><main data-pagefind-body><h1>架空記事${i}</h1><p>${paragraph.repeat(40)}</p><p>識別子 ${i}</p></main></body></html>`);
 const generationMs=performance.now()-start,sourceBytes=sizeOf(folder),begin=performance.now();
 const child=spawnSync(process.execPath,['node_modules/pagefind/lib/runner/bin.cjs','--site',folder],{encoding:'utf8',timeout:120000,maxBuffer:1024*1024});
 const indexMs=performance.now()-begin;
 fs.writeFileSync(path.join(root,`${count}-pagefind.log`),(child.stdout??'')+(child.stderr??''));
 rows.push({articles:count,articleBodyCharacters:paragraph.length*40,generationMs,sourceBytes,indexMs,indexBytes:fs.existsSync(path.join(folder,'pagefind'))?sizeOf(path.join(folder,'pagefind')):null,exitCode:child.status,error:child.error?.message});
 console.log(rows.at(-1));
}
fs.writeFileSync('docs/audits/backlog-20261202/article-scalability.json',JSON.stringify({measuredAt:new Date().toISOString(),node:process.version,conditions:'Synthetic repetitive Japanese text; one indexing run per size; no Astro build, no user data, not production traffic',fixtureRoot:path.basename(root),rows},null,2));
if(rows.some(r=>r.exitCode!==0))process.exitCode=1;
