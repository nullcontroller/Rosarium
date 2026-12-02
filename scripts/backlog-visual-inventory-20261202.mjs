import fs from 'node:fs';
import path from 'node:path';
import {load} from 'cheerio';
import YAML from 'yaml';
const xml=load(fs.readFileSync('dist/sitemap.xml','utf8'),{xmlMode:true});
const routes=xml('loc').map((_,e)=>new URL(xml(e).text()).pathname).get();
const rows=[],excluded=[];
for(const route of routes){
 const manuscript=path.join('src/content',route.replace(/^\/|\/$/g,'')+'.md');
 if(fs.existsSync(manuscript)){const meta=YAML.parse(fs.readFileSync(manuscript,'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);if(meta.public===false||meta.status==='draft'||(meta.lifecycle&&meta.lifecycle!=='active')){excluded.push({route,lifecycle:meta.lifecycle,reason:'旧記事・退役・非公開は図解監査の対象外'});continue;}}
 const file=path.join('dist',route,'index.html');if(!fs.existsSync(file))throw new Error(`Missing public route ${route}`);
 const doc=load(fs.readFileSync(file,'utf8')),main=doc('main').first(),diagrams=[];
 const core=main.find('article[data-pagefind-body] .prose').first();const body=core.length?core:main;
 body.find('svg').each((_,e)=>{
  const svg=doc(e);if(svg.closest('.katex').length||svg.attr('aria-hidden')==='true')return;
  const box=(svg.attr('viewBox')??'').split(/[ ,]+/).map(Number);if(box.length!==4||box[2]<100||box[3]<100)return;
  diagrams.push({kind:'inline-svg',accessibleName:svg.find('title,desc').text().trim()||svg.attr('aria-label'),labels:svg.find('text').map((_,t)=>doc(t).text().trim()).get(),paths:svg.find('path,line,polyline').length,aspectRatio:box[2]/box[3]});
 });
 body.find('img[src]').each((_,e)=>{
  const image=doc(e),src=image.attr('src');if(!image.closest('figure,.diagram').length)return;
  const item={kind:'image',src,alt:image.attr('alt')??'',labels:[]};
  if(src.startsWith('/')&&src.endsWith('.svg')){
   const asset=path.join('dist',src);if(fs.existsSync(asset)){
    const svg=load(fs.readFileSync(asset,'utf8'),{xmlMode:true});
    item.labels=svg('text').map((_,t)=>svg(t).text().trim()).get();
    item.paths=svg('path,line,polyline').length;
    const box=(svg('svg').attr('viewBox')??'').split(/[ ,]+/).map(Number);if(box.length===4)item.aspectRatio=box[2]/box[3];
   }
  }
  diagrams.push(item);
 });
 const warnings=diagrams.flatMap((d,i)=>[
  ...(!d.accessibleName&&!d.alt?[`図${i+1}:代替情報の手動確認`]:[]),
  ...(d.aspectRatio>2.8?[`図${i+1}:横長・モバイル縮小時の可読性確認`]:[]),
  ...(d.paths>25?[`図${i+1}:接続線と図形の過密を手動確認`]:[]),
  ...(d.labels.some(s=>[...s].length>35)?[`図${i+1}:長いラベルの手動確認`]:[]),
 ]);
 const title=doc('h1').first().text().trim(),description=doc('meta[name=description]').attr('content')??'';
 const candidate=diagrams.length?'既存図の責務・本文対応を確認し、重複追加を避ける':route.startsWith('/reference')?'検索・描画性能を優先し、追加を保留':'中心命題を一図で説明できるか検討。図が不要なら文章を維持';
 rows.push({route,title,description,headings:body.find('h2,h3').map((_,e)=>doc(e).text().trim()).get(),diagrams,warnings,assessment:warnings.length?'構造上の確認候補あり（不合格の断定ではない）':'自動構造検査で指摘なし（意味・実表示の合格ではない）',plan:candidate,priority:diagrams.length?'P2':'要意味評価',semanticReview:route.startsWith('/cases/')?'本文を今回確認。図内ラベルとの追加照合対象':'本文と図の全手動照合は未完了'});
}
fs.writeFileSync('docs/audits/backlog-20261202/public-visual-inventory.json',JSON.stringify({measuredAt:new Date().toISOString(),scope:'Production-build sitemap routes; variants/images count separately, not unique conceptual figures',routes:rows.length,excluded,rows},null,2));
fs.writeFileSync('docs/audits/backlog-20261202/case-diagram-text.json',JSON.stringify(rows.filter(r=>r.route.startsWith('/cases/')).map(r=>({route:r.route,title:r.title,diagrams:r.diagrams})),null,2));
console.log({routes:rows.length,withDiagrams:rows.filter(r=>r.diagrams.length).length,structuralReviewCandidates:rows.filter(r=>r.warnings.length).length});
