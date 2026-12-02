// Authoring operation: figures are materialized in canonical Markdown, not injected at runtime.
import fs from'node:fs';import path from'node:path';import{createHash}from'node:crypto';import{execFileSync}from'node:child_process';import assert from'node:assert/strict';import{visualFigure}from'../src/lib/visual-figures.mjs';
const set=process.argv[2];assert(/^[a-z-]+$/.test(set??''),'A named approved work set is required');const additions=JSON.parse(fs.readFileSync(`docs/visual-enrichment/sets/${set}.json`,'utf8')),manifest='src/data/visual-enrichment.json',specs=JSON.parse(fs.readFileSync(manifest,'utf8'));
for(const d of additions){const old=specs.find(s=>s.id===d.id);if(old)assert.deepEqual(old,d,'Do not silently overwrite an authored figure');else specs.push(d);}
// Article sets stay separate from the static-page catalogue and from one another.
execFileSync(process.execPath,['scripts/generate-visual-enrichment.mjs'],{stdio:'inherit'});
const grouped=new Map();for(const d of additions){assert(d.source?.startsWith('src/content/')&&d.source.endsWith('.md'));grouped.set(d.source,[...(grouped.get(d.source)??[]),d]);}
const report=[];
for(const [file,diagrams]of grouped){const resolved=path.resolve(file);assert(resolved.startsWith(path.resolve('src/content')+path.sep));const original=fs.readFileSync(file,'utf8'),digest=createHash('sha256').update(original).digest('hex');if(diagrams.every(d=>original.includes(`data-visual-enrichment="${d.id}"`))){report.push({file,status:'already applied'});continue;}
 const baseline=execFileSync('git',['show','fee37ff1142140f82816cd207e35bf9ab24049c7:'+file],{encoding:'utf8'});assert.equal(original.replaceAll('\r\n','\n'),baseline.replaceAll('\r\n','\n'),'Unexpected manuscript changes; do not overwrite');let body=original;
 for(const d of diagrams){const lines=body.split(/\r?\n/);let fenced=false,found=-1,level=0;for(let i=0;i<lines.length;i++){if(/^\s*(```|~~~)/.test(lines[i]))fenced=!fenced;if(fenced)continue;const m=lines[i].match(/^(#{2,6})\s+(.*)$/);if(m&&m[2].trim()===d.afterHeading){assert.equal(found,-1,'Ambiguous insertion heading');found=i;level=m[1].length;}}
  assert(found>=0,`${file}: heading not found: ${d.afterHeading}`);let end=lines.length;fenced=false;for(let i=found+1;i<lines.length;i++){if(/^\s*(```|~~~)/.test(lines[i]))fenced=!fenced;const m=!fenced&&lines[i].match(/^(#{2,6})\s+/);if(m&&m[1].length<=level){end=i;break;}}
  lines.splice(end,0,visualFigure(d),'');body=lines.join('\n');
 }
 const front=body.match(/^---\r?\n([\s\S]*?)\r?\n---/);assert(front);const updated=front[0].replace(/^last_updated:.*$/m,'last_updated: "2026-12-03"');assert.notEqual(updated,front[0],'Confirm revision date field');body=body.replace(front[0],updated);
 assert.equal(createHash('sha256').update(fs.readFileSync(file,'utf8')).digest('hex'),digest,'Concurrent manuscript edit');fs.writeFileSync(file+'.visual.tmp',body);fs.renameSync(file+'.visual.tmp',file);report.push({file,status:'applied',baselineSha256:digest,figures:diagrams.map(d=>d.id)});
}
fs.mkdirSync('docs/visual-enrichment/applied',{recursive:true});fs.writeFileSync(`docs/visual-enrichment/applied/${set}.json`,JSON.stringify(report,null,2));console.log(report);
