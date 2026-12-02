import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {chromium} from 'file:///C:/Users/Nullc/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs';
import {blockAnalytics} from './browser-analytics.mjs';
const browser=await chromium.launch({channel:'chrome',headless:true});const rows=[];
try{
 for(const base of ['http://127.0.0.1:4325','https://nullcontroller.tail8bbb3b.ts.net:8450'])for(let i=0;i<20;i++){
  const context=await browser.newContext({serviceWorkers:'block'});await blockAnalytics(context);const page=await context.newPage();
  const bodies=new Map(),pending=[];
  page.on('response',response=>{if(/(?:favicon\.svg|icon-192\.png)$/.test(response.url()))pending.push((async()=>{
   try{const data=await response.body();bodies.set(response.url(),{status:response.status(),bytes:data.length,headerLength:response.headers()['content-length'],sha256:createHash('sha256').update(data).digest('hex')});}catch(error){bodies.set(response.url(),{error:error.message});}
  })());});
  await page.goto(base+'/',{waitUntil:'networkidle'});await Promise.all(pending);
  const image=await page.locator('.brand-mark').evaluate(e=>({src:e.src,complete:e.complete,width:e.naturalWidth}));
  const body=bodies.get(image.src),relative=new URL(image.src).pathname;
  const expected=createHash('sha256').update(fs.readFileSync('dist-review'+relative)).digest('hex');
  rows.push({base,iteration:i+1,image,body,expected,passed:!!body&&body.sha256===expected&&image.width>0});
  console.log(base,i+1,rows.at(-1).passed,body?.bytes);await context.close();
 }
}finally{await browser.close();fs.writeFileSync('../review-artifacts/backlog-20261202/image-transport-http11.json',JSON.stringify({measuredAt:new Date().toISOString(),rows},null,2));}
if(rows.some(r=>!r.passed))process.exitCode=1;
