// Read-only inventory. Candidate presence is never a semantic coverage verdict.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import YAML from 'yaml';
import {compatibilityFor} from '../src/data/compatibility-urls.mjs';
const out = 'docs/audits/backlog-20261202';
fs.mkdirSync(out, {recursive:true});
function walk(root) { return fs.readdirSync(root,{withFileTypes:true}).flatMap(e => e.isDirectory()?walk(path.join(root,e.name)):[path.join(root,e.name)]); }
const records = walk('src/content').filter(f=>f.endsWith('.md')).map(file=>{
  const source=fs.readFileSync(file,'utf8'), match=source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if(!match) throw new Error(`Missing frontmatter ${file}`);
  const meta=YAML.parse(match[1]), body=source.slice(match[0].length), id=file.replaceAll('\\','/').replace(/^src\/content\//,'').replace(/\.md$/,'');
  const active=meta.public!==false && meta.status!=='draft' && (!meta.lifecycle || meta.lifecycle==='active') && !compatibilityFor(id);
  const images=[...body.matchAll(/!\[([^\]]*)\]\(([^)]+)\)|<img\b[^>]*src=["']([^"']+)/g)].map(m=>({alt:m[1]??null,src:m[2]??m[3]}));
  const embedded=[...body.matchAll(/data-(?:case-diagram|visualization)=["']([^"']+)/g)].map(m=>m[1]);
  return {file:file.replaceAll('\\','/'),id,meta,active,bytes:Buffer.byteLength(source),sha256:createHash('sha256').update(source).digest('hex'),images,embedded,inlineSvg:(body.match(/<svg\b/g)||[]).length,formulaBlocks:(body.match(/^\$\$/gm)||[]).length/2,body};
});
const glossary=records.filter(r=>r.meta.layer==='reference');
const registered=glossary.flatMap(r=>[...r.body.matchAll(/^###\s+(.+)$/gm)].map(m=>({source:r.id,name:m[1].trim()})));
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[\s（()）・、,/]/g,'');
const cases=records.filter(r=>r.active&&r.id.startsWith('cases/'));
const inventory=cases.map(r=>{
  const candidates=[...new Set([...r.body.matchAll(/\*\*([^*\n]{2,70})\*\*|`([^`\n]{2,70})`|\b[A-Z][A-Za-z0-9]*(?:[ ./-][A-Z][A-Za-z0-9]*){0,3}\b/g)].map(m=>m[1]??m[2]??m[0]))];
  return {id:r.id,title:r.meta.title,candidates:candidates.map(term=>({term,titleMatches:registered.filter(t=>norm(t.name).includes(norm(term))).map(t=>t.name),decision:'要意味監査'})),status:'自動候補抽出のみ。本文・図表の全用語抽出および独立定義の意味照合は未完了'};
});
const publicRecords=records.filter(r=>r.active);
fs.writeFileSync(`${out}/source-inventory.json`,JSON.stringify({measuredAt:new Date().toISOString(),scope:'Markdown metadata; not all generated/static routes',total:records.length,active:publicRecords.length,cases:cases.length,articles:publicRecords.map(({body,...r})=>({...r,visualAssessment:r.images.length||r.embedded.length||r.inlineSvg?'既存図あり・内容/可読性の個別評価待ち':'図なし・追加必要性の個別評価待ち'}))},null,2));
fs.writeFileSync(`${out}/case-term-candidates.json`,JSON.stringify(inventory,null,2));
console.log(JSON.stringify({total:records.length,active:publicRecords.length,casePages:cases.length,candidates:inventory.reduce((n,r)=>n+r.candidates.length,0),referenceHeadingCandidates:registered.length}));
