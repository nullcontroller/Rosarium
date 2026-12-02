// Retain the original artwork in internal source history, outside public delivery.
import fs from'node:fs';import path from'node:path';import{createHash}from'node:crypto';import assert from'node:assert/strict';
const workspace=process.cwd(),source=path.resolve('public/assets/visuals'),target=path.resolve('docs/visual-enrichment/legacy-unreferenced-bitmaps');
assert(source.startsWith(workspace+path.sep)&&target.startsWith(workspace+path.sep));
const walk=p=>fs.readdirSync(p,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(p,e.name)):[path.join(p,e.name)]);
const generated=walk('dist').filter(p=>/\.(html|js|css|json|xml)$/.test(p)).map(file=>({file,text:fs.readFileSync(file,'utf8')}));
const callers=walk('src').filter(p=>p!==path.join('src','components','SectionVisual.astro')&&/\.(astro|ts|mjs|md)$/.test(p)).filter(p=>fs.readFileSync(p,'utf8').includes('SectionVisual'));
assert.equal(callers.length,0,'The generic illustration component must have no consumers');
const names=['ai-mathematics.png','knowledge-context.png','lifecycle-roadmap.png','practice-case-study.png','responsibility-governance.png','rosarium-core.png','system-architecture.png'];
const records=names.map(name=>{const file=path.join(source,name),refs=generated.filter(x=>x.text.includes('/assets/visuals/'+name)).map(x=>x.file);assert.equal(refs.length,0,name);assert(!fs.existsSync(path.join(target,name)),'Do not overwrite an archive');const bytes=fs.readFileSync(file);return{name,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex'),generatedReferences:refs};});
fs.mkdirSync(target,{recursive:true});
for(const row of records){fs.renameSync(path.join(source,row.name),path.join(target,row.name));assert.equal(createHash('sha256').update(fs.readFileSync(path.join(target,row.name))).digest('hex'),row.sha256);}
fs.writeFileSync('docs/visual-enrichment/bitmap-archive.json',JSON.stringify({reason:'Seven unused generic illustrations; no generated page/asset references or SectionVisual consumers. Original bytes retained, not deleted. Pending final author review before production.',rawImageUrlCompatibility:'External direct links cannot be ruled out; raw image paths are not article IDs/URLs. Current rendered article references are unaffected.',records},null,2));console.log({archived:records.length,bytesRetained:records.reduce((n,r)=>n+r.bytes,0)});
