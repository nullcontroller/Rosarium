import fs from 'node:fs';
const steps=[['生成',10,'#753959','#ffffff'],['内容確認',20,'#8d435e','#ffffff'],['修正',20,'#b99758','#120e16'],['説明準備',20,'#516b61','#ffffff'],['差し戻し',30,'#555674','#ffffff']];
fs.mkdirSync('public/assets/essay-visuals',{recursive:true});
for(const theme of ['light','dark'])for(const narrow of [false,true]){
 const width=narrow?280:660,height=narrow?356:258,plot=narrow?240:460,left=narrow?20:150;
 const bg=theme==='dark'?'#2d2330':'#fffaf5',ink=theme==='dark'?'#f7eff3':'#44313e',line=theme==='dark'?'#d6bdcb':'#725064';
 const text=(x,y,t,size=16,anchor='start',fill=ink)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${fill}">${t}</text>`;
 let svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title desc"><title id="title">同じ完成条件で比べる工程時間</title><desc id="desc">説明用の仮例。従来60分。AI生成10分、内容確認20分、修正20分、説明準備20分、差し戻し30分で合計100分。並行作業と待ち時間なし。</desc><rect width="${width}" height="${height}" rx="8" fill="${bg}"/><g font-family="Noto Sans JP,Meiryo,sans-serif">`;
 svg+=text(20,27,'工程時間の比較',18);
 svg+=text(narrow?20:20,narrow?58:65,'従来方式')+text(narrow?260:640,narrow?58:65,'60分',16,'end');
 svg+=`<rect data-minutes="60" x="${left}" y="${narrow?70:45}" width="${plot*.6}" height="26" rx="3" fill="#7c7c84" stroke="${line}"/>`;
 svg+=text(20,narrow?126:125,'AI導入後')+text(narrow?260:640,narrow?126:125,'100分',16,'end');
 let offset=0;
 for(const[label,minutes,color,numberColor]of steps){const x=left+plot*offset/100,w=plot*minutes/100,y=narrow?138:105;svg+=`<rect data-step="${label}" data-minutes="${minutes}" x="${x}" y="${y}" width="${w}" height="26" fill="${color}" stroke="${line}" stroke-width="1"/>`+text(x+w/2,y+18,String(minutes),14,'middle',numberColor);offset+=minutes;}
 svg+=text(left,narrow?187:153,'0',14)+text(left+plot,narrow?187:153,'100分',14,'end');
 steps.forEach(([label,minutes,color],i)=>{const x=narrow?20:20+(i%3)*212,y=narrow?220+i*25:192+Math.floor(i/3)*29;svg+=`<rect x="${x}" y="${y-11}" width="12" height="12" fill="${color}" stroke="${line}"/>`+text(x+20,y,`${label} ${minutes}分`,14);});
 svg+='</g></svg>\n';fs.writeFileSync(`public/assets/essay-visuals/completion-time-${narrow?'narrow':'wide'}-${theme}.svg`,svg);
}
console.log('Created wide/narrow and Light/Dark chart from original 60/100-minute hypothetical example.');
