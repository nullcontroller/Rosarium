/** Existing connections, arranged as editable SVG with explicit transfer labels. */
import fs from 'node:fs';
import {layoutFlow,wrapFlow,flowArtworkOffset} from '../src/lib/flow-layout.mjs';
import {visualLabelTokens} from '../src/lib/visual-labels.mjs';
const models=JSON.parse(fs.readFileSync('src/data/flow-connections.json','utf8'));
const nativeFile='src/data/editorial-native-diagrams.json',native=JSON.parse(fs.readFileSync(nativeFile,'utf8'));
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const wrap=wrapFlow;
const text=(x,y,lines,size=16,cls='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" class="${cls}">${lines.map((s,i)=>`<tspan x="${x}" dy="${i?(size===14?16:18):0}">${esc(s)}</tspan>`).join('')}</text>`;
const css=fs.readFileSync('src/styles/global.css','utf8');
const palette=theme=>{
 const block=css.match(theme==='dark'?/@media \(prefers-color-scheme: dark\)\s*\{\s*:root\s*\{([\s\S]*?)\n\}/:/:root\s*\{([\s\S]*?)\n\}/)[1];
 const color=key=>block.match(new RegExp('--'+key+':\\s*([^;]+);'))[1].trim();
 return {bg:color('surface'),ink:color('ink'),line:color('accent'),surface:color('elevated-surface')};
};
const mapping=[];
for(const model of models){
 const result={};
 for(const theme of['light','dark'])for(const kind of['wide','narrow']){
  const layout=layoutFlow(model.nodes,model.edges,kind==='wide'?640:320);
  const artworkOffset = flowArtworkOffset(layout);
  const {bg,ink,line,surface}=palette(theme);
  const noteLines=model.notes.flatMap(n=>wrap(n,(layout.width-32)/14)),title=wrap(model.title,(layout.width-24)/18);
  const top=title.length*24+16,height=layout.height+top+noteLines.length*18+72;
  const edges=model.edges.map(e=>{const p=layout.edges[e.from+':'+e.to],lines=wrap(e.label,p.labelBudget??(kind==='wide'?12:5));return `<g data-edge="${esc(e.from+':'+e.to)}" data-meaning="${esc(e.label)}">${p.bridges.map(point=>`<circle cx="${point.x}" cy="${point.y}" r="5" fill="${bg}"/>`).join("")}<path d="${p.path}" fill="none" stroke="${line}" stroke-width="1.5" ${e.dashed?'stroke-dasharray="6 4"':''} marker-end="url(#arrow)"/>${text(p.x,p.y,lines,14,'edge-label')}</g>`;}).join('');
  const nodes=model.nodes.map(n=>{const p=layout.nodes[n.id],lines=wrap(n.label,Math.max(3,(p.w-16)/16));return `<g data-node="${esc(n.id)}"><rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="7" fill="${surface}" stroke="${line}" stroke-width="1.5"/>${text(p.x+p.w/2,p.y+25,lines)}</g>`;}).join('');
  const file='/diagrams/connected/'+model.key.replaceAll('/','--')+'-'+kind+'-'+theme+'.svg';fs.mkdirSync('public/diagrams/connected',{recursive:true});
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${layout.width} ${height}" width="${layout.width}" height="${height}" role="img" aria-labelledby="title desc"><title id="title">${esc(model.title)}</title><desc id="desc">${esc(model.edges.map(e=>model.nodes.find(n=>n.id===e.from).label.split('\n')[0]+'から'+model.nodes.find(n=>n.id===e.to).label.split('\n')[0]+'へ：'+e.label).join('。'))}。実線矢印は主処理・情報の受渡し、破線矢印は参照・補助を示します。</desc><defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${line}"/></marker></defs><style>text{fill:${ink};font-family:"Noto Sans JP","Yu Gothic",sans-serif}.edge-label{paint-order:stroke;stroke:${bg};stroke-width:5px;stroke-linejoin:round}</style><rect width="100%" height="100%" fill="${bg}"/>${text(layout.width/2,24,title,18)}<g transform="translate(${artworkOffset} ${top})">${edges}${nodes}</g>${text(layout.width/2,top+layout.height+10,noteLines,14)}${text(layout.width/2,height-48,wrap('実線：主処理・情報の受渡し／破線：参照・補助／交差部の隙間：非接続',(layout.width-24)/14),14)}</svg>\n`;
  fs.writeFileSync('public'+file,svg);result[kind+'-'+theme]={src:file,width:layout.width,height};mapping.push({key:model.key,...result[kind+'-'+theme],theme,kind});
 }
 const available=model.key.startsWith('personal-asset/')?[]:fs.readdirSync('public/diagrams/'+model.key.split('/')[0]).map(n=>'/diagrams/'+model.key.split('/')[0]+'/'+n);
 const assets=model.key==='spec-reference/workflow'?[]:model.key.startsWith('personal-asset/')?model.sources:available.filter(a=>a.startsWith('/diagrams/'+model.key+'-')&&a.endsWith('.svg'));
 for(const asset of assets){const theme=asset.includes('-dark.')?'dark':'light',wide=result[(asset.includes('-narrow-')?'narrow':'wide')+'-'+theme],narrow=result['narrow-'+theme];
 native[asset]={src:narrow.src,width:narrow.width,height:narrow.height,wideSrc:wide.src,wideWidth:wide.width,wideHeight:wide.height,...(asset.endsWith(".webp")?{darkWideSrc:result["wide-dark"].src,darkSrc:result["narrow-dark"].src}:{})};
 }
}
fs.writeFileSync(nativeFile,JSON.stringify(native,null,2)+'\n');
console.log('Generated '+mapping.length+' SVG variants for '+models.length+' diagrams');
