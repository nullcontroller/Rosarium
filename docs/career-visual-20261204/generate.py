from pathlib import Path
from html import escape as E
import json
root=Path('public/diagrams/editorial')
expert=['既存システムの','理解・保守・改善'];skills=[expert,['要件定義・','システム設計'],['AIの業務適用']]
phases=['調査','要件整理','設計・実装','検証']
human=[['調査結果の','妥当性確認'],['要求・制約の','判断'],['設計方式の','選択'],['成果物の','採否判断']]
ai=[['コード・資料の','探索'],['情報整理・分析'],['仮説・候補の提示','実装支援'],['検証の支援']]
def svg(kind,narrow,dark):
 c={'text':'#deebe6' if dark else '#243439','accent':'#9bd0bb' if dark else '#145b4f','line':'#92aa9e' if dark else '#718b7e','fill':'#20332d' if dark else '#f1f6f2'}
 w=280 if narrow else 680;h=(550 if narrow else 350) if kind=='expertise' else (620 if narrow else 350)
 title='現在の専門性から今後のキャリアへ' if kind=='expertise' else '著者の技術判断とAIの作業支援'
 desc='現在の三つの専門性が、根拠を確認する技術的な判断力と調査・設計・検証・改善を支える。その基盤からITストラテジストとシステムアーキテクトを目指す。' if kind=='expertise' else '調査、要件整理、設計・実装、検証の各工程を通じ、著者が根拠と要求・制約を確認し、方式と成果物の採否を判断する。AIは探索・情報整理・仮説提示・実装検証を支援する。工程は必要に応じて往復する。'
 parts=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-labelledby="title desc"><title id="title">{title}</title><desc id="desc">{desc}</desc><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L6 3.5L0 7" fill="none" stroke="{c["line"]}" stroke-width="1.4"/></marker></defs><g font-family="Yu Gothic UI,Yu Gothic,system-ui,sans-serif">']
 def text(x,y,lines,size=16,accent=False,bold=False,anchor='middle'):
  if isinstance(lines,str):lines=[lines]
  for i,t in enumerate(lines):parts.append(f'<text x="{x}" y="{y+i*22}" text-anchor="{anchor}" font-size="{size}" fill="{c["accent" if accent else "text"]}"'+(' font-weight="600"' if bold else '')+f'>{E(t)}</text>')
 def rect(x,y,ww,hh,dash=False):parts.append(f'<rect x="{x}" y="{y}" width="{ww}" height="{hh}" rx="7" fill="{c["fill"]}" stroke="{c["line"]}" stroke-width="1.5"'+(' stroke-dasharray="5 4"' if dash else '')+'/>')
 def line(d,arrow=False):parts.append(f'<path d="{d}" fill="none" stroke="{c["line"]}" stroke-width="1.5"'+(' marker-end="url(#arrow)"' if arrow else '')+'/>')
 if kind=='expertise':
  text(w/2,22,'現在の専門性',16,True,True)
  if not narrow:
   for i,ls in enumerate(skills):
    x=8+i*226;rect(x,40,212,70);text(x+106,69 if len(ls)>1 else 81,ls,16,True,True);line(f'M{x+106} 110V130')
   line('M114 130H566');line('M340 130V150',True);rect(146,154,388,76);text(340,183,'技術的な判断力',18,True,True);text(340,211,'調査・設計・検証・改善',16)
   line('M340 230V264',True);text(340,288,'今後目指す方向',15,True,True)
   for x,t in [(70,'ITストラテジスト'),(360,'システムアーキテクト')]:rect(x,305,250,38,True);text(x+125,330,t,16,True)
  else:
   for i,ls in enumerate(skills):
    y=38+i*75;rect(10,y,250,62);text(135,y+(25 if len(ls)>1 else 36),ls,16,True,True);line(f'M260 {y+31}H273')
   line('M273 69V264H140V280',True);rect(10,285,260,82);text(140,315,'技術的な判断力',18,True,True);text(140,345,'調査・設計・検証・改善',16)
   line('M140 367V400',True);text(140,424,'今後目指す方向',16,True,True);rect(10,443,260,94,True);text(140,475,['ITストラテジスト','システムアーキテクト'],16,True)
 else:
  if not narrow:
   for i,ls in enumerate(phases):
    x=8+i*170;rect(x,18,154,46);text(x+77,47,ls,17,True,True)
    if i<3:line(f'M{x+154} 41H{x+167}',True)
   text(340,93,'各工程を横断する役割',15,True)
   rect(8,110,664,102);text(24,137,'人間：根拠確認・技術判断',16,True,True,'start')
   rect(8,230,664,102,True);text(24,257,'AI：探索・分析・作業支援',16,True,True,'start')
   for i in range(4):text(85+i*170,170,human[i],15);text(85+i*170,290,ai[i],15)
  else:
   text(140,22,'各工程で、人間が判断・AIが支援',15,True,True)
   for i,phase in enumerate(phases):
    y=42+i*145;rect(10,y,260,42);text(140,y+27,phase,17,True,True)
    text(76,y+70,'人間：確認・判断',14,True,True);text(76,y+95,human[i],14)
    text(211,y+70,'AI：作業支援',14,True,True);text(211,y+95,ai[i],14)
    if i<3:line(f'M140 {y+120}V{y+141}',True)
 parts.append('</g></svg>');return ''.join(parts),w,h,desc
meta=[]
for kind in ['expertise','problem-solving']:
 for narrow in [False,True]:
  for dark in [False,True]:
   data,w,h,desc=svg(kind,narrow,dark);name=f'career-{kind}-'+('narrow' if narrow else 'wide')+'-'+('dark' if dark else 'light')+'.svg';(root/name).write_text(data,encoding='utf-8');meta.append({'file':name,'width':w,'height':h,'alt':desc})
Path('docs/career-visual-20261204/figures.json').write_text(json.dumps(meta,ensure_ascii=False,indent=2),encoding='utf-8')
