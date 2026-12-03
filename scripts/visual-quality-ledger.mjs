import fs from'node:fs';import{load}from'cheerio';import{execFileSync}from'node:child_process';
const inv=JSON.parse(fs.readFileSync('docs/visual-quality/inventory.json'));const code=JSON.parse(fs.readFileSync('docs/visual-quality/code-block-classification.json'));const changed=new Set(execFileSync('git',['diff','--name-only'],{encoding:'utf8'}).trim().split('\n').map(f=>'/'+f.replace(/^public\//,'')));const palette=JSON.parse(fs.readFileSync('docs/visual-quality/flow-palette-audit.json'));const rows=[];
for(const v of inv.visuals){const $=load(v.baselineOuterHtml);let role=v.kind,decision='維持',reason='',manual=[];
 if(v.kind==='inline-svg'){role=v.baselineOuterHtml.includes('M6 3h12v18l-6-4-6 4Z')?'操作アイコン':'数式レンダリングの部品';reason=role==='操作アイコン'?'ブックマークの操作を示す既存アイコン。独立した解説図には数えず、機能回帰で確認する':'独立した解説図ではなく、親数式の一部として表示・保全を確認する';}
 if(v.kind==='code-block'){const c=code.find(r=>r.body===v.text.trimEnd());decision=c?.presentation?(c.presentation.kind==='flow'?'改修':'文章または表への変更'):'維持';reason=c?.classification??'レンダリング済みのコード・記述例。元の言語と本文を確認する';role=c?.presentation?'説明用の疑似図解・列挙':'コード・記述例';}
 if(v.kind==='image'){decision='不採用';reason=v.assets.some(a=>a.endsWith('.png'))?'本文に対応する定義のない数式風装飾と概念イラスト。本文の確率モデルを説明する図ではない':'英語の小さな説明が密集した装飾的な表紙。本文の役割説明と重複';}
 if(v.kind==='diagram'){
  const alt=$('img').first().attr('alt')??v.caption;reason='説明対象：'+(v.caption||alt||v.text.slice(0,180));manual=[{width:1440,theme:'light',stage:'baseline',status:'一次確認',scope:'全図の一覧画像を確認。固定ヘッダーの重なりや縮小で判別できない部分は最終画面で再確認する'},{width:320,theme:'light',stage:'baseline',status:'一次確認',scope:'全図の一覧画像を確認。長いHTML図と本文の細部は全体画面で再確認する'}];
  if(v.assets.some(a=>a.includes('/math-phase-one/conditioning-'))){decision='不採用';reason='四概念の列挙のみで本文を反復する。定義と数式は本文に残し、重複図と導入一文を統合する';}
  else if(v.assets.some(a=>changed.has(a)||palette.some(p=>p.asset===a))||v.classes.includes('case-diagram')){decision='改修';reason+='。配色、狭幅の文字組み、又は既存縦配置への切替を精査・改善';}
 }
 rows.push({id:v.id,route:v.route,kind:role,assets:v.assets,caption:v.caption,explanation:v.precedingHeading,decision,reason,baselineManualObservations:manual,finalManualInspection:'未完了：各条件の完成ページと個別証跡を照合してから確定する',technicalConsistency:'原稿・数式・参照先の保全検査と既存検証に照合。追加の技術的主張は行わない'});
}
fs.writeFileSync('docs/visual-quality/individual-ledger.json',JSON.stringify({status:'進行中・最終合格ではない',baseline:inv.baseline,rows},null,2)+'\n');
fs.writeFileSync('docs/visual-quality/page-ledger.json',JSON.stringify(inv.pages.map(p=>({route:p.route,title:p.title,visualIds:p.visuals,renderingEvidence:'pages-r5/（実行中）',finalWholePageManualReview:'未完了',production:false})),null,2)+'\n');
console.log({ledgerRows:rows.length,explanatoryFigures:rows.filter(r=>r.kind==='diagram').length,icons:rows.filter(r=>r.kind==='操作アイコン').length,mathParts:rows.filter(r=>r.kind==='数式レンダリングの部品').length});
