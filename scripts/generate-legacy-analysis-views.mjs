/** Static conceptual views, derived from the approved case text. No real topology or quantities are inferred. */
import fs from 'node:fs';
import {wrapFlow} from '../src/lib/flow-layout.mjs';
const css=fs.readFileSync('src/styles/global.css','utf8');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const definitions=[
 ['black-box','見える操作と、把握できていない内部','操作説明があっても、内部要素の役割、呼出し、現行仕様との対応が把握できない状況の模式図。'],
 ['before-after','分析前と、確認した範囲の変化','全体構造、役割、ユースケースと処理、仕様と変更判断の対応を分析前後で比較する模式図。全経路の解明を意味しない。'],
 ['top-down','全体から、詳細へ調べる','システム全体、主要構成要素、クラス・ファイル、関数・詳細処理という分析粒度の変化を入れ子で示す模式図。'],
 ['use-case','操作から、関連する処理だけを追う','システムの構成要素の中で、ある操作に関連する経路を強調した模式図。実際のクラスや接続を再現するものではない。'],
 ['two-views','同じシステムを、構造と動きで確認する','静的な役割・依存関係と、動的な順序・呼出し・分岐を関連付けて確認する模式図。'],
 ['specification','実装を、確認済みの仕様へ変える','GPT-4が説明と仮説を支援し、著者がコードと実動作を照合して仕様情報へ整理する責任分担の模式図。'],
 ['change-decision','整理した仕様を、変更判断へ戻す','構造、操作、処理、仕様情報を関連付けて変更箇所を調べ、人間が方針を判断する模式図。半日足らずは方針決定までの確認済み事実。'],
];
const nativeFile='src/data/editorial-native-diagrams.json',native=JSON.parse(fs.readFileSync(nativeFile,'utf8'));
const inventory=[];
for(const theme of ['light','dark']){
 const block=css.match(theme==='dark'?/:root\[data-theme="dark"\]\s*\{([\s\S]*?)\n\}/:/:root\s*\{([\s\S]*?)\n\}/)[1];
 const color=k=>block.match(new RegExp('--'+k+':\\s*([^;]+);'))[1].trim();
 const c={bg:color('surface'),ink:color('ink'),muted:color('muted'),line:color('accent'),soft:color('soft'),raised:color('elevated-surface')};
 for(const kind of ['wide','narrow'])for(const[key,title,description]of definitions){
  const narrow=kind==='narrow',W=narrow?320:640;let H=320,parts=[];
  const rect=(x,y,w,h,fill=c.raised,dashed=false)=>parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${fill}" stroke="${c.line}" stroke-width="1.3"${dashed?' stroke-dasharray="5 4"':''}/>`);
  const text=(x,y,value,w=280,size=16,fill=c.ink,anchor='middle')=>{const lines=Array.isArray(value)?value:wrapFlow(value,Math.max(3,Math.floor(w/size)));parts.push(`<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" text-anchor="${anchor}"${value==='呼出し'?' class="edge-label"':''}>${lines.map((line,i)=>`<tspan x="${x}" dy="${i?20:0}">${esc(line)}</tspan>`).join('')}</text>`);return lines.length;};
  const box=(x,y,w,h,label,fill=c.raised,dashed=false)=>{rect(x,y,w,h,fill,dashed);const lines=wrapFlow(label,Math.max(3,Math.floor((w-16)/16)));text(x+w/2,y+h/2-(lines.length-1)*10+6,lines,w-16);};
  const path=(d,dashed=false)=>parts.push(`<path d="${d}" fill="none" stroke="${c.line}" stroke-width="1.5" marker-end="url(#arrow)"${dashed?' stroke-dasharray="5 4"':''}/>`);
  if(key==='black-box'){
   H=narrow?340:280;const bx=narrow?12:202,bw=narrow?296:426;
   if(narrow){box(12,12,296,48,'見える操作：画面・ボタン・手順',c.soft);path('M160 61V87',true);}else{box(12,72,158,94,'見える操作\n画面・ボタン・手順',c.soft);path('M172 120H198',true);}
   const by=narrow?90:20;rect(bx,by,bw,164,c.bg,true);text(bx+bw/2,by+26,'内部で、何が分からないか',bw-16);
   const entries=['要素の役割','処理の呼出し','現行仕様との対応'];entries.forEach((v,i)=>text(bx+18,by+62+i*32,'？ '+v,bw-28,16,c.ink,'start'));
   text(W/2,narrow?286:221,['問い合わせに答えにくい','変更の影響範囲を判断しにくい'],W-24,16);
  }else if(key==='before-after'){
   H=narrow?386:242;const w=narrow?296:300;const panels=[['分析前',['全体の所在が見えない','役割や呼出しを追えない','変更判断の材料が不足']],['分析後：確認した範囲',['構造と役割を整理','ユースケースと処理を対応付け','仕様を判断材料へ利用']]];
   panels.forEach(([label,lines],i)=>{const x=narrow?12:12+i*316,y=narrow?12+i*182:12;rect(x,y,w,166,i?c.soft:c.raised,!i);text(x+w/2,y+28,label,w-20);lines.forEach((line,j)=>text(x+14,y+65+j*30,line,w-24,16,c.ink,'start'));});
   if(!narrow)text(W/2,214,'全経路の解明・不明点ゼロを意味しない',W-24,14,c.muted);
  }else if(key==='top-down'){
   H=310;const labels=['システム全体','主要な構成要素','クラス・ファイル','関数・詳細処理'];labels.forEach((label,i)=>{const inset=12+i*(narrow?16:42),y=12+i*65;rect(inset,y,W-2*inset,282-i*65,i%2?c.soft:c.raised);text(W/2,y+31,label,W-2*inset-16);});
  }else if(key==='use-case'){
   H=320;const left=narrow?12:18,w=narrow?132:176,gap=narrow?32:34;
   box(left,12,w,54,'ユースケース',c.soft);box(left+w+gap,12,w,54,'処理結果',c.soft);
   const by=105;rect(12,by,W-24,H-by-18,c.bg);text(W/2,by+25,'内部構造（模式）',W-32,14,c.muted);
   const a={x:28,y:by+48,w:narrow?110:172,h:72},b={x:narrow?182:424,y:by+48,w:narrow?110:172,h:72};
   box(a.x,a.y,a.w,a.h,'関連クラス',c.soft);box(b.x,b.y,b.w,b.h,'対象の関数',c.soft);path(`M${left+w/2} 67V${a.y-5}`);path(`M${a.x+a.w+2} ${a.y+36}H${b.x-5}`);path(`M${b.x+b.w/2} ${b.y-3}V82H${left+w+gap+w/2}V70`);
   text(W/2,by+92,'呼出し',narrow?58:150,14);
   box(28,by+146,W-56,48,'別の構成要素（強調した経路の対象外）',c.raised,true);
  }else if(key==='two-views'){
   H=narrow?382:268;const pw=narrow?296:300;
   for(let i=0;i<2;i++){const x=narrow?12:12+i*316,y=narrow?12+i*174:12;rect(x,y,pw,158,i?c.soft:c.raised);text(x+pw/2,y+28,i?'ユースケース分析':'構造分析',pw-16);if(!i){box(x+12,y+48,110,68,'クラス・ファイル');box(x+174,y+48,110,68,'役割・依存関係');path(`M${x+124} ${y+82}H${x+169}`);}else{text(x+pw/2,y+66,['操作 → 呼出し','条件分岐 → 結果'],pw-24,16);}}
   text(W/2,narrow?373:216,'同じ対象を照合して、仕様として整理する',W-24,14,c.muted);
  }else if(key==='specification'){
   H=narrow?340:284;const w=narrow?88:184,gap=narrow?16:24,xs=[12,12+w+gap,12+2*(w+gap)];
   ['ソースコード','分析・確認','現行仕様'].forEach((v,i)=>box(xs[i],20,w,80,v,i===1?c.soft:c.raised));for(let i=0;i<2;i++)path(`M${xs[i]+w+1} 60H${xs[i+1]-3}`);
   rect(12,130,W-24,narrow?190:136,c.bg);text(W/2,158,'GPT-4：説明・構造の仮説を生成',W-36,16);text(W/2,narrow?213:198,'著者：コードと実動作を照合',W-36,16);text(W/2,narrow?268:238,'確認した情報を、仕様へ整理',W-36,16);
   path(`M${W/2} 127V105`,true);
  }else if(key==='change-decision'){
   H=narrow?390:292;const w=narrow?132:180,ax=narrow?12:16,bx=narrow?176:440;
   box(ax,16,w,62,'構造と役割',c.raised);box(bx,16,w,62,'ユースケースと処理',c.raised);box((W-160)/2,112,160,66,'明文化した仕様',c.soft);path(`M${ax+w/2} 80V96H${W/2}V108`);path(`M${bx+w/2} 80V96H${W/2}V108`);
   box((W-240)/2,210,240,58,'人間による変更方針の判断',c.soft);path(`M${W/2} 180V206`);
   if(narrow)text(W/2,310,['確認済み：半日足らずで方針決定','期待：次の調査・判断へ再利用'],W-24,14);else{text(168,287,'確認済み：半日足らずで方針決定',300,14);text(487,287,'期待：後の調査へ再利用',285,14);}
  }
  const file=`/diagrams/legacy-analysis/${key}-${kind}-${theme}.svg`;
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc"><title id="title">${esc(title)}</title><desc id="desc">説明用の模式図。${esc(description)}</desc><defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${c.line}"/></marker></defs><style>text{font-family:"Noto Sans JP","Yu Gothic",sans-serif;font-weight:400}.edge-label{paint-order:stroke;stroke:${c.bg};stroke-width:5;stroke-linejoin:round}</style><rect width="100%" height="100%" fill="${c.bg}"/>${parts.join('')}</svg>\n`;
  fs.mkdirSync('public/diagrams/legacy-analysis',{recursive:true});fs.writeFileSync('public'+file,svg);inventory.push({key,title,description,theme,kind,src:file,width:W,height:H});
 }
}
for(const[key]of definitions){const entry=(kind,theme)=>inventory.find(e=>e.key===key&&e.kind===kind&&e.theme===theme);const a=entry('narrow','light'),b=entry('wide','light');native[b.src]={src:a.src,width:a.width,height:a.height,wideSrc:b.src,wideWidth:b.width,wideHeight:b.height,darkWideSrc:entry('wide','dark').src,darkSrc:entry('narrow','dark').src};}
fs.writeFileSync(nativeFile,JSON.stringify(native,null,2)+'\n');
fs.writeFileSync('migration/legacy-analysis-visuals.json',JSON.stringify({purpose:'Seven source-backed conceptual views. Schematics, not a reconstruction of real topology.',variants:inventory},null,2)+'\n');
console.log('Generated '+inventory.length+' compact variants of seven distinct conceptual views.');
