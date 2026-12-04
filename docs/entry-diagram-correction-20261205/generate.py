from pathlib import Path
from html import escape
import re,json
out=Path('public/diagrams/editorial')
def make(kind,narrow,dark):
 w=280 if narrow else 680;h=208 if kind=='case-families' else (462 if narrow else 318)
 c={'ink':'#deebe6' if dark else '#243439','accent':'#9bd0bb' if dark else '#145b4f','line':'#92aa9e' if dark else '#718b7e','fill':'#20332d' if dark else '#f1f6f2'}
 title='実務・個人開発と仮想設計の関係' if kind=='case-families' else 'Rosariumの知識体系'
 desc='業務実務事例と個人開発事例は並列の区分。業務実務事例の条件を変えて仮想設計事例が派生する。仮想設計の判断・検証は実際の業務成果と区別する。' if kind=='case-families' else 'IT戦略・企画、DX、システム設計、AI・数理の四つの専門領域は対等な視点として事例に関係する。キャリアは著者の経験・専門性・方向性を示す。用語・数式集は全領域を支える共通知識基盤。線は処理順や因果関係を表さない。'
 p=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-labelledby="title desc"><title id="title">{title}</title><desc id="desc">{desc}</desc><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L6 3.5L0 7" fill="none" stroke="{c["line"]}" stroke-width="1.4"/></marker></defs><g font-family="Yu Gothic UI,Yu Gothic,system-ui,sans-serif">']
 def text(x,y,s,size=14,bold=False,accent=False,anchor='middle'):
  p.append(f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-size="{size}" fill="{c["accent" if accent else "ink"]}"'+(' font-weight="600"' if bold else '')+'>'+escape(s)+'</text>')
 def node(id,x,y,ww,hh,fill=True):p.append(f'<rect data-node="{id}" x="{x}" y="{y}" width="{ww}" height="{hh}" rx="7" fill="{c["fill"] if fill else "none"}" stroke="{c["line"]}" stroke-width="1.5"/>')
 def path(d,attrs='',arrow=False):p.append(f'<path d="{d}" fill="none" stroke="{c["line"]}" stroke-width="1.5" {attrs}'+(' marker-end="url(#arrow)"' if arrow else '')+'/>')
 if kind=='case-families':
  x=4 if narrow else 8;ww=128 if narrow else 316;right=148 if narrow else 356
  node('business',x,8,ww,66);node('personal',right,8,ww,66)
  for xx,label,title in [(x,'業務での経験','業務実務事例'),(right,'個人での経験','個人開発事例')]:text(xx+ww/2,30,label,13);text(xx+ww/2,56,title,18,True,True)
  vx=x;vw=272 if narrow else 316;node('virtual',vx,118,vw,82,False)
  bx=x+ww/2;path(f'M{bx} 74V115','data-edge="business-to-virtual" data-from="business" data-to="virtual"',True)
  text(bx+14,101,'実務の条件を変える',13,False,False,'start')
  text(vx+vw/2,140,'実務成果とは区別',13);text(vx+vw/2,164,'仮想設計事例',18,True,True);text(vx+vw/2,188,'条件を変えた設計・検証',14)
 else:
  areas=[('planning','IT戦略・企画','価値と構想'),('dx','DX','業務・組織の変革'),('system-design','システム設計','技術による実現'),('ai','AI・数理','基礎原理')]
  for i,(id,title,detail) in enumerate(areas):
   x=(12+(i%2)*136) if narrow else (8+i*170);y=(4+(i//2)*90) if narrow else 8;ww=120 if narrow else 154;hh=68 if narrow else 72
   node(id,x,y,ww,hh);text(x+ww/2,y+27,title,15 if narrow else 16,True,True);text(x+ww/2,y+52,detail,14)
  if narrow:
   path('M132 38H148 M132 128H148 M140 38V204','data-edge="domains-to-case"')
   node('cases',12,204,256,66);text(140,230,'事例',18,True,True);text(140,254,'具体的な問題解決・設計判断',14)
   node('career',12,286,256,76,False);text(140,306,'著者について',13);text(140,328,'キャリア',18,True,True);text(140,350,'経験・専門性・方向性',14)
   node('common-knowledge',12,378,256,76);text(140,398,'全領域に共通',13);text(140,420,'用語・数式集',18,True,True);text(140,442,'各領域を支える知識基盤',14)
  else:
   path('M85 80V104 M255 80V104 M425 80V104 M595 80V104 M85 104H595 M218 104V128','data-edge="domains-to-case"')
   node('cases',8,128,420,82);text(218,150,'実践・設計判断',13);text(218,175,'事例',18,True,True);text(218,199,'具体的な問題解決・設計判断',14)
   node('career',450,128,222,82,False);text(561,150,'著者について',13);text(561,175,'キャリア',18,True,True);text(561,199,'経験・専門性・方向性',14)
   node('common-knowledge',8,234,664,74);text(340,252,'全領域に共通',13);text(340,275,'用語・数式集',18,True,True);text(340,299,'各領域を支える知識基盤',14)
 p.append('</g></svg>');return ''.join(p),w,h
rows=[]
for kind in ['case-families','knowledge-map']:
 for narrow in [False,True]:
  for dark in [False,True]:
   svg,w,h=make(kind,narrow,dark);file=f'{kind}-'+('narrow' if narrow else 'wide')+'-'+('dark' if dark else 'light')+'.svg';(out/file).write_text(svg,encoding='utf-8');rows.append({'file':file,'width':w,'height':h})
Path('docs/entry-diagram-correction-20261205/figures.json').write_text(json.dumps(rows,indent=2),encoding='utf-8')
for page,kind in [('cases','case-families'),('about','knowledge-map')]:
 f=Path(f'src/pages/{page}.astro');s=f.read_text(encoding='utf-8')
 for narrow in [False,True]:
  for dark in [False,True]:
   _,w,h=make(kind,narrow,dark);file=f'{kind}-'+('narrow' if narrow else 'wide')+'-'+('dark' if dark else 'light')+'.svg';s,n=re.subn(r'('+re.escape(file)+r'`} width=")\d+(" height=")\d+',lambda m:m[1]+str(w)+m[2]+str(h),s);assert n==1,(file,n)
 if page=='cases':s=s.replace('    <figcaption>実務を基に条件を変える仮想設計は、実際の業務成果と区別します。</figcaption>\n','')
 f.write_text(s,encoding='utf-8')
