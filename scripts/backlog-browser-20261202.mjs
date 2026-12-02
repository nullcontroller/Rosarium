import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {chromium} from 'file:///C:/Users/Nullc/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs';
import {blockAnalytics} from './browser-analytics.mjs';
const base=process.argv[2]??'https://nullcontroller.tail8bbb3b.ts.net:8450';
const out=path.resolve('../review-artifacts/backlog-20261202');
fs.mkdirSync(out+'/screenshots',{recursive:true});
const browser=await chromium.launch({channel:'msedge',headless:true});
const results=[];
try {
  for(const width of [1440,390]) for(const theme of ['light','dark']) {
    const context=await browser.newContext({viewport:{width,height:1000},colorScheme:theme,serviceWorkers:'block'});
    await blockAnalytics(context);
    await context.addInitScript(t=>localStorage.setItem('adf-theme',t),theme);
    const page=await context.newPage();
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    for(const route of ['/about/','/cases/','/reference/']) {
      const start=performance.now();
      const response=await page.goto(base+route,{waitUntil:'networkidle'});
      assert.equal(response.status(),200);
      const metrics=await page.evaluate(()=>({dom:document.querySelectorAll('*').length,overflow:document.documentElement.scrollWidth>innerWidth,bytes:performance.getEntriesByType('navigation')[0]?.encodedBodySize}));
      assert.equal(metrics.overflow,false,route+' overflow');
      if(route==='/about/'||route==='/cases/') {
        const diagram=page.locator('.knowledge-map svg:visible');assert.equal(await diagram.count(),1);
        const fit=await diagram.evaluate(el=>[...el.querySelectorAll('text')].every(t=>{const b=t.getBBox();return b.x>=0&&b.x+b.width<=el.viewBox.baseVal.width&&b.y>=0&&b.y+b.height<=el.viewBox.baseVal.height;}));
        assert(fit,'SVG labels fit');
      }
      if(route==='/cases/') {
        const cards=page.locator('[data-series-index]'); assert(await cards.count()>0);
        assert.equal(await cards.count(),await page.locator('[data-series-index].case-entry-frame').count());
        assert.equal(await page.locator('#past-cases .case-entry-frame').count(),0);
      }
      await page.screenshot({path:out+`/screenshots/${route.replaceAll('/','')}-${width}-${theme}.png`,fullPage:true});
      results.push({route,width,theme,...metrics,elapsedMs:performance.now()-start,errors:[...errors],environment:'Windows Edge headless; viewport emulation; not physical smartphone'});
    }
    assert.deepEqual(errors,[]);
    await context.close();
  }
} finally {await browser.close(); fs.writeFileSync(out+'/browser-results.json',JSON.stringify(results,null,2));}
console.log('12 viewport/theme/page combinations: no overflow, readable SVG bounds, complete case frames, no JS errors');
