"""Finite illustrative checks for Reference definitions, not a general proof or LLM benchmark."""
import itertools,json,math,platform,random,sys
SEED=20261129
rng=random.Random(SEED)
results=[]
def near(a,b,tol=1e-10):
 assert abs(a-b)<=tol,(a,b,tol)
def record(name,detail):results.append({'name':name,'status':'pass',**detail})
def softmax(z,t=1):
 if t<=0 or not z:raise ValueError('positive temperature and nonempty candidates required')
 m=max(z);a=[math.exp((x-m)/t) for x in z];return [x/sum(a) for x in a]
def entropy(p):return -sum(x*math.log(x) for x in p if x)
def kl(p,q):return sum(x*math.log(x/y) for x,y in zip(p,q) if x)
def ratio(a,b):return a/b if b>0 else None
# Conditional probability and autoregressive chain, independently enumerated joint table.
joint={(0,0):.1,(0,1):.2,(1,0):.3,(1,1):.4};px1=sum(v for (x,y),v in joint.items() if x==1)
conditional=joint[(1,1)]/px1;near(px1*conditional,.4)
record('conditional-and-chain',{'P_X1':px1,'P_Y1_given_X1':conditional,'joint':.4,'zeroDenominator':ratio(0,0)})
for t in [.1,1,10]:
 p=softmax([1002,1001,1000],t);q=softmax([2,1,0],t)
 for a,b in zip(p,q):near(a,b)
 near(sum(p),1)
for invalid in [([],1),([1],0)]:
 try:softmax(*invalid);raise AssertionError('accepted invalid input')
 except ValueError:pass
record('temperature-normalization-shift',{'temperatures':[.1,1,10],'zeroAndEmptyRejected':True})
for _ in range(100):
 p=softmax([rng.uniform(-4,4) for _ in range(4)]);q=softmax([rng.uniform(-4,4) for _ in range(4)])
 cross=-sum(x*math.log(y) for x,y in zip(p,q));near(cross,entropy(p)+kl(p,q));assert kl(p,q)>=-1e-12
record('entropy-cross-entropy-KL',{'finiteDistributionPairs':100,'tolerance':1e-10,'zeroPredictionPositiveTarget':'infinite by definition'})
z=[.3,-.2,.9];target=[.2,.3,.5];q=softmax(z);eps=1e-6
for i in range(3):
 zp=z.copy();zm=z.copy();zp[i]+=eps;zm[i]-=eps
 loss=lambda v:-sum(a*math.log(b) for a,b in zip(target,softmax(v)))
 near((loss(zp)-loss(zm))/(2*eps),q[i]-target[i],1e-8)
record('token-loss-gradient',{'methods':['analytic q-p','central difference'],'step':eps,'tolerance':1e-8})
# RAG marginalization and Bayes use a finite common joint model.
prior=[.4,.6];likelihood=[.8,.2];evidence=sum(p*l for p,l in zip(prior,likelihood));post=[p*l/evidence for p,l in zip(prior,likelihood)];near(sum(post),1);near(post[0],8/11)
predict=sum(p*l for p,l in zip(post,[.9,.1]));near(predict,7.5/11)
record('bayes-and-marginalization',{'prior':prior,'likelihood':likelihood,'posterior':post,'predictive':predict})
loss_direct=sum(v*(10*x+20*y) for (x,y),v in joint.items());loss_linear=10*px1+20*sum(v for (x,y),v in joint.items() if y==1);near(loss_direct,loss_linear)
record('overlapping-additive-loss',{'enumeration':loss_direct,'linearity':loss_linear,'independenceRequired':False})
reward=[1,2,4];gamma=.5;back=0
for r in reversed(reward):back=r+gamma*back
near(back,sum(gamma**i*r for i,r in enumerate(reward)))
ref=[.2,.3,.5];reward=[0,1,2];beta=.7;opt=softmax([math.log(p)+r/beta for p,r in zip(ref,reward)])
objective=lambda p:sum(a*r for a,r in zip(p,reward))-beta*kl(p,ref)
for _ in range(100):assert objective(opt)>=objective(softmax([rng.uniform(-3,3) for _ in range(3)]))-1e-12
record('return-and-KL-objective',{'return':back,'gibbsOptimum':opt,'comparisons':100,'notOptimizationConvergenceProof':True})
# Row-wise masked attention and dimensions, with independent weighted-output arithmetic.
Q=[[1,0],[0,1]];K=[[1,0],[0,1]];V=[[10,0],[0,20]];out=[]
for i in range(2):
 allowed=list(range(i+1));weights=softmax([sum(a*b for a,b in zip(Q[i],K[j]))/math.sqrt(2) for j in allowed]);near(sum(weights),1)
 out.append([sum(w*V[j][d] for w,j in zip(weights,allowed)) for d in range(2)])
near(out[0][0],10);near(out[0][1],0)
record('attention-mask-and-dimensions',{'Q':[2,2],'K':[2,2],'V':[2,2],'O':[2,2],'output':out,'allMasked':'undefined'})
prob=[.4,.3,.2,.1];expert=[2,4,6,8];selected=[0,1];normalized=sum(prob[i]*expert[i] for i in selected)/sum(prob[i] for i in selected);near(normalized,20/7)
near(prob[0]*expert[0],.8);near(expert[0],2)
record('MoE-normalization-conventions',{'top1Renormalized':2,'top1Unnormalized':.8,'top2Renormalized':normalized})
# Scalar LTI SSM: recurrence vs explicit convolution, nonzero initial state included.
a=.8;b=.3;c=2.;d=.1;h0=.7;xs=[1.,0.,-2.,3.];h=h0;ys=[]
for x in xs:h=a*h+b*x;ys.append(c*h+d*x)
conv=[c*a**t*h0+sum(c*a**(t-j)*b*x for j,x in enumerate(xs[:t],1))+d*xs[t-1] for t in range(1,len(xs)+1)]
for x,y in zip(ys,conv):near(x,y)
# ZOH scalar singular A=0: integral and limit, no inverse required.
delta=.2;B=3.;near(delta*B,.6);near(math.expm1(1e-8*delta)/1e-8*B,delta*B,1e-8)
record('SSM-recurrence-convolution-ZOH',{'nonzeroInitialState':h0,'outputs':ys,'singularAIntegral':delta*B,'tolerance':1e-8})
pjoint=[.15,.25];px=sum(pjoint);posterior=[p/px for p in pjoint];q=[.25,.75];elbo=sum(qi*math.log(pi/qi) for qi,pi in zip(q,pjoint));gap=math.log(px)-elbo;near(gap,kl(q,posterior));assert gap>=0
partial_expectation=pjoint[0];assert partial_expectation<px
record('ELBO-gap-and-support',{'elbo':elbo,'logLikelihood':math.log(px),'KLgap':gap,'partialSupportImportanceSum':partial_expectation,'fullMarginal':px})
for p,k in [(.2,4),(0.,3),(1.,3)]:
 enumerated=sum(math.prod(p if bit else 1-p for bit in bits) for bits in itertools.product([0,1],repeat=k) if any(bits));near(enumerated,1-(1-p)**k)
record('IID-at-least-one',{'enumerationVersusComplement':True,'notVerifierSuccess':True})
for p,q in [([.7,.3,0],[0,.4,.6]),([.2,.8],[.2,.8]),([.1,.2,.7],[.6,.3,.1])]:
 alpha=sum(min(x,y) for x,y in zip(p,q));accepted=[qv*min(1,pv/qv) if qv else 0 for pv,qv in zip(p,q)]
 if alpha<1-1e-12:
  correction=[max(pv-qv,0)/(1-alpha) for pv,qv in zip(p,q)];near(sum(correction),1);result=[x+(1-alpha)*r for x,r in zip(accepted,correction)]
 else:result=accepted
 for x,y in zip(p,result):near(x,y)
record('speculation-support-and-no-rejection',{'cases':3,'targetOutsideProposalIncluded':True,'alphaOneNoDivision':True})
G={'a','b','c'};R={'a','b','d'};near(ratio(len(G&R),len(G)),2/3);near(ratio(len(G&R),len(R)),2/3)
U=set(range(10));A={0,1,2,3};errors={0};B={0,1,4};S=U-B;C={0,2,3};near(ratio(len(A),len(U)),.4);near(ratio(len(errors),len(A)),.25);near(ratio(len(C&B),len(B)),1/3);near(ratio(len(S-C),len(S)),5/7);assert ratio(0,0) is None
record('metric-denominators',{'coverage':.4,'selectiveRisk':.25,'FAR':1/3,'FRR':5/7,'emptyDenominator':None})
u=[-2,0,3];l1=sum(abs(x) for x in u);l0=sum(x!=0 for x in u);near(l1,5);near(l0,2)
assert l1!=l0
record('L1-versus-nonzero-count',{'L1':l1,'nonzeroCount':l0})
# Classical implication/MP: truth table vs search for a counterexample.
mp_valid=all(not(a and ((not a) or b)) or b for a,b in itertools.product([False,True],repeat=2));assert mp_valid
record('formal-MP-truth-table',{'assignments':4,'valid':mp_valid,'notLeanOrZ3Execution':True})
print(json.dumps({'python':sys.version,'platform':platform.platform(),'dependencies':'standard library only','seed':SEED,'defaultTolerance':1e-10,'finiteDifferenceTolerance':1e-8,'scope':'finite illustrative checks; no general theorem proof, LLM performance test or production measurement','results':results},ensure_ascii=False,indent=2))
