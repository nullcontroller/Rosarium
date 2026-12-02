import fs from 'node:fs';
const root='docs/audits/overnight-20261202',inv=JSON.parse(fs.readFileSync(root+'/visual-baseline-inventory.json'));
const runtime=JSON.parse(fs.readFileSync('../review-artifacts/overnight-20261202/visual-runtime/results.json'));
const recommendations={
 '/about/':['P1','体系図','既存UI候補の共通知識基盤/4専門領域/事例/キャリアの関係を再利用','Rosariumの目的直後。本文重複を整理する既存候補の承認を待つ'],
 '/cases/':['P1','構造図','実務と個人を対等に、仮想設計は実務から派生する関係','冒頭説明直後。既存共通カードUI案と一体で別承認'],
 '/ai/':['P2','体系図','現行5区分の見出しだけで領域の範囲を示す','冒頭。学習順や依存関係を新たに断定しない'],
 '/dx/':['P2','概念図','既存掲載区分の業務/組織/技術の関係を可視化する案','まずカテゴリ見出しと本文の意味を著者確認。新しい分類は追加しない'],
 '/career/':['P2','導線図','現在の専門性→根拠となる代表実績への対応を示す案','実務経験と将来志向を別枠にする。年月/数値/未確認経験を追加しない'],
 '/architecture/requirements-to-system-method/':['P2','フロー図','既存本文の要求→方式選定→検証を少数工程で整理する案','要求の説明後。比較評価を実施済みと誤認させない'],
 '/architecture/security-threat-modeling/':['P2','信頼境界図','既存本文で定義された保護対象/入力面/境界の対応を示す案','脅威の説明直後。新たな実システム構成として描かない'],
 '/architecture/observability-and-slo/':['P2','概念図','本文で定義する観測値・判断基準・対応の関係を示す案','指標の定義後。実測や運用SLAを新規に創作しない'],
 '/cases/customer-support-ai-dx/human-handoff/':['P2','責任分界図','既存の自己解決と有人対応の引継ぎ条件を示す案','既存本文の条件/範囲のみ。成果数値を増やさない'],
 '/cases/customer-support-ai-dx/poc-evaluation/':['P2','評価構造図','評価対象、指標、観測結果の対応を示す案','新しい棒グラフにしない。架空の結果・因果を追加しない'],
 '/cases/customer-support-ai-dx/poc-metadata-improvement/':['P2','比較図','第1回から変更した方式と確認範囲を対比する案','採用理由と結果を分離する。前章の図と重複する場合は一方を見送る'],
 '/evaluation-hitl/datasets-and-regression/':['P2','フロー図','評価データの分離と回帰評価の対応を示す案','説明済みのデータ区分のみ。新規品質基準は追加しない'],
};
const rows=inv.rows.map(r=>{const measurements=runtime.rows.filter(x=>x.route===r.route),flags=measurements.flatMap(m=>m.figures.filter(f=>f.metrics?.smallLabels?.length||f.metrics?.outsideLabels?.length).map(f=>({width:m.width,theme:m.theme,id:f.id,minFontPx:f.metrics.minFontPx,outside:f.metrics.outsideLabels?.length??0,small:f.metrics.smallLabels?.length??0,screenshot:f.screenshot})));const p=recommendations[r.route];let priority,decision,proposal,placement;
 if(flags.length){priority='P1';decision='既存図の狭幅/境界レビューを先行';proposal='文字の再配置・縦構成を優先。幾何判定だけで欠落と断定しない';placement='既存位置のまま改善案を作る。重複図を追加しない';}
 else if(p){[priority,decision,proposal,placement]=p;}
 else if(r.route.startsWith('/reference/')){priority='P3';decision='追加保留';proposal='FAQ検索性/性能優先。項目別の理解効果が具体化した場合だけ提案';placement='現状維持';}
 else if(r.figures.length){priority='P3';decision='重複追加保留';proposal='自動表示検査のみで意味の十分性は確定しない。各図の本文照合を継続';placement='現状維持';}
 else{priority='P3';decision='追加保留';proposal='図がないことを不足と判定しない。本文の中心命題と重複を編集確認してから候補化';placement='未決定';}
 return{route:r.route,title:r.title,source:r.source,sourceSha256:r.sourceSha256,existingVariants:r.figures.length,existingHeadings:r.headings,priority,decision,proposal,placement,flags,technicalReview:'主要候補は構造案まで。全図の意味/本文一致の人手照合は未完了',evidence:measurements.map(m=>({width:m.width,theme:m.theme,status:m.httpStatus,overflow:m.pageOverflow,error:m.error??null})),approved:false};});
fs.writeFileSync(root+'/visual-article-plan.json',JSON.stringify({base:inv.base,conditions:runtime.conditions,rows},null,2));
const table=['# 公開経路別の図解計画（承認前）','','図の数はテーマ別・レイアウト別の要素数。図なしは不足を意味しない。自動表示結果と編集判断を区別する。全図の技術的意味の人手照合は継続事項。','','|経路|図要素数|優先度|判断・改善方向|','|---|---:|---|---|',...rows.map(r=>`|${r.route}|${r.existingVariants}|${r.priority}|${r.decision}：${r.proposal.replaceAll('|','／')}|`)];fs.writeFileSync(root+'/VISUAL-ARTICLE-PLAN.md',table.join('\n')+'\n');
const summary={baseline:inv.base,routes:rows.length,measured:runtime.rows.length,errors:runtime.rows.filter(r=>r.error).map(r=>({route:r.route,width:r.width,theme:r.theme,error:r.error})),pageOverflows:runtime.rows.filter(r=>r.pageOverflow).map(r=>({route:r.route,width:r.width,theme:r.theme})),flaggedRoutes:rows.filter(r=>r.flags.length).length,flaggedFigureConditions:rows.reduce((n,r)=>n+r.flags.length,0),withFigures:inv.withFigures,variants:inv.figures,proposedThresholdNote:'12px is proposed design review threshold; not approved budget or general WCAG font minimum',priorities:Object.fromEntries(['P1','P2','P3'].map(p=>[p,rows.filter(r=>r.priority===p).length]))};fs.writeFileSync(root+'/visual-summary.json',JSON.stringify(summary,null,2));console.log(summary);
