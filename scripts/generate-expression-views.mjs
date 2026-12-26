import fs from'node:fs';
const css=fs.readFileSync('src/styles/global.css','utf8'),file='src/data/editorial-native-diagrams.json',native=JSON.parse(fs.readFileSync(file,'utf8'));
const views=[['directory-names','ディレクトリ名から役割の仮説を立てる',['src/','api/','service/','repository/','config/']],['authorship-comparison','作成者の違い',['人間が書いた文章','AIが書いた文章']],['review-comparison','確認と確定の違い',['理解・検証・レビューを経て確定された文章','誰も十分に確認していない文章']]];
views.push(['maintenance-scope','要件定義8人日・単体テスト評価まで内製',[]]);
const variants=[];
for(const[key,title,items]of views)for(const kind of['wide','narrow'])for(const theme of['light','dark']){
 const W=kind==='wide'?640:320,H=key==='maintenance-scope'?(kind==='wide'?462:600):key==='directory-names'?(kind==='wide'?146:256):(kind==='wide'?158:224),block=css.match(theme==='dark'?/@media \(prefers-color-scheme: dark\)\s*\{\s*:root\s*\{([\s\S]*?)\n\}/:/:root\s*\{([\s\S]*?)\n\}/)[1],color=k=>block.match(new RegExp('--'+k+':\\s*([^;]+);'))[1].trim(),c={bg:color('surface'),ink:color('ink'),line:color('accent'),soft:color('soft')};let bits=[];
 const text=(x,y,lines,size=14)=>bits.push(`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${c.ink}">${lines.map((s,i)=>`<tspan x="${x}" dy="${i?20:0}">${s}</tspan>`).join('')}</text>`);
 text(W/2,24,[title],15);
 if(key==='maintenance-scope'){
  const wide=kind==='wide',cards=[['GPT＋人間',['制約条件・要件・方針検討','人間が方針を承認']],['GitHub Copilot',['ソースコード調査','実装設計']],['Microsoft 365 Copilot',['Excel仕様書を作成']],['人間',['成果物のレビュー','仕様承認']],['GitHub Copilot',['実装コード生成','UTコード生成']],['人間',['単体テスト実施','結果の評価：完了']]];
  const positions=wide?[[16,69],[228,69],[440,69],[440,224],[228,224],[16,224]]:[[12,64],[170,64],[170,218],[12,218],[12,372],[170,372]],w=wide?184:138,h=114;
  bits.push(`<rect x="4" y="42" width="${W-8}" height="${wide?324:462}" rx="5" fill="none" stroke="${c.line}" stroke-width="1.3"/>`);text(W/2,61,['内製した範囲'],13);
  cards.forEach(([name,lines],i)=>{const[x,y]=positions[i];bits.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${c.soft}" stroke="${c.line}" stroke-width="1.3"/>`);text(x+w/2,y+23,!wide&&i===2?['3. Microsoft 365','Copilot']:[`${i+1}. ${name}`],wide?13:12);text(x+w/2,y+(!wide&&i===2?68:57),!wide&&i===0?['制約条件・要件検討','設計方針の検討','人間が方針を承認']:lines,wide?14:12);});
  const arrow=d=>{bits.push(`<path d="${d}" fill="none" stroke="${c.line}" stroke-width="1.3" marker-end="url(#scope-arrow)"/>`);};bits.push(`<defs><marker id="scope-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${c.line}"/></marker></defs>`);
  if(wide){arrow('M200 126H224');arrow('M412 126H436');arrow('M532 183V220');arrow('M440 281H416');arrow('M228 281H204');arrow('M108 338V379H320V390');}else{arrow('M150 121H166');arrow('M239 178V214');arrow('M170 275H154');arrow('M81 332V368');arrow('M150 429H166');arrow('M239 486V515H160V526');}
  const ey=wide?394:530;bits.push(`<rect x="${wide?120:12}" y="${ey}" width="${wide?400:296}" height="58" rx="5" fill="${c.bg}" stroke="${c.line}" stroke-width="1.3" stroke-dasharray="4 3"/>`);text(W/2,ey+24,['外部委託：評価工程のみ'],15);text(W/2,ey+46,['内製の単体テスト評価とは別の工程'],12);
 }else if(key==='directory-names'){
  items.forEach((item,i)=>{const columns=kind==='wide'?5:2,x=12+(i%columns)*(kind==='wide'?125:154),y=48+Math.floor(i/columns)*64,w=kind==='wide'?116:142;bits.push(`<path d="M${x} ${y+8}v42h${w}V${y+8}h-${w-34}l-6 -8h-28v8Z" fill="${c.soft}" stroke="${c.line}" stroke-width="1.2"/>`);text(x+w/2,y+34,[item],14);});text(W/2,H-10,['構成例：名称だけで実装の責務を確定しない'],12);
 }else{
  const labels=key==='review-comparison'?[['理解・検証・レビューを経て','確定された文章'],['誰も十分に確認していない文章']]:items.map(s=>[s]);
  labels.forEach((lines,i)=>{const x=kind==='wide'?(i?348:12):12,y=kind==='wide'?52:44+i*92,w=kind==='wide'?280:296;bits.push(`<rect x="${x}" y="${y}" width="${w}" height="64" rx="5" fill="${i?c.bg:c.soft}" stroke="${c.line}" stroke-width="1.2"${i?' stroke-dasharray="4 3"':''}/>`);text(x+w/2,y+(lines.length>1?26:36),lines,14);});text(W/2,kind==='wide'?90:128,['対'],14);
 }
 const src=`/diagrams/expression/${key}-${kind}-${theme}.svg`;fs.mkdirSync('public/diagrams/expression',{recursive:true});fs.writeFileSync('public'+src,`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc"><title id="title">${title}</title><desc id="desc">${key==='directory-names'?'説明用のディレクトリ名の例。包含関係や実装済みの責務を示すものではない。':items.join('と')+'を比較する。'}</desc><style>text{font-family:"Noto Sans JP","Yu Gothic",sans-serif}</style><rect width="100%" height="100%" fill="${c.bg}"/>${bits.join('')}</svg>\n`);variants.push({key,kind,theme,src,width:W,height:H,title});
}
for(const[key]of views){const e=(k,t)=>variants.find(v=>v.key===key&&v.kind===k&&v.theme===t),w=e('wide','light'),n=e('narrow','light');native[w.src]={src:n.src,width:n.width,height:n.height,wideSrc:w.src,wideWidth:w.width,wideHeight:w.height,darkWideSrc:e('wide','dark').src,darkSrc:e('narrow','dark').src};}
fs.writeFileSync(file,JSON.stringify(native,null,2)+'\n');fs.writeFileSync('migration/expression-visuals.json',JSON.stringify({variants},null,2)+'\n');
