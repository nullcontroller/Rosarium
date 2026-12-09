import fs from 'node:fs';
import assert from 'node:assert/strict';
import {chromium} from '../standalone-integration/browser-runtime.mjs';
import {blockAnalytics} from '../../scripts/browser-analytics.mjs';
const phase=process.argv.includes('--before')?'before':'after';
const dir='docs/garden-notes-layout-20261209';fs.mkdirSync(dir+'/'+phase,{recursive:true});
const report={phase,method:'Microsoft Edge headless:false; analytics blocked. Narrow widths are desktop viewport emulation.',pages:[]};
const b=await chromium.launch({channel:'msedge',headless:false});
try{
 for(const width of [1440,1920,768,390,320])for(const theme of ['light','dark']){
  const c=await b.newContext({viewport:{width,height:1000},colorScheme:theme});await blockAnalytics(c);await c.addInitScript(t=>localStorage.setItem('adf-theme',t),theme);const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
  for(const route of ['/','/garden-notes/']){
   await p.goto('http://localhost:4333'+route,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
   if(route==='/')await p.locator('.home-garden-notes').evaluate(el=>window.scrollTo(0,Math.max(0,el.getBoundingClientRect().top+scrollY-120)));
   const snapshot=await p.evaluate(route=>{const scope=document.querySelector(route==='/'?'.home-garden-notes':'.garden-notes-page'),history=scope.querySelector(route==='/'?'.home-growth-history':'.garden-notes-history'),main=document.querySelector('main'),first=scope.querySelector('[data-growth-entry]'),style=getComputedStyle(history),rect=history.getBoundingClientRect();return {route,mainWidth:main.clientWidth,scopeWidth:scope.getBoundingClientRect().width,historyWidth:rect.width,historyHeight:rect.height,historyScrollHeight:history.scrollHeight,historyClientHeight:history.clientHeight,overflowY:style.overflowY,background:style.backgroundColor,firstPadding:getComputedStyle(first).paddingBlock,firstHeight:first.getBoundingClientRect().height,pageOverflow:document.documentElement.scrollWidth>innerWidth,entries:[...scope.querySelectorAll('[data-growth-entry]')].map(el=>({id:el.id,date:el.getAttribute('data-growth-date'),text:el.textContent.replace(/\s+/g,' ').trim(),links:[...el.querySelectorAll('a')].map(a=>a.getAttribute('href'))})),monthIds:[...scope.querySelectorAll('h2[id]')].map(el=>el.id),allIds:[...scope.querySelectorAll('[id]')].map(el=>el.id)};},route);
   assert(!snapshot.pageOverflow);if(phase==='after')assert(!['auto','scroll'].includes(snapshot.overflowY),'Nested history scroll');
   const slug=route==='/'?'home':'history';await p.screenshot({path:`${dir}/${phase}/${slug}-${width}-${theme}.jpg`,type:'jpeg',quality:87});
   if(width>=1440){const toggle=p.locator('[data-right-sidebar-toggle]:visible');if(await toggle.count()){await toggle.click();await p.waitForTimeout(150);const closed=await p.locator(route==='/'?'.home-garden-notes':'.garden-notes-page').boundingBox();snapshot.alternatePanelWidth=closed.width;assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);await p.screenshot({path:`${dir}/${phase}/${slug}-panel-alternate-${width}-${theme}.jpg`,type:'jpeg',quality:87});await toggle.click();}}
   if(route==='/garden-notes/'){const month=snapshot.monthIds.at(-1);assert(month);await p.goto('http://localhost:4333/garden-notes/#'+encodeURIComponent(month));await p.waitForTimeout(200);assert.equal(decodeURIComponent(new URL(p.url()).hash.slice(1)),month);if(phase==='after'){const visible=await p.locator('[id="'+month+'"]').evaluate(el=>{const r=el.getBoundingClientRect(),header=Math.max(0,document.querySelector('.masthead').getBoundingClientRect().bottom);return r.top>=header-1&&r.bottom<=innerHeight;});assert(visible,'Month heading is visible below the header, including document-end anchors');}const entry=snapshot.entries.at(-1);await p.goto('http://localhost:4333/garden-notes/#'+encodeURIComponent(entry.id));await p.waitForTimeout(200);assert.equal(decodeURIComponent(new URL(p.url()).hash.slice(1)),entry.id);if(phase==='after'){const visible=await p.locator('[id="'+entry.id+'"]').evaluate(el=>{const y=el.getBoundingClientRect().top,header=Math.max(0,document.querySelector('.masthead').getBoundingClientRect().bottom);return y>=header-1&&y<innerHeight-20;});assert(visible,'Entry anchor is visible below the header');}}
   if(phase==='after'&&route==='/'){
    await p.goto('http://localhost:4333/',{waitUntil:'networkidle'});
    const layout=await p.evaluate(()=>{const grid=document.querySelector('.home-lower-grid'),notes=document.querySelector('.home-garden-notes'),cases=document.querySelector('.home-case-studies'),n=notes.getBoundingClientRect(),c=cases.getBoundingClientRect();return {available:grid.clientWidth,columns:getComputedStyle(grid).gridTemplateColumns,notes:{x:n.x,y:n.y,width:n.width},cases:{x:c.x,y:c.y,width:c.width},ids:[...cases.querySelectorAll('[data-content-id]')].map(e=>e.getAttribute('data-content-id')),backgrounds:[getComputedStyle(notes.querySelector('.growth-list')).backgroundColor,getComputedStyle(cases.querySelector('.home-case-list')).backgroundColor]};});
    assert.equal(layout.ids.length,3);assert.deepEqual(layout.backgrounds,[layout.backgrounds[0],layout.backgrounds[0]]);
    if(layout.available>=1088){assert(layout.cases.x>layout.notes.x);assert(Math.abs(layout.cases.y-layout.notes.y)<2);assert(layout.notes.width/layout.cases.width>1.8&&layout.notes.width/layout.cases.width<1.9);}else{assert(layout.cases.y>layout.notes.y);assert(Math.abs(layout.cases.x-layout.notes.x)<2);}
    snapshot.homeLayout=layout;
    if(width>=1440){await p.locator('[data-right-sidebar-toggle]:visible').click();const switched=await p.evaluate(()=>({available:document.querySelector('.home-lower-grid').clientWidth,notes:document.querySelector('.home-garden-notes').getBoundingClientRect().y,cases:document.querySelector('.home-case-studies').getBoundingClientRect().y}));if(switched.available<1088)assert(switched.cases>switched.notes);snapshot.panelLayout=switched;}
   }
   if(phase==='after'&&route==='/garden-notes/'){
    await p.goto('http://localhost:4333/garden-notes/',{waitUntil:'networkidle'});const alignment=await p.evaluate(()=>{const main=document.querySelector('main'),rect=main.getBoundingClientRect(),style=getComputedStyle(main),history=document.querySelector('.garden-notes-history').getBoundingClientRect(),intro=document.querySelector('.garden-notes-page > p').getBoundingClientRect();return {right:rect.right-parseFloat(style.paddingRight),historyRight:history.right,introRight:intro.right};});assert(Math.abs(alignment.historyRight-alignment.right)<2);assert(Math.abs(alignment.introRight-alignment.right)<2);snapshot.alignment=alignment;
   }
   report.pages.push({width,theme,...snapshot});
  }
  assert.deepEqual(errors,[]);await c.close();
 }
 if(phase==='after'){
  const before=JSON.parse(fs.readFileSync(dir+'/before.json','utf8'));
  for(const page of report.pages){const prior=before.pages.find(x=>x.route===page.route&&x.width===page.width&&x.theme===page.theme);assert.deepEqual(page.entries,prior.entries,'History content unchanged');assert.deepEqual(page.monthIds,prior.monthIds);assert.deepEqual(page.allIds,prior.allIds);}
 }
 report.status='passed';
}catch(e){report.status='failed';report.error=String(e);throw e;}
finally{await b.close();fs.writeFileSync(dir+'/'+phase+'.json',JSON.stringify(report,null,2));}
