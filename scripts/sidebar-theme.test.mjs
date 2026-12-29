import {preservedSource,removedPersonalManuscripts} from "./personal-retirement-fixture.mjs";
import test from'node:test';import assert from'node:assert/strict';import fs from'node:fs';import{execFileSync}from'node:child_process';
import {beforeHomeCareerRevision,beforeHeaderLegibility} from './essay-visual-fixture.mjs';
const css=beforeHeaderLegibility('src/styles/global.css',fs.readFileSync('src/styles/global.css','utf8').replaceAll('\r\n','\n'));
let old=execFileSync('git',['show','19c2ef5c43af642c412e048a96bb24ae69d3e5cc:src/styles/global.css'],{encoding:'utf8'}).replaceAll('\r\n','\n');
old=old.replace(/^:root\[data-theme="dark"\] \{[\s\S]*?\n\}\n/gm,'').replace(/^:root\[data-theme="dark"\] \.astro-code,[\s\S]*?\n\}\n/gm,'').split('\n').filter(l=>!l.includes('theme-switch')&&!l.startsWith('[data-theme="dark"] .diagram-static')&&l!=='.masthead > .brand { padding-inline-start:5.25rem; }').join('\n').replaceAll(':root:not([data-theme="light"])',':root');

const palette=s=>Object.fromEntries([...s.matchAll(/--([a-z-]+):\s*([^;]+);/g)].map(m=>[m[1],m[2].trim()]));
const light=palette(css.slice(0,css.indexOf('@media (prefers-color-scheme: dark)'))),dark={...light,...palette(css.slice(css.indexOf('@media (prefers-color-scheme: dark)')).split('}')[0])};
const color=(p,k)=>p[k].startsWith('var(')?color(p,p[k].slice(6,-1)):p[k];
const lum=h=>{const a=h.slice(1).match(/../g).map(n=>parseInt(n,16)/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4);return a[0]*.2126+a[1]*.7152+a[2]*.0722;};
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
test('sidebar text and descriptions remain readable in light dark normal hover and selected states',()=>{
 for(const p of[light,dark]){
  for(const bg of['sidebar-item-background','sidebar-hover-background','sidebar-current-background'])for(const fg of['ink','muted'])assert(contrast(color(p,fg),color(p,bg))>=4.5,fg+'/'+bg);
  assert(contrast(color(p,'sidebar-heading-ink'),color(p,'sidebar-heading-background'))>=4.5);
  assert(contrast(color(p,'sidebar-current-line'),color(p,'sidebar-current-background'))>=3);
  assert.equal(new Set(['sidebar-background','sidebar-heading-background','sidebar-item-background','sidebar-current-background'].map(k=>color(p,k))).size,4);
  assert.notEqual(color(p,'sidebar-hover-background'),color(p,'sidebar-current-background'));
 }
});
test('sidebar correction preserves every layout declaration and navigation source',()=>{
 const strip=s=>s.replace(/--sidebar-[a-z-]+:\s*[^;]+;\s*/g,'').replace(/\b(?:background|color|border-left-color):\s*[^;]+;/g,'').replace(/\s+/g,'');
 assert.equal(strip(css),strip(old));
 const files=execFileSync('git',['diff','--name-only','19c2ef5c','--','src'],{encoding:'utf8'}).trim().split('\n').filter(Boolean).filter(f=>beforeHomeCareerRevision(f,preservedSource(f).replaceAll('\r\n','\n'))!==execFileSync('git',['show','19c2ef5c:'+f],{encoding:'utf8'}).replaceAll('\r\n','\n'));assert.deepEqual(files,['src/data/compatibility-urls.mjs','src/data/recent-growth.ts','src/layouts/Site.astro','src/styles/global.css']);
});
