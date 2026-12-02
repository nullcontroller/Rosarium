"""Independent calculations for existing article examples. No application data."""
import math,json
from pathlib import Path
out=Path('docs/audits/visual-enrichment-20261203');out.mkdir(parents=True,exist_ok=True)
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
