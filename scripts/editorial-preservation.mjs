import fs from 'node:fs';import path from 'node:path';import{execFileSync}from'node:child_process';import{createHash}from'node:crypto';import{load}from'cheerio';import YAML from'yaml';import assert from'node:assert/strict';
const baseline='8dbd326c980ae4c703aa294d0c5f056ce702f3c9';
const old=f=>execFileSync('git',['show',`${baseline}:${f}`],{encoding:'utf8'}).replaceAll('\r\n','\n');
const text=f=>fs.readFileSync(f,'utf8').replaceAll('\r\n','\n');
const sha=b=>createHash('sha256').update(b).digest('hex');
const files=execFileSync('git',['ls-tree','-r','--name-only',baseline,'src/content'],{encoding:'utf8'}).trim().split('\n').filter(f=>f.endsWith('.md'));
const report={baseline,manuscripts:[],nativeGeometry:[],anchors:[],protectedFiles:[],failures:[]};
const translations=JSON.parse(text('docs/visual-editorial/japanese-labels.json'));
const integrations=JSON.parse(text('docs/visual-editorial/figure-text-integrations.json'));
const check=(label,f)=>{try{f();return true}catch(e){report.failures.push({label,error:String(e)});return false}};
for(const file of files){const a=old(file),b=text(file);const front=t=>YAML.parse(t.match(/^---\n([\s\S]*?)\n---/)[1]);const x=front(a),y=front(b);
 const fields=['id','content_id','published_at','slug','permalink','status','public','lifecycle','series','order'];
 check(file+':metadata',()=>{for(const k of fields)assert.deepEqual(y[k],x[k],k)});
 const expressions=t=>[...t.matchAll(/\$\$[\s\S]*?\$\$|(?<!\$)\$(?!\$|\s)[^\n$]+?\$(?!\$)|```[\s\S]*?```/g)].map(m=>m[0]);
 check(file+':math-code',()=>assert.deepEqual(expressions(b),expressions(a)));
 const citations=t=>[...t.matchAll(/https?:\/\/[^\s)"<>]+/g)].map(m=>m[0]).sort();
 check(file+':citations',()=>assert.deepEqual(citations(b),citations(a)));
 report.manuscripts.push({file,changed:a!==b,firstPublicationPreserved:x.published_at===y.published_at,mathAndCodePreserved:JSON.stringify(expressions(a))===JSON.stringify(expressions(b)),externalReferencesPreserved:JSON.stringify(citations(a))===JSON.stringify(citations(b))});
}
for(const file of ['package.json','package-lock.json','src/components/GoogleAnalytics.astro','public/sw.js',...files.filter(f=>f.includes('/reference/')||f==='src/content/career/overview.md')]){
 if(!fs.existsSync(file))continue;const equal=check(file+':protected',()=>assert.equal(text(file),old(file)));report.protectedFiles.push({file,equal});
}
for(const row of JSON.parse(text('docs/visual-editorial/native-presentation-audit.json'))){
 const file='public'+row.asset;const before=load(old(file),{xmlMode:true}),after=load(text(file),{xmlMode:true});
 const geometry=$=>$('path,line,polyline,polygon,circle,ellipse').toArray().map(e=>({...e.attribs}));
 const same=check(file+':geometry',()=>assert.deepEqual(geometry(after),geometry(before)));
 const beforeText=before('text').toArray().map(e=>translations[before(e).text().trim().replace(/\s+/g,' ')]||before(e).text()),afterText=after('text').toArray().map(e=>after(e).text());
 check(file+':labels',()=>{const integration=integrations.find(r=>r.file===file);if(integration)for(const phrase of integration.requiredPhrases)assert(text(integration.retainedIn).includes(phrase),'Retain the integrated technical scope: '+phrase);let cursor=0;for(const label of afterText){if(integration?.added.includes(label))continue;const next=beforeText.indexOf(label,cursor);assert(next>=0,'Unexpected or altered label '+label);cursor=next+1}const omissions=beforeText.filter(label=>!afterText.includes(label));const unexplained=omissions.filter(label=>!integration?.omitted.includes(label));assert(unexplained.length<=1,'Only the duplicated heading and explicitly integrated annotations may be removed')});
 report.nativeGeometry.push({file,pathsAndLinesPreserved:same,removedVisibleLabels:beforeText.filter(t=>!afterText.includes(t)),svgTitlePreserved:before('title').text()===after('title').text(),svgDescriptionPreserved:before('desc').text()===after('desc').text()});
}
const entries=JSON.parse(text('docs/visual-editorial/article-evaluations.json')).rows;
for(const entry of entries){const rel=entry.route.slice(1)+'index.html';const original=path.resolve('../visual-editorial-revision-20261203/dist',rel),current=path.resolve('dist',rel);if(!fs.existsSync(original)||!fs.existsSync(current)){report.failures.push({label:entry.route,error:'Missing baseline or current HTML'});continue}
 const a=load(fs.readFileSync(original,'utf8')),b=load(fs.readFileSync(current,'utf8'));const missing=a('[id]').toArray().map(e=>a(e).attr('id')).filter(id=>!b('[id]').toArray().some(e=>b(e).attr('id')===id));
 check(entry.route+':anchors',()=>assert.deepEqual(missing,[]));report.anchors.push({route:entry.route,missing,baselineCount:a('[id]').length,currentCount:b('[id]').length});
}
fs.writeFileSync('docs/visual-editorial/preservation-results.json',JSON.stringify(report,null,2)+'\n');
console.log({manuscripts:files.length,nativeAssets:report.nativeGeometry.length,routes:report.anchors.length,failures:report.failures});if(report.failures.length)process.exitCode=1;
