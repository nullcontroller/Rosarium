"""Independent calculations for existing article examples. No application data."""
import math,json
from pathlib import Path
out=Path('docs/visual-enrichment/math-verification');out.mkdir(parents=True,exist_ok=True)
def softmax(z,t):
    assert t>0
    a=[math.exp((v-max(z))/t) for v in z];return [v/sum(a) for v in a]
rows=[]
for t in (.5,1,2):
    p=softmax([2,1,0],t);rows.append({'temperature':t,'p':p,'entropy':-sum(v*math.log(v) for v in p)})
    assert abs(sum(p)-1)<1e-12 and p[0]>p[1]>p[2]
curve=[]
for k in range(29):
    t=.2+k*.1;p=softmax([2,1,0],t);h=-sum(v*math.log(v) for v in p)
    curve.append({'t':t,'h':h})
assert all(a['h']<b['h'] for a,b in zip(curve,curve[1:]))
a=softmax([1/math.sqrt(2),0],1);o=[a[0]*10,a[1]*20]
assert abs(a[0]-.669762)<1e-6 and abs(o[0]-6.697615)<1e-6 and abs(o[1]-6.604769)<1e-6
result={'scope':'Existing artificial examples only; not measured model performance','temperature':{'logits':[2,1,0],'rows':rows,'entropyCurve':curve,'logBase':'natural','domain':'T>0; finite fixed logits'},'attention':{'Q':'I2','K':'I2','V':[[10,0],[0,20]],'dk':2,'mask':'none','row1Weights':a,'row1Output':o,'causalRow1Weights':[1,0],'causalRow1Output':[10,0]},'checks':{'sumToOne':True,'rankPreserved':True,'entropyIncreasingForSampledPositiveT':True,'articleAttentionRoundedValues':True,'independentImplementation':'Python standard library'}}
(out/'math-verification.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
print('Independent math verification passed: fixed logits, 29 entropy samples, 2-position Attention and causal mask.')

# Matrix dimensions are checked by actual rectangular products, independently
# of the JavaScript figure layout code.
import itertools,xml.etree.ElementTree as ET
combinations=0
for nq,nk,dk,dv in itertools.product((1,2,3,8),repeat=4):
 q=[[1 for _ in range(dk)] for _ in range(nq)]
 kt=[[1 for _ in range(nk)] for _ in range(dk)]
 score=[[sum(q[i][k]*kt[k][j] for k in range(dk)) for j in range(nk)] for i in range(nq)]
 v=[[1 for _ in range(dv)] for _ in range(nk)]
 output=[[sum(score[i][k]*v[k][j] for k in range(nk)) for j in range(dv)] for i in range(nq)]
 assert len(score)==nq and all(len(row)==nk for row in score)
 assert len(output)==nq and all(len(row)==dv for row in output)
 combinations+=1
for layout in ('desktop','mobile'):
 for theme in ('light','dark'):
  root=ET.parse(f'public/assets/visual-enrichment/reference-attention-dimensions-{layout}-{theme}.svg').getroot()
  labels=[''.join(e.itertext()) for e in root.findall('.//{http://www.w3.org/2000/svg}text')]
  for name,dimension in [('Q','n_q × d_k'),('Kᵀ','d_k × n_k'),('S','n_q × n_k'),('正規化後','n_q × n_k'),('V','n_k × d_v'),('O','n_q × d_v')]:
   assert labels[labels.index(name)+1]==dimension
(out/'dimensions.json').write_text(json.dumps({'passed':True,'positiveIntegerShapeCombinations':combinations,'allFourActualSvgVariantsChecked':True,'scope':'Shape algebra; not a measured model execution or performance result'},indent=2)+'\n',encoding='utf8')
print('Independent dimension verification:',combinations,'combinations passed')

from fractions import Fraction
bars=[]
for file in Path('docs/visual-enrichment/sets').glob('*.json'):
 for spec in json.loads(file.read_text(encoding='utf8')):
  if spec.get('kind')!='time-bars':continue
  values=[Fraction(str(v)) for v in spec['values']]
  if spec['id']=='dx-time-example':
   assert values==[Fraction(10),Fraction(2)] and values[0]-values[1]==8 and values[1]/values[0]==Fraction(1,5)
  else:
   assert all(0<=v<=100 for v in values)
  bars.append({'id':spec['id'],'values':spec['values'],'unit':spec.get('unit'),'passed':True,'scope':'Source-provided values or explicitly source-defined hypothetical example; no sample-size inference'})
(out/'bars.json').write_text(json.dumps(bars,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
print('Bar scales and hypothetical subtraction verified:',len(bars))
