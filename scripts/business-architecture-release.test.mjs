import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import YAML from 'yaml';
import {recentGrowth} from '../src/data/recent-growth.ts';
const read=f=>fs.readFileSync(f,'utf8');
test('approved publication keeps creation and revision dates and records two topics in one day',()=>{
 const d=YAML.parse(read('src/content/essays/business-value-and-business-architecture.md').match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
 assert.equal(d.status,'published');assert.equal(d.public,true);
 for(const key of ['created_at','published_at','last_updated'])assert.equal(d[key],'2026-12-26');
 const day=recentGrowth.filter(e=>e.date==='2026-12-26');assert.equal(day.length,1);assert.equal(day[0].topics.length,2);
 assert.deepEqual(day[0].topics.map(t=>t.links[0].path),['essays/business-value-and-business-architecture','career']);
 assert.deepEqual(day[0].changes.filter(c=>typeof c!=='string').map(c=>c.action),['published','revised']);
});
test('light and dark shared surfaces maintain readable rose palettes and a distinct selected underline',()=>{
 const css=read('src/styles/global.css');
 const light=css.slice(css.indexOf(':root {'),css.indexOf('@media (prefers-color-scheme: dark)'));
 const dark=css.slice(css.indexOf('@media (prefers-color-scheme: dark)')).split('}')[0];
 const value=(s,key)=>s.match(new RegExp('--'+key+': (#[0-9a-f]+);'))[1];
 const lum=h=>{const a=h.slice(1).match(/../g).map(n=>parseInt(n,16)/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4);return a[0]*.2126+a[1]*.7152+a[2]*.0722;};
 const contrast=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
 for(const theme of [light,dark]){
  for(const [fg,bg]of [['brand-ink','brand-surface'],['ink','surface'],['muted','surface'],['accent','surface']])assert(contrast(value(theme,fg),value(theme,bg))>=4.5,fg+'/'+bg);
  assert(contrast(value(theme,'brand-gold'),value(theme,'brand-surface'))>=3);
 }
 assert.notEqual(value(light,'brand-surface'),value(dark,'brand-surface'));
 assert(!css.includes('theme-switch'));assert(!read('src/layouts/Site.astro').includes('adf-theme'));
});
