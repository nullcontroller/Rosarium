// Reflow only source-owned, existing diagrams. Text/edge fidelity is checked below.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { load } from 'cheerio';
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const ledger = JSON.parse(fs.readFileSync('docs/visual-editorial/article-evaluations.json'));
const sources = ledger.rows.filter(r => r.source.endsWith('.md')).map(r => r.source);
const assets = [...new Set(sources.flatMap(p => [...fs.readFileSync(p,'utf8').matchAll(/src="(?:\/Rosarium)?(\/diagrams\/static\/[^" ]+-light\.svg)"/g)].map(m => m[1])))];
const manifest = {}, audits = [];
const split = (s, max) => {
  const out=[]; let row='', units=0;
  for (const c of s) {
    const n=/[\x20-\x7e]/.test(c) ? .55 : 1;
    if (row && units+n>max) { out.push(row);row='';units=0; }
    row+=c;units+=n;
  }
  if(row)out.push(row);
  return out;
};
for (const asset of assets) {
  const raw=fs.readFileSync('public'+asset,'utf8'), $=load(raw,{xmlMode:true});
  const vb=$('svg').attr('viewBox').split(/\s+/).map(Number);
  // Already narrow diagrams retain their original spatial presentation.
  if(vb[2]<=360 || !$('path.flowchart-link').length)continue;
  const label=e=>{const q=$(e).clone();q.find('br').replaceWith(' / ');return q.text().replace(/\s+/g,' ').trim();};
  const nodes=$('g.node').map((_,e)=>({id:$(e).attr('id').match(/flowchart-(.+)-\d+$/)[1],label:label($(e).find('.nodeLabel').first()),decision:$(e).children('polygon').length>0})).get();
  const edges=$('path.flowchart-link').map((_,e)=>{
    const id=$(e).attr('data-id');
    const pairs=nodes.flatMap(a=>nodes.filter(b=>id.startsWith(`L_${a.id}_${b.id}_`)).map(b=>[a.id,b.id]));
    assert.equal(pairs.length,1);
    return {from:pairs[0][0],to:pairs[0][1],label:label($(`g.edgeLabel g[data-id="${id}"]`).first()),arrow:!!$(e).attr('marker-end'),reverse:!!$(e).attr('marker-start'),dashed:/dotted|dashed/.test($(e).attr('class'))};
  }).get();
  const clusters=$('g.cluster').map((_,e)=>label($(e).find('.cluster-label').first())).get();
  // Complex cluster boundaries remain in their original diagram pending dedicated editing.
  if(clusters.length)continue;
  const seen=new Set(),active=new Set(),back=new Set();
  function visit(id) {
    if(seen.has(id))return;seen.add(id);active.add(id);
    edges.forEach((e,i)=>{if(e.from!==id)return;if(active.has(e.to))back.add(i);else visit(e.to);});
    active.delete(id);
  }
  nodes.forEach(n=>visit(n.id));
  const ranks=Object.fromEntries(nodes.map(n=>[n.id,0]));
  for(let k=0;k<nodes.length;k++)edges.forEach((e,i)=>{if(!back.has(i))ranks[e.to]=Math.max(ranks[e.to],ranks[e.from]+1);});
  const layers=[];for(const n of nodes)(layers[ranks[n.id]]??=[]).push(n);
  // Keep each branch above its own successor; crossed shared buses obscure ownership.
  if(asset.endsWith('software-engineering--code-generation-models-1-light.svg')){
    const row=layers.find(r=>r?.length===2 && r.some(n=>n.id==='G') && r.some(n=>n.id==='H'));
    assert(row);row.sort((a,b)=>['H','G'].indexOf(a.id)-['H','G'].indexOf(b.id));
  }
  if(layers.some(row => row && row.length > 3)) continue;
  const positions={}, width=320,margin=8,gap=12;let y=22;
  for(const row of layers.filter(Boolean)){
    const w=(width-margin*2-gap*(row.length-1))/row.length;
    // More than three parallel branches need an individually designed layout.
    if(row.length>3)throw Error('Dedicated branch layout required: '+asset);
    const height=Math.max(...row.map(n=>split(n.label,(w-14)/16).length*24+22));
    row.forEach((n,i)=>positions[n.id]={x:margin+i*(w+gap),y,w,h:height,lines:split(n.label,(w-14)/16)});
    y+=height+66;
  }
  edges.forEach((e,i)=>{ if(ranks[e.to]-ranks[e.from]>1) back.add(i); });
  const backEdges=[...back].map(i=>edges[i]);
  const noteLines=backEdges.flatMap(e=>split(`${nodes.find(n=>n.id===e.from).label} ${e.reverse?(e.arrow?"↔":"←"):(e.arrow?"→":"―")} ${nodes.find(n=>n.id===e.to).label}${e.label?'：'+e.label:''}`,20));
  const height=y-36+(noteLines.length?35+noteLines.length*24:0);
  for(const theme of ['light','dark']){
    const ink=theme==='light'?'#243439':'#e3ece8',accent=theme==='light'?'#145b4f':'#92d5c1',line=theme==='light'?'#718b7e':'#637b79';
    const parts=[];
    edges.forEach((e,i)=>{
      if(back.has(i))return;
      const a=positions[e.from],b=positions[e.to],x1=a.x+a.w/2,y1=a.y+a.h,x2=b.x+b.w/2,y2=b.y-5,mid=y1+30;
      parts.push(`<path d="M${x1},${y1} V${mid} H${x2} V${y2}" fill="none" stroke="${line}" stroke-width="1.4"${e.dashed?' stroke-dasharray="5 4"':''}${e.arrow?' marker-end="url(#arrow)"':''}${e.reverse?' marker-start="url(#arrow)"':''}/>`);
      if(e.label){
        const labelX=x2+5;
        const lines=split(e.label,Math.max(3,(width-8-labelX)/13));
        parts.push(`<text x="${labelX}" y="${y2-14-(lines.length-1)*16}" font-size="13" fill="${ink}">`+lines.map((label,i)=>`<tspan x="${labelX}" dy="${i?16:0}">${esc(label)}</tspan>`).join('')+'</text>');
      }
    });
    for(const n of nodes){const p=positions[n.id];parts.push(`<g data-node="${esc(n.id)}"><rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="${n.decision?14:3}" fill="none" stroke="${n.decision?accent:line}" stroke-width="1.3"/>`+p.lines.map((l,i)=>`<text x="${p.x+p.w/2}" y="${p.y+26+i*24}" text-anchor="middle" font-size="16" fill="${ink}">${esc(l)}</text>`).join('')+'</g>');}
    noteLines.forEach((l,i)=>parts.push(`<text x="10" y="${y+10+i*24}" font-size="14" fill="${ink}">${esc(l)}</text>`));
    const desc=nodes.map(n=>n.label).join('。')+'。'+edges.map(e=>`${e.from}→${e.to}${e.label?' '+e.label:''}`).join('。');
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 ${height}" width="320" height="${height}" role="img" aria-labelledby="title desc"><title id="title">処理と分岐の関係</title><desc id="desc">${esc(desc)}</desc><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto-start-reverse"><path d="M0,0L6,3.5L0,7" fill="none" stroke="${line}"/></marker></defs><g font-family="Yu Gothic UI,Yu Gothic,system-ui,sans-serif">${parts.join('')}</g></svg>`;
    const name=path.basename(asset).replace('-light.svg',`-narrow-${theme}.svg`),target='public/diagrams/editorial/'+name;
    fs.writeFileSync(target,svg);
    manifest[asset.replace('-light.svg',`-${theme}.svg`)]={src:'/diagrams/editorial/'+name,width:320,height};
  }
  audits.push({asset,nodes,edges,returnEdgesExplainedInText:backEdges,positionCount:Object.keys(positions).length,originalRetained:true});
}

// Five independent inputs share a fan-in bus; do not serialize them as a workflow.
{
  const asset='/diagrams/static/knowledge-context--prompt-structure-1-light.svg';
  const $=load(fs.readFileSync('public'+asset,'utf8'),{xmlMode:true});
  const plain=e=>{const c=$(e).clone();c.find('br').replaceWith(' / ');return c.text().replace(/\s+/g,' ').trim();};
  const nodes=$('g.node').map((_,e)=>({id:$(e).attr('id').match(/flowchart-(.+)-\d+$/)[1],label:plain($(e).find('.nodeLabel').first())})).get();
  const edges=[...['A','B','C','D','E'].map(from=>({from,to:'F'})),{from:'F',to:'G'},{from:'G',to:'H'}];
  assert.equal(edges.length,$('path.flowchart-link').length);
  for(const theme of ['light','dark']){
    const ink=theme==='light'?'#243439':'#e3ece8',line=theme==='light'?'#718b7e':'#637b79';
    const items=[];
    for(const n of nodes){
      const input=['A','B','C','D','E'].indexOf(n.id);
      const x=input>=0?8:176,y=input>=0?16+input*52:({F:117,G:211,H:291}[n.id]);
      const w=input>=0?132:136,h=n.id==='F'?50:44;
      const naturalLines={B:['タスク','テンプレート'],C:['検索した','関連情報'],F:['プロンプトの','組み立て'],H:['出力の','妥当性確認']};
      const preferred=naturalLines[n.id];
      const lines=preferred?.join('')===n.label?preferred:split(n.label,(w-16)/16);
      items.push(`<g data-node="${n.id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="none" stroke="${line}"/>`+lines.map((l,j)=>`<text x="${x+w/2}" y="${y+19+j*20}" text-anchor="middle" font-size="16" fill="${ink}">${esc(l)}</text>`).join('')+'</g>');
      if(input>=0)items.push(`<path data-merge-input="${n.id}-F" d="M140,${y+22}H156" stroke="${line}"/>`);
    }
    items.push(`<path d="M156,38V246" fill="none" stroke="${line}"/><path data-merge-target="F" d="M156,142H171" fill="none" stroke="${line}" marker-end="url(#arrow)"/><path data-transition="F-G" d="M244,167V206" fill="none" stroke="${line}" marker-end="url(#arrow)"/><path data-transition="G-H" d="M244,255V286" fill="none" stroke="${line}" marker-end="url(#arrow)"/>`);
    const desc=nodes.map(n=>n.label).join('。')+'。'+edges.map(e=>e.from+'→'+e.to).join('。');
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 345" width="320" height="345" role="img" aria-labelledby="title desc"><title id="title">実行時のプロンプト組立て</title><desc id="desc">${esc(desc)}</desc><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0L6,3.5L0,7" fill="none" stroke="${line}"/></marker></defs><g font-family="Yu Gothic UI,Yu Gothic,system-ui,sans-serif">${items.join('')}</g></svg>`;
    const name=`prompt-assembly-narrow-${theme}.svg`;fs.writeFileSync('public/diagrams/editorial/'+name,svg);
    manifest[asset.replace('-light.svg',`-${theme}.svg`)]={src:'/diagrams/editorial/'+name,width:320,height:345};
  }
  audits.push({asset,nodes,edges,returnEdgesExplainedInText:[],positionCount:nodes.length,originalRetained:true,layout:'fan-in bus, not sequential input stages'});
}
fs.writeFileSync('src/data/editorial-responsive-diagrams.json',JSON.stringify(manifest,null,2)+'\n');
fs.writeFileSync('docs/visual-editorial/graph-reflow-integrity.json',JSON.stringify(audits,null,2)+'\n');
console.log('Reflowed existing graphs without adopting rejected additions:',audits.length);
