import fs from 'node:fs';
import assert from 'node:assert/strict';
const css=fs.readFileSync('src/styles/archive-colors.css','utf8');
const globalCss=fs.readFileSync('src/styles/global.css','utf8');
const rootBlock=source=>source.match(/:root \{([\s\S]*?)\}/)?.[1] ?? '';
const darkBlock=source=>source.match(/:root\[data-theme="dark"\] \{([\s\S]*?)\}/)?.[1] ?? '';
const tokens=block=>Object.fromEntries([...block.matchAll(/(--[a-z-]+):\s*([^;]+);/g)].map(([,key,value])=>[key,value.trim()]));
const palette=mode=>({ ...tokens(rootBlock(globalCss)), ...(mode==='dark'?tokens(darkBlock(globalCss)):{}), ...tokens(rootBlock(css)), ...(mode==='dark'?tokens(darkBlock(css)):{}) });
// Resolve the actual shared aliases; unsupported values or cycles must fail closed.
const resolve=(values,key,seen=new Set())=>{
 assert(!seen.has(key),`Cyclic color token ${key}`);seen.add(key);
 const value=values[key];assert(value,`Missing color token ${key}`);
 const alias=value.match(/^var\((--[a-z-]+)\)$/);
 if(alias)return resolve(values,alias[1],seen);
 assert(/^#[a-f0-9]{6}$/i.test(value),`Unsupported color token ${key}: ${value}`);
 return value;
};
const luminance=hex=>{
 const c=hex.match(/[a-f\d]{2}/gi).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
 return .2126*c[0]+.7152*c[1]+.0722*c[2];
};
const contrast=(a,b)=>{const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
const rows=[];
for(const mode of ['light','dark']){
 const values=palette(mode),surface=resolve(values,'--surface');
 for(const kind of ['obsolete','retired','obsolete-cases']){
  const color=role=>resolve(values,`--archive-${kind}-${role}`);
  for(const bg of [surface,color('bg')]){
   for(const role of ['accent','ink','muted','line']){
    const ratio=contrast(color(role),bg);rows.push({mode,kind,role,foreground:color(role),background:bg,ratio});
    assert(ratio>=(role==='line'?3:4.5),`${mode}/${kind}/${role}: ${ratio.toFixed(2)}`);
   }
  }
 }
}
console.log(JSON.stringify({method:'WCAG relative luminance, normal text 4.5:1, UI boundaries 3:1',checks:rows},null,2));
