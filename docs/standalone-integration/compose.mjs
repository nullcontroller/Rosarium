// Review-only editorial assembly. Read original sections from the fixed Git base,
// interleave them by explanatory purpose, and retain exact mathematical evidence.
import fs from 'node:fs';import path from 'node:path';import {execFileSync} from 'node:child_process';import {createRequire} from 'node:module';import {pathToFileURL} from 'node:url';
const require=createRequire(path.resolve('package.json'));const YAML=require('yaml');
const {unified}=await import(pathToFileURL(require.resolve('unified')));const {default:parse}=await import(pathToFileURL(require.resolve('remark-parse')));const {default:math}=await import(pathToFileURL(require.resolve('remark-math')));const parser=unified().use(parse).use(math);
const base='64f711c2e9e1f402f71c0cf78436900f61185887';
const proposals=JSON.parse(fs.readFileSync('docs/standalone-integration/proposals.json'));
const inventory=JSON.parse(fs.readFileSync('docs/standalone-integration/source-evidence.json'));
const originals=new Map();const sections=new Map();const ledger=[];
for(const g of proposals)for(const id of g.sourceIds){const raw=execFileSync('git',['show',base+':src/content/'+id+'.md'],{encoding:'utf8'}).replaceAll('\r\n','\n');const fm=raw.match(/^---\n([\s\S]*?)\n---\n/);const body=raw.slice(fm[0].length),ast=parser.parse(body);const headings=ast.children.filter(n=>n.type==='heading'&&n.depth>=2);const list=[{n:-1,title:'導入',body:body.slice(0,headings[0]?.position.start.offset??body.length),heading:null}];headings.forEach((h,i)=>list.push({n:i,title:body.slice(h.position.start.offset,h.position.end.offset).replace(/^#+\s*/,''),body:body.slice(h.position.start.offset,headings[i+1]?.position.start.offset??body.length),heading:h}));originals.set(id,{data:YAML.parse(fm[1]),fm:fm[1],body,raw});sections.set(id,list);}
const arrangements={
 P1:[['作る前に、何を選ぶのか','A:-1,0,4,5'],['価値と総コストを同じ範囲で比較する','B:-1,0,1'],['標準環境と追加開発の差を確かめる','B:4;A:6'],['人の判断と維持責任を費用に含める','B:3;A:1,7'],['移行と廃止の選択肢を残す','A:2,3,8;B:2']],
 D1:[['目的と委任範囲を決める','A:0,1,2'],['役割を担える人を育てる','B:-1,0,1,2'],['業務の中で判断能力を確かめる','B:3,4'],['例外対応と日常の運用をつなぐ','A:3,4,5'],['運用と教材を更新し、継続を判断する','B:5;A:6']],
 S1:[['情報の役割から設計を始める','A:-1,0;B:-1,0,1,2,3,4,5'],['六つの責務へ具体化する','A:1,2,3,4,5,6,7,8,9,10,11,12,13,14'],['QAの情報を実行時の入力へ組み立てる','B:6,7,8,9;A:15'],['情報の競合とシステム側の境界を扱う','A:16,17;B:10'],['出力契約と評価で設計を確かめる','A:18,19,20']],
 S2:[['何を確認して採用するかを定める','A:-1,0,1,2,3;B:0,1'],['期待する動作と評価データを定義する','A:4,5,6,7;B:2,3,4,5,6,7,8,9,10,11;A:8'],['回答・拒否・検索・根拠を分けて測る','A:9,10,11,12,13,14,15'],['自動採点を、人の採否判断と接続する','A:16;B:13'],['同じ条件で新旧を比較し、失敗を次の評価へ戻す','B:12,14;A:17,18,19']],
 S3:[['運用の品質を観測できるようにする','B:0,1,2,4,5,6,7,8'],['構成の版と観測結果を結び付ける','A:1,2;B:3'],['SLO・ドリフト・変更を再評価の契機にする','B:9,10,11,12;A:4,5,6'],['影響範囲を決め、新旧を比較する','A:3,7,8'],['公開の条件と段階を決める','A:9,10'],['運用監視から復旧と改善へつなぐ','A:11,12,13,14,15,16,17,18'],['判断を記録し、前提と限界を確認する','A:19,20,21,22,23,24']],
 M1:[['系列の情報を、重みを付けて集める','A:0,1,2,3,4'],['計算量と保存・転送の負担を分ける','A:5;B:0,1'],['同じ加重平均を、途中行列を保存せず求める','B:2,3'],['計算方式と近似の保証を比較する','B:4'],['入力処理と逐次生成で費用を区別する','B:5,6;A:6']],
 M2:[['生成される系列を、条件付き確率で表す','A:0,1,2,3,4'],['知識・検索・指示を生成条件へつなぐ','A:6,7,8'],['logitから生成分布を求める','B:-1,0,1'],['分布の広がりと文章の分岐を追う','B:2,3'],['Temperatureと候補の切詰めを区別する','B:6,7,8,9'],['正確性・再現性・外部制御の境界を押さえる','B:4,5;A:9,11,12'],['用途に合わせ、条件を固定して評価する','B:10,11,12;A:10']],
};
const intros={
P1:'業務上の要求が生じたとき、何を新しく作り、何を既存の仕組みで満たすか。判断の対象は初期開発だけでなく、利用・確認・保守・技術更新・最後の廃止までです。本稿では、IT投資の選択肢を整理したうえで、AIの標準環境と追加開発の比較を具体例として考えます。',
D1:'AIを業務へ定着させるには、対象と役割を決めるだけでなく、その役割を担う人が根拠を確認し、例外を扱える状態が必要です。導入時の試行、利用者と確認者の教育、運用評価を一つの流れとして設計します。',
S1:'業務プロンプトの設計では、指示・継続的な知識・今回取得した根拠を区別し、それらを入力、判断基準、例、出力契約へ組み立てます。本稿では、情報の役割を先に整理し、QAの例を通して、実行時の組立てと検証へ接続します。',
S2:'評価したい品質を決めても、その条件を表すデータがなければ比較できません。一方、質問を集めるだけでは、何を合格とするかは定まりません。本稿ではQAを具体例に、採否条件、評価データ、工程別指標、新旧比較を一続きの評価として設計します。',
S3:'AIシステムの運用では、変化に気付くことと、その変化へ対応できることが必要です。処理と構成の記録から品質を観測し、再評価、段階公開、復旧へつなぎます。本稿は、観測する証拠と、変更を採否する条件を一つの運用サイクルとして扱います。',
M1:'Attentionは、系列の各位置をどの割合で参照するかを求め、値を集約する計算です。その式を追うことで、長い入力で何が増えるか、同じ結果をどのような実行方式で求められるかを説明できます。情報の集約から、計算量・保存量・メモリ転送の違いまでを順に考えます。',
M2:'自己回帰型言語モデルでは、与えられた情報と生成済みの系列を条件に、次トークンの分布を求めます。本稿ではその確率モデルを起点に、知識や検索による条件付け、Temperatureや候補の切詰め、正確性と再現性の評価をつなぎます。',
};
const summaries={
 P1:'IT投資を、初期開発だけでなく利用・保守・技術更新・廃止までの総コストで判断する。既存機能や標準AI環境との比較から、作る・使う・作らないを選ぶ条件を整理する。',
 D1:'AIの業務定着を、役割分担、判断能力の育成、例外対応、継続評価の一連の運用として設計する。',
 S1:'指示・知識・根拠の役割を整理し、タスク、入力、判断基準、出力契約へ具体化する。QAの例から実行時の組立てと検証の境界を説明する。',
 S2:'QAを例に、期待する動作から評価データと指標を定義する。工程別の測定、標本の不確実性、新旧比較と回帰検証を採否判断へ接続する。',
 S3:'処理の追跡と構成の版管理から、SLO、再評価、段階公開、復旧をつなぐ。モデルだけでなくシステム全体の変更を判断する条件を整理する。',
 M1:'QKVによる情報の集約から、密なAttentionの計算量、オンライン集計、メモリ転送を導く。入力処理と逐次生成、理論上の費用と実測速度を区別する。',
 M2:'自己回帰の連鎖律からTemperatureと候補切詰めまで、生成分布が変わる仕組みを説明する。入力条件、RAG、外部制御、正確性・再現性の評価を区別する。',
};
const closings={P1:'投資の採否は、作れるかだけでなく、目的に対して価値と維持責任を引き受けられるかで判断します。既存機能や標準のAI環境で満たせる部分を確かめ、追加開発の便益と負担を比較し、変更・移行・終了の選択肢を残します。私は、レガシーの変更と終わらせ方を考える経験から、新しく作る時点でも、その後を誰が担うかを問い続けたいと考えています。',D1:'定着のための教育は操作の練習で終わらず、対象を選び、根拠を確認し、保留や差し戻しを判断する練習へつながります。運用で起きた誤りを教育と設計へ戻し、価値と負担に照らして継続・変更・終了を選ぶことまでを、業務への定着として扱います。',S1:'情報の三つの役割は、プロンプトの六つの責務と一対一の分類ではありません。何を指示し、何を前提とし、何を今回の根拠として取得したかを明らかにしたうえで、入力と出力契約へ具体化します。生成条件の整理と、権限・承認・検証の制御を接続することが、業務で採用できる成果物への条件です。',S2:'入力と期待する経路を定義し、母集団を意識してデータを作り、回答・拒否・移管を工程別に測ります。評価対象の版と条件を固定して新旧を比較し、失敗を回帰データへ戻すことで、単発の成功から継続的な採否判断へ進めます。',S3:'観測は、状態を知るだけでなく、どの構成で何が起きたかを説明するために行います。記録した証拠を再評価、公開条件、復旧へ接続し、事故や変化を次の判断へ戻します。正常な稼働と業務品質を別に確かめ、責任者と代替手段を含めて使い続けられる範囲を判断します。',M1:'密なAttentionの式と、その実装が保存・転送する途中結果は分けて考えます。オンライン集計やブロック化は、同じ加重平均を求めながら中間保存を減らせますが、密な計算の演算回数まで線形にするものではありません。入力処理と逐次生成、理論的な費用と実環境の速度を区別して評価します。',M2:'生成条件を変えることは、候補や系列の選ばれやすさを変えることです。Temperatureはその分布を調整しますが、根拠の正しさや再現性を単独で保証しません。条件と数理的な作用を区別し、他条件を固定した複数回の評価と、システム側の検証・実行制御へ接続します。'};
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
for(const g of proposals){const consumed=new Set(),aliases=[],sourceBlocks=[];const sources=g.sourceIds;const originalHeadings=new Map();
 for(const id of sources){const r=inventory.find(r=>r.id===id);originalHeadings.set(id,[...r.rendered.headings]);}
 function emit(letter,n){const id=sources[letter==='A'?0:1],unit=sections.get(id).find(x=>x.n===n);if(!unit)throw Error(g.key+' missing '+letter+n);const key=letter+':'+n;if(consumed.has(key))throw Error('duplicate '+key);consumed.add(key);const moved=id!==g.targetId,prefix=moved?'former-'+id.split('/').at(-1)+'--':'';let text=unit.body.trim();let headingId='';if(unit.heading){const match=originalHeadings.get(id).find(h=>h.text.replace(/\s/g,'')===unit.title.replace(/[`*_]/g,'').replace(/\s/g,''));if(!match)throw Error('missing rendered heading '+id+' '+unit.title);headingId=prefix+match.id;text=text.replace(/^[^\n]*(?:\n|$)/,'');text='<h3 id="'+escape(headingId)+'">'+escape(unit.title.replace(/^\d+\.\s*/,''))+'</h3>\n\n'+text;}
 // Imported metadata is not the reader-facing introduction.
 text=text.replace(/^(?:>\s*)?(?:種別|適用対象|対象工程)[：:].*\n?/gm,'').replace(/^#用語/gm,'用語').replace(/前章では、QAチャットのKnowledge、回答制約、評価、運用を整理しました。\s*ここからは、それらをAIへどのように渡すかを扱います。/g,'').replaceAll('N12では','この後の効率化の説明では');
 if(moved){text=text.replace(/\bid=(['"])([^'"]+)\1/g,(m,q,v)=>v===headingId?m:'id='+q+prefix+v+q);text=text.replace(/href=(['"])#([^'"]+)\1/g,(m,q,v)=>'href='+q+'#'+prefix+v+q);}
 // Internal cross-references between the two drafts now resolve in this article.
 for(const sid of sources){const movedLink=sid!==g.targetId;const root='/'+sid+'/';text=text.replaceAll(root+'#','#'+(movedLink?'former-'+sid.split('/').at(-1)+'--':'')).replaceAll(']('+root+')','](#'+(movedLink?'former-'+sid.split('/').at(-1):'統合記事の入口')+')');}
 ledger.push({group:g.key,sourceId:id,section:n,heading:unit.title,action:'説明目的に合わせて再配置',targetId:g.targetId,targetAnchor:headingId});sourceBlocks.push({id,unit});return text;}
 let body=intros[g.key]+'\n\n<a id="統合記事の入口"></a>\n\n';
 const other=sources[1],otherRoot='former-'+other.split('/').at(-1);let rootPlaced=false;
 for(const [title,spec]of arrangements[g.key]){body+='## '+title+'\n\n';if(g.key==='M2'&&title==='logitから生成分布を求める')body+='<a id="temperatureは分布の形を変える"></a>\n\nここからは、他の条件を固定した一時点の候補 $i$ の確率 $P(y_t=i)$ を $p_i(T)$ と書き、Temperature $T>0$ による変化を調べます。\n\n';for(const entry of spec.split(';')){const [letter,ns]=entry.split(':');for(const n of ns.split(',').map(Number)){if(letter==='B'&&!rootPlaced){body+='<a id="'+otherRoot+'"></a>\n\n';rootPlaced=true;}body+=emit(letter,n)+'\n\n';}}}
 // Gather sources once and replace repeated conclusions, never mathematical content.
 let sourcesText='';for(const [i,id]of sources.entries()){const letter=i?'B':'A';for(const unit of sections.get(id)){if(consumed.has(letter+':'+unit.n))continue;if(/参考資料|一次資料/.test(unit.title)){sourcesText+=emit(letter,unit.n)+'\n\n';continue;}if(g.key==='M2'&&letter==='A'&&unit.n===5){consumed.add(letter+':'+unit.n);ledger.push({group:g.key,sourceId:id,section:5,heading:unit.title,action:'重複するTemperature要約を詳細導出へ統合。式は同じsoftmaxをp_i(T)と表記し正値条件を明示。',targetId:g.targetId});continue;}if(/^まとめ$|^結論$|^最適化するのは|^ソフトウェアは作った後/.test(unit.title)&&!unit.body.includes('$$')){consumed.add(letter+':'+unit.n);const old=originalHeadings.get(id).find(h=>h.text===unit.title);if(old)aliases.push((i?'former-'+id.split('/').at(-1)+'--':'')+old.id);ledger.push({group:g.key,sourceId:id,section:unit.n,heading:unit.title,action:'重複する結論を一つの結論へ再構成',targetId:g.targetId});continue;}if(!unit.body.replace(/(?:種別|適用対象|対象工程)[：:].*/g,'').trim()){consumed.add(letter+':'+unit.n);continue;}
 if(unit.n===-1&&g.key==='D1'&&letter==='A'){consumed.add(letter+':'+unit.n);ledger.push({group:g.key,sourceId:id,section:-1,action:'共通導入に再構成'});continue;}
 // Unused introductions are integrated as background only when they carry text.
 if(unit.n===-1){body=body.replace(intros[g.key]+'\n\n',intros[g.key]+'\n\n'+emit(letter,-1)+'\n\n');continue;}throw Error('unallocated substantive section '+g.key+' '+letter+unit.n+' '+unit.title);}}
 body+='## 統合記事のまとめ\n\n'+aliases.map(a=>'<a id="'+escape(a)+'"></a>').join('\n')+'\n\n'+closings[g.key]+'\n\n';if(sourcesText)body+='## 出典と導出の参照先\n\n'+sourcesText;
 // Keep source expressions local, but disambiguate sequence length from temperature.
 if(g.key==='M2'){body=body.replaceAll('y_T','y_L').replaceAll('t=1}^{T}','t=1}^{L}');body=body.replace('出力するトークン列を','系列長を $L$ とし、出力するトークン列を');}
 let fm=originals.get(g.targetId).fm;const title=g.title,summary=summaries[g.key];fm=fm.replace(/^title:.*$/m,'title: '+JSON.stringify(title)).replace(/^summary:.*$/m,'summary: '+JSON.stringify(summary)).replace(/^last_updated:.*$/m,'last_updated: "2026-12-04"');
 let inCode=false;body=body.split('\n').filter(line=>{if(/^```|^~~~/.test(line))inCode=!inCode;return inCode||!/^---\s*$/.test(line);}).join('\n');
 fs.writeFileSync('src/content/'+g.targetId+'.md','---\n'+fm+'\n---\n\n'+body.trim()+'\n');
}
fs.writeFileSync('docs/standalone-integration/section-ledger.json',JSON.stringify(ledger,null,2)+'\n');
console.log('Composed seven review manuscripts; source sections classified: '+ledger.length);
