import {visualLabelTokens} from './visual-labels.mjs';
export function wrapFlow(text, budget) {
 const lines=[];let line='',length=0;
 for(const token of visualLabelTokens(text)){if(token==='\n'){lines.push(line);line='';length=0;continue;}const size=[...token].reduce((n,c)=>n+(c.charCodeAt(0)<128?.55:1),0);if(line&&length+size>budget){lines.push(line);line='';length=0;}line+=token;length+=size;}
 if(line)lines.push(line);return lines;
}
/** Arrange existing nodes and directed edges; never infer new connections. */
export function layoutFlow(nodes, edges, width = 320, nodeBudget = Infinity) {
 const incoming = id => edges.filter(e=>e.to===id);
 const outgoing = id => edges.filter(e=>e.from===id);
 const rank=Object.fromEntries(nodes.map(n=>[n.id,0])),active=new Set(),done=new Set(),back=new Set();
 function visit(id){if(done.has(id))return;active.add(id);for(const e of outgoing(id)){if(active.has(e.to))back.add(e);else visit(e.to);}active.delete(id);done.add(id);}
 nodes.forEach(n=>visit(n.id));
 for(let i=0;i<nodes.length;i++)for(const e of edges)if(!back.has(e))rank[e.to]=Math.max(rank[e.to],rank[e.from]+1);
 for (const node of nodes) if (node.rank !== undefined) rank[node.id] = node.rank;
 for (const edge of edges) if (rank[edge.to] <= rank[edge.from]) back.add(edge);
 const bands=[];for(const n of nodes)(bands[rank[n.id]]??=[]).push(n);
 const returnRail=back.size?88:0, usableWidth=width-returnRail;
 const columns=Math.max(1,Math.floor((usableWidth-32+16)/(112+16)));
 const rows=bands.filter(Boolean).flatMap(row=>Array.from({length:Math.ceil(row.length/columns)},(_,i)=>row.slice(i*columns,(i+1)*columns)));
 const positions={},layers=[],positionRows={},margin=16,gap=16,outer=Number.isFinite(nodeBudget)?14:16;let y=outer;
 for(const row of rows){
  const w=Math.min(width>400?200:240,(usableWidth-margin*2-gap*(row.length-1))/row.length);
  const h=Math.max(52,...row.map(n=>wrapFlow(n.label,Math.min(nodeBudget,Math.max(3,Math.floor((w-16)/16)))).length*(Number.isFinite(nodeBudget)?20:18)+(Number.isFinite(nodeBudget)?44:20)+Math.max(0,wrapFlow(n.footerLabel||'',Math.max(3,Math.floor((w-8)/14))).length-1)*18));
  row.forEach((n,i)=>{positionRows[n.id]=layers.length;positions[n.id]={x:(usableWidth-(w*row.length+gap*(row.length-1)))/2+i*(w+gap),y,w,h};});
  const transfers=row.flatMap(n=>outgoing(n.id));
  const labelLines=Math.max(1,...transfers.map(e=>wrapFlow(e.label,width>400?12:5).length));
  const clearance=Math.max(32,labelLines*16+12)+(labelLines*16+8)*Math.max(0,...row.map(n=>outgoing(n.id).length-1));
  layers.push({row,y,h});y+=h+clearance;
 }
 /** @type {Record<string, {path:string,x:number,y:number,bridges?: {x:number,y:number}[],labelBudget?:number}>} */
 const paths={};let lane=0;
 for(const e of edges){
  const a=positions[e.from],b=positions[e.to],out=outgoing(e.from).sort((u,v)=>positions[u.to].x-positions[v.to].x),inc=incoming(e.to).sort((u,v)=>positions[u.from].x-positions[v.from].x);
  const sx=a.x+a.w*(out.indexOf(e)+1)/(out.length+1),tx=b.x+b.w*(inc.indexOf(e)+1)/(inc.length+1),sy=a.y+a.h,ty=b.y;
  const labelX=out.length>1&&inc.length===1?b.x+b.w/2:a.x+a.w/2;
  const labelStep=Math.max(...out.map(edge=>wrapFlow(edge.label,width>400?12:5).length))*16+8;
  if(ty>sy&&positionRows[e.to]===positionRows[e.from]+1){const mid=sy+14+out.indexOf(e)*labelStep;paths[e.from+':'+e.to]={path:`M${sx} ${sy}V${mid}H${tx}V${ty}`,x:labelX,y:sy+16+out.indexOf(e)*labelStep};}
  else{const side=(lane++%2?width-9:9),my=sy+14+out.indexOf(e)*labelStep;
   paths[e.from+':'+e.to]={path:back.has(e)?`M${sx} ${sy}V${my}H${width-9}V${ty-12}H${tx}V${ty}`:`M${sx} ${sy}V${my}H${side}V${ty-12}H${tx}V${ty}`,labelBudget:back.has(e)?5:(width>400?12:5),x:back.has(e)?width-returnRail/2:labelX,y:back.has(e)?my+14:sy+16+out.indexOf(e)*labelStep};
  }
 }
 const segments = path => {
  const t=path.match(/[MLHV]|-?\d+(?:\.\d+)?/g)||[];const result=[];let x=0,y=0,i=0;
  while(i<t.length){const op=t[i++],px=x,py=y;if(op==='M'||op==='L'){x=+t[i++];y=+t[i++];}else if(op==='H')x=+t[i++];else if(op==='V')y=+t[i++];else throw new Error("Unsupported path command");if(op!=='M')result.push({x1:px,y1:py,x2:x,y2:y});}return result;
 };
 const entries=Object.values(paths);
 entries.forEach((entry,i)=>{entry.bridges=[];for(const earlier of entries.slice(0,i))for(const a of segments(entry.path))for(const b of segments(earlier.path)){
  const h=a.y1===a.y2?a:b,v=a.x1===a.x2?a:b;if(h===v||h.y1!==h.y2||v.x1!==v.x2)continue;
  const x=v.x1,y=h.y1;if(x<=Math.min(h.x1,h.x2)+.1||x>=Math.max(h.x1,h.x2)-.1||y<=Math.min(v.y1,v.y2)+.1||y>=Math.max(v.y1,v.y2)-.1)continue;
  if(!entry.bridges.some(p=>Math.abs(p.x-x)<1&&Math.abs(p.y-y)<1))entry.bridges.push({x,y});
 }});
 return {width,height:Math.max(...Object.values(positions).map(n=>n.y+n.h),...entries.map(p=>p.y+64))+outer,nodes:positions,edges:paths};
}

/** Translation only: retain node sizes and edge geometry while balancing return-rail whitespace. */
export function flowArtworkOffset(layout) {
 const xs=Object.values(layout.nodes).flatMap(p=>[p.x,p.x+p.w]);
 for(const edge of Object.values(layout.edges)) {
  const tokens=edge.path.match(/[MLHV]|-?\d+(?:\.\d+)?/g)||[];
  for(let i=0;i<tokens.length;) { const op=tokens[i++]; if(op==='M'||op==='L'){xs.push(+tokens[i++]);i++;}else if(op==='H')xs.push(+tokens[i++]);else if(op==='V')i++; }
 }
 return xs.length ? layout.width/2-(Math.min(...xs)+Math.max(...xs))/2 : 0;
}
