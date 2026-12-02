import fs from 'node:fs';
import {load} from 'cheerio';
const paths=['/','/about/','/career/','/cases/','/reference/','/cases/customer-support-ai-dx/','/cases/asset-management-app-a-architecture/','/robots.txt','/sitemap.xml'];
const rows=[];
for(const path of paths){
  const start=performance.now();
  try{
    const response=await fetch('https://rosarium-tech.com'+path,{signal:AbortSignal.timeout(20000)}),html=await response.text(),$=load(html);
    rows.push({path,status:response.status,url:response.url,redirected:response.redirected,elapsedMs:performance.now()-start,bytes:Buffer.byteLength(html),title:$('title').text(),canonical:$('link[rel=canonical]').attr('href'),robots:$('meta[name=robots]').attr('content'),h1:$('h1').map((_,e)=>$(e).text()).get(),description:$('meta[name=description]').attr('content'),ogTitle:$('meta[property="og:title"]').attr('content'),ogImage:$('meta[property="og:image"]').attr('content'),jsonLd:$('script[type="application/ld+json"]').length,language:$('html').attr('lang'),headers:Object.fromEntries(['content-type','cache-control','content-security-policy','strict-transport-security','x-content-type-options','referrer-policy'].map(h=>[h,response.headers.get(h)])),text:!path.endsWith('/')?html:undefined});
  }catch(error){rows.push({path,error:error.message});}
}
fs.writeFileSync('docs/audits/backlog-20261202/live-audit.json',JSON.stringify({measuredAt:new Date().toISOString(),method:'HTTP fetch without JavaScript/GA4; not Search Console or browser field data',rows},null,2));
console.log(rows.map(r=>({path:r.path,status:r.status,error:r.error,canonical:r.canonical,robots:r.robots})));
