import fs from 'node:fs';
const themes={light:{bg:'#fffaf6',ink:'#493044',muted:'#705368',line:'#80546e',wash:'#efdfE8',gold:'#8b6931',sage:'#45685a'},dark:{bg:'#2d2330',ink:'#f7eff3',muted:'#dcc5d4',line:'#d7adc5',wash:'#493547',gold:'#d8bb80',sage:'#b3d2c2'}};
const titles={verification:'検証の目的から、試す対象を選ぶ',lifecycle:'必要な機能を保ち、役割を移す',roles:'責任から、役割を組み合わせる',organization:'AIの能力を、組織の業務能力へ',knowledge:'手順の共有から、判断の共有へ',time:'生まれた時間の使い方を決める',review:'成果物と独立した根拠を照合する',completion:'生成を、仕事の完成へつなぐ','support-cover':'業務分析から、検証と設計改善へ','system-cover':'コードを分析し、仕様を文書化','maintenance-cover':'AIを使い分け、内製範囲を広げる'};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;');
const output='public/assets/portfolio-concepts';fs.mkdirSync(output,{recursive:true});
for(const[key,title]of Object.entries(titles))for(const[theme,c]of Object.entries(themes))for(const form of ['wide','narrow']){
 const narrow=form==='narrow',w=narrow?280:660,h=narrow?(key==='maintenance-cover'?438:374):256;
 const t=(x,y,label,size=14,weight=400,anchor='middle',fill=c.ink)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}">${esc(label)}</text>`;
 const path=(d,color=c.line,width=1.5,dash='')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" ${dash?`stroke-dasharray="${dash}"`:''}/>`;
 const rect=(x,y,a,b,fill=c.wash,rx=5)=>`<rect x="${x}" y="${y}" width="${a}" height="${b}" rx="${rx}" fill="${fill}"/>`;
 const arrow=(x1,y1,x2,y2,dash=false)=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c.line}" stroke-width="1.5" fill="none" marker-end="url(#arrow)" ${dash?'stroke-dasharray="4 3"':''}/>`;
 const icon=(name,x,y,scale=1)=>{let b='';
 if(['doc','code','markdown','check'].includes(name)){b=rect(-21,-29,42,56,c.bg,3)+path('M-21 -29 H8 L21 -16 V27 H-21 Z')+path('M8 -29 V-16 H21');b+=name==='code'?path('M-6 -8 L-13 -1 L-6 6 M6 -8 L13 -1 L6 6 M2 -10 L-2 9',c.gold,2):name==='check'?path('M-12 0 L-3 9 L13 -9',c.sage,3):name==='markdown'?t(0,6,'M',21,700):path('M-12 -10 H6 M-12 1 H12 M-12 12 H7');}
 if(name==='folder')b=path('M-29 -17 H-8 L-2 -25 H24 V20 H-29 Z',c.line,2)+path('M-27 -12 H29 L23 20 H-29 Z',c.gold,2);
 if(name==='lens')b=`<circle r="19" cx="-4" cy="-4" fill="${c.bg}" stroke="${c.line}" stroke-width="2"/>`+path('M10 10 L28 28',c.gold,4);
 if(name==='compass')b=`<circle r="27" fill="${c.bg}" stroke="${c.line}" stroke-width="1.5"/><path d="M-9 12 L3 -20 L11 12 L1 5 Z" fill="${c.gold}"/>`;
 if(name==='people')b=`<circle cy="-14" r="9" fill="${c.line}"/>`+path('M-18 22 V14 Q-18 2 0 2 Q18 2 18 14 V22',c.line,3)+`<circle cx="-25" cy="-6" r="6" fill="${c.gold}"/><circle cx="25" cy="-6" r="6" fill="${c.gold}"/>`+path('M-33 20 V12 Q-33 5 -25 5 M33 20 V12 Q33 5 25 5',c.gold,2);
 if(name==='clock')b=`<circle r="26" fill="${c.bg}" stroke="${c.line}" stroke-width="2"/>`+path('M0 -17 V0 L13 8',c.gold,3);
 if(name==='cycle')b=path('M-19 13 A24 24 0 1 1 24 -4',c.line,2)+`<path d="M17 -6 L27 4 L30 -10" fill="${c.gold}"/>`;
 if(name==='stop')b=rect(-25,-25,50,50,c.bg,8)+path('M-13 -13 L13 13 M13 -13 L-13 13',c.line,3);
 if(name==='chat')b=path('M-28 -22 H28 V13 H-6 L-20 26 V13 H-28 Z',c.line,2)+path('M-17 -9 H17 M-17 2 H7',c.gold,2);
 if(name==='database')b=`<ellipse cx="0" cy="-21" rx="24" ry="8" fill="${c.bg}" stroke="${c.line}" stroke-width="1.5"/>`+path('M-24 -21 V19 C-24 30 24 30 24 19 V-21 M-24 -2 C-24 10 24 10 24 -2',c.line,1.5);
 if(name==='filter')b=path('M-27 -23 H27 L8 0 V23 H-8 V0 Z',c.line,2)+path('M-18 -13 H18',c.gold,3);
 return `<g transform="translate(${x} ${y}) scale(${scale})" aria-hidden="true">${b}</g>`;};
 const motif=(name,x,y,label,sub='')=>`<circle cx="${x}" cy="${y}" r="35" fill="${c.wash}"/>${icon(name,x,y,.8)}${t(x,y+57,label,15,600)}${sub?t(x,y+79,sub,14,400,'middle',c.muted):''}`;
 let b='';
 if(key==='verification'){
  const positions=narrow?[[70,90],[210,90],[70,255],[210,255]]:[[80,114],[265,114],[475,75],[475,181]];
  const[a,e,l,z]=positions;b+=arrow(a[0]+37,a[1],e[0]-38,e[1]);b+=arrow(e[0]+(narrow?-18:36),e[1]+(narrow?38:-10),l[0],l[1]-(narrow?38:0));b+=arrow(e[0]+(narrow?0:36),e[1]+38,z[0]-(narrow?0:38),z[1]);
  b+=motif('compass',...a,'目的')+motif('lens',...e,'試す対象を選ぶ')+motif('doc',...l,'学びを残す')+motif('stop',...z,'見送る・撤退する');
 }else if(key==='lifecycle'){
  b+=rect(20,52,w-40,38)+t(w/2,77,'必要な機能を使い続ける',15,600);
  const xs=narrow?[65,205]:[115,545],y=narrow?172:155;
  b+=motif('code',xs[0],y,'既存の実装')+motif('code',xs[1],y,'次の実装');b+=arrow(xs[0]+37,y,xs[1]-38,y);b+=t(w/2,narrow?267:225,'役割を小さく移し替える',14,400,'middle',c.muted);b+=path(`M${xs[0]} ${y-40} V100 H${xs[1]} V${y-40}`,c.gold);
  if(narrow)b+=t(140,319,'変更しやすくしながら、終わらせる',14);
 }else if(key==='roles'){
  const names=['業務分析','設計','実装','評価','運用','育成'],icons=['compass','folder','code','check','cycle','people'];
  names.forEach((label,i)=>{const x=narrow?75+(i%2)*130:65+i*106,y=narrow?87+Math.floor(i/2)*104:122;b+=motif(icons[i],x,y,label);});
  if(!narrow)b+=path('M30 202 H630',c.gold)+t(330,230,'担当工程・判断・責任・成果から専門性を捉える',15);
 }else if(key==='organization'){
  if(narrow){b+=icon('chat',140,80)+t(140,124,'AIの能力',16,600)+arrow(140,139,140,169);b+=rect(28,178,224,65)+icon('people',61,207,.65)+t(164,204,'責任分担・教育',14)+t(164,228,'運用・学習',14);b+=arrow(140,251,140,280)+t(140,322,'組織の業務能力',17,600);}
  else{b+=motif('chat',90,115,'AIの能力')+arrow(130,115,215,115)+rect(230,66,200,120)+icon('people',330,107,.8)+t(330,157,'責任分担・教育・運用',15,600)+arrow(445,115,520,115)+motif('cycle',570,115,'組織の業務能力');}
 }else if(key==='knowledge'){
  const y=narrow?88:119;b+=motif('doc',narrow?70:92,y,'成功した手順');b+=motif('compass',narrow?210:330,y,'判断の理由');
  if(narrow){b+=path('M70 157 V194 H210 V157',c.gold)+icon('folder',140,242)+t(140,298,'適用条件と併せて共有する',15,600);}
  else b+=motif('folder',560,y,'適用条件')+path('M90 194 H560',c.gold)+t(330,229,'手順・理由・条件を、次の判断へ引き継ぐ',15);
 }else if(key==='time'){
  if(narrow){b+=motif('clock',140,86,'生まれた時間');b+=path('M140 155 V190 M50 190 H230 M50 190 V216 M140 190 V216 M230 190 V216');['品質','育成','次の改善'].forEach((s,i)=>{b+=icon(['check','people','compass'][i],50+i*90,251,.7)+t(50+i*90,298,s,15,600);});}
  else{b+=motif('clock',100,115,'生まれた時間')+path('M140 115 H280 M280 63 V187 M280 63 H365 M280 125 H365 M280 187 H365');['品質を高める','人を育てる','次の改善へ使う'].forEach((s,i)=>{b+=icon(['check','people','compass'][i],408,63+i*62,.6)+t(460,69+i*62,s,15,600,'start');});}
 }else if(key==='review'){
  const a=narrow?[70,88]:[95,74],e=narrow?[210,88]:[95,180],v=narrow?[70,255]:[335,125],u=narrow?[210,255]:[560,125];
  b+=arrow(a[0]+(narrow?0:39),a[1]+(narrow?39:0),v[0]-(narrow?0:39),v[1]-35)+arrow(e[0]+(narrow?-23:39),e[1]+(narrow?39:0),v[0]+(narrow?20:-39),v[1]+(narrow?-35:22))+arrow(v[0]+39,v[1],u[0]-39,u[1]);
  b+=motif('doc',...a,'要求・根拠')+motif('code',...e,'成果物')+motif('check',...v,'独立した確認')+motif('people',...u,'受入判断');
 }else if(key==='completion'){
  if(narrow){b+=motif('doc',140,81,'生成された文書');b+=arrow(140,148,140,174)+rect(25,184,230,143);b+=icon('lens',70,224,.65)+t(168,229,'根拠を理解する',15,600)+icon('chat',70,287,.65)+t(168,292,'説明し、合意する',15,600);}
  else{b+=motif('doc',90,115,'生成された文書')+arrow(130,115,245,115)+rect(258,55,365,142)+icon('lens',330,106,.9)+icon('chat',535,106,.9)+t(330,164,'根拠を理解する',16,600)+t(535,164,'説明し、合意する',16,600)+t(440,226,'業務で使える成果物へ',15);}
 }else if(key==='support-cover'){
  const xs=narrow?[65,210]:[100,550],y=narrow?98:114;b+=motif('chat',xs[0],y,'業務の課題')+motif('database',xs[1],y,narrow?'維持する仕組み':'品質を維持する仕組み');
  if(narrow){b+=arrow(65,171,65,213)+arrow(95,245,210,171)+icon('filter',66,251,.85)+t(168,252,'PoC・原因分析',14)+t(168,276,'検索方式の改善',14);}
  else b+=arrow(140,114,285,114)+icon('filter',330,114,1.3)+arrow(375,114,510,114)+t(330,181,'PoC・原因分析・検索方式の改善',15,600);
 }else if(key==='system-cover'){
  if(narrow){b+=icon('folder',63,89)+icon('code',103,104,.5)+t(178,96,'既存プロジェクト',14,600);b+=rect(26,160,228,98)+t(140,191,'構造分析',16,600)+t(140,230,'ユースケース分析',16,600)+arrow(140,123,140,151)+arrow(140,269,140,292)+icon('markdown',76,324,.7)+t(177,329,'Markdown仕様文書',14,600);}
  else{b+=motif('folder',90,116,'既存C#プロジェクト')+icon('code',129,137,.5)+arrow(140,116,232,116)+rect(247,63,168,111)+t(331,103,'構造分析',17,600)+t(331,144,'ユースケース分析',17,600)+arrow(430,116,510,116)+motif('markdown',566,116,'Markdown仕様文書');}
 }else if(key==='maintenance-cover'){
  if(narrow){
   [['compass','GPT','要件・方針'],['doc','Microsoft 365 Copilot','Excel仕様書'],['code','GitHub Copilot','実装・UT']].forEach(([name,ai,role],i)=>{const y=81+i*75;b+=icon(name,50,y,.7)+t(168,y,ai,14,600)+t(168,y+25,role,14);});
   b+=rect(20,290,240,62)+t(140,315,'人間：判断・レビュー・承認',14,600)+t(140,340,'内製：要件定義〜UT評価',14)+t(140,388,'要件定義の実績工数：8人日',15,600)+t(140,418,'外部委託：評価工程のみ',14);
  }else{
   ['compass','doc','code'].forEach((name,i)=>{const x=110+i*220;b+=icon(name,x,101,.7)+t(x,151,['GPT','Microsoft 365 Copilot','GitHub Copilot'][i],15,600)+t(x,173,['要件・方針','Excel仕様書','実装・UT'][i],14);});
   b+=rect(20,194,620,42)+t(330,221,'人間：設計判断・レビュー・承認',14,600)+t(160,247,'要件定義：8人日',14,600)+t(476,247,'内製はUT評価まで／委託は評価のみ',14);
  }
 }
 const desc=title+'の概念図。';
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title desc"><title id="title">${title}</title><desc id="desc">${desc}</desc><defs><marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L8 4L0 8" fill="${c.line}"/></marker></defs><rect width="${w}" height="${h}" rx="8" fill="${c.bg}"/><g font-family="Noto Sans JP,Meiryo,sans-serif">${t(w/2,28,title,narrow?14:18,600)}${b}</g></svg>\n`;
 fs.writeFileSync(`${output}/${key}-${form}-${theme}.svg`,svg);
}
console.log('Generated 11 purpose-specific vector concepts in wide/narrow and Light/Dark.');
