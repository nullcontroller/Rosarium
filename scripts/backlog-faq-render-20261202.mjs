import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {load} from 'cheerio';
import {performance} from 'node:perf_hooks';
import {renderReferenceFaq} from '../src/lib/reference-faq.mjs';
import {chromium} from 'file:///C:/Users/Nullc/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs';
import {blockAnalytics} from './browser-analytics.mjs';
const file=fs.readdirSync('dist/_astro').find(n=>/^reference-search.*\.json\.gz$/.test(n));
const {items}=JSON.parse(gunzipSync(fs.readFileSync('dist/_astro/'+file)));
const doc=load(fs.readFileSync('dist/reference/index.html','utf8'));
const styles=doc('link[rel=stylesheet]').map((_,e)=>doc(e).attr('href')).get();
const rows=[],browser=await chromium.launch({channel:'chrome',headless:true});
try{
 for(const width of [1440,390])for(const count of [1500,3000,5000]){
  const synthetic=Array.from({length:count},(_,i)=>({...items[i%items.length],key:`fixture-${i}`,anchorIds:[],beforeHtml:'',html:items[i%items.length].html.replace(/\bid="([^"]+)"/g,(_,id)=>`id="fixture-${i}-${id}"`)}));
  const begin=performance.now(),html=renderReferenceFaq(synthetic,{categoryLabels:true}),serverRenderMs=performance.now()-begin;
  const context=await browser.newContext({viewport:{width,height:1000},serviceWorkers:'block'});await blockAnalytics(context);const page=await context.newPage();
  await page.goto('http://127.0.0.1:4325/reference/',{waitUntil:'networkidle'});
  await page.setContent(`<!doctype html><html lang="ja"><head><base href="http://127.0.0.1:4325/">${styles.map(href=>`<link rel="stylesheet" href="${href}">`).join('')}</head><body><main><section id="fixture" class="reference-search-results prose"></section></main></body></html>`,{waitUntil:'networkidle'});
  const metrics=await page.evaluate(html=>{
   const start=performance.now(),root=document.querySelector('#fixture');root.innerHTML=html;const bounds=root.getBoundingClientRect();
   return {parseAndLayoutMs:performance.now()-start,dom:root.querySelectorAll('*').length,height:bounds.height,jsHeapBytes:performance.memory?.usedJSHeapSize};
  },html);
  rows.push({width,items:count,serverRenderMs,htmlBytes:Buffer.byteLength(html),...metrics});console.log(rows.at(-1));await context.close();
 }
}finally{await browser.close();fs.writeFileSync('docs/audits/backlog-20261202/faq-render-scalability.json',JSON.stringify({measuredAt:new Date().toISOString(),sourceItems:items.length,browser:'Windows Chrome headless',conditions:'Synthetic repeated FAQ, unique keys and IDs; existing renderer/styles. Single render per condition; not full app navigation or physical smartphone.',rows},null,2));}
