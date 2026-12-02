import fs from 'node:fs';
import path from 'node:path';
import {chromium} from 'file:///C:/Users/Nullc/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs';
import {blockAnalytics} from './browser-analytics.mjs';
const routes=['/','/planning/','/dx/','/system-design/','/ai/','/cases/','/cases/asset-management-app-a-architecture/','/foundations/transformer-computational-limits/','/knowledge-context/instruction-knowledge-evidence/','/reference/'];
const base=process.env.ROSARIUM_QA_BASE??'https://nullcontroller.tail8bbb3b.ts.net:8450';
const label=process.env.ROSARIUM_QA_LABEL??'lab-metrics';
const rows=[],out=path.resolve('../review-artifacts/backlog-20261202/'+label+'.json');
const browser=await chromium.launch({channel:'chrome',headless:true});
try{
 for(const width of [1440,390])for(const route of routes)for(let run=1;run<=3;run++){
  const context=await browser.newContext({viewport:{width,height:1000},serviceWorkers:'block'});await blockAnalytics(context);
  await context.addInitScript(()=>{
   window.__lab={lcp:0,cls:0,longTasks:0};
   new PerformanceObserver(list=>{for(const e of list.getEntries())window.__lab.lcp=e.startTime;}).observe({type:'largest-contentful-paint',buffered:true});
   new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.__lab.cls+=e.value;}).observe({type:'layout-shift',buffered:true});
   new PerformanceObserver(list=>{for(const e of list.getEntries())window.__lab.longTasks+=e.duration;}).observe({type:'longtask',buffered:true});
  });
  const page=await context.newPage();
  try{
   const response=await page.goto(base+route,{waitUntil:'networkidle',timeout:20000});
   const metrics=await page.evaluate(()=>({status:'measured',...window.__lab,dom:document.querySelectorAll('*').length,overflow:document.documentElement.scrollWidth>innerWidth,navigationMs:performance.getEntriesByType('navigation')[0]?.duration,resourceBytes:performance.getEntriesByType('resource').reduce((n,e)=>n+(e.transferSize||0),0),jsHeapBytes:performance.memory?.usedJSHeapSize,brandDecoded:document.querySelector('.brand-mark')?.naturalWidth>0}));
   rows.push({route,width,run,httpStatus:response.status(),...metrics});
  }catch(error){rows.push({route,width,run,error:error.message});}
  await context.close();
  console.log(width,route,run);
 }
}finally{await browser.close();fs.writeFileSync(out,JSON.stringify({measuredAt:new Date().toISOString(),browser:'Chrome headless Windows',cache:'fresh context per measurement; SW blocked',base,network:'no bandwidth/CPU throttling; transport is identified by base',repeats:3,fieldData:false,limitations:'Observed LCP/CLS at networkidle; not field p75 or final lifecycle metrics. JS heap is browser-estimated, not process RSS. No INP measurement.',rows},null,2));}
