import fs from 'node:fs';import {createHash} from 'node:crypto';import{load}from'cheerio';
const inv=JSON.parse(fs.readFileSync('docs/visual-quality/inventory.json'));
const files=[...new Set(inv.visuals.flatMap(v=>v.assets).filter(s=>s.startsWith('/diagrams/static/')))];
const report=[];const hash=t=>createHash('sha256').update(t).digest('hex');
for(const asset of files){const file='public'+asset,original=fs.readFileSync(file,'utf8');const dark=asset.endsWith('-dark.svg');
 const colors=dark?{'#1f2020':'#243d36','#ccc':'#d9e7df','#ddd':'#d9e7df','#F9FFFE':'#e3ece8'}:{'#ECECFF':'#e3eee7','#9370DB':'#718b7e','#333333':'#24584d','#333':'#29463d','#ffffde':'#edf2e9','#aaaa33':'#718b7e'};
 const next=original.replace(/<style>([\s\S]*?)<\/style>/g,(_,css)=>'<style>'+css.replace(/#[a-fA-F0-9]{3,8}\b/g,c=>colors[c]??c).replaceAll('&quot;trebuchet ms&quot;,verdana,arial,sans-serif','&quot;Yu Gothic UI&quot;,&quot;Yu Gothic&quot;,system-ui,sans-serif')+'</style>');
 if(next===original)continue;
 const geometry=t=>{const $=load(t,{xmlMode:true});$('style').remove();return $.xml();};if(geometry(next)!==geometry(original))throw new Error('Unexpected structure change '+file);
 fs.writeFileSync(file,next);report.push({asset,change:'既存フローの標準配色・和文フォントを統一。構造・座標・ラベルは変更なし',before:hash(original),after:hash(next),nonStyleContentPreserved:true});
}
fs.writeFileSync('docs/visual-quality/flow-palette-audit.json',JSON.stringify(report,null,2)+'\n');console.log({changed:report.length});
