import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {chromium} from 'file:///C:/Users/Nullc/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs';
import {blockAnalytics} from './browser-analytics.mjs';
const channel=process.env.ROSARIUM_QA_BROWSER??'msedge';
const base=process.env.ROSARIUM_QA_BASE??'https://nullcontroller.tail8bbb3b.ts.net:8450';
const out=path.resolve(process.env.ROSARIUM_QA_OUT??'../review-artifacts/backlog-20261202');
let browser;const rows=[];
try{
 for(const width of [1440,390])for(const theme of ['light','dark']){
  browser=await chromium.launch({channel,headless:true});
  const context=await browser.newContext({viewport:{width,height:1000},colorScheme:theme,serviceWorkers:'block'});await blockAnalytics(context);
  await context.addInitScript(t=>localStorage.setItem('adf-theme',t),theme);
  const page=await context.newPage();page.on('requestfailed',r=>console.log('FAILED',width,theme,r.url(),r.failure()));await page.goto(base+'/reference/',{waitUntil:'networkidle'});
  console.log('ICON AT LOAD',width,theme,await page.locator('.brand-mark').evaluate(e=>({complete:e.complete,width:e.naturalWidth})));
  const root=page.locator('[data-reference-search]').first(),input=root.locator('input'),category=root.locator('select');
  await page.waitForFunction(()=>document.querySelector('[data-reference-category]').options.length===20);
  await category.selectOption('strategy');
  for(const query of ['Python','パイソン','Tailscale','ThreadingHTTPServer','コーデックス','CNG','DPAPI','Excel','GitHub Copilot','基準価額','Asset Allocation','リバランス','Windows','Android','ChatGPT','MD5','CRA','ステージング','自己解決','Question Answering','SSID','USB','ファームウェア','ZIP','パーセントポイント','切戻し','コールスタック','ストレステスト']){
    await input.fill(query);
    await page.waitForFunction(()=>document.querySelector('[data-reference-search-status]').textContent.includes('件'));
    assert.equal(await category.inputValue(),'all');assert(await category.isDisabled());
    const results=page.locator('#reference-main-results .reference-faq-item');assert(await results.count()>0,query);
    assert((await results.first().innerText()).length>30);
  }
  await input.fill('Transfomer');await root.locator('[role=option]').first().waitFor();
  assert.match(await root.locator('[role=option]').first().innerText(),/Transformer/);
  await input.press('ArrowDown');await input.press('Enter');
  assert.match(await input.inputValue(),/Transformer/);
  await root.locator('[data-reference-clear]').click();assert.equal(await category.inputValue(),'strategy');
  const brand=await page.locator('.brand-mark').evaluate(async e=>{let decodeError;try{await e.decode();}catch(error){decodeError=String(error);}return {complete:e.complete,width:e.naturalWidth,decodeError};});
  await category.selectOption('all');await context.setOffline(true);
  await input.fill('DPAPI');await page.waitForFunction(()=>document.querySelector('#reference-main-results')?.textContent.includes('DPAPI'));
  rows.push({base,browser:channel,width,theme,addedTerms:true,globalSearchDuringCategory:true,categoryRestore:true,typoKeyboard:true,offlineCachedIndex:true,brand,physicalDevice:false});
  await context.setOffline(false);await context.close();await browser.close();browser=undefined;
 }
}finally{await browser?.close();fs.writeFileSync(out+`/reference-browser-${channel}-results.json`,JSON.stringify(rows,null,2));}
assert(rows.every(row=>row.brand.complete&&row.brand.width>0),'One or more staging brand image decodes failed; see saved rows');
console.log('4 display combinations: added aliases, global/category search, typo keyboard selection, restoration and cached-index offline search passed');
