/** Source-analysis artifacts: the code stays the same; its structure and behaviour are documented. */
import fs from'node:fs';
const css=fs.readFileSync('src/styles/global.css','utf8'),nativeFile='src/data/editorial-native-diagrams.json',native=JSON.parse(fs.readFileSync(nativeFile,'utf8'));
const definitions=[['black-box','分析前：情報がソースコードに分散している'],['before-after','同じソースコードの分析結果を文書へ整理する'],['top-down','プロジェクト全体の構成を把握する'],['classes','フォルダ・ファイルの役割を明らかにする'],['functions','ソースコードの内容と役割を分析する'],['use-case','ユースケースごとの処理内容を明らかにする'],['two-views','構造とユースケースを照合する'],['boundary','プロジェクト構成と連携先との関係を確認する'],['specification','分析結果をMarkdown形式の仕様文書へ整理する'],['change-decision','整理した仕様情報を調査と変更判断に利用する']];
const stages=[{id:'project',name:'プロジェクト',task:'全体構成を把握',kind:'folder'},{id:'files',name:'フォルダ・ファイル',task:'配置と役割を整理',kind:'files'},{id:'source',name:'ソースコード',task:'内容と役割を分析',kind:'code'},{id:'usecase',name:'ユースケース',task:'機能ごとに処理を追う',kind:'trace'},{id:'markdown',name:'仕様文書',task:'分析結果を文書化',kind:'markdown'}];
const variants=[],esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
for(const theme of['light','dark'])for(const kind of['wide','narrow'])for(const[key,title]of definitions){const narrow=kind==='narrow',W=narrow?320:640;let H=narrow?524:252,bits=[];
 const block=css.match(theme==='dark'?/@media \(prefers-color-scheme: dark\)\s*\{\s*:root\s*\{([\s\S]*?)\n\}/:/:root\s*\{([\s\S]*?)\n\}/)[1],color=k=>block.match(new RegExp('--'+k+':\\s*([^;]+);'))[1].trim(),c={bg:color('surface'),ink:color('ink'),line:color('accent'),soft:color('soft'),muted:color('muted')};
 const text=(x,y,lines,size=14,bold=false,anchor='middle')=>bits.push(`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${bold?600:400}" fill="${bold?c.ink:c.muted}">${(Array.isArray(lines)?lines:[lines]).map((s,i)=>`<tspan x="${x}" dy="${i?19:0}">${esc(s)}</tspan>`).join('')}</text>`);
 const path=(d,arrow=false,dashed=false)=>bits.push(`<path d="${d}" fill="none" stroke="${c.line}" stroke-width="1.3"${arrow?' marker-end="url(#arrow)"':''}${dashed?' stroke-dasharray="4 3"':''}/>`);
 const icon=(x,y,type,focus=false,identity='')=>{bits.push(`<g${identity?` data-code-identity="${identity}"`:''} stroke="${c.line}" stroke-width="${focus?1.5:1}" fill="${focus?c.soft:c.bg}">`);
 if(type==='folder')bits.push(`<path d="M${x} ${y+10}V${y+2}h25l8 8h35v42h-68Z"/><path d="M${x+8} ${y+23}h50m-50 10h40m-40 10h46" fill="none"/>`);
 else if(type==='files'){for(const[dx,dy]of[[0,0],[18,7],[36,14]])bits.push(`<path d="M${x+dx} ${y+dy}h24l9 9v39h-33Z"/><path d="M${x+dx+6} ${y+dy+20}h20m-20 8h16m-16 8h20" fill="none"/>`);}
 else if(type==='trace'){bits.push(`<circle cx="${x+5}" cy="${y+7}" r="5"/><path d="M${x+5} ${y+12}v20m-7 -10h14" fill="none"/>`);for(const dx of[23,51])bits.push(`<path d="M${x+dx} ${y+17}h20v32h-20Z"/><path d="M${x+dx+4} ${y+27}h12m-12 7h10" fill="none"/>`);bits.push(`<path d="M${x+12} ${y+22}h8m23 10h6" fill="none" marker-end="url(#arrow)"/>`);}
 else{bits.push(`<path d="M${x+5} ${y}h46l13 13v45h-59Z"/><path d="M${x+51} ${y}v13h13" fill="none"/>`);if(type==='markdown'){bits.push(`<path d="M${x+16} ${y+31}v-12l6 8 6 -8v12m6 -10h15m-33 20h37m-37 8h31" fill="none"/>`);}else bits.push(`<path d="M${x+23} ${y+18}l-8 8 8 8m22 -16 8 8 -8 8m-9 -18 -5 22m-16 7h38" fill="none"/>`);}
 bits.push('</g>');};
 const panel=(ox,oy,after=false)=>{text(ox+160,oy+27,after?'分析後':'分析前',16,true);icon(ox+24,oy+76,'files',false,'same-source');text(ox+62,oy+167,'同じソースコード',12,true);if(after){path(`M${ox+102} ${oy+117}H${ox+153}`,true);text(ox+127,oy+108,'整理',12);bits.push(`<g data-artifact="markdown"><path d="M${ox+165} ${oy+58}h118l15 15v126h-133Z" fill="${c.soft}" stroke="${c.line}" stroke-width="1.3"/></g>`);text(ox+230,oy+84,'Markdown',14,true);text(ox+230,oy+112,['プロジェクト構成','ソースの役割','機能ごとの処理'],12,true);text(ox+160,oy+236,'コードから仕様情報を抽出・文書化',13,true);}else{text(ox+220,oy+86,['全体構成','ソースの役割','機能ごとの処理'],14);path(`M${ox+105} ${oy+92}H${ox+136}M${ox+105} ${oy+113}H${ox+125}M${ox+105} ${oy+134}H${ox+139}`,false,true);text(ox+160,oy+214,['構成や役割、処理内容が','文書として十分に整理されていない'],13);} };
 if(key==='before-after'){H=narrow?544:272;if(narrow){panel(0,0);panel(0,272,true);}else{panel(0,0);panel(320,0,true);}}
 else if(key==='two-views'){
 H=narrow?552:372;
 const page=(x,y,w,h,lines)=>{bits.push(`<g data-artifact="markdown"><path d="M${x} ${y}h${w-12}l12 12v${h-12}h-${w}Z" fill="${c.soft}" stroke="${c.line}" stroke-width="1.3"/></g>`);text(x+w/2,y+25,'Markdown',12,true);text(x+w/2,y+49,lines,12,true);};
 if(!narrow){
 text(86,29,'既存C#プロジェクト',14,true);text(304,29,'二つの視点から分析',14,true);text(553,29,'Markdown仕様文書',14,true);
 bits.push('<g data-analysis-part="source-project">');icon(26,106,'folder',true,'same-source');icon(26,216,'files',false,'same-source-files');text(61,300,'C#ソースファイル',12,true);text(61,324,'.cs / .cs / .cs',12);bits.push('</g>');path('M60 162V204');
 bits.push('<g data-analysis-part="structural-analysis">');text(302,68,'構造分析',16,true);icon(220,88,'folder',true);icon(326,88,'files');path('M294 114H314',true);text(302,174,['全体から詳細へ','各ソースコードの役割を確認'],13,true);bits.push('</g>');
 bits.push('<g data-analysis-part="usecase-analysis">');text(302,241,'ユースケース分析',16,true);icon(262,259,'trace',true);text(302,338,'関連するソースを抽出して処理を確認',12,true);bits.push('</g>');
 path('M102 132H177V115H212',true);path('M106 247H178V285H246',true);
 path('M410 130H452V205');path('M410 286H452V205');bits.push(`<circle cx="452" cy="205" r="3" fill="${c.line}"/>`);path('M456 205H480',true);
 page(490,66,140,72,['プロジェクト構成']);page(490,168,140,72,['ソースコードの役割']);page(490,270,140,72,['ユースケースごとの','処理内容']);
 }else{
 text(160,25,'既存のソースコードを二つの視点から分析',14,true);
 bits.push('<g data-analysis-part="source-project">');icon(26,51,'folder',true,'same-source');icon(152,50,'files',false,'same-source-files');text(270,83,'C#',14,true);text(160,124,'既存C#プロジェクト',13,true);bits.push('</g>');path('M104 80H139');
 path('M160 134V146H80V158',true);path('M160 146H240V158',true);
 bits.push('<g data-analysis-part="structural-analysis">');text(80,184,'構造分析',16,true);icon(46,210,'files',true);text(80,296,['全体から詳細へ','各ソースの役割'],13,true);bits.push('</g>');
 bits.push('<g data-analysis-part="usecase-analysis">');text(240,184,'ユースケース分析',14,true);icon(207,210,'trace',true);text(240,296,['関連するソースを抽出','処理内容を確認'],12,true);bits.push('</g>');
 path('M80 330V351H160');path('M240 330V351H160');bits.push(`<circle cx="160" cy="351" r="3" fill="${c.line}"/>`);path('M160 355V373',true);text(160,398,'分析結果をMarkdown仕様文書へ整理',14,true);
 page(12,414,92,100,['プロジェクト','構成']);page(114,414,92,100,['ソースコード','の役割']);page(216,414,92,100,['ユースケース','ごとの処理']);text(160,540,'コードを分析し、仕様情報として文書化',12,true);
 }
 }
 else if(key==='black-box'){H=272;panel((W-320)/2,0);}
 else{
 const brief={'top-down':'プロジェクト全体の構成を把握','classes':'フォルダ・ファイルの役割','functions':'ソースコードの内容と役割','use-case':'ユースケースごとの処理を分析','boundary':'プロジェクトと連携先を確認','specification':'分析結果をMarkdown文書へ','change-decision':'仕様文書を調査と変更判断へ'};text(W/2,25,narrow?(brief[key]||title):title,narrow?14:16,true);const focus={ 'top-down':[0],classes:[1],functions:[2],'use-case':[3],'two-views':[0,1,2,3,4],boundary:[0],specification:[4],'change-decision':[4] }[key]||[];
 for(const[s,stage]of stages.entries()){const x=narrow?22:28+s*128,y=narrow?58+s*87:65;bits.push(`<g data-stage="${stage.id}" data-step="${s+1}" data-focus="${focus.includes(s)}">`);icon(x,y,stage.kind,focus.includes(s),s<3?'source-stage-'+s:'');if(narrow){text(112,y+19,(s+1)+'. '+stage.task,14,focus.includes(s),'start');text(112,y+42,stage.name,12,false,'start');}else{text(x+34,153,(s+1)+'. '+stage.name,12,focus.includes(s));const task=s===3?['機能ごとに','処理を追う']:s===4?['分析結果を','文書化']:[stage.task];text(x+34,177,task,14,focus.includes(s));}bits.push('</g>');if(s<4){if(narrow)path(`M${x+34} ${y+64}V${y+79}`,true);else path(`M${x+79} ${y+31}H${x+110}`,true);}}
 const note=key==='change-decision'?'整理した仕様を根拠に、人間が変更方針を判断する':key==='boundary'?'構成把握では、他システムとの関係も確認する':'既存のソースコードを分析し、仕様情報を文書に整理する';text(W/2,narrow?514:236,narrow?(key==='change-decision'?['人間が仕様を根拠に変更方針を判断する']:key==='boundary'?['他システムとの関係も構成情報として確認']:['ソースコードを分析し、仕様情報を文書化']):note,12,true);
 }
 const src=`/diagrams/legacy-analysis/${key}-${kind}-${theme}.svg`,description='ソースコードから仕様情報を抽出して文書化する分析工程の概念図。分析前後で対象のソースコードは同じ。';
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc"><title id="title">${esc(title)}</title><desc id="desc">${description}</desc><defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${c.line}"/></marker></defs><style>text{font-family:"Noto Sans JP","Yu Gothic",sans-serif}</style><rect width="100%" height="100%" fill="${c.bg}"/>${bits.join('')}</svg>\n`;fs.writeFileSync('public'+src,svg);variants.push({key,title,description,theme,kind,src,width:W,height:H});
}
for(const[key]of definitions){const v=(k,t)=>variants.find(v=>v.key===key&&v.kind===k&&v.theme===t),a=v('wide','light'),b=v('narrow','light');native[a.src]={src:b.src,width:b.width,height:b.height,wideSrc:a.src,wideWidth:a.width,wideHeight:a.height,darkWideSrc:v('wide','dark').src,darkSrc:v('narrow','dark').src};}
fs.writeFileSync(nativeFile,JSON.stringify(native,null,2)+'\n');fs.writeFileSync('migration/legacy-analysis-visuals.json',JSON.stringify({purpose:'Analyze the existing project from overall structure to code roles and use-case processing, then organize the results as Markdown documents. The implementation is unchanged.',variants},null,2)+'\n');console.log('Generated '+variants.length+' source-analysis artifact views.');
