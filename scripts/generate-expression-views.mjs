import fs from'node:fs';
const css=fs.readFileSync('src/styles/global.css','utf8'),file='src/data/editorial-native-diagrams.json',native=JSON.parse(fs.readFileSync(file,'utf8'));
const views=[['directory-names','ディレクトリ名から役割の仮説を立てる',['src/','api/','service/','repository/','config/']],['authorship-comparison','作成者の違い',['人間が書いた文章','AIが書いた文章']],['review-comparison','確認と確定の違い',['理解・検証・レビューを経て確定された文章','誰も十分に確認していない文章']]];
const variants=[];
for(const[key,title,items]of views)for(const kind of['wide','narrow'])for(const theme of['light','dark']){
 const W=kind==='wide'?640:320,H=key==='directory-names'?(kind==='wide'?146:256):(kind==='wide'?158:224),block=css.match(theme==='dark'?/:root\[data-theme="dark"\]\s*\{([\s\S]*?)\n\}/:/:root\s*\{([\s\S]*?)\n\}/)[1],color=k=>block.match(new RegExp('--'+k+':\\s*([^;]+);'))[1].trim(),c={bg:color('surface'),ink:color('ink'),line:color('accent'),soft:color('soft')};let bits=[];
 const text=(x,y,lines,size=14)=>bits.push(`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${c.ink}">${lines.map((s,i)=>`<tspan x="${x}" dy="${i?20:0}">${s}</tspan>`).join('')}</text>`);
 text(W/2,24,[title],15);
 if(key==='directory-names'){
  items.forEach((item,i)=>{const columns=kind==='wide'?5:2,x=12+(i%columns)*(kind==='wide'?125:154),y=48+Math.floor(i/columns)*64,w=kind==='wide'?116:142;bits.push(`<path d="M${x} ${y+8}v42h${w}V${y+8}h-${w-34}l-6 -8h-28v8Z" fill="${c.soft}" stroke="${c.line}" stroke-width="1.2"/>`);text(x+w/2,y+34,[item],14);});text(W/2,H-10,['構成例：名称だけで実装の責務を確定しない'],12);
 }else{
  const labels=key==='review-comparison'?[['理解・検証・レビューを経て','確定された文章'],['誰も十分に確認していない文章']]:items.map(s=>[s]);
  labels.forEach((lines,i)=>{const x=kind==='wide'?(i?348:12):12,y=kind==='wide'?52:44+i*92,w=kind==='wide'?280:296;bits.push(`<rect x="${x}" y="${y}" width="${w}" height="64" rx="5" fill="${i?c.bg:c.soft}" stroke="${c.line}" stroke-width="1.2"${i?' stroke-dasharray="4 3"':''}/>`);text(x+w/2,y+(lines.length>1?26:36),lines,14);});text(W/2,kind==='wide'?90:128,['対'],14);
 }
 const src=`/diagrams/expression/${key}-${kind}-${theme}.svg`;fs.mkdirSync('public/diagrams/expression',{recursive:true});fs.writeFileSync('public'+src,`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc"><title id="title">${title}</title><desc id="desc">${key==='directory-names'?'説明用のディレクトリ名の例。包含関係や実装済みの責務を示すものではない。':items.join('と')+'を比較する。'}</desc><style>text{font-family:"Noto Sans JP","Yu Gothic",sans-serif}</style><rect width="100%" height="100%" fill="${c.bg}"/>${bits.join('')}</svg>\n`);variants.push({key,kind,theme,src,width:W,height:H,title});
}
for(const[key]of views){const e=(k,t)=>variants.find(v=>v.key===key&&v.kind===k&&v.theme===t),w=e('wide','light'),n=e('narrow','light');native[w.src]={src:n.src,width:n.width,height:n.height,wideSrc:w.src,wideWidth:w.width,wideHeight:w.height,darkWideSrc:e('wide','dark').src,darkSrc:e('narrow','dark').src};}
fs.writeFileSync(file,JSON.stringify(native,null,2)+'\n');fs.writeFileSync('migration/expression-visuals.json',JSON.stringify({variants},null,2)+'\n');
