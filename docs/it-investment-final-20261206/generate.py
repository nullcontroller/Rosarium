from pathlib import Path
from html import escape as E
import json,re
# Reuse the six unchanged diagrams verbatim; the previous source is retained.
prior=Path('docs/it-investment-20261206/generate.py').read_text(encoding='utf-8');ns={};exec(compile(prior.split('for kind,(title,alt,reason) in figs.items():')[0],'<previous diagram definitions>','exec'),ns)
base=ns['figs'];root=Path('docs/it-investment-final-20261206');out=Path('public/diagrams/editorial')
new={
'internalization':('三つの内製化は異なる投資目的','実装能力を自社に持つこと、専門人材を社内に配置すること、判断能力を現業に定着させることを並列の目的として示す。成熟度の順位や必然的な発展段階ではない。','追加F。実装・専門家の配置と判断主体の配置が異なることを、並列の枝で示す。'),
'knowledge-boundaries':('企業の境界と業務知識の境界','一つの企業の中にも部門Aと部門Bの固有の目的・成果物・判断基準・制約がある。社内FDEは企業共通の知識を活用できる場合があるが、部門ごとの業務分析が必要になる。説明用モデル。','追加A。企業の包含境界と部門ごとの知識境界を分離し、専門家から各部門へ個別に分析する経路を示す。'),
'analysis':('IPOとHTAによる業務理解','IPOは依頼・条件を入力、確認・対応を処理、回答・記録を出力として整理する。HTAは依頼を処理する目標を内容確認・対応・結果記録の下位タスクに分け、1から2から3、不足時は1へ戻る実行計画を明示する。抽象的な説明用モデルで、両手法が常に必須という意味ではない。','追加C。情報の変換と目標・タスク・実行計画を異なる構造で描き、単なる作業一覧との区別を保つ。'),
'models':('三つの組織モデルと判断能力の蓄積先','社外FDE主体・社内FDE主体・現業主体と専門家補完の三つを比較する。分析・構想・要求へ誰が主体的に参加し、判断根拠が現業にも残るかを示す。全モデルで企業の権限に沿った承認が必要で、優劣や固定職種の分類ではない。','追加B。10観点の表を再掲せず、主体と判断根拠の残る場所に絞って比較する。'),
'local-optimum':('部門の作業削減と工程全体の評価','入力部門が確認を省き、後続部門で照会・補正が必要になる可能性を示す仮想例。前段の削減だけで評価せず、部門横断で工程全体の品質・確認・修正・待ちを評価する。実績や測定値ではない。','追加E。前工程の変更が後工程へ負担を移す可能性と、横断レビューの必要性を示す。'),
'boundary':('現業主体と横断的専門支援','経営・IT戦略が投資方針・全社最適・承認を担い、各現業部門が課題・改革構想・要求・成果評価を担う。社内外のFDE、アーキテクト、専門家が補完し、AIは作業を支援する。現業社員だけに全決裁を集中させない説明用組織モデル。','追加Dを既存の責任境界図へ統合。旧図の専門家との協働と企業の承認を維持し、経営・現業・社内外専門支援の配置へ拡張する。')}
figs={**base,**new};order=['judgment','lifetime','handover','internalization','knowledge-boundaries','analysis','models','capability','local-optimum','boundary','cycle','decision']
def make(kind,narrow,dark):
 if kind not in new:return ns['make'](kind,narrow,dark)
 c={'ink':'#deebe6' if dark else '#243439','accent':'#9bd0bb' if dark else '#145b4f','line':'#92aa9e' if dark else '#718b7e','fill':'#20332d' if dark else '#f1f6f2'};w=280 if narrow else 680
 dims={'internalization':(295,450),'knowledge-boundaries':(360,595),'analysis':(495,815),'models':(430,735),'local-optimum':(290,375),'boundary':(425,565)};h=dims[kind][int(narrow)];title,alt,_=figs[kind]
 a=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" style="background:{"#1c282c" if dark else "#f5f7f1"}" role="img" aria-labelledby="title desc"><title id="title">{E(title)}</title><desc id="desc">{E(alt)}</desc><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L6 3.5L0 7" fill="none" stroke="{c["line"]}" stroke-width="1.4"/></marker></defs><g font-family="Yu Gothic UI,Yu Gothic,system-ui,sans-serif">']
 def text(x,y,ls,size=17,bold=False,anchor='middle'):
  if isinstance(ls,str):ls=[ls]
  for i,t in enumerate(ls):a.append(f'<text x="{x}" y="{y+23*i}" text-anchor="{anchor}" font-size="{size}" fill="{c["accent"] if bold else c["ink"]}"'+(' font-weight="600"' if bold else '')+f'>{E(t)}</text>')
 def box(x,y,ww,hh,ls,dash=False,size=17):
  a.append(f'<rect x="{x}" y="{y}" width="{ww}" height="{hh}" rx="7" fill="{c["fill"]}" stroke="{c["line"]}" stroke-width="1.5"'+(' stroke-dasharray="5 4"' if dash else '')+'/>');ls=[ls] if isinstance(ls,str) else ls;text(x+ww/2,y+hh/2+6-11.5*(len(ls)-1),ls,size,True)
 def line(d,arrow=True,dash=False):a.append(f'<path d="{d}" fill="none" stroke="{c["line"]}" stroke-width="1.6"'+(' marker-end="url(#arrow)"' if arrow else '')+(' stroke-dasharray="5 4"' if dash else '')+'/>')
 if kind=='internalization':
  if not narrow:
   box(230,10,220,46,'投資の目的を分ける');line('M340 56V78',False);line('M115 78H565',False)
   for i,ls in enumerate([['実装能力','自社で作る・変更する'],['専門人材','社内に専門性を配置'],['判断能力','現業で構想・評価する']]):
    x=10+i*225;line(f'M{x+105} 78V103');box(x,110,210,83,ls,size=16)
   text(340,241,['三つを組み合わせる','所属の変更だけでは、現業への定着を保証できない'],16,True)
  else:
   box(10,12,250,48,'投資の目的を分ける');line('M135 60V82H274V373',False)
   for i,ls in enumerate([['実装能力','自社で作る・変更する'],['専門人材','社内に専門性を配置'],['判断能力','現業で構想・評価する']]):
    y=106+i*115;line(f'M274 {y+35}H263');box(10,y,246,70,ls,size=16)
   text(140,435,'並列の目的であり、成熟段階ではない',14,True)
 elif kind=='knowledge-boundaries':
  a.append(f'<rect x="4" y="3" width="{w-8}" height="{h-9}" rx="9" fill="none" stroke="{c["line"]}" stroke-width="1.6"/>');text(w/2,27,'企業の境界',16,True)
  if not narrow:
   box(120,48,440,60,['共有できる企業共通の知識','文化・規則・共通基盤'],size=16);line('M340 108V129',False);line('M115 129H565',False)
   for x in [115,340,565]:line(f'M{x} 129V173')
   box(20,180,190,102,['現業部門A','固有の業務知識','目的・判断・制約'],True,size=15);box(245,180,190,102,['社内FDE','部門ごとに分析'],size=16);box(470,180,190,102,['現業部門B','固有の業務知識','目的・判断・制約'],True,size=15);line('M245 231H217');line('M435 231H463');text(340,326,'企業内の所属と、業務を理解することは別',17,True)
  else:
   box(15,45,250,65,['共有できる企業共通の知識','文化・規則・共通基盤'],size=15);line('M140 110V148');box(15,155,250,60,['社内FDE','共通知識を活用'],size=16);line('M140 215V248H15V515',False);text(151,276,'部門ごとに業務分析',16,True)
   for y,name in [(300,'現業部門A'),(460,'現業部門B')]:box(30,y,235,110,[name,'固有の業務知識','目的・判断・例外・制約'],True,size=15);line(f'M15 {y+55}H23')
 elif kind=='analysis':
  text(w/2,25,'IPO：情報と成果物の関係',17,True)
  if not narrow:
   for i,ls in enumerate([['入力','依頼・条件'],['処理','確認・対応'],['出力','回答・記録']]):
    x=10+i*225;box(x,44,210,64,ls,size=16)
    if i<2:line(f'M{x+210} 76H{x+218}')
   text(340,150,'HTA：目標・タスク・実行計画',17,True);box(230,175,220,60,'目標：依頼を処理する',size=16);line('M340 235V260',False);line('M115 260H565',False)
   for i,t in enumerate(['1 内容を確認','2 対応する','3 結果を記録']):x=10+i*225;line(f'M{x+105} 260V278');box(x,285,210,64,t,size=16)
   box(20,388,640,82,['実行計画：1 → 2 → 3','不足があれば1へ戻り、確認する'],True,size=16)
  else:
   for i,ls in enumerate([['入力：依頼・条件'],['処理：確認・対応'],['出力：回答・記録']]):
    y=43+i*83;box(10,y,260,56,ls,size=16)
    if i<2:line(f'M140 {y+56}V{y+76}')
   text(140,326,'HTA：目標と実行計画',17,True);box(10,348,260,60,'目標：依頼を処理する',size=16);line('M270 378H275V624',False)
   for i,t in enumerate(['1 内容を確認','2 対応する','3 結果を記録']):
    y=425+i*85;line(f'M275 {y+29}H267');box(30,y,230,58,t,size=16)
   box(10,694,260,101,['実行計画：1 → 2 → 3','不足があれば1へ戻る','順序・条件を明示する'],True,size=15)
 elif kind=='models':
  definitions=[('A 社外FDE主体',['専門家：課題・分析・要求','専門家：技術・設計・実装','現業：成果の確認・評価'],['判断根拠を自社へ','移転できるか確認']),('B 社内FDE主体',['専門家：課題・分析・要求','専門家：技術・設計・実装','現業：成果の確認・評価'],['専門部門だけでなく','現業にも残るか確認']),('C 現業主体・専門家補完',['現業：課題・分析・要求','現業：成果の確認・評価','専門家：技術・設計・実装'],['現業の人材と','共有記録へ残す'])]
  if not narrow:
   for i,(t,actor,where) in enumerate(definitions):
    x=10+i*225;text(x+105,28,t,15,True);box(x,70,210,110,actor,size=15);line(f'M{x+105} 180V185',False);text(x+105,205,'判断能力の蓄積先',15);line(f'M{x+105} 214V224');box(x,232,210,85,where,True,size=15)
   text(340,375,['全モデルで企業の権限に沿って承認する','固定した職種分類・優劣の順位ではない'],16,True)
  else:
   for i,(t,actor,where) in enumerate(definitions):
    y=18+i*238;text(140,y,t,15,True);box(10,y+20,260,95,actor,size=16);line(f'M140 {y+115}V{y+135}');box(10,y+142,260,65,where,True,size=16)
 elif kind=='local-optimum':
  if not narrow:
   box(10,30,260,105,['入力部門','確認を省く','自部門の作業を減らす'],size=17);box(410,30,260,105,['後続部門','照会・補正が','増える可能性'],size=17);line('M270 87H403');text(340,69,'入力を引継ぐ',14);line('M140 135V174H340',False);line('M540 135V174H340',False);line('M340 174V205');box(130,212,420,60,['部門横断でレビュー','工程全体の負担・品質を評価'],size=17)
  else:
   box(10,15,260,86,['入力部門：確認を省く','自部門の作業を減らす'],size=16);line('M140 101V158');text(207,138,'入力を引継ぐ',14);box(10,165,260,86,['後続部門：照会・補正が','増える可能性'],size=16);line('M140 251V292');box(10,299,260,60,['部門横断でレビュー','工程全体の負担・品質を評価'],size=15)
 elif kind=='boundary':
  if not narrow:
   box(120,12,440,68,['経営・IT戦略','投資方針・全社最適・承認'],size=17);line('M340 80V112',False);line('M160 112H520',False)
   for x,name in [(10,'現業部門A'),(370,'現業部門B')]:line(f'M{x+150} 112V138');box(x,145,300,85,[name,'課題・構想・要求','判断能力を育成・成果評価'],size=16)
   box(80,305,520,95,['横断的な専門支援（社内・社外）','FDE・アーキテクト・専門家／AIは作業支援','共通基盤・レビュー・知識移転'],True,size=16);line('M160 305V237');line('M520 305V237')
  else:
   box(10,10,260,70,['経営・IT戦略','投資方針・全社最適・承認'],size=15);line('M270 45H275V320',False)
   for y,name in [(135,'現業部門A'),(275,'現業部門B')]:box(15,y,245,90,[name,'課題・構想・要求','判断能力を育成・成果評価'],size=15);line(f'M275 {y+45}H267')
   box(10,440,260,108,['横断的専門支援：社内・社外','FDE・アーキテクト・専門家','AIは作業支援','共通基盤・レビュー・知識移転'],True,size=14);line('M10 494H5V180',False);line('M5 180H8');line('M5 320H8')
 a.append('</g></svg>');return ''.join(a),w,h
meta=[]
for kind in order:
 title,alt,reason=figs[kind];assets=[]
 for narrow in [False,True]:
  for dark in [False,True]:
   svg,w,h=make(kind,narrow,dark);name=f'it-investment-{kind}-'+('narrow' if narrow else 'wide')+'-'+('dark' if dark else 'light')+'.svg';p=out/name
   if kind not in new:assert p.read_text(encoding='utf-8')==svg
   else:p.write_text(svg,encoding='utf-8')
   assets.append({'path':'/diagrams/editorial/'+name,'width':w,'height':h})
 meta.append({'id':kind,'title':title,'alt':alt,'reason':reason,'change':'expanded' if kind=='boundary' else ('added' if kind in new else 'retained'),'assets':assets})
p=Path('src/content/essays/ai-investment-and-organizational-judgment.md');s=p.read_text(encoding='utf-8')
for f in meta:
 a=['<figure class="diagram diagram-static editorial-figure">']
 for narrow in [False,True]:
  a.append('  <div class="editorial-'+('narrow' if narrow else 'wide')+'">')
  for asset in f['assets']:
   if ('-narrow-' in asset['path'])!=narrow:continue
   theme='dark' if '-dark.' in asset['path'] else 'light';a.append(f'    <a class="diagram-{theme}" href="{asset["path"]}" aria-label="{E(f["title"],quote=True)}を拡大表示"><img class="diagram-{theme}" src="{asset["path"]}" alt="{E(f["alt"],quote=True)}" width="{asset["width"]}" height="{asset["height"]}" loading="lazy" decoding="async" /></a>')
  a.append('  </div>')
 a.append('</figure>');html='\n'.join(a);pattern=r'<figure\b[^>]*>(?:(?!</figure>).)*?/diagrams/editorial/it-investment-'+f['id']+r'-(?:(?!</figure>).)*?</figure>';s=re.sub(pattern,lambda _:html,s,flags=re.S);s=s.replace('[[figure:'+f['id']+']]',html)
p.write_text(s,encoding='utf-8');(root/'figures.json').write_text(json.dumps(meta,ensure_ascii=False,indent=2),encoding='utf-8');print('12 figures: six retained, one expanded, five added; 48 assets.')
