import fs from 'node:fs';
import assert from 'node:assert/strict';
import {chromium} from '../standalone-integration/browser-runtime.mjs';
import {blockAnalytics} from '../../scripts/browser-analytics.mjs';
const directory='docs/search-sorting-20261209',root='http://localhost:4333';
fs.mkdirSync(directory+'/screenshots',{recursive:true});
const report={method:'Microsoft Edge headless:false; GA blocked before navigation. 390/320px are viewport emulation, not a physical smartphone.',mock:[],real:[]};
const sorts=['relevance','updated-desc','updated-asc','published-desc','published-asc','title'];
const fixture=Array.from({length:12},(_,i)=>({url:'/fixture/'+String(i).padStart(2,'0')+'/',meta:{title:i===11?'あ':i===10?'い':'う'+i,lifecycle:['active','obsolete','retired'][i%3],last_updated:i===11?'2026-12-09':'2026-01-01',published_at:i===0?undefined:i===1?'2026-02-30':i===10?'2026-12-08':'2026-01-01'}}));
const browser=await chromium.launch({channel:'msedge',headless:false});
const ready=async p=>{await p.waitForFunction(()=>/検索結果：\d+件|条件に一致|表示対象/.test(document.querySelector('.global-search-status')?.textContent||''));};
const urls=p=>p.locator('#global-search-results a').evaluateAll(nodes=>nodes.map(n=>new URL(n.href).pathname));
const count=async p=>Number((await p.locator('.global-search-status').innerText()).match(/検索結果：(\d+)件/)?.[1]||0);
try {
 const context=await browser.newContext({viewport:{width:390,height:900}});await blockAnalytics(context);
 await context.route('**/pagefind/pagefind.js',route=>route.fulfill({contentType:'text/javascript',body:`const rows=${JSON.stringify(fixture)};export async function search(q, options){const selected=options.filters.lifecycle.any;return {results:rows.filter(x=>selected.includes(x.meta.lifecycle)).map(x=>({data:async()=>x}))};}`}));
 const page=await context.newPage();await page.goto(root+'/?search=1');await ready(page);
 assert.equal(await page.locator('#global-search-sort').inputValue(),'updated-desc');
 await page.locator('.search-lifecycle-controls input[value=retired]').check();await ready(page);assert.equal(await count(page),12);
 const orders={relevance:['00','01','02','03','04','05','06','07'],'updated-desc':['11','00','01','02','03','04','05','06'],'updated-asc':['00','01','02','03','04','05','06','07'],'published-desc':['10','02','03','04','05','06','07','08'],'published-asc':['02','03','04','05','06','07','08','09'],title:['11','10','00','01','02','03','04','05']};
 await page.evaluate(()=>window.__sortingPageToken='same-document');
 for(const sort of sorts){await page.locator('#global-search-sort').selectOption(sort);await ready(page);assert.deepEqual(await urls(page),orders[sort].map(x=>'/fixture/'+x+'/'));assert.equal(await count(page),12);report.mock.push({sort,fullSetBeforeLimit:true,count:12});}
 await page.locator('#global-search-input').fill('AI');await page.waitForTimeout(250);await ready(page);assert.equal(await page.locator('#global-search-sort').inputValue(),'title');
 await page.locator('#global-search-input').fill('');await page.waitForTimeout(250);await ready(page);assert.equal(await page.locator('#global-search-sort').inputValue(),'title');
 await page.locator('.search-lifecycle-controls input[value=obsolete]').uncheck();await page.locator('.search-lifecycle-controls input[value=retired]').uncheck();await ready(page);assert.equal(await count(page),4);
 await page.locator('#global-search-sort').selectOption('published-asc');await ready(page);assert.deepEqual(await urls(page),['03','06','09','00'].map(x=>'/fixture/'+x+'/'));assert((await page.locator('#global-search-results').innerText()).includes('初回公開：不明'));
 assert.equal(await page.evaluate(()=>window.__sortingPageToken),'same-document');
 await page.locator('#global-search-sort').focus();await page.keyboard.press('Escape');assert.equal(await page.locator('.global-search-results-panel').isVisible(),false);
 await context.close();
 const initial=await browser.newContext({viewport:{width:1440,height:900}});await blockAnalytics(initial);await initial.route('**/pagefind/pagefind.js',route=>route.fulfill({contentType:'text/javascript',body:`export async function search(){return {results:[]}}`}));const q=await initial.newPage();await q.goto(root+'/?q=AI&search=1');await ready(q);assert.equal(await q.locator('#global-search-sort').inputValue(),'relevance');await q.locator('#global-search-input').fill('');await q.waitForTimeout(250);await ready(q);assert.equal(await q.locator('#global-search-sort').inputValue(),'updated-desc');await initial.close();
 for(const width of [1440,390,320])for(const theme of ['light','dark']){
  const c=await browser.newContext({viewport:{width,height:900},colorScheme:theme});await blockAnalytics(c);await c.addInitScript(t=>localStorage.setItem('adf-theme',t),theme);const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.goto(root+'/?search=1',{waitUntil:'networkidle'});await ready(p);assert.equal(await p.locator('#global-search-sort option').count(),6);assert.equal(await p.locator('#global-search-sort').inputValue(),'updated-desc');
  await p.locator('.search-lifecycle-controls input[value=retired]').check();await ready(p);const total=await count(p);assert(total>8);
  for(const sort of sorts){await p.locator('#global-search-sort').selectOption(sort);await ready(p);const expected=await p.evaluate(async sort=>{const api=await import('/pagefind/pagefind.js');const found=await api.search(null,{filters:{lifecycle:{any:['active','obsolete','retired']}}});const data=await Promise.all(found.results.map(x=>x.data()));const tie=(a,b)=>a.url<b.url?-1:a.url>b.url?1:0;if(sort==='title')data.sort((a,b)=>new Intl.Collator('ja',{numeric:true}).compare(a.meta.title||'',b.meta.title||'')||tie(a,b));else if(sort!=='relevance'){const key=sort.startsWith('updated')?'last_updated':'published_at';const day=v=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(v||''))return null;const d=new Date(v+'T00:00:00Z');return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===v?d.getTime():null;};data.sort((a,b)=>{const x=day(a.meta[key]),y=day(b.meta[key]);if(x===null||y===null)return x===y?tie(a,b):x===null?1:-1;return (sort.endsWith('desc')?y-x:x-y)||tie(a,b);});}return data.slice(0,8).map(x=>new URL(x.url,location.origin).pathname);},sort);assert.deepEqual(await urls(p),expected);assert.equal(await count(p),total);}
  await p.locator('#global-search-sort').selectOption('published-desc');await ready(p);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  const bounds=await p.locator('.global-search-results-panel').evaluate(el=>{const select=el.querySelector('select').getBoundingClientRect(),panel=el.getBoundingClientRect();return {fits:select.left>=panel.left&&select.right<=panel.right,overflow:el.scrollWidth>el.clientWidth};});assert(bounds.fits);assert(!bounds.overflow);
  await p.screenshot({path:`${directory}/screenshots/search-sort-${width}-${theme}.jpg`,quality:90,type:'jpeg'});await p.locator('.global-search-results-panel').screenshot({path:`${directory}/screenshots/search-panel-${width}-${theme}.jpg`,quality:90,type:'jpeg'});
  await p.locator('#global-search-input').fill('ECRS');await p.waitForTimeout(250);await ready(p);const keywordCount=await p.evaluate(async()=>{const api=await import('/pagefind/pagefind.js');return (await api.search('ECRS',{filters:{lifecycle:{any:['active','obsolete','retired']}}})).results.length;});assert(keywordCount>0);assert.equal(await count(p),keywordCount);assert.equal(await p.locator('#global-search-sort').inputValue(),'published-desc');
  await p.locator('#global-search-input').focus();await p.keyboard.press('ArrowDown');assert.equal(await p.locator('#global-search-input').getAttribute('aria-activedescendant'),'global-search-result-0');await p.keyboard.press('Escape');assert.equal(await p.locator('.global-search-results-panel').isVisible(),false);
  assert.deepEqual(errors,[]);report.real.push({width,theme,sorts:6,total,displayed:8,overflow:false,keyboard:true,errors});await c.close();
 }
 report.status='passed';
} catch(error){report.status='failed';report.error=String(error);throw error;}
finally{await browser.close();fs.writeFileSync(directory+'/browser.json',JSON.stringify(report,null,2));}
