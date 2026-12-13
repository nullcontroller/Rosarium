import {beforeStaticRevision} from './static-revision-fixture.mjs';
import {beforeSystemDepth} from './system-depth-fixture.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import YAML from 'yaml';
import {timelineRevision,timelineHash} from './timeline-revision-fixture.mjs';
import {compatibilityFor} from '../src/data/compatibility-urls.mjs';
import {caseDiagrams} from '../src/data/case-diagrams.ts';
const root='src/content/cases/customer-support-ai-dx';
const read=file=>beforeStaticRevision(file,fs.existsSync(file)?fs.readFileSync(file,'utf8').replaceAll('\r\n','\n'):'');
const meta=s=>YAML.parse(s.match(/^---\n([\s\S]*?)\n---/)[1]);
const body=s=>s.replace(/^---\n[\s\S]*?\n---\n/,'').replace(/<a id="[^"]+" aria-hidden="true"><\/a>/g,'');
const chapters=['executive-summary','why-ai','responsibility-boundary','customer-experience','human-handoff','poc-evaluation','poc-effect-evaluation','stopping-conditions','poc-metadata-improvement','knowledge-design','design-principles'];
test('current timeline contains the content-defined chapter order while retaining the eleven original chapter identities',()=>{
 const files=fs.readdirSync(root).filter(f=>f.endsWith('.md'));assert.equal(files.length,11);
 const visible=files.filter(f=>!compatibilityFor('cases/customer-support-ai-dx/'+f.slice(0,-3))).sort((a,b)=>meta(read(root+'/'+a)).order-meta(read(root+'/'+b)).order);
 assert.deepEqual(visible,chapters.map(n=>n+'.md'));
 for(const route of timelineRevision.merged_fragments){const destination=read(root+'/'+route.to+'.md');for(const id of route.fragments)assert(destination.includes('id="'+id+'"'),route.from+'#'+id);}
 for(const [i,n] of chapters.entries()){const file=root+'/'+n+'.md',s=read(file),a=meta(s),old=meta(execFileSync('git',['show',timelineRevision.baseline+':'+file],{encoding:'utf8'}));assert.equal(a.order,i+1);assert(a.title.startsWith(String(i+1).padStart(2,'0')+'. '));for(const k of ['created_at','published_at','primaryCategory','secondaryCategories','tags','series','series_title','status'])assert.deepEqual(a[k],old[k],file+': '+k);}
});
test('current chronology and author-confirmed results do not inherit fictional sample sizes or production outcomes',()=>{
 const cover=body(read(root+'.md')),first=body(read(root+'/poc-evaluation.md')),result=body(read(root+'/poc-metadata-improvement.md')),operations=body(read(root+'/design-principles.md'))+body(read(root+'/knowledge-design.md'));
 for(const text of ['第1回PoC','目標未達','原因','第2回PoC','運用保守'])assert(cover.includes(text),text);
 assert(first.includes('72％'));assert(first.includes('目標を達成できませんでした'));
 for(const text of ['96％','24パーセントポイント','4％','保守的','720件','280時間','本番での回答品質と業務削減効果は確認していません'])assert(result.includes(text),text);
 const text=[cover,...chapters.map(n=>body(read(root+'/'+n+'.md')))].join('\n');assert(!/50文書|100問|2026年6月|システム部2人|CS部1人|360件|336件|24件|500ページ|50人|(?<![0-9,])500件/.test(text));
 for(const word of ['節ID','メタデータDB','差分','影響範囲','修正不要','承認','同じ版','設計'])assert(operations.includes(word),word);
 assert(!/本番運用を開始しました/.test(text));
});
test('cover diagram follows the approved problem-solving sequence, with concrete connection labels',()=>{
 const model=caseDiagrams['support-executive-summary'];assert.deepEqual(model.nodes.map(n=>n.id),['requirements','system-requirements','first','missed','analysis','metadata','second','operations']);assert.equal(model.explanation.format,'flow');assert.equal(model.explanation.panels.length,3);
 for(const label of Object.values(model.explanation.connections))assert(label.length>3);assert(model.nodes.find(n=>n.id==='operations').description.includes('設計・実装'));assert(model.nodes.find(n=>n.id==='operations').description.includes('実運用は未実施'));
});
test('every authorized timeline change is hash-verified and the virtual Book runtime stays removed',()=>{
 for(const e of timelineRevision.entries){if(e.after_sha256===null)assert(!fs.existsSync(e.file),e.file);else assert.equal(timelineHash(read(e.file)),e.after_sha256,e.file);}
 for(const f of ['src/content/cases/design-studies.md','src/data/design-studies.mjs','src/data/design-study-diagrams.ts','src/content/cases/design-studies/metadata-batch.md'])assert(!fs.existsSync(f),f);
 const source=read('src/pages/[...id].astro');assert(!/data-related-design|data-source-case|designStudyGroups/.test(source));
 const allowed=new Set(timelineRevision.entries.filter(e=>e.file.startsWith('src/content')).map(e=>e.file));
 for(const file of execFileSync('git',['ls-tree','-r','--name-only',timelineRevision.baseline,'--','src/content'],{encoding:'utf8'}).trim().split('\n'))if(file.endsWith('.md')&&!allowed.has(file))assert.equal(beforeSystemDepth(file,read(file)),execFileSync('git',['show',timelineRevision.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n'),file+': unrelated manuscript changed');
});

test('unperformed handoff mechanisms stay absent from the actual case',()=>{for(const name of chapters){const text=body(read(root+'/'+name+'.md'));assert(!/受領確認|重複送信|再送|代替窓口|閲覧権限|保存期間|受付確認/.test(text),name);}});

test('implemented management functions remain distinct from unperformed real operation',()=>{const s=body(read(root+'/knowledge-design.md'));assert(s.includes('実装済み'));assert(s.includes('実運用は行っていません'));for(const word of ['節ID','候補','承認','差分','同じ版'])assert(s.includes(word));});

test('a chapter never mounts the same interactive figure twice',()=>{for(const name of chapters){const models=[...read(root+'/'+name+'.md').matchAll(/data-case-diagram="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(models).size,models.length,name);}});
