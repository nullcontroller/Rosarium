import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {load} from 'cheerio';
import ts from 'typescript';
import vm from 'node:vm';
import YAML from 'yaml';
import {personalRetirement as plan,verifyPersonalRetirementSources,isRemovedPersonalHref} from './personal-retirement-fixture.mjs';

const original=file=>execFileSync('git',['show',plan.baseline+':'+file],{maxBuffer:16*1024*1024});
const history=source=>{const exports={};vm.runInNewContext(ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,{exports});return JSON.parse(JSON.stringify(exports.recentGrowth));};
export function verifyRetirementSource(){
 verifyPersonalRetirementSources();
 const retained=execFileSync('git',['ls-tree','-r','--name-only',plan.baseline,'--','src/content/cases','src/content/essays'],{encoding:'utf8'}).trim().split('\n').filter(file=>file.endsWith('.md')&&!plan.removed.some(r=>r.file===file));
 for(const file of retained)assert.equal(fs.readFileSync(file,'utf8').replaceAll('\r\n','\n'),original(file).toString().replaceAll('\r\n','\n'),file+': protected manuscript content');
 const before=history(original('src/data/recent-growth.ts').toString()),after=history(fs.readFileSync('src/data/recent-growth.ts','utf8'));
 assert.deepEqual(after.filter(row=>row.date!=='2026-12-29'),before,'All previous history fields remain exact');
 assert.equal(after.filter(row=>row.date==='2026-12-29').length,1);
 for(const file of fs.readdirSync('src/content',{recursive:true}).filter(f=>f.endsWith('.md'))){const data=YAML.parse(fs.readFileSync('src/content/'+file,'utf8').split('---')[1]);assert.notEqual(data.case_context,'personal',file);}
 const career=fs.readFileSync('src/content/career/overview.md','utf8');
 assert(career.includes('個人開発においても、身近な課題を起点とした要件定義、システム設計、AIを活用した実装、品質保証、継続的な運用改善を実践しています。'));
 assert(!career.includes('asset-management-app-a-architecture'));
 return retained.length;
}
export function verifyRetirementOutput(root='dist'){
 const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(dir+'/'+e.name):[dir+'/'+e.name]);
 const files=walk(root),html=files.filter(f=>f.endsWith('.html'));
 for(const route of plan.routes)assert(!fs.existsSync(root+route+'index.html'),route+': no published route or redirect');
 for(const r of plan.removed.filter(r=>r.kind==='asset'))assert(!fs.existsSync(root+r.file.slice('public'.length)),r.file);
 for(const file of html){const $=load(fs.readFileSync(file,'utf8'));for(const a of $('a[href]').toArray()){const href=$(a).attr('href');if(/^(?:\/|https:\/\/rosarium-tech\.com)/.test(href))assert(!isRemovedPersonalHref(href),file+': withdrawn link '+href);}}
 for(const file of files.filter(f=>/\.(?:xml|json)$/.test(f)&&!f.includes('/pagefind/'))){const s=fs.readFileSync(file,'utf8');for(const route of plan.routes)assert(!s.includes('https://rosarium-tech.com'+route),file+': retired URL in machine data');}
 const $=load(fs.readFileSync(root+'/index.html','utf8'));
 const expected=['/essays/business-value-and-business-architecture/','/cases/customer-support-ai-dx/','/essays/ai-investment-and-organizational-judgment/','/cases/three-ai-maintenance/'];
 for(const href of expected)assert($('main a[href="'+href+'"]').length,href);
 const header=$('.header-primary-group > a').map((_,a)=>$(a).attr('href')).get();
 assert.deepEqual(header,['/','/about/','/career/','/cases/','/essays/']);
 const essay=load(fs.readFileSync(root+'/essays/it-strategy-and-not-building/index.html','utf8'));
 assert(essay('main').text().includes('Book「資産価格の取得方式」'),'Protected essay reference retains its label without a dead link');
 console.log(`Personal retirement verified: ${plan.routes.length} absent routes, ${plan.removed.filter(r=>r.kind==='asset').length} absent assets, ${html.length} HTML files checked.`);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){verifyRetirementSource();verifyRetirementOutput(process.argv[2]||'dist');}
