from pathlib import Path
from html import escape as E
import json, re
out=Path('public/diagrams/editorial');out.mkdir(parents=True,exist_ok=True)
docs=Path('docs/it-investment-20261206')
figs={
'judgment':('実装支援と企業の判断','AIや外部専門家が選択肢と根拠の用意を支援し、企業が業務目的・制約と照合して採否を判断する。技術的な検証と専門家のレビューも必要。','候補1。支援と承認の関係を示し、AIの能力が企業の意思決定を代行するとの誤読を防ぐ。'),
'lifetime':('寿命と投資回収','技術的に動く期間と経済的に維持する期間は異なり得る。累積便益が累積総コストを上回る時点が経済的寿命より前か後かを比較する。実測値や予測値ではない概念図。','候補2・3を統合。寿命と便益・費用の交差を一続きに読む。数値尺度は置かない。'),
'handover':('成果物の受領と能力の蓄積','文書を受け取っただけでは次の変更を判断できるか未確認。共同で比較・評価し、社員が理由を説明して記録することが、次の判断を担う条件になる。能力形成や外部依存は契約と実践次第であり、必然ではない。','候補4・5を統合。納品経路と判断根拠を持ち越す経路の差を比較し、外注が必ず依存を生むとは描かない。'),
'capability':('現業知識から改革を判断する力へ','現業知識を基盤に、課題設定と業務設計、要求・要件、投資判断と成果評価を結び付ける。教育・実践・専門家レビューが全体を支える。自動的な成長や資格取得の段階を表すものではない。','候補6。現業知識と構想・評価能力の包含関係、学習を支える条件を示す。'),
'cycle':('判断根拠を次の改革へ戻す','課題設定、改革構想、実現、成果評価、判断根拠の記録を循環させ、記録と評価を次の課題設定へ戻す。実務では必要に応じて工程を往復する。','候補7。納品で終わらず、根拠の蓄積が次の改革に戻る関係を示す。'),
'boundary':('企業と外部専門家の責任境界','企業の業務目的・許容リスクと、FDEなど外部専門家の調査・設計・実装の専門性を持ち寄って比較・検証する。企業は権限に沿って採否・継続を決め、判断の根拠と変更手順を自社へ残す。実際の契約と役割に応じて定める。','候補8。参加と最終承認を区別し、知識移転先を示す。'),
'decision':('IT投資の判断経路','業務の必要性、既存手段やAI標準機能、独自開発の価値とTCO、保守能力と組織能力への寄与を順に確認し、既存利用、内製と外部支援の組合せ、見送りや条件整備を選ぶ。機械的な採点や一度きりの判定ではない。','候補9。検討を止める・戻す条件と選択肢を可視化する。')}
allmeta=[]
def make(kind,narrow,dark):
 c={'ink':'#deebe6' if dark else '#243439','accent':'#9bd0bb' if dark else '#145b4f','line':'#92aa9e' if dark else '#718b7e','fill':'#20332d' if dark else '#f1f6f2'}
 w=280 if narrow else 680
 hs={'judgment':(300,460),'lifetime':(490,740),'handover':(310,460),'capability':(330,430),'cycle':(290,450),'boundary':(410,560),'decision':(560,725)};h=hs[kind][int(narrow)]
 title,desc,_=figs[kind];a=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" style="background:{"#1c282c" if dark else "#f5f7f1"}" role="img" aria-labelledby="title desc"><title id="title">{E(title)}</title><desc id="desc">{E(desc)}</desc><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L6 3.5L0 7" fill="none" stroke="{c["line"]}" stroke-width="1.4"/></marker></defs><g font-family="Yu Gothic UI,Yu Gothic,system-ui,sans-serif">']
 def text(x,y,lines,size=17,bold=False,anchor='middle',accent=False):
  if isinstance(lines,str):lines=[lines]
  for i,t in enumerate(lines):a.append(f'<text x="{x}" y="{y+23*i}" text-anchor="{anchor}" font-size="{size}" fill="{c["accent"] if accent else c["ink"]}"'+(' font-weight="600"' if bold else '')+f'>{E(t)}</text>')
 def box(x,y,ww,hh,lines,dash=False,size=17):
  a.append(f'<rect x="{x}" y="{y}" width="{ww}" height="{hh}" rx="7" fill="{c["fill"]}" stroke="{c["line"]}" stroke-width="1.5"'+(' stroke-dasharray="5 4"' if dash else '')+'/>')
  if isinstance(lines,str):lines=[lines]
  text(x+ww/2,y+hh/2+6-11.5*(len(lines)-1),lines,size,True,accent=True)
 def line(d,arrow=True,dash=False,color=None):a.append(f'<path d="{d}" fill="none" stroke="{color or c["line"]}" stroke-width="1.6"'+(' marker-end="url(#arrow)"' if arrow else '')+(' stroke-dasharray="5 4"' if dash else '')+'/>')
 if kind=='judgment':
  if not narrow:
   text(130,25,'AI・外部専門家の支援',16,True);box(10,44,240,70,['実装・分析・文書化','候補と根拠を用意']);line('M250 79H313');box(320,44,350,70,['比較できる選択肢','技術的な検証・レビュー']);line('M495 114V162');text(130,187,'企業に残る判断',17,True);box(320,168,350,72,['業務目的・制約と照合','要求・投資・採否を決める']);text(495,280,'技術を理解し、選び直す',17,True,accent=True)
  else:
   text(140,25,'AI・外部専門家の支援',17,True);box(10,45,260,76,['実装・分析・文書化','候補と根拠を用意']);line('M140 121V155');box(10,162,260,76,['比較できる選択肢','技術的な検証・レビュー']);line('M140 238V258');text(140,280,'企業に残る判断',17,True);box(10,300,260,80,['業務目的・制約と照合','要求・投資・採否を決める']);text(140,422,['技術を理解し','選び直す'],17,True,accent=True)
 elif kind=='lifetime':
  text(w/2,24,'動く期間と、維持する価値のある期間',15 if narrow else 18,True)
  x=22 if narrow else 42;end=w-22
  text(x,57,'技術的寿命',15,anchor='start');line(f'M{x} 72H{end}',False)
  text(x,106,'経済的寿命',15,anchor='start');line(f'M{x} 121H{x+(end-x)*.70}',False)
  text(w-22,151,'時間 →',14,anchor='end')
  def graph(gx,gy,gw,gh,ok):
   text(gx+gw/2,gy,('寿命内で回収' if ok else '寿命内では未回収'),17,True)
   left=gx+15;top=gy+46;bottom=gy+gh-42;right=gx+gw-15;length=right-left;cut=left+length*.82
   text(left,gy+27,'累積便益・累積総コスト',13 if narrow else 14,anchor='start')
   line(f'M{left} {top-4}V{bottom}H{right}',False)
   # Normalized linear concept curves: no observed values or tick labels are published.
   cost=lambda t:.38+.24*t;benefit=lambda t:(1.05 if ok else .54)*t
   coords=lambda t,v:(left+t*length,bottom-v*(bottom-top))
   for fn,dash,col in [(cost,True,c['line']),(benefit,False,c['accent'])]:
    u,v=coords(0,fn(0));xx,yy=coords(.82,fn(.82));line(f'M{u} {v}L{xx} {yy}',False,dash,col)
   if ok: assert benefit(.82)>cost(.82)
   else:assert benefit(.82)<cost(.82)
   line(f'M{cut} {top}V{bottom}',False,True)
   text(cut,bottom+24,'経済的寿命',13)
   text(right,bottom+43,'時間 →',13,anchor='end')
  if narrow:graph(6,218,268,236,True);graph(6,478,268,236,False)
  else:graph(8,205,320,240,True);graph(352,205,320,240,False)
  # Shared legend: line style and words, never colour alone.
  ly=176;line(f'M20 {ly}H48',False,False,c['accent']);text(55,ly+5,'便益',14,anchor='start');line(f'M128 {ly}H156',False,True);text(163,ly+5,'総コスト',14,anchor='start')
 elif kind=='handover':
  if not narrow:
   text(157,25,'成果物を受領する',18,True);text(520,25,'判断に参加する',18,True)
   for x in [10,370]:box(x,50,300,56,'文書・システムを得る');line(f'M{x+150} 106V142')
   box(10,149,300,76,['次の変更を判断できるか','別途確認が必要'],True)
   box(370,149,300,76,['共同で比較・理由を説明','判断根拠を自社へ残す']);line('M520 225V250');text(520,278,'次の改革で検証・再利用',16,True)
  else:
   text(140,25,'成果物を受領する',18,True);box(10,44,260,50,'文書・システムを得る');line('M140 94V120');box(10,128,260,72,['次の変更を判断できるか','別途確認が必要'],True)
   text(140,258,'判断に参加する',18,True);box(10,279,260,64,['共同で比較し','選択の理由を説明する']);line('M140 343V373');box(10,381,260,64,['判断根拠を自社へ残す','次の改革で検証・再利用'])
 elif kind=='capability':
  cx=140 if narrow else 260
  levels=[(150,35,['投資判断・成果評価']),(210,114,['要求定義・要件定義']),(260,193,['課題設定・業務設計'])]
  for ww,y,ls in levels:box(cx-ww/2,y,ww,52,ls,size=16)
  for yy in [87,166]:line(f'M{cx} {yy+22}V{yy+5}')
  box(cx-130,272,260,45,'現業の知識・経験');line(f'M{cx} 268V251')
  if narrow:line('M14 354H266',False);text(140,383,['全体を支える','教育・実践・専門家レビュー'],15,True)
  else:
   line('M416 39H434V313H416',False);text(547,140,['全体を支える','教育','実践','専門家レビュー'],17,True)
 elif kind=='cycle':
  if not narrow:
   pts=[(10,35,'課題設定'),(235,35,'改革構想'),(460,35,'実現'),(460,205,'成果評価'),(120,205,'根拠を記録')]
   for x,y,t in pts:box(x,y,210 if x!=120 else 265,64,t)
   line('M220 67H228');line('M445 67H453');line('M565 99V198');line('M460 237H392');line('M120 237H60V105');text(273,155,'根拠を次の判断へ戻す',17,True)
  else:
   pts=[(10,20,'課題設定'),(150,20,'改革構想'),(150,192,'実現'),(150,365,'成果評価'),(10,365,'根拠を記録')]
   for x,y,t in pts:box(x,y,120,64,[t] if len(t)<6 else ['根拠を','記録'],size=16)
   line('M130 52H143');line('M210 84V185');line('M210 256V358');line('M150 397H137');line('M70 365V91');text(108,209,['次の','判断へ','戻す'],15,True)
 elif kind=='boundary':
  if not narrow:
   text(167,25,'企業内部：判断の主体',17,True);text(513,25,'外部：専門性の補完',17,True)
   box(10,43,314,78,['業務目的・要求','投資・許容リスク']);box(356,43,314,78,['FDE等：調査・設計','実装・評価支援'],True)
   line('M167 121V151H270V175');line('M513 121V151H410V175')
   box(160,182,360,58,'共同で比較・検証');line('M340 240V266');box(160,273,360,58,'企業が採否・継続を判断');line('M340 331V358');text(340,386,'判断根拠と変更手順を、自社へ残す',17,True)
  else:
   text(140,24,'企業内部：判断の主体',17,True);box(10,43,260,70,['業務目的・要求','投資・許容リスク']);text(140,151,'外部：専門性の補完',17,True);box(10,169,260,70,['FDE等：調査・設計','実装・評価支援'],True)
   line('M270 78H277V278H210V296');line('M140 239V296');box(10,303,260,55,'共同で比較・検証');line('M140 358V387');box(10,394,260,66,['企業が採否・継続を判断']);line('M140 460V489');text(140,516,['判断根拠と変更手順を','自社へ残す'],17,True)
 elif kind=='decision':
  labels=[['業務課題・必要性'],['既存手段・AI標準機能'],['独自開発の価値・TCO'],['保守能力・組織能力への寄与']]
  if not narrow:
   ys=[20,130,240,350]
   for i,(ls,y) in enumerate(zip(labels,ys)):
    box(198,y,284,60,ls,size=16)
    if i<3:line(f'M340 {y+60}V{y+103}')
   box(8,20,164,60,['不要なら','見送り・業務見直し'],True,size=14);line('M198 50H179')
   box(510,130,162,60,['満たせるなら','既存手段・既製品'],True,size=14);line('M482 160H503')
   box(8,240,164,60,['不足・不明なら','縮小・保留・再調査'],True,size=14);line('M198 270H179')
   text(340,443,'条件を整理して選ぶ',16);line('M340 410V420',False);line('M340 450V466');box(175,473,330,64,['内製・外部支援を組み合わせる','採用後も前提と成果を見直す'],size=16)
  else:
   notes=[['不要なら → 見送り・業務見直し'],['満たせるなら → 既存・既製品'],['不足・不明なら → 縮小・再調査'],['不足なら → 保留・条件を整備']]
   for i,(ls,nt) in enumerate(zip(labels,notes)):
    y=18+i*147;box(10,y,260,62,ls,size=16 if i<3 else 15);text(140,y+91,nt,14);line(f'M140 {y+106}V{y+139}')
   box(10,630,260,74,['内製・外部支援を組み合わせる','採用後も前提と成果を見直す'],size=15)
 a.append('</g></svg>');return ''.join(a),w,h

for kind,(title,alt,reason) in figs.items():
 assets=[]
 for n in [False,True]:
  for d in [False,True]:
   svg,w,h=make(kind,n,d);name=f'it-investment-{kind}-'+('narrow' if n else 'wide')+'-'+('dark' if d else 'light')+'.svg';(out/name).write_text(svg,encoding='utf-8');assets.append({'path':'/diagrams/editorial/'+name,'width':w,'height':h})
 allmeta.append({'id':kind,'title':title,'alt':alt,'reason':reason,'assets':assets})
article=Path('src/content/essays/ai-investment-and-organizational-judgment.md');s=article.read_text(encoding='utf-8').replace('\x0crac',r'\frac')
for f in allmeta:
 p=['<figure class="diagram diagram-static editorial-figure">']
 for narrow in [False,True]:
  p.append('  <div class="editorial-'+('narrow' if narrow else 'wide')+'">')
  for asset in f['assets']:
   if ('-narrow-' in asset['path'])!=narrow:continue
   theme='dark' if '-dark.' in asset['path'] else 'light'
   p.append(f'    <a class="diagram-{theme}" href="{asset["path"]}" aria-label="{E(f["title"],quote=True)}を拡大表示"><img class="diagram-{theme}" src="{asset["path"]}" alt="{E(f["alt"],quote=True)}" width="{asset["width"]}" height="{asset["height"]}" loading="lazy" decoding="async" /></a>')
  p.append('  </div>')
 p.append('</figure>');rendered='\n'.join(p)
 pattern=r'<figure\b[^>]*>(?:(?!</figure>).)*?/diagrams/editorial/it-investment-'+f['id']+r'-(?:(?!</figure>).)*?</figure>'
 s=re.sub(pattern,lambda _:rendered,s,flags=re.S)
 s=s.replace('[[figure:'+f['id']+']]', rendered)
article.write_text(s,encoding='utf-8');(docs/'figures.json').write_text(json.dumps(allmeta,ensure_ascii=False,indent=2),encoding='utf-8')
print('Seven diagrams / 28 responsive theme assets generated and integrated.')

