import {createHash} from 'node:crypto';import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import {execFileSync} from 'node:child_process';import {load} from 'cheerio';import YAML from 'yaml';
import {dateLineage,verifyDateRestoration} from './date-lineage-fixture.mjs';
const sourceOnly=process.argv.includes('--source-only'),root=sourceOnly?null:process.argv[2]??'dist';
const proofs=JSON.parse(fs.readFileSync('docs/reviews/content-date-lineage-20261214/git-path-proofs.json','utf8'));
const object=sha=>{const p=proofs[sha];assert(p,sha);const bytes=Buffer.from(p.data,'base64');assert.equal(createHash('sha1').update(Buffer.from(p.type+' '+bytes.length+'\0')).update(bytes).digest('hex'),sha);return bytes;};
const originalBlob=p=>{let sha=object(p.commit).toString().split('\n')[0].split(' ')[1];for(const name of p.path.split('/')){const bytes=object(sha);let at=0,found;while(at<bytes.length){const zero=bytes.indexOf(0,at);const label=bytes.subarray(at,zero).toString().split(' ').slice(1).join(' ');const child=bytes.subarray(zero+1,zero+21).toString('hex');if(label===name)found=child;at=zero+21;}assert(found,p.path);sha=found;}return sha;};
const rows=verifyDateRestoration(),dates=new Map(rows.map(r=>[r.id,r.createdAfter]));
const jst=value=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(value));
const newId='essays/business-value-and-business-architecture';
const newFile='src/content/'+newId+'.md';
const newData=YAML.parse(fs.readFileSync(newFile,'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
const firstAddition=execFileSync('git',['log','--reverse','--format=%aI','--diff-filter=A','--',newFile],{encoding:'utf8'}).trim().split('\n')[0];
assert.equal(newData.created_at,jst(firstAddition),newId+': first manuscript date');dates.set(newId,newData.created_at);

for(const row of rows){
 assert.match(row.createdAfter,/^\d{4}-\d{2}-\d{2}$/);assert.equal(new Date(row.createdAfter+'T00:00:00Z').toISOString().slice(0,10),row.createdAfter);
 const p=row.evidence.find(e=>e.repository==='rosarium');assert(p,row.id);
 assert.equal(originalBlob(p),p.blob,row.id);
 if(row.creationBasis==='git-first-manuscript')assert.equal(row.createdAfter,jst(p.authorTimestamp),row.id);
 if(row.creationBasis==='predecessor-profile'){
  const e=row.evidence.find(e=>e.repository==='career');assert(e);assert.equal(row.createdAfter,jst(e.authorTimestamp));
  const first=execFileSync('git',['show',p.commit+':'+p.path],{encoding:'utf8'});assert(first.includes('career-profile'),row.id+': predecessor identity');
 }
 if(row.creationBasis==='author-zenn-fallback')assert.equal(row.createdAfter,dateLineage.policy.zennUnknownCreation);
 assert(row.createdAfter<=row.lastUpdated,row.id);
 if(!root)continue;
 const route=row.id==='career/overview'?'career':row.id,target=path.join(root,route,'index.html');
 if(fs.existsSync(target)){const $=load(fs.readFileSync(target,'utf8'));if(row.id==='career/overview'){assert.equal($('meta[name="last-updated"]').attr('content'),YAML.parse(fs.readFileSync('src/content/career/overview.md','utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]).last_updated);continue;}if(!$('meta[http-equiv="refresh"]').length){assert.equal($('.document-header .content-created-at time,.book-introduction-metadata .content-created-at time,.career-profile .content-created-at time,main > header .content-created-at time,main .content-created-at time').first().attr('datetime'),row.createdAfter,row.id);}}
}
if(root){const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);for(const file of walk(root).filter(f=>f.endsWith('.html'))){const $=load(fs.readFileSync(file,'utf8'));$('[data-content-id]').each((_,el)=>{const id=$(el).attr('data-content-id');assert.equal($(el).find('.content-created-at time').attr('datetime'),dates.get(id),file+': '+id);});assert.equal($('.masthead a[href="/garden-notes/"],.sidebar a[href="/garden-notes/"],.sidebar [data-nav-group="records"]').length,0,file);}}
console.log(`${rows.length} creation dates verified against original identities and explicit author fallback; publication/update/body preservation and ${root??'source-only'} dates verified.`);
