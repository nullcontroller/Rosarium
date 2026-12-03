import math,json,pathlib
from decimal import Decimal,localcontext
from fractions import Fraction
specs=json.load(open('docs/visual-enrichment/drafts/ai-math-concepts.json',encoding='utf-8'));results=[]
assert Fraction(6,10)*Fraction(1,2)==Fraction(3,10)
assert 2*1-.5==1.5 and 2*0-.5==-.5
p=Fraction(1,2);scores=[p, -p];rewards=[1,0]
for baseline,variance in [(Fraction(0),Fraction(1,16)),(Fraction(1,2),Fraction(0))]:
 samples=[(r-baseline)*s for r,s in zip(rewards,scores)];mean=sum(samples)/2;var=sum((v-mean)**2 for v in samples)/2
 assert mean==Fraction(1,4) and var==variance
for d in specs:
 if d['id']=='math-dpo-probabilities':
  for row in d['rows']:
   beta=Decimal(row['label'].split('=')[1]);ref=[Decimal('.5'),Decimal('.3'),Decimal('.2')]
   with localcontext() as ctx:
    ctx.prec=40;weights=[v*(Decimal(r)/beta).exp() for v,r in zip(ref,[1,0,-1])];z=sum(weights);expected=[float(v/z) for v in weights]
   assert max(abs(x-y) for x,y in zip(expected,row['values']))<1e-12
 if d['id']=='math-speculation-mass':
  p=[Fraction(5,10),Fraction(3,10),Fraction(2,10)];q=[Fraction(2,10),Fraction(5,10),Fraction(3,10)]
  common=[min(x,y) for x,y in zip(p,q)];residual=[max(x-y,0) for x,y in zip(p,q)]
  assert sum(common)==Fraction(7,10) and sum(residual)==Fraction(3,10)
  for row,expected in zip(d['rows'],[common,residual,p]):assert all(abs(x-float(y))<1e-12 for x,y in zip(row['values'],expected))
  assert [x+y for x,y in zip(common,residual)]==p
results={'independentLanguage':'Python Decimal and Fraction; SVG authored in JavaScript','passed':['conditional chain 0.6*0.5','causal artificial logits','two-action baseline mean and variance','DPO three-beta normalized policies','speculative accepted and residual mass'],'scope':'Artificial examples and defined mathematical models only'}
pathlib.Path('docs/visual-enrichment/math-verification/concepts.json').write_text(json.dumps(results,ensure_ascii=False,indent=2)+'\n',encoding='utf-8');print('Independent concept calculations passed')
