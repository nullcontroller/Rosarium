import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from './browser-runtime.mjs';
import { blockAnalytics } from './browser-analytics.mjs';
const common=JSON.parse(fs.readFileSync('src/data/visual-enrichment.json'));
const specs=[...common,...fs.readdirSync('docs/visual-enrichment/sets').filter(n=>n.endsWith('.json')).flatMap(n=>JSON.parse(fs.readFileSync('docs/visual-enrichment/sets/'+n)))];
const plan=JSON.parse(fs.readFileSync('docs/visual-enrichment/approved-plan.json'));
const routes=process.env.VISUAL_QA_ROUTES?.split(',')??[...new Set([...specs.map(s=>s.route),...plan.rows.map(r=>r.route)])];
const widths=(process.env.VISUAL_QA_WIDTHS??'1440,390,320').split(',').map(Number);
const base=process.env.VISUAL_QA_BASE??'http://127.0.0.1:4344';
const out=process.env.VISUAL_QA_OUT??'../review-artifacts/visual-enrichment-implementation-20261203/final-pages';
fs.mkdirSync(out,{recursive:true});
const rows=[],browser=await chromium.launch({channel:process.env.VISUAL_BROWSER??'chrome',headless:true});
const inspect=svg=>{
 const root=svg.getBoundingClientRect(),m=svg.getScreenCTM(),scale=Math.hypot(m.a,m.b);
 const visible=e=>e.textContent.trim()&&e.getClientRects().length&&!e.closest('[aria-hidden="true"]')&&getComputedStyle(e).display!=='none';
 const labels=[...svg.querySelectorAll('text,foreignObject p,foreignObject span.nodeLabel:not(:has(p))')].filter(visible).map(e=>{
  const r=e.getBoundingClientRect();return{text:e.textContent.trim(),font:parseFloat(getComputedStyle(e).fontSize)*scale,outside:r.left<root.left-1||r.right>root.right+1||r.top<root.top-1||r.bottom>root.bottom+1};
 });
 const lines=[...svg.querySelectorAll('text:not(:has(tspan)),text tspan,foreignObject p')].filter(visible).map(e=>({text:e.textContent.trim(),r:e.getBoundingClientRect()})),overlaps=[];
 for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){
  const a=lines[i],b=lines[j],x=Math.min(a.r.right,b.r.right)-Math.max(a.r.left,b.r.left),y=Math.min(a.r.bottom,b.r.bottom)-Math.max(a.r.top,b.r.top);
  if(x>1&&y>1&&x*y>4)overlaps.push([a.text,b.text]);
 }
 return{minFont:labels.length?Math.min(...labels.map(l=>l.font)):null,small:labels.filter(l=>l.font<12),outside:labels.filter(l=>l.outside),overlaps,height:root.height};
};
try{
 for(const width of widths)for(const theme of['light','dark']){
  const c=await browser.newContext({viewport:{width,height:1000},colorScheme:theme,serviceWorkers:'block',reducedMotion:'reduce'});
  await blockAnalytics(c);await c.addInitScript(t=>localStorage.setItem('adf-theme',t),theme);
  const p=await c.newPage(),asset=await c.newPage();let errors=[];p.on('pageerror',e=>errors.push(e.stack??String(e)));
  for(const route of routes){
   const row={route,width,theme,figures:[],errors:[],physicalDevice:false,started:new Date().toISOString()};errors=row.errors;const started=Date.now();
   try{
    const response=await p.goto(base+route,{waitUntil:'domcontentloaded',timeout:30000});await p.evaluate(()=>document.fonts.ready);row.status=response.status();
    const allReference = await p.locator('main [data-reference-search][data-reference-all="true"]').count();
    if(allReference) await p.locator('#reference-main-results .reference-faq-item').first().waitFor({state:'visible'});
    const actual=await p.locator('main [data-visual-enrichment]').evaluateAll(es=>es.map(e=>e.dataset.visualEnrichment).sort());
    const expected = specs.filter(s=>s.route===route || (allReference && s.source?.startsWith('src/content/reference/'))).map(s=>s.id).sort();
    assert.deepEqual(actual,expected,'Registered article or shared FAQ figures must appear exactly once');
    row.overflow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
    for(const [i,figure]of(await p.locator('main figure').all()).entries()){
     const id=await figure.getAttribute('data-visual-enrichment')??'existing-'+i,images=figure.locator('img:visible'),svgs=figure.locator('svg:visible');let data,src;
     if(await images.count()){
      const image=images.first();await image.scrollIntoViewIfNeeded();await image.evaluate(e=>e.decode());const box=await image.boundingBox();src=await image.evaluate(e=>e.currentSrc);
      if(!src.split('?')[0].endsWith('.svg')){row.figures.push({id,type:'bitmap',src});continue;}
      await asset.goto(src,{waitUntil:'load'});await asset.evaluate(()=>document.fonts.ready);await asset.locator('svg').evaluate((e,b)=>{e.style.width=b.width+'px';e.style.height=b.height+'px';},box);data=await asset.locator('svg').evaluate(inspect);
     }else if(await svgs.count()){await figure.scrollIntoViewIfNeeded();data=await svgs.first().evaluate(inspect);src='inline';}else continue;
     row.figures.push({id,src:src==='inline'?src:src.split('/').at(-1),...data});
     await figure.screenshot({animations:'disabled',path:path.join(out,`${route.replaceAll('/','_')}-${id}-${width}-${theme}.png`)});
    }
    await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await p.screenshot({animations:'disabled',path:path.join(out,`${route.replaceAll('/','_')||'home'}-${width}-${theme}.png`)});
   }catch(e){row.errors.push(e.stack??String(e));}
   row.durationMs=Date.now()-started;rows.push(row);fs.appendFileSync(out+'/progress.jsonl',JSON.stringify(row)+'\n');
  }
  await c.close();
 }
}finally{await browser.close();fs.writeFileSync(out+'/results.json',JSON.stringify({at:new Date().toISOString(),conditions:'Windows Chrome headless, viewport emulation; GA/SW blocked; actual article currentSrc and inline diagrams; 12px is a diagram-review aid, not a WCAG declaration; 1440/390/320 are CSS px',rows},null,2));}
const bad=rows.filter(r=>r.status!==200||r.overflow||r.errors.length||r.figures.some(f=>f.small?.length||f.outside?.length||f.overlaps?.length));
console.log(JSON.stringify({pages:rows.length,figures:rows.reduce((n,r)=>n+r.figures.length,0),bad},null,2));assert.equal(bad.length,0);
