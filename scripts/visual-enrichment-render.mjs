// Repository-native static SVG authoring primitives. No browser runtime.
export const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function renderFigure(d,mobile,theme){
 const w=mobile?320:800,p=theme==='dark'?{bg:'#141d20',surface:'#1c282c',ink:'#e3ece8',accent:'#92d5c1',line:'#6b8c82',soft:'#293e39'}:{bg:'#e9eee7',surface:'#f5f7f1',ink:'#243439',accent:'#145b4f',line:'#718b7e',soft:'#d9e6dc'};
 const wrap=(v,width,font=18)=>{if(Array.isArray(v))return v.flatMap(x=>wrap(x,width,font));const lines=[];let line='',size=0;for(const c of String(v)){const n=/[\x20-\x7e]/.test(c)?.56:1;if(size+n>width/font&&line){lines.push(line);line='';size=0;}line+=c;size+=n;}if(line)lines.push(line);return lines;};
 const t=(x,y,value,width=200,size=18,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}">${wrap(value,width,size).map((s,i)=>`<tspan x="${x}" dy="${i?23:0}">${esc(s)}</tspan>`).join('')}</text>`;
 const rect=(x,y,ww,hh,soft=false,dashed=false)=>`<rect x="${x}" y="${y}" width="${ww}" height="${hh}" rx="8" fill="${soft?p.soft:p.surface}" stroke="${p.line}"${dashed?' stroke-dasharray="5 4"':''}/>`;
 const circle=(x,y,r,soft=false)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${soft?p.soft:p.surface}" stroke="${p.accent}"/>`;
 const line=(x1,y1,x2,y2,dash=false)=>`<path d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="${p.accent}"${dash?' stroke-dasharray="4 4"':''}/>`;
 const arrow=(x1,y1,x2,y2)=>line(x1,y1,x2,y2)+`<path d="M${x2-4} ${y2-7}L${x2} ${y2}L${x2+4} ${y2-7}" fill="none" stroke="${p.accent}"/>`;
 const icon=(kind,x,y)=>{const paths={person:'M0-13a7 7 0 1 0 .1 0M-14 17q0-14 14-14t14 14',book:'M-17-13q12-5 17 1q8-6 17-1v29q-9-5-17 0q-8-5-17 0ZM0-12v28',data:'M-18-10q18-13 36 0v24q-18 12-36 0ZM-18-10q18 13 36 0M-18 2q18 13 36 0',computer:'M-19-14h38v27h-38ZM-24 19h48',gear:'M-15-12h30v25h-30ZM-5-3h10v8h-10M-22-5h7M15-5h7M-22 6h7M15 6h7M-6-19v7M6-19v7M-6 13v7M6 13v7',check:'M-15 0L-3 12L20-14',search:'M-5-7a13 13 0 1 0 .1 0M6 13L20 27',target:'M0-18a18 18 0 1 0 .1 0M0-7a7 7 0 1 0 .1 0M0-23v10M-23 0h10M13 0h10M0 13v10'};return `<g transform="translate(${x} ${y})" fill="none" stroke="${p.accent}" stroke-width="2">`+(paths[kind]?`<path d="${paths[kind]}"/>`:`<circle r="15"/><path d="M-8 0H8M0-8V8"/>`)+'</g>';};
 let h=mobile?480:360,b=t(w/2,29,d.graphicTitle??d.title,w-24,20);const nodes=d.nodes??[];
 if(d.kind==='time-bars'){
  const values=d.values,max=Math.max(...values);if(!values.every(n=>Number.isFinite(n)&&n>=0)||max<=0)throw new Error('Invalid illustrative time values');h=440;const x=mobile?80:170,available=w-x-30;
  values.forEach((value,i)=>{const y=115+i*110,ww=available*value/max;b+=t(x/2,y+25,d.labels[i],x-10)+rect(x,y,ww,36,true)+t(x+ww/2,y-12,`${value}${d.unit}`,120);});
  b+=line(x,302,x+available,302)+t(x,333,'0',45)+t(x+available/2,333,String(max/2),60)+t(x+available,333,String(max),60)+t(w/2,376,['差分：8時間','配分できる余力は別に確認'],w-30);
 }else if(d.kind==='knowledge'){
  h=mobile?660:470;const xy=mobile?[[80,112],[240,112],[80,278],[240,278]]:[[130,120],[670,120],[130,290],[670,290]];
  const center=mobile?[160,445]:[400,205];for(const [x,y]of xy)b+=mobile?line(x<160?x+35:x-35,y,160,y,true)+line(160,y,160,402,true):line(x,y+40,...center,true);
  b+=circle(...center,43,true)+icon('book',...center)+t(center[0],center[1]+72,'事例：問題解決・実践',280);
  nodes.slice(0,4).forEach((n,i)=>{const[x,y]=xy[i];b+=circle(x,y,35)+icon(n.icon,x,y)+t(x,y+60,n.label,mobile?145:230)+t(x,y+101,n.detail,mobile?140:240);});
  const yy=mobile?555:392;b+=line(20,yy,w-20,yy)+t(w/2,yy+30,'用語・数式集：共通知識基盤',w-20)+icon('person',mobile?44:175,yy+65)+t(mobile?190:455,yy+69,'キャリア：経験・専門性',mobile?225:440);
 }else if(d.kind==='cases'){
  h=mobile?480:395;const xy=mobile?[[80,125],[240,125]]:[[220,130],[580,130]];
  nodes.slice(0,2).forEach((n,i)=>{const[x,y]=xy[i];b+=circle(x,y,37,true)+icon(n.icon,x,y)+t(x,y+68,n.label,mobile?145:260)+t(x,y+111,n.detail,mobile?142:300);});
  const y=mobile?380:305;b+=arrow(xy[0][0],mobile?290:243,xy[0][0],y-45)+circle(xy[0][0],y,30)+icon('gear',xy[0][0],y)+t(mobile?205:560,y-5,['仮想設計','条件を変えた検討'],mobile?180:320)+line(xy[0][0]+30,y,mobile?120:365,y,true)+t(w/2,h-20,'実務と仮想設計を区別',w-20);
 }else if(d.kind==='evidence'){
  h=mobile?585:440;nodes.forEach((n,i)=>{const y=100+i*(mobile?165:112),x=mobile?58:135;b+=circle(x,y,29,true)+icon(n.icon,x,y)+t(mobile?205:390,y-5,n.label,mobile?185:280)+t(mobile?205:650,y+45,n.detail,mobile?185:260)+line(mobile?95:295,y+12,mobile?118:525,y+12,true);});
 }else if(d.kind==='compare'){
  const count=nodes.length;h=mobile?95+count*116:330;nodes.forEach((n,i)=>{const x=mobile?50:30+(w-60)/count*(i+.5),y=mobile?105+i*116:130; // roles use icons and aligned baselines, not boxed prose
   b+=circle(x,y,30,i%2===0)+icon(n.icon,x,y)+t(mobile?200:x,mobile?y-7:y+62,n.label,mobile?190:(w-60)/count-12)+t(mobile?200:x,mobile?y+34:y+112,n.detail,mobile?190:(w-60)/count-12);if(mobile&&i<count-1)b+=line(110,y+80,w-15,y+80,true);
  });
 }else if(d.kind==='chain'){
  h=mobile?115+nodes.length*104:300;nodes.forEach((n,i)=>{const x=mobile?52:90+(w-180)*(i/Math.max(1,nodes.length-1)),y=mobile?98+i*104:120;b+=circle(x,y,23,true)+icon(n.icon,x,y)+t(mobile?200:x,mobile?y-8:y+58,n.label,mobile?190:140)+t(mobile?200:x,mobile?y+28:y+99,n.detail,mobile?190:145);if(i<nodes.length-1)b+=mobile?arrow(x,y+25,x,y+78):line(x+25,y,x+(w-180)/(nodes.length-1)-25,y);});
 }else if(d.kind==='layers'){
  h=mobile?160+nodes.length*85:360;nodes.forEach((n,i)=>{const y=mobile?90+i*85:100+i*70;b+=rect(20+i*5,y,w-40-i*10,62,i%2===0)+icon(n.icon,55+i*5,y+30)+t(w/2+20,y+25,n.label,w-150)+t(w/2+20,y+49,n.detail,w-150);});
 }else{
  // Concept membership / explicit source relationships. Radial distances are not scores.
  h=mobile?95+Math.ceil(nodes.length/2)*142:460;const cx=w/2,cy=mobile?h-40:215;const xy=mobile?nodes.map((_,i)=>[nodes.length%2&&i===nodes.length-1?160:80+(i%2)*160,107+Math.floor(i/2)*142]):nodes.map((_,i)=>[cx+270*Math.cos((i/Math.max(1,nodes.length))*Math.PI*2-Math.PI/2),cy+110*Math.sin((i/Math.max(1,nodes.length))*Math.PI*2-Math.PI/2)]);
  if(d.center){xy.forEach(([x,y])=>b+=line(x,y,cx,cy,true));b+=circle(cx,cy,31,true)+icon('book',cx,cy)+t(cx,cy+50,d.center,260);h+=35;}
  nodes.forEach((n,i)=>{const[x,y]=xy[i];b+=circle(x,y,30,i%2===0)+icon(n.icon,x,y)+t(x,y+58,n.label,mobile?145:225)+t(x,y+94,n.detail,mobile?145:235);});
 }
 const body=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="t d"><title id="t">${esc(d.title)}</title><desc id="d">${esc(d.alt)}</desc><rect width="${w}" height="${h}" fill="${p.bg}"/><g font-family="'Yu Gothic UI','Yu Gothic',system-ui,sans-serif" fill="${p.ink}" stroke-width="1.5">${b}</g></svg>`;
 return{width:w,height:h,svg:body};
}
