// Localize explanatory labels, preserving state IDs, links and numerical geometry.
import fs from'node:fs';import{load}from'cheerio';import assert from'node:assert/strict';
const map=JSON.parse(fs.readFileSync('docs/visual-editorial/japanese-labels.json'));
const inventory=JSON.parse(fs.readFileSync('docs/visual-editorial/language-label-inventory.json'));
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const wrap=(s,width)=>{const out=[];let line='',n=0;for(const c of s){const k=/[\x20-\x7e]/.test(c)?.55:1;if(line&&n+k>width){out.push(line);line='';n=0}line+=c;n+=k}if(line)out.push(line);return out};
const changes=[],unresolved=[];
for(const row of inventory){const $=load(fs.readFileSync(row.file,'utf8'),{xmlMode:true});let changed=false;
 $('foreignObject').each((_,node)=>{
  const fo=$(node),label=fo.text().trim().replace(/\s+/g,' '),translated=map[label];if(!translated)return;
  const width=Number(fo.attr('width')),height=Number(fo.attr('height'));const group=fo.closest('g.node');
  const frame=group.children('rect.label-container').first();
  const allowed=frame.length?Number(frame.attr('width'))-18:Math.max(width,translated.length*16);
  const lines=wrap(translated,allowed/16);
  const availableHeight=frame.length?Number(frame.attr('height')):height+24;
  if(lines.length*20>availableHeight){unresolved.push({file:row.file,label,translated,lines,availableHeight});return}
  const fill=row.file.includes('-dark.')?'#e3ece8':'#243439';
  const baseline=height/2-(lines.length-1)*10+6;
  const content=`<text class="${group.length?'nodeLabel':'edgeLabel'}" x="${width/2}" y="${baseline}" text-anchor="middle" font-family="Yu Gothic UI,Yu Gothic,system-ui,sans-serif" font-size="16" fill="${fill}">`+lines.map((line,i)=>`<tspan x="${width/2}" dy="${i?20:0}">${esc(line)}</tspan>`).join('')+'</text>';
  fo.replaceWith(content);changes.push({file:row.file,before:label,after:translated,lines,representation:'native SVG text; existing node and edge geometry retained'});changed=true;
 });
 $('text,title,desc').each((_,node)=>{const el=$(node);if(el.find('tspan').length)return;const label=el.text(),key=label.trim().replace(/\s+/g,' ');if(!map[key])return;el.text(map[key]);changes.push({file:row.file,before:label,after:map[key],representation:'text only; coordinates/data unchanged'});changed=true;});
 if(changed)fs.writeFileSync(row.file,$.xml());
}
assert.deepEqual(unresolved,[],'A translated label requires a dedicated layout');
const log='docs/visual-editorial/japanese-label-changes.json';const previous=fs.existsSync(log)?JSON.parse(fs.readFileSync(log)):[];
fs.writeFileSync(log,JSON.stringify([...previous,...changes],null,2)+'\n');console.log({changedLabels:changes.length,assets:new Set(changes.map(r=>r.file)).size,unresolved});
