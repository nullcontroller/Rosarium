/** A shared illustrative system model; emphasis changes, component identities and positions do not. */
import fs from 'node:fs';
import {wrapFlow} from '../src/lib/flow-layout.mjs';
const css=fs.readFileSync('src/styles/global.css','utf8'),nativeFile='src/data/editorial-native-diagrams.json',native=JSON.parse(fs.readFileSync(nativeFile,'utf8'));
const defs=[
 ['black-box','既存システムの分析前の状態','使用中のコードと廃止機能のコードが混在し、構成要素の役割、呼出し関係、現行仕様を十分に把握できていなかった状態。'],
 ['before-after','システム分析によって整理した情報','分析前に把握しにくかった構成要素の役割と呼出し関係を、構造分析とユースケース分析によって仕様情報へ整理した変化。'],
 ['top-down','システム全体から構成要素を分析する','システム全体と主要な構成要素を把握し、クラス、ファイル、関数へ段階的に分析を進める。'],
 ['classes','クラスとファイルの役割を分析する','対象の構成要素について、クラスとファイルの役割、依存関係を確認する。'],
 ['functions','関数と詳細処理を分析する','対象クラスの関数、呼出し条件、入力、処理結果を確認する。'],
 ['use-case','ユースケースに関係する処理を追跡する','構成要素を横断し、一つのユースケースに関係する呼出しと処理経路を確認する。'],
 ['two-views','構造分析とユースケース分析を統合する','構成要素の役割と、ユースケースごとの処理を照合し、現行仕様として整理する。'],
 ['boundary','システム境界と連携の責務を確認する','他システムとの情報の受渡しと、各構成要素が担当する処理の範囲を確認する。'],
 ['specification','分析結果をMarkdownの仕様文書へ整理する','構造、役割、呼出し、条件、処理結果を確認し、人間がコードと実動作を照合して仕様文書へまとめる。'],
 ['change-decision','明文化した仕様を調査と変更判断に利用する','QAチャットで既存方式と実装箇所を確認し、人間がセキュリティ要件、組織のルール、将来影響を踏まえて変更方針を決める。'],
];
const variants=[],esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
for(const theme of ['light','dark'])for(const kind of ['wide','narrow'])for(const[key,title,description]of defs){
 const narrow=kind==='narrow',W=narrow?320:640;let H=366,parts=[];
 const block=css.match(theme==='dark'?/:root\[data-theme="dark"\]\s*\{([\s\S]*?)\n\}/:/:root\s*\{([\s\S]*?)\n\}/)[1],color=k=>block.match(new RegExp('--'+k+':\\s*([^;]+);'))[1].trim();
 const c={bg:color('surface'),ink:color('ink'),line:color('accent'),soft:color('soft'),muted:color('muted')};
 const rect=(x,y,w,h,focus=false,dashed=false)=>parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${focus?c.soft:c.bg}" stroke="${c.line}" stroke-width="${focus?2:1}"${dashed?' stroke-dasharray="4 3"':''}/>`);
 const text=(x,y,t,w,size=14,focus=false,anchor='middle')=>{const lines=Array.isArray(t)?t:wrapFlow(t,Math.max(3,Math.floor(w/size)));parts.push(`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${focus?600:400}" fill="${focus?c.ink:c.muted}">${lines.map((s,i)=>`<tspan x="${x}" dy="${i?17:0}">${esc(s)}</tspan>`).join('')}</text>`);};
 const arrow=(d,label,x,y)=>{parts.push(`<path d="${d}" fill="none" stroke="${c.line}" stroke-width="1.4" marker-end="url(#arrow)"/>`);if(label)parts.push(`<text x="${x}" y="${y}" text-anchor="middle" font-size="14" fill="${c.ink}" class="edge-label">${esc(label)}</text>`);};
 const model=(ox,oy,w,mode,heading)=>{
  const compW=(w-52)/2,classW=(compW-24)/2;const unknown=mode==='unknown',route=['use-case','two-views','known'].includes(mode);
  text(ox+w/2,oy+24,heading,w-24,16,true);
  rect(ox+12,oy+36,w-24,246,['top-down','boundary'].includes(mode));text(ox+24,oy+55,'Windows業務アプリ',w-48,14,true,'start');
  const centers=[];
  for(let i=0;i<2;i++){
   const x=ox+20+i*(compW+12),focus=['top-down','boundary'].includes(mode)||i===0&&!unknown;rect(x,oy+76,compW,194,focus,unknown);text(x+compW/2,oy+95,'構成要素'+(i?'B':'A'),compW-12,14,focus);
   for(let j=0;j<2;j++){
    const cx=x+8+j*(classW+8),id=(i?'B':'A')+(j+1),selected=!unknown&&(mode==='known'||route||i===0&&j===0&&['classes','functions','specification'].includes(mode));
    rect(cx,oy+128,classW,132,selected,unknown);text(cx+classW/2,oy+144,['クラス'+id],classW-4,12,selected);text(cx+classW/2,oy+168,unknown?'役割？':({A1:'入力',A2:'表示',B1:'判定',B2:'結果'})[id],classW-8,14,selected);centers.push({id,x:cx+classW/2});
    for(let k=0;k<2;k++){const yy=oy+178+k*40,f=!unknown&&i===0&&j===0&&mode==='functions';rect(cx+4,yy,classW-8,24,f);text(cx+classW/2,yy+17,'関数'+(k?'b':'a'),classW-12,14,f);}
   }
  }
  if(route){const[a,,b,d]=centers;arrow(`M${a.x} ${oy+128}V${oy+121}H${b.x}V${oy+128}`,'呼出し',ox+w/2,oy+113);arrow(`M${b.x} ${oy+128}V${oy+121}H${d.x}V${oy+128}`,null);}
  const docFocus=['known','specification','change-decision','two-views'].includes(mode),docW=w-164;
  rect(ox+12,oy+314,docW,40,docFocus);text(ox+12+docW/2,oy+330,unknown?['既存仕様書','内部処理は不足']:['仕様文書','役割・条件・処理'],docW-12,14,docFocus);
  rect(ox+w-140,oy+314,128,40,mode==='boundary');text(ox+w-76,oy+338,'他システム',112,14,mode==='boundary');
  if(docFocus)arrow(`M${ox+w/2} ${oy+282}V${oy+300}H${ox+12+docW/2}V${oy+314}`,'整理',ox+12+docW/2,oy+305);
  if(mode==='boundary'){arrow(`M${ox+w-76} ${oy+282}V${oy+310}`,'情報の受渡し',ox+w-86,oy+304);}
 };
 if(key==='before-after'){
  H=narrow?744:366;
  if(narrow){model(0,0,320,'unknown','分析前：役割・処理が未整理');model(0,378,320,'known','分析後：役割・処理を明文化');}
  else{model(0,0,320,'unknown','分析前');model(320,0,320,'known','分析後');}
 }else{
  const shortTitle={ 'black-box':'分析前のシステム','top-down':'構造分析：全体と構成要素','classes':'構造分析：クラス・ファイル','functions':'構造分析：関数・詳細処理','use-case':'ユースケース分析','two-views':'構造分析とユースケース分析','boundary':'システム連携の分析','specification':'現行仕様の明文化','change-decision':'仕様情報の活用' }[key];model(0,0,W,key==='black-box'?'unknown':key,shortTitle);
  if(key==='change-decision'){H=426;rect(12,382,W-24,32,true);text(W/2,404,'人間が根拠を確認し、変更方針を判断する',W-40,14,true);arrow(`M${12+(W-164)/2} 354V366H${W/2}V378`,null);}
 }
 const src=`/diagrams/legacy-analysis/${key}-${kind}-${theme}.svg`;const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc"><title id="title">${esc(title)}</title><desc id="desc">説明用の模式図。${esc(description)}構成要素の名称、個数、入力・表示等の役割名は分析方法を説明する例。</desc><defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${c.line}"/></marker></defs><style>text{font-family:"Noto Sans JP","Yu Gothic",sans-serif}.edge-label{paint-order:stroke;stroke:${c.bg};stroke-width:4;stroke-linejoin:round}</style><rect width="100%" height="100%" fill="${c.bg}"/>${parts.join('')}</svg>\n`;
 fs.mkdirSync('public/diagrams/legacy-analysis',{recursive:true});fs.writeFileSync('public'+src,svg);variants.push({key,title,description,theme,kind,src,width:W,height:H});
}
for(const[key]of defs){const e=(k,t)=>variants.find(v=>v.key===key&&v.kind===k&&v.theme===t),n=e('narrow','light'),w=e('wide','light');native[w.src]={src:n.src,width:n.width,height:n.height,wideSrc:w.src,wideWidth:w.width,wideHeight:w.height,darkWideSrc:e('wide','dark').src,darkSrc:e('narrow','dark').src};}
fs.writeFileSync(nativeFile,JSON.stringify(native,null,2)+'\n');fs.writeFileSync('migration/legacy-analysis-visuals.json',JSON.stringify({purpose:'One shared illustrative model, with chapter-specific focus and fixed component positions.',variants},null,2)+'\n');console.log('Generated '+variants.length+' common-model variants.');
