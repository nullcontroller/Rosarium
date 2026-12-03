import math,json,html
from decimal import Decimal,getcontext
from pathlib import Path
getcontext().prec=50
checks=[]
for n in range(1,31):
 q=.95**n;d=float(Decimal('0.95')**n);assert abs(q-d)<1e-14
 assert abs(q+(1-q)-1)<1e-15
 checks.append({'n':n,'allCorrect':q,'anyError':1-q})
for theme,ink,muted,line,a,b in [('light','#243439','#4a6057','#9eafa4','#145b4f','#65578a'),('dark','#e3ece8','#a6b9ba','#637b79','#92d5c1','#d5bee9')]:
 for layout in ['wide','narrow']:
  w=300 if layout=='narrow' else 680;h=290;L=48;R=w-17;T=56;B=229
  X=lambda n:L+(n-1)/29*(R-L)
  Y=lambda p:B-p*(B-T)
  parts=[]
  for value in [0,.5,1]:parts.append(f'<path d="M{L},{Y(value)}H{R}" stroke="{line}" fill="none"/><text x="{L-7}" y="{Y(value)+5}" text-anchor="end" font-size="15" fill="{muted}">{int(100*value)}%</text>')
  for n in [1,10,20,30]:parts.append(f'<text x="{X(n)}" y="254" text-anchor="middle" font-size="15" fill="{muted}">{n}</text>')
  for key,color,label,y,dash in [('allCorrect',a,'全主張が正しい',17,''),('anyError',b,'一つ以上の誤り',39,'stroke-dasharray="6 4"')]:
   parts.append(f'<path d="M{L},{y-5}h20" stroke="{color}" stroke-width="2" {dash}/><text x="{L+28}" y="{y}" font-size="15" fill="{color}">{label}</text>')
   curve=' '.join(('M'if i==0 else'L')+f"{X(r['n']):.2f},{Y(r[key]):.2f}"for i,r in enumerate(checks))
   parts.append(f'<path d="{curve}" fill="none" stroke="{color}" stroke-width="2.3" {dash}/>')
  parts.append(f'<circle cx="{X(10)}" cy="{Y(.95**10)}" r="4" fill="{a}"/><text x="{R}" y="283" text-anchor="end" font-size="14" fill="{muted}">主張数 n</text>')
  svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-labelledby="title desc"><title id="title">主張数と同時正解の確率</title><desc id="desc">正答確率p=0.95が共通で各主張が独立という本文の人工モデル。全主張が正しい確率0.95のn乗と、一つ以上誤る確率1からその値を引いた量。n=10の全正解は約0.599。</desc><g font-family="Yu Gothic UI,Yu Gothic,system-ui,sans-serif">'+''.join(parts)+'</g></svg>'
  Path(f'public/diagrams/editorial/iid-claims-{layout}-{theme}.svg').write_text(svg,encoding='utf-8')
Path('docs/visual-editorial/iid-math-verification.json').write_text(json.dumps({'model':'IID, common p=0.95, positive integer n; not a model performance measurement','independentCheck':'Decimal precision 50 vs binary floating point; 30 points, error < 1e-14','points':checks},indent=2),encoding='utf-8')
