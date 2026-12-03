"""Add probability bars to the existing, explicitly artificial absorbing-mask example."""
from pathlib import Path
import xml.etree.ElementTree as E,json
from decimal import Decimal
NS='http://www.w3.org/2000/svg';E.register_namespace('',NS)
rows=[[Decimal('.6'),Decimal('.4'),Decimal('0')],[Decimal('.3'),Decimal('.2'),Decimal('.5')],[Decimal('0'),Decimal('0'),Decimal('1')]]
assert all(sum(r)==1 for r in rows)
assert rows[1]==[rows[0][0]/2,rows[0][1]/2,Decimal('.5')]
for theme in ['light','dark']:
 p=Path(f'public/diagrams/math-phase-three/diffusion-mask-{theme}.svg');root=E.fromstring(p.read_text(encoding='utf-8'));height=min(430,float(root.get('height','430')));root.set('height',str(height));root.set('viewBox',f'0 0 480 {height}');g=root.find('{'+NS+'}g')
 for old in list(g):
  if old.tag=='{'+NS+'}rect' or (old.tag=='{'+NS+'}text' and old.text in ['A','B','M'] and old.get('font-size')=='14'):g.remove(old)
 for t in g.findall('{'+NS+'}text'):
  if t.get('y')=='485':t.set('y','415')
  if t.get('y')=='167':t.set('y','177')
  if t.get('y')=='287':t.set('y','297')
 for values,y in zip(rows,[130,250,370]):
  x=Decimal('34')
  for name,value,color in zip(['A','B','M'],values,['#91bba6','#c3d6cc','#e0e5e2']):
   if not value:continue
   w=Decimal(412)*value
   E.SubElement(g,'{'+NS+'}rect',{'x':str(x),'y':str(y),'width':str(w),'height':'20','fill':color,'stroke':'#29463d','stroke-width':'1'})
   E.SubElement(g,'{'+NS+'}text',{'x':str(x+w/2),'y':str(y+15),'text-anchor':'middle','font-size':'14','fill':'#142824'}).text=name
   x+=w
  assert x==446
 p.write_text(E.tostring(root,encoding='unicode'),encoding='utf-8')
Path('docs/visual-quality/diffusion-math-verification.json').write_text(json.dumps({'model':'本文の人工的な吸収マスク例。実測値ではない','probabilities':[[str(v) for v in r]for r in rows],'verified':['各段階の総和1','半分のマスクでAとBは元の半分','全マスクでM=1','棒の幅は確率の412倍'],'sourceLabelsAndNumbers':'元の段階名・数値・順方向と理想的逆過程の区別を維持'},ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
