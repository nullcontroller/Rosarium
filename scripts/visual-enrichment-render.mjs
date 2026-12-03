// Repository-native static SVG authoring primitives. No browser runtime.
export const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function renderFigure(d,mobile,theme){
 const w=mobile?320:800,p=theme==='dark'?{bg:'#141d20',surface:'#1c282c',ink:'#e3ece8',accent:'#92d5c1',line:'#6b8c82',soft:'#293e39'}:{bg:'#e9eee7',surface:'#f5f7f1',ink:'#243439',accent:'#145b4f',line:'#718b7e',soft:'#d9e6dc'};
 const wrap=(v,width,font=18)=>{if(Array.isArray(v))return v.flatMap(x=>wrap(x,width,font));const lines=[];let line='',size=0;for(const c of String(v)){const n=/[\x20-\x7e]/.test(c)?.56:1;if(size+n>width/font&&line){lines.push(line);line='';size=0;}line+=c;size+=n;}if(line)lines.push(line);return lines;};
 const t=(x,y,value,width=200,size=18,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}">${wrap(value,width,size).map((s,i)=>`<tspan x="${x}" dy="${i?size+10:0}">${esc(s)}</tspan>`).join('')}</text>`;
 const rect=(x,y,ww,hh,soft=false,dashed=false)=>`<rect x="${x}" y="${y}" width="${ww}" height="${hh}" rx="8" fill="${soft?p.soft:p.surface}" stroke="${p.line}"${dashed?' stroke-dasharray="5 4"':''}/>`;
 const circle=(x,y,r,soft=false)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${soft?p.soft:p.surface}" stroke="${p.accent}"/>`;
 const line=(x1,y1,x2,y2,dash=false)=>`<path d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="${p.accent}"${dash?' stroke-dasharray="4 4"':''}/>`;
 const arrow=(x1,y1,x2,y2)=>line(x1,y1,x2,y2)+`<path d="M${x2-4} ${y2-7}L${x2} ${y2}L${x2+4} ${y2-7}" fill="none" stroke="${p.accent}"/>`;
 const icon=(kind,x,y)=>{const paths={person:'M0-13a7 7 0 1 0 .1 0M-14 17q0-14 14-14t14 14',book:'M-17-13q12-5 17 1q8-6 17-1v29q-9-5-17 0q-8-5-17 0ZM0-12v28',data:'M-18-10q18-13 36 0v24q-18 12-36 0ZM-18-10q18 13 36 0M-18 2q18 13 36 0',computer:'M-19-14h38v27h-38ZM-24 19h48',gear:'M-15-12h30v25h-30ZM-5-3h10v8h-10M-22-5h7M15-5h7M-22 6h7M15 6h7M-6-19v7M6-19v7M-6 13v7M6 13v7',check:'M-15 0L-3 12L20-14',search:'M-5-7a13 13 0 1 0 .1 0M6 13L20 27',target:'M0-18a18 18 0 1 0 .1 0M0-7a7 7 0 1 0 .1 0M0-23v10M-23 0h10M13 0h10M0 13v10'};return `<g transform="translate(${x} ${y})" fill="none" stroke="${p.accent}" stroke-width="2">`+(paths[kind]?`<path d="${paths[kind]}"/>`:`<circle r="15"/><path d="M-8 0H8M0-8V8"/>`)+'</g>';};
 let h=mobile?480:360,b=t(w/2,29,d.graphicTitle??d.title,w-24,20);const nodes=d.nodes??[];
 if(d.kind==='attention-dimensions'){
  h=mobile?620:520;const xs=mobile?[15,125,235]:[100,335,570],mw=mobile?70:130,mh=70,ys=mobile?[122,360]:[122,330];
  const rows=[{names:['Q','Kᵀ','S'],dims:['n_q × d_k','d_k × n_k','n_q × n_k']},{names:['正規化後','V','O'],dims:['n_q × n_k','n_k × d_v','n_q × d_v']}];
  rows.forEach((row,j)=>{const y=ys[j];row.names.forEach((name,i)=>{const x=xs[i];b+=t(x+mw/2,y-12,name,mobile?100:175)+rect(x,y,mw,mh,i===2)+line(x,y+mh/2,x+mw,y+mh/2,true)+line(x+mw/2,y,x+mw/2,y+mh,true)+t(x+mw/2,y+100,row.dims[i],mobile?100:175,16);});b+=t((xs[0]+mw+xs[1])/2,y+43,'×',30,24)+t((xs[1]+mw+xs[2])/2,y+43,'＝',30,24);});
  b+=t(w/2,78,'① スコアの形',w-20)+t(w/2,mobile?270:254,'S = QKᵀ / √d_k + M',w-20)+t(w/2,mobile?316:286,mobile?'② 値を合成':'② 行正規化した重みで、値を合成',w-20)+t(w/2,mobile?520:480,'重み＝行ごとのsoftmax(S)',w-20);
  if(mobile)b+=t(w/2,575,'n_q, n_k, d_k, d_v は正の整数',w-20,16);
 }else if(d.kind==='probability-matrix'){
  h=500;const left=mobile?85:185,cw=(w-left-20)/3;
  ['A','B','C'].forEach((label,i)=>b+=t(left+cw*(i+.5),108,label,cw-8));
  d.rows.forEach((row,j)=>{const y=135+j*72;b+=t(left/2,y+23,row.label,left-8,18);row.values.forEach((v,i)=>{if(!Number.isFinite(v)||v<0||v>1)throw new Error('Invalid matrix value');const x=left+i*cw;b+=rect(x+3,y,cw-6,58)+t(x+cw/2,y+27,v.toFixed(3),cw-10,18)+`<rect x="${x+8}" y="${y+42}" width="${Math.max(0,(cw-16)*v)}" height="5" fill="${p.accent}"/>`;});});
  b+=t(w/2,393,d.matrixNote,w-24,18)+t(w/2,460,'表示値は小数第3位に丸め',w-20,18);
 }else if(d.kind==='matrix-tiles'){
  h=mobile?620:380;const size=mobile?21:28,origin=mobile?[[75,112],[75,365]]:[[90,115],[480,115]];
  origin.forEach(([x,y],g)=>{b+=t(x+size*4,y-22,g?'ブロックを再利用':'大きな中間行列',mobile?270:310);for(let row=0;row<8;row++)for(let col=0;col<8;col++)b+=`<rect x="${x+col*size}" y="${y+row*size}" width="${size-2}" height="${size-2}" fill="${g&&row<4&&col<4?p.accent:p.soft}" stroke="${p.line}"/>`;});
  b+=t(w/2,h-45,'同じ密な演算でも、保存と転送を変える',w-22,18);
 }else if(d.kind==='mask-process'){
  h=610;const cells=[['A','B','C'],['A','M','C'],['M','M','M'],['候補','候補','候補']],left=mobile?35:235,cw=mobile?85:110;
  cells.forEach((row,i)=>{const y=105+i*115;row.forEach((v,j)=>b+=rect(left+j*cw,y,cw-8,48,v==='M')+t(left+j*cw+(cw-8)/2,y+31,v,cw-12));if(i<3)b+=arrow(w/2,y+55,w/2,y+94);b+=t(w/2,y-14,['完成列','マスク化の一例','吸収状態','モデルが復元候補を生成'][i],w-20);});
  b+=t(w/2,570,'復元候補が元の列に一致する保証は別に評価',w-20);
 }else if(d.kind==='curve'){
  h=520;const left=mobile?60:90,right=w-30,top=120,bottom=355,[xmin,xmax]=d.xRange,[ymin,ymax]=d.yRange;
  const px=x=>left+(x-xmin)/(xmax-xmin)*(right-left),py=y=>bottom-(y-ymin)/(ymax-ymin)*(bottom-top);
  b+=line(left,top,left,bottom)+line(left,bottom,right,bottom)+t(left,90,d.yLabel,w-100,18,'start');
  for(let i=0;i<3;i++){const xv=d.xTicks?.[i]??xmin+(xmax-xmin)*i/2,yv=ymin+(ymax-ymin)*i/2,fmt=n=>String(Number(n.toFixed(2)));b+=line(px(xv),bottom,px(xv),bottom+5)+t(px(xv),bottom+28,fmt(xv),65,16)+line(left-5,py(yv),right,py(yv),true)+t(left-12,py(yv)+5,fmt(yv),55,16,'end');}
  for(const[c,series]of d.series.entries()){
   const points=series.points.map(([x,y])=>{if(!Number.isFinite(x+y)||x<xmin||x>xmax||y<ymin||y>ymax)throw new Error('Curve outside defined axes');return `${px(x).toFixed(2)},${py(y).toFixed(2)}`;}).join(' ');
   b+=`<polyline points="${points}" fill="none" stroke="${p.accent}" stroke-width="2.5"${c?' stroke-dasharray="7 5"':''}/>`;
   b+=t(w/2,450+c*27,series.label,w-30,18);
  }
  b+=t(w/2,414,d.xLabel,w-25,18);
 }else if(d.kind==='clocks'){
  h=mobile?550:350;
  nodes.forEach((n,i)=>{const x=mobile?160:220+i*360,y=mobile?130+i*250:135,angle=(n.hour%12)*Math.PI/6-Math.PI/2;
   b+=circle(x,y,44,true)+line(x,y,x+25*Math.cos(angle),y+25*Math.sin(angle))+line(x,y,x,y-34)+circle(x,y,3)+t(x,y+77,n.label,mobile?280:310)+t(x,y+115,n.detail,mobile?280:310);
  });
 }else if(d.kind==='backup-generations'){
  h=mobile?600:410;const x=mobile?160:165,y=mobile?125:190;
  b+=icon('computer',x,y)+t(x,y+55,'Windows PC',210)+t(x,y+92,'稼働データの正本',240);
  const hx=mobile?160:585,hy=mobile?310:115;
  b+=mobile?arrow(x,235,hx,hy-55):line(x+115,y,hx-120,y);
  for(let i=0;i<3;i++)b+=rect(hx-100,hy+i*60,200,48,i===0)+t(hx,hy+30+i*60,['最新','1回前','2回前'][i],180);
  b+=t(hx,hy-17,'外付けHDD：最新3回',260)+t(w/2,mobile?548:350,['月末に保存','成功後に、古い世代を整理'],w-30);
 }else if(d.kind==='career-map'){
  h=mobile?580:500;
  const xy=mobile?[[50,115],[50,260],[50,405]]:[[145,145],[655,145],[400,330]];
  const center=mobile?[50,520]:[400,165];
  for(const[x,y]of xy)b+=line(x,y,...center,true);
  if(!mobile)b+=circle(...center,32,true)+icon('search',...center)+t(400,228,'根拠から設計判断へ',250);
  nodes.forEach((n,i)=>{const[x,y]=xy[i];b+=circle(x,y,31,true)+icon(n.icon,x,y)+t(mobile?204:x,mobile?y-6:y+66,n.label,mobile?192:260)+t(mobile?204:x,mobile?y+36:y+106,n.detail,mobile?192:260);});
  if(mobile)b+=t(190,524,'根拠から設計判断へ',245);
 }else if(d.kind==='time-bars'){
  const values=d.values,max=d.max??Math.max(...values);if(!values.every(n=>Number.isFinite(n)&&n>=0&&n<=max)||max<=0)throw new Error('Invalid illustrative time values');h=440;const x=mobile?80:170,available=w-x-30;
  values.forEach((value,i)=>{const y=115+i*110,ww=available*value/max;b+=t(x/2,y+25,d.labels[i],x-10)+rect(x,y,ww,36,true)+t(x+ww/2,y-12,`${value}${d.unit}`,120);});
  b+=line(x,302,x+available,302)+t(x,333,'0',45)+t(x+available/2,333,String(max/2),60)+t(x+available,333,String(max),60)+t(w/2,376,d.barNote??[`差分：${values[0]-values[1]}${d.unit}`,'配分できる余力は別に確認'],w-30);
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
  const count=nodes.length,slot=mobile?190:(w-60)/count-12,lh=28;
  const lengths=nodes.map(n=>({label:wrap(n.label,slot).length,detail:wrap(n.detail,slot).length}));
  h=mobile?95+count*140:Math.max(300,...lengths.map(v=>192+v.label*lh+10+(v.detail-1)*lh+35));
  nodes.forEach((n,i)=>{const x=mobile?50:30+(w-60)/count*(i+.5),y=mobile?105+i*140:130,labelY=mobile?y-12:y+62,detailY=labelY+lengths[i].label*lh+10;
   b+=circle(x,y,30,i%2===0)+icon(n.icon,x,y)+t(mobile?200:x,labelY,n.label,slot)+t(mobile?200:x,detailY,n.detail,slot);if(mobile&&i<count-1)b+=line(110,y+111,w-15,y+111,true);
  });
 }else if(d.kind==='chain'){
  const lw=mobile?190:140,dw=mobile?190:145,lh=28,measure=nodes.map(n=>({label:wrap(n.label,lw).length,detail:wrap(n.detail,dw).length}));
  let nextY=104;const ys=measure.map(v=>{const y=nextY;nextY+=Math.max(104,(v.label+v.detail)*lh+20);return y;});
  const maxLabels=Math.max(1,...measure.map(v=>v.label));
  h=mobile?nextY+10:Math.max(300,...measure.map(v=>178+maxLabels*lh+10+(v.detail-1)*lh+35));
  nodes.forEach((n,i)=>{const x=mobile?52:90+(w-180)*(i/Math.max(1,nodes.length-1)),y=mobile?ys[i]:120,labelY=mobile?y-8:y+58,detailY=labelY+(mobile?measure[i].label:maxLabels)*lh+10;
   b+=circle(x,y,23,true)+icon(n.icon,x,y)+t(mobile?200:x,labelY,n.label,lw)+t(mobile?200:x,detailY,n.detail,dw);if(i<nodes.length-1)b+=mobile?arrow(x,y+25,x,ys[i+1]-25):line(x+25,y,x+(w-180)/(nodes.length-1)-25,y);
  });
 }else if(d.kind==='layers'){
  h=mobile?160+nodes.length*85:360;nodes.forEach((n,i)=>{const y=mobile?90+i*85:100+i*70;b+=rect(20+i*5,y,w-40-i*10,62,i%2===0)+icon(n.icon,55+i*5,y+30)+t(w/2+20,y+25,n.label,w-150)+t(w/2+20,y+49,n.detail,w-150);});
 }else{
  // Membership positions have no score or causal-order meaning.
  const metrics=nodes.map(n=>({label:wrap(n.label,mobile?145:225).length,detail:wrap(n.detail,mobile?145:235).length}));
  let xy;
  if(mobile){let y=107;xy=[];for(let row=0;row<Math.ceil(nodes.length/2);row++){const start=row*2,end=Math.min(start+2,nodes.length),bottom=Math.max(...metrics.slice(start,end).map(v=>48+28*(v.label+v.detail)));for(let i=start;i<end;i++)xy.push([nodes.length%2&&i===nodes.length-1?160:80+(i%2)*160,y]);y+=bottom+50;}h=y-20;}
  else if(nodes.length>=5){xy=nodes.map((_,i)=>[nodes.length===5&&i>=3?270+(i-3)*260:140+(i%3)*260,110+Math.floor(i/3)*240]);h=Math.max(500,...xy.map(([,y],i)=>y+48+28*(metrics[i].label+metrics[i].detail)+30));}
  else {xy=nodes.map((_,i)=>[w/2+270*Math.cos((i/Math.max(1,nodes.length))*Math.PI*2-Math.PI/2),215+110*Math.sin((i/Math.max(1,nodes.length))*Math.PI*2-Math.PI/2)]);h=Math.max(460,...xy.map(([,y],i)=>y+48+28*(metrics[i].label+metrics[i].detail)+25));}
  nodes.forEach((n,i)=>{const[x,y]=xy[i],dy=y+58+metrics[i].label*28+8;b+=circle(x,y,30,i%2===0)+icon(n.icon,x,y)+t(x,y+58,n.label,mobile?145:225)+t(x,dy,n.detail,mobile?145:235);});
 }

 const body=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="t d"><title id="t">${esc(d.title)}</title><desc id="d">${esc(d.alt)}</desc><rect width="${w}" height="${h}" fill="${p.bg}"/><g font-family="'Yu Gothic UI','Yu Gothic',system-ui,sans-serif" fill="${p.ink}" stroke-width="1.5">${b}</g></svg>`;
 return{width:w,height:h,svg:body};
}
