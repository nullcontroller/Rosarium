import fs from 'node:fs';import {load} from 'cheerio';import path from 'node:path';import YAML from 'yaml';
const d='docs/ai-design-essays-r2-20261209',before=JSON.parse(fs.readFileSync(d+'/inventory-before.json'));const specialized={
'essays/rethink-work-before-ai':['C','存続正本。ECRSの固有知識・図を維持し、新第一論考の証拠・権限・影響評価を再構成して統合。旧公開ID/URLを優先。'],
'essays/retire-work-before-ai':['C','未公開第一初稿を既存正本へ統合。初稿はdraftのまま保全しレビュー一覧から除外。新稿URLはレビュー内だけHTTP200互換案内。'],
'essays/software-feature-retirement':['A','機能単位の非表示/廃止、互換性、保存、回帰と実例を扱う。業務の存在理由やレガシー全体の戦略とは異なる。R04で事実区分を補強。'],
'essays/ai-technical-debt-and-maintenance':['A','導入前の採用範囲でなく、存在する負債の元本/利息/返済を扱う。架空のA/B工数モデルで返済・保留・廃止の判断を具体化。'],
'essays/human-ai-collaborative-review':['B','独立した原稿を維持し、生成文の信頼や一般HITLの詳細は既存記事へ委ねる。根拠/基準/経路/権限を独立させた協働レビューに限定。'],
'essays/it-strategy-and-not-building':['A','個人資産管理の確認済み経験を起点に、内製/既製品/作らないと保守可能な採用範囲を判断。新第三の返済優先順位とは問いと実例が異なる。原文維持。'],
'essays/legacy-change-and-retirement':['A','レガシーの与件変更対応と役割移管、終了までの期間を扱う著者の考察。新第二の機能単位の廃止工程とは粒度・経験が異なる。'],
'evaluation-hitl/code-evaluation-acceptance':['A','コードの受入条件・確率モデル・評価指標・検証可能単位を扱う技術正本。新第四のレビュー構造の論考へ数式・手順を複製しない。'],
'evaluation-hitl/responsibility-and-hitl':['A','実行時の状態/権限/責任、FAR/FRR、期待損失、停止と回復まで扱う。制作時の協働レビューは新第四で説明。固有モデルを保全。'],
'evaluation-hitl/qa-evaluation':['A','QA/RAGの根拠取得・拒否・移管・回帰データ・母集団/不確実性を評価する。レビュー担当者の独立性だけでは代替できない。'],
'essays/trust-in-ai-generated-content':['A','読者が負担する確認費用と発信者による完成責任を論じる。新第四は受入の具体的な検証経路。著者の既存経験・論考を維持。'],
'software-engineering/code-maintenance-context':['A','AIが既存コードや暗黙仕様をどう利用できるかという保守支援方式・評価が中心。負債返済の投資選択とは責務が異なる。'],
'software-engineering/development-workflow':['A','要求・実装・テスト・公開を接続する工程設計の技術正本。新第四の誤前提と人間の実物評価を主題とする論考とは異なる。'],
'essays/ai-verification-cost-and-learning':['A','AIの学習・検証工数と技術進化による価値変化を扱う。新第三の既存負債の返済、新第四の独立性とは異なる。'],
'foundations/design-system-overview':['E','既にpublic:falseの旧管理文書。今回の公開記事統廃合の対象にはせず保全。恒久撤去は正本・参照関係の別判断が必要。'],
'foundations/wiki-overview':['E','既にpublic:falseの旧入口文書。公開コンテンツとして数えず保全。旧運用証跡の処遇は別案件で判断。']};
const detailed=new Set(Object.keys(specialized));const ledger=before.map(r=>{let decision='A',reason;const chosen=specialized[r.id];if(chosen){[decision,reason]=chosen;}else if(r.id.startsWith('essays/ai-investment-strategy'))reason='IT投資/業務改革/組織能力を三部で接続するBookの'+(r.headings[0]??'入口・参照')+'という責務。四論考は廃止判断/返済/レビューを必要範囲で深掘りし、Bookの通読構造を壊さない。';else if(r.lifecycle!=='active')reason='既に'+r.lifecycle+'である履歴/互換原稿を保全。現役の独立記事として再計上せず、今回さらに廃止・書換えしない。';else if(r.id.startsWith('cases/'))reason='本文は具体的な実務・仮想設計の'+(r.headings[0]??r.lead[0]?.slice(0,65)??'経験/一覧')+'を扱う。確認済み事実・工程・条件を説明する役割は一般論考では代替しない。';else if(r.id.startsWith('reference/'))reason='定義・数式・評価指標の独立参照と横断検索が役割。論考に同じ語が登場しても参照性を代替しない。';else reason='本文の主題は「'+(r.headings.slice(0,2).join('／')||r.lead[0]?.slice(0,75)||r.title)+'」。四論考の廃止の根拠/機能撤去/負債返済/協働レビューとは説明対象・適用条件が異なり、用語の共通性だけでは統合しない。';return {...r,decision,reason,action:decision==='C'?'レビュー内の統合候補':decision==='B'?'新稿の責務を限定し参照で接続':decision==='E'?'既存非公開文書を保全し恒久処遇を保留':'現状維持',assessmentDepth:detailed.has(r.id)||r.id.startsWith('essays/ai-investment-strategy')?'重点比較（対応表・原文を再レビュー資料に収録）':'全本文抽出から主題・構造・事例/参照役割を照合。重点群と同じ粒度の逐語編集を行ったという主張ではない。',formalRetirement:false};});
fs.writeFileSync(d+'/decision-ledger.json',JSON.stringify(ledger,null,2));
const first='D:/99.CodexData/.codex/worktrees/rosarium-ai-design-essays-20261208/Rosarium/dist-review';const $=load(fs.readFileSync(first+'/essays/retire-work-before-ai/index.html','utf8'));const fragments=Object.fromEntries($('main h2[id],main h3[id],main span[id]').toArray().map(e=>{const id=$(e).attr('id');return[id,'/essays/rethink-work-before-ai/#'+id]}));const migration={sourceId:'essays/retire-work-before-ai',targetId:'essays/rethink-work-before-ai',scope:'レビュー専用。未公開初稿URLの案内。本番登録・301は未実装。',compatibility:{from:'/essays/retire-work-before-ai/',to:'/essays/rethink-work-before-ai/',bookmarkTo:'/essays/rethink-work-before-ai/',disposition:'未公開初稿を既存記事へ統合するレビュー候補',fragments}};fs.writeFileSync(d+'/migration.json',JSON.stringify(migration,null,2));
console.log({total:ledger.length,decisions:ledger.reduce((n,r)=>(n[r.decision]=(n[r.decision]??0)+1,n),{}),incomingDraftAnchors:Object.keys(fragments).length});
