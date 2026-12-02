import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {performance} from 'node:perf_hooks';
import {searchReference} from '../src/lib/reference-search.mjs';
import {suggestReference} from '../src/lib/reference-suggestions.mjs';
const file=fs.readdirSync('dist/_astro').find(n=>/^reference-search.*\.json\.gz$/.test(n));
const bytes=fs.readFileSync('dist/_astro/'+file), index=JSON.parse(gunzipSync(bytes));
const queries=['Transformer','トランスフォーマー','Transfomer','DPAPI','Tailscale','API','検索 知識','存在しない用語'];
const stats=times=>{times.sort((a,b)=>a-b);return {p50:(times[(times.length-1)>>1]+times[times.length>>1])/2,p95:times[Math.ceil(times.length*.95)-1],p99:times[Math.ceil(times.length*.99)-1],max:times.at(-1),unit:'ms'};};
const results=[];
for(const size of [index.items.length,1500,3000,5000]) {
  const items=Array.from({length:size},(_,i)=>({...index.items[i%index.items.length],key:`benchmark-only-${i}`}));
  for(const [name,fn] of [['search',searchReference],['suggest',suggestReference]]) {
    const times=[];
    for(let i=0;i<80;i++){const begin=performance.now();fn(items,queries[i%queries.length]);times.push(performance.now()-begin);}
    results.push({size,operation:name,iterations:80,...stats(times),synthetic:size!==index.items.length});
  }
}
const out={measuredAt:new Date().toISOString(),node:process.version,platform:process.platform,quantiles:'median of central pair; P95/P99 nearest rank',conditions:'Node process; existing terms repeated with unique keys; not smartphone/browser/rendering/full-content load',index:{items:index.items.length,compressed:bytes.length,decoded:gunzipSync(bytes).length},results};
fs.writeFileSync('docs/audits/reference-capacity-20261202/search-after.json',JSON.stringify(out,null,2));
console.log(JSON.stringify(out,null,2));
