import fs from 'node:fs';
import path from 'node:path';
import {gzipSync,gunzipSync} from 'node:zlib';
import {load} from 'cheerio';
import {referenceCategoryLabel,referenceCategoryCounts} from '../src/lib/reference-categories.mjs';
const out='docs/audits/backlog-20261202';
function readIndex(root){const f=fs.readdirSync(root+'/_astro').find(n=>/^reference-search.*\.json\.gz$/.test(n));const bytes=fs.readFileSync(root+'/_astro/'+f);return {...JSON.parse(gunzipSync(bytes)),file:f,compressed:bytes.length,decoded:gunzipSync(bytes).length};}
const current=readIndex('dist'),baseline=readIndex('../nfr-baseline-20261202/dist');
const source=JSON.parse(fs.readFileSync(out+'/source-inventory.json')).articles.filter(x=>!x.id.startsWith('reference/'));
const corpus=source.map(x=>({...x,body:fs.readFileSync(x.file,'utf8').replace(/^---[\s\S]*?\n---/,'')}));
const diagrams=JSON.parse(fs.readFileSync(out+'/case-diagram-text.json'));
for(const c of corpus){const d=diagrams.find(d=>d.route===`/${c.id}/`);c.body+='\n'+(d?.diagrams??[]).flatMap(d=>d.labels??[]).join('\n');}
const normal=t=>t.normalize('NFKC').toLowerCase().replace(/[\s・]/g,'');
const titleRoot=t=>normal(t.split(/[（(]/)[0]);
const baselineTitles=new Set(baseline.items.map(x=>x.documentId+':'+titleRoot(x.title)));
const decisions=current.items.map(item=>{
 const isDraft=!baselineTitles.has(item.documentId+':'+titleRoot(item.title));
 const aliases=[...new Set([item.title.split(/[（(]/)[0],...item.names])].filter(n=>!/[<>\\{}]/.test(n)&&n.length>=2);
 const evidence=corpus.filter(c=>aliases.some(n=>{
  if(/^[A-Za-z0-9 .+/#-]+$/.test(n)){const escaped=n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return new RegExp(`(?<![A-Za-z0-9])${escaped}(?![A-Za-z0-9])`,'i').test(c.body);}
  return n.length>=3&&normal(c.body).includes(normal(n));
 })).map(c=>c.id);
 let decision='維持案',reason=`${referenceCategoryLabel(item.category)}の基礎・専門概念として維持。未出現だけを削除根拠にしない`,manualReview='定義本文を収録価値の観点で確認。一次資料による全数正誤検証とは別';
 if(item.documentId!=='reference/glossary'||/class="katex|<math/.test(item.html)){reason='数式・数学記号・評価指標・状態、成立条件と制約を保護する';manualReview='削除対象外。数式検証は既存検査と別途精査を区別';}
 if(evidence.length)reason='公開原稿または事例図中の使用証跡あり。理解に必要な独立定義として維持';
 if(item.documentId==='reference/glossary'&&/^[^（()]+／[^（()]+$/.test(item.title)){decision='統合候補';reason='対比説明は有用だが、各概念の独立定義が別にある場合は回答へ統合可能。対比・条件・旧アンカーを移管し、片方の定義も無い場合は独立維持';manualReview='内容を確認した比較FAQ。個々の対応先の最終承認は未了';}
 if(item.title.startsWith('計算量（')||item.title.startsWith('計算複雑性（')){decision='統合候補';reason='計算量項目が同じ概念への参照を含む。資源量と理論分野の意味を区分した一つの回答への集約を検討。別概念として残す案も比較する';manualReview='両定義の本文を確認';}
 if(item.title.startsWith('説明責任（')){decision='統合候補';reason='基本用語集と状態モデルで定義が重なる。説明・是正の責任と判断根拠の説明を一回答に保全し、別名・旧アンカーと状態モデルの参照を維持する案';manualReview='両定義と補足の本文を確認';}
 if(item.title==='入力（Input）'){decision='維持・補強候補';reason='AI/業務設計で必要。ただし現定義は今回の処理要求や観測値に狭い。一般的な入力と事例の用法を分ける補強を検討';manualReview='定義全文を確認。単なる一般語として削除しない';}

 if(item.title.startsWith('自己回帰（')||item.title.startsWith('自己回帰モデル（')){decision='統合候補';reason='生成方式とその方式のモデルの説明が重なる。系列の条件付き分布とモデルへの適用を同じ回答に残し、両名称・旧アンカーを維持する案';manualReview='両定義全文を確認';}
 if(item.title.startsWith('対象範囲（')||item.title.startsWith('対象外（')){decision='統合候補';reason='対象範囲の回答内で含む責務と含まない責務を対比して説明できる。対象外は同義語にせず、範囲の一面として検索と定義を維持する案';manualReview='両定義全文を確認';}
 const supplements=[
  ['知識（','説明が知識資産という語に依存している。組織で再利用する事実・規則・技能等の情報と、その保存資産の区別を補強する'],
  ['負荷分散（','MoEのExpert分散だけを説明している。一般の処理負荷の配分を定義し、既存のMoE用途・条件を用例として残す'],
  ['停止条件（','一般の反復終了条件と、再帰の基底ケース（Base Case）の適用範囲を区別する。短縮や概念削除で対応しない'],
  ['写像（','値域側という表現と、別項目の定義域/終域/像の規約を照合し、終域と実際の像を混同しない表記へ補強する'],
  ['正常系（','Happy Pathを正常系全般と厳密な同義語にするか確認する。代表的な成功経路と正常に完了する経路集合の差を保つ'],
  ['メモリダンプ（','クラッシュダンプは一種であり、単なる表記違いと扱わない。両名称から検索できる状態と包含関係を維持する'],
 ];
 for(const[prefix,why]of supplements)if(item.title.startsWith(prefix)){decision='維持・補強候補';reason=why;manualReview='定義全文を確認。原稿変更は未適用';}
 if(item.documentId==='reference/evaluation-metrics'&&item.title==='検索'){decision='維持・補強候補';reason='内容はRecall@k/Precision@kと成立条件。一般の検索の定義とは異なる。項目名と検索別名に指標名を明示する候補。式・未定義条件・規約は全て保全する';manualReview='式・算出条件・本文を確認';}
 return {key:item.key,title:item.title,document:item.documentId,url:item.url,anchorIds:item.anchorIds,category:item.category,categoryLabel:referenceCategoryLabel(item.category),names:item.names,stage:isDraft?'未公開追加案':'基準master収録',decision,reason,evidence,manualReview,applied:false};
});
const grouped=Object.fromEntries([...new Set(decisions.map(x=>x.decision))].map(k=>[k,decisions.filter(x=>x.decision===k).length]));
fs.writeFileSync(out+'/reference-content-decisions.json',JSON.stringify({measuredAt:new Date().toISOString(),scope:'全4資料の生成FAQ全件。全1446件の定義本文を収録価値の観点で通読し、分類・名称・使用証跡を照合。全数の原典による正誤・IPA/AICX完全対応検証とは別',counts:{baseline:baseline.items.length,proposed:current.items.length,afterCleanup:current.items.length,deleted:0,merged:0},decisions:grouped,categories:referenceCategoryCounts(current.items),items:decisions},null,2));
const candidateMd=['# 維持・統合・削除候補','',`基準master ${baseline.items.length}項目、追加を含む作業案 ${current.items.length}項目。整理の適用0件、削除0件。件数目標は設定しない。`,'','全件の理由・証跡・別名・元アンカーはreference-content-decisions.json参照。証跡の文字列一致は必要性の自動判定ではない。IPA/AICXは完全な項目対応を証明できず、関連基礎概念を維持して削除判断を保留する。','','|候補|判断|理由|','|---|---|---|',...decisions.filter(x=>x.decision!=='維持案').map(x=>`|${x.title}|${x.decision}|${x.reason}|`),'','削除候補は現時点で確定していない。製品固有語でも事例理解に必要なPython、Tailscale、CNG/DPAPI、Office、AI製品等は維持案。金融業務語・数式・主要基礎語は容量を理由に除外しない。','', '同名のMAC、QA、Consistency、Completenessは文脈が異なるため一語に潰さない。TailscaleとServe、APIとAPI契約、WIPとWIP制限も上位概念と運用条件に独立した参照価値がある。'];
fs.writeFileSync(out+'/reference-content-candidates.md',candidateMd.join('\n')+'\n');
const file='dist/reference/glossary/index.html',html=fs.readFileSync(file,'utf8'),doc=load(html),faqs=doc('.document .reference-faq-item');
const selected=faqs.length?faqs:doc('main article .reference-faq-item');
let question='',answer='',wrapper='',math='',visible='';selected.each((_,el)=>{const node=doc(el),q=node.find('.reference-faq-question'),a=node.find('.reference-faq-answer');question+=q.toString();answer+=a.toString();const clone=node.clone();clone.find('.reference-faq-question,.reference-faq-answer').remove();wrapper+=clone.toString();visible+=a.text();});doc('.katex').each((_,e)=>{math+=doc(e).toString();});
const fragments={fullHtml:html,faqAll:selected.toString(),questionMarkup:question,answerHtml:answer,wrapperSerialization:wrapper,mathMarkup:math,answerVisibleText:visible};
const parts=Object.fromEntries(Object.entries(fragments).map(([k,t])=>[k,{rawBytes:Buffer.byteLength(t),gzipBytes:gzipSync(t).length}]));
const sameAnswers=current.items.filter(x=>x.documentId==='reference/glossary').reduce((n,x)=>n+Buffer.byteLength(x.html),0);
const rawIndex=JSON.stringify(current.items.filter(x=>x.documentId==='reference/glossary'));
const capacity={measuredAt:new Date().toISOString(),status:'通常ビルドの既存128KiB gzip上限に不合格。基準・定義・用語は変更して回避しない',baseline:{htmlBytes:fs.statSync('../nfr-baseline-20261202/dist/reference/glossary/index.html').size,gzipBytes:gzipSync(fs.readFileSync('../nfr-baseline-20261202/dist/reference/glossary/index.html')).length},candidate:{...parts.fullHtml,limitRaw:768*1024,limitGzip:128*1024,overGzip:gzipSync(html).length-128*1024,faqCount:selected.length,staticDom:doc('*').length,mathCount:doc('.katex').length,inlineSearchData:html.includes('"items":[')},parts,index:{compressed:current.compressed,decoded:current.decoded,faqAnswerHtmlBytes:sameAnswers,glossaryItemJsonBytes:Buffer.byteLength(rawIndex)},method:'Cheerioシリアライズによる部分容量・gzip(default)。部分は包含/重複し、個別gzipの和は全体gzipにならない。answerVisibleTextは数式代替文字も含む。'};
fs.writeFileSync(out+'/reference-capacity-analysis.json',JSON.stringify(capacity,null,2));
console.log({items:current.items.length,grouped,capacity});
