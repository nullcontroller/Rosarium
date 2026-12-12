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
 const positions={},layers=[],margin=32,gap=12;let y=32;
 for(const row of bands.filter(Boolean)){
  const w=Math.min(width>400?220:256,(width-margin*2-gap*(row.length-1))/row.length);
  const h=Math.max(88,...row.map(n=>wrapFlow(n.label,Math.min(nodeBudget,Math.max(3,Math.floor((w-16)/16)))).length*21+44));
  row.forEach((n,i)=>positions[n.id]={x:(width-(w*row.length+gap*(row.length-1)))/2+i*(w+gap),y,w,h});
  layers.push({row,y,h});y+=h+Math.max(150,76*Math.max(...row.map(n=>outgoing(n.id).length))+36);
 }
 /** @type {Record<string, {path:string,x:number,y:number,bridges?: {x:number,y:number}[]}>} */
 const paths={};const returnRail=back.size?88:0;let lane=0;
 for(const e of edges){
  const a=positions[e.from],b=positions[e.to],out=outgoing(e.from).sort((u,v)=>positions[u.to].x-positions[v.to].x),inc=incoming(e.to).sort((u,v)=>positions[u.from].x-positions[v.from].x);
  const sx=a.x+a.w*(out.indexOf(e)+1)/(out.length+1),tx=b.x+b.w*(inc.indexOf(e)+1)/(inc.length+1),sy=a.y+a.h,ty=b.y;
  const labelX=out.length>1&&inc.length===1?b.x+b.w/2:a.x+a.w/2;
  if(ty>sy&&rank[e.to]===rank[e.from]+1){const mid=sy+96+out.indexOf(e)*64;paths[e.from+':'+e.to]={path:`M${sx} ${sy}V${mid}H${tx}V${ty}`,x:labelX,y:sy+25+out.indexOf(e)*64};}
  else{const side=(lane++%2?width-9:9),my=sy+96+out.indexOf(e)*64;
   paths[e.from+':'+e.to]={path:back.has(e)?`M${sx} ${sy}V${my}H${width+returnRail-9}V${ty-20}H${tx}V${ty}`:`M${sx} ${sy}V${my}H${side}V${ty-20}H${tx}V${ty}`,x:back.has(e)?width+returnRail/2:labelX,y:back.has(e)?my-14:sy+25+out.indexOf(e)*64};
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
 return {width:width+returnRail,height:Math.max(...Object.values(positions).map(n=>n.y+n.h),...entries.map(p=>p.y+64))+32,nodes:positions,edges:paths};
}
