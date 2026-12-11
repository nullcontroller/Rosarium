import test from'node:test';import assert from'node:assert/strict';import fs from'node:fs';import{execFileSync}from'node:child_process';import{load}from'cheerio';
test('Japanese explanatory labels retain original identities, graph connections and mathematical geometry',()=>{
 const changes=JSON.parse(fs.readFileSync('docs/visual-editorial/japanese-label-changes.json'));
 assert(changes.length>0);
 for(const file of new Set(changes.map(r=>r.file))){
  if(!fs.existsSync(file)){
   const sourceId=file.match(/^public\/diagrams\/static\/(.+)-\d+-(?:light|dark)\.svg$/)?.[1]?.replaceAll('--','/');
   const approved=new Set(execFileSync('git',['diff','--diff-filter=D','--name-only','4ccaf28^','4ccaf28','--','src/content'],{encoding:'utf8'}).trim().split('\n'));
   assert(sourceId&&approved.has('src/content/'+sourceId+'.md'), 'Missing asset must belong to an author-approved removed source: '+file);
   assert(!fs.existsSync('src/content/'+sourceId+'.md'));
   continue;
  }
  const $=load(fs.readFileSync(file,'utf8'),{xmlMode:true});
  const old=load(execFileSync('git',['show',`8dbd326c980ae4c703aa294d0c5f056ce702f3c9:${file}`],{encoding:'utf8'}),{xmlMode:true});
  const graphIds=q=>q('g.node').toArray().map(e=>q(e).attr('id'));
  assert.deepEqual(graphIds($),graphIds(old),file);
  const geometry=q=>q('path,line,polyline,polygon,circle,ellipse').toArray().map(e=>({...e.attribs}));
  assert.deepEqual(geometry($),geometry(old),file+' numerical/connection geometry');
  const labels=$('text,title,desc,.nodeLabel,.edgeLabel,.cluster-label').toArray().map(e=>$(e).text().trim().replace(/\s+/g,' '));
  for(const row of changes.filter(r=>r.file===file))assert(labels.includes(row.after),file+': '+row.after);
 }
 const map=JSON.parse(fs.readFileSync('docs/visual-editorial/japanese-labels.json'));
 assert.equal(map.Validated,'機械検証済み');assert.equal(map.Validation,'出力の妥当性確認');
 assert.notEqual(map.Validated,map.Validation,'Mechanical verification and suitability are distinct');
});
