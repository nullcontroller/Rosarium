"""Independent verification of JavaScript-authored curve samples."""
from decimal import Decimal,localcontext
from fractions import Fraction
import json,pathlib,math
specs=json.load(open('docs/visual-enrichment/drafts/ai-math-curves.json',encoding='utf-8'));results=[]
for d in specs:
 for i,series in enumerate(d['series']):
  for x,y in series['points']:
   if d['id']=='math-negative-log':
    with localcontext() as ctx:ctx.prec=40;expected=float(-Decimal(str(x)).ln())
   elif d['id']=='math-iid-claims':expected=float(1-Fraction(95,100)**int(x))
   elif d['id']=='math-oracle-and-selection':expected=float((1-Fraction(4,5)**int(x))*(Fraction(3,5) if i else 1))
   elif d['id']=='math-scaling-slice':expected=1+1/math.sqrt(x)+1/math.sqrt(100/x)
   elif d['id']=='math-ssm-state':
    h=Fraction(0);outputs=[]
    for value in [1,0,2,0]:h=h/2+value;outputs.append(float(h))
    expected=outputs[int(x)-1]
   else:raise AssertionError(d['id'])
   assert abs(expected-y)<1e-12,(d['id'],x,y,expected)
 results.append({'id':d['id'],'samples':sum(len(s['points']) for s in d['series']),'independentLanguage':'Python; authorship JavaScript','maxAllowedAbsoluteError':1e-12,'passed':True,'scope':'Existing mathematical models and artificial coefficients, not field/model measurements'})
curve=next(d for d in specs if d['id']=='math-scaling-slice')['series'][0]['points'];assert min(curve,key=lambda p:p[1])[0]==10
p=pathlib.Path('docs/visual-enrichment/math-verification/curves.json');p.write_text(json.dumps(results,ensure_ascii=False,indent=2)+'\n',encoding='utf-8');print('Independent curve verification:',sum(r['samples'] for r in results),'samples, all passed')
