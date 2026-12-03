import math,json,html
from pathlib import Path
OUT=Path('public/diagrams/editorial');OUT.mkdir(exist_ok=True,parents=True)
C={"light":{"ink":"#243439","muted":"#4a6057","line":"#9eafa4","accent":"#145b4f","second":"#65578a","third":"#765526"},"dark":{"ink":"#e3ece8","muted":"#a6b9ba","line":"#637b79","accent":"#92d5c1","second":"#d5bee9","third":"#ecc28b"}}
def text(x,y,s,size=17,fill=None,anchor='start',weight=400):return f'<text x="{x}" y="{y}" font-size="{size}" fill="{fill or c["ink"]}" text-anchor="{anchor}" font-weight="{weight}">{html.escape(s)}</text>'
def line(x1,y1,x2,y2,color=None,dash=None,arrow=False):return f'<path d="M{x1},{y1} L{x2},{y2}" stroke="{color or c["line"]}" stroke-width="1.6" fill="none"'+(f' stroke-dasharray="{dash}"'if dash else'')+(' marker-end="url(#arrow)"'if arrow else'')+'/>'
def rect(x,y,w,h,r=4):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="none" stroke="{c["line"]}" stroke-width="1.5"/>'
def icon(x,y,kind):
 if kind=='screen':return rect(x,y,32,21,2)+line(x+16,y+21,x+16,y+28)+line(x+6,y+28,x+26,y+28)
 if kind=='phone':return rect(x,y,15,28,2)+line(x+5,y+24,x+10,y+24)
 if kind=='folder':return f'<path d="M{x},{y+5}v22h32V{y+5}H{x+15}l-4,-5H{x}z" fill="none" stroke="{c["accent"]}" stroke-width="1.8"/>'
 if kind=='data':return f'<ellipse cx="{x+16}" cy="{y+5}" rx="16" ry="5" fill="none" stroke="{c["accent"]}" stroke-width="1.6"/><path d="M{x},{y+5}v21c0,7 32,7 32,0V{y+5} M{x},{y+17}c0,7 32,7 32,0" fill="none" stroke="{c["accent"]}" stroke-width="1.6"/>'
 if kind=='disk':return rect(x,y,34,27,3)+line(x+5,y+19,x+29,y+19)+f'<circle cx="{x+26}" cy="{y+23}" r="1.5" fill="{c["ink"]}"/>'
 if kind=='market':return ''.join(f'<path d="M{x+5+i*10},{y+v-4}v{24-v+5}" stroke="{c["accent"]}" stroke-width="1.7"/>'for i,v in enumerate([14,7,3]))+''.join(rect(x+i*10+2,y+v,6,9,0)for i,v in enumerate([14,7,3]))
def wrap(id,w,h,parts,description):
 out=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-labelledby="title desc"><title id="title">{html.escape({"ecrs-handoff":"確認の担当とタイミングの比較","temperature-probability":"固定logitに対する確率の変化","temperature-entropy":"Temperatureとエントロピーの計算例","asset-local-boundary":"資産管理アプリAの保管・実行・接続"}[id])}</title><desc id="desc">{html.escape(description)}</desc><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7" fill="none" stroke="{c["muted"]}" stroke-width="1.1"/></marker></defs><g font-family="Yu Gothic UI,Yu Gothic,system-ui,sans-serif">'+''.join(parts)+'</g></svg>'
 (OUT/f'{id}-{layout}-{theme}.svg').write_text(out,encoding='utf8')
records=[]
for theme,c in C.items():
 for layout in ['wide','narrow']:
  narrow=layout=='narrow';w,h=(300,360)if narrow else(680,300);parts=[];cols=[(16,140),(168,140)]if narrow else[(42,250),(390,250)];
  for j,(x,width)in enumerate(cols):
   parts.append(text(x,24,['現在の手順','組み替え後'][j],16,c['muted']));steps=[('人間','入力'),('AI','確認'),('人間','再確認'),('システム','登録')]if j==0 else[('システム','情報を取得'),('AI','整理'),('人間','例外だけ確認')]
   for i,(actor,task)in enumerate(steps):
    y=62+i*(78 if narrow else 60);color=c['accent']if actor=='人間'else c['muted'];parts.append(f'<circle cx="{x+10}" cy="{y}" r="7" fill="none" stroke="{color}" stroke-width="2"/>');parts.append(text(x+26,y+5,actor,16,color));parts.append(text(x+26,y+27,task,16 if narrow else 18));
    if i<len(steps)-1:parts.append(line(x+10,y+13,x+10,y+(62 if narrow else 44),c['line'],arrow=True))
  wrap('ecrs-handoff',w,h,parts,'説明用の手順比較。人間入力、AI確認、人間再確認、登録から、情報取得、AI整理、人間による例外確認へ役割を組み替える。確認の要否は業務条件による。')
  # Curves: same finite artificial logits, never empirical model performance.
  def probs(T):v=[math.exp((z-2)/T)for z in[2,1,0]];return[x/sum(v)for x in v]
  Ts=[.2+2.8*i/120 for i in range(121)];P=[probs(T)for T in Ts];H=[-sum(p*math.log(p)for p in ps)for ps in P]
  for kind in ['probability','entropy']:
   w,h=(300,238)if narrow else(680,260);left,right,top,bottom=50,w-17,43,h-38;parts=[];maxy=1 if kind=='probability'else 1.2
   X=lambda T:left+(T-.2)/2.8*(right-left);Y=lambda value:bottom-value/maxy*(bottom-top)
   for value in ([0,.5,1]if kind=='probability'else[0,.5,1]):
    parts.append(line(left,Y(value),right,Y(value)));parts.append(text(left-8,Y(value)+5,(str(round(value*100))+'%')if kind=='probability'else str(value),16,c['muted'],'end'))
   for T in [.5,1,2,3]:parts.append(text(X(T),h-12,str(T).removesuffix('.0'),16,c['muted'],'middle'))
   parts.append(text(right,24,'T',16,c['muted'],'end'))
   if kind=='probability':
    for k,(label,color,dash)in enumerate([('A',c['accent'],None),('B',c['second'],'7 4'),('C',c['third'],'2 4')]):
     lx=left+k*(66 if narrow else 95);parts.append(line(lx,20,lx+22,20,color,dash));parts.append(text(lx+28,25,label,16,color));d=' '.join(('M'if i==0 else'L')+f'{X(T):.2f},{Y(P[i][k]):.2f}'for i,T in enumerate(Ts));parts.append(f'<path d="{d}" fill="none" stroke="{color}" stroke-width="2.5"'+(f' stroke-dasharray="{dash}"'if dash else'')+'/>')
   else:
    parts.append(text(left,24,'H(T) / 自然対数',16,c['muted']));d=' '.join(('M'if i==0 else'L')+f'{X(T):.2f},{Y(H[i]):.2f}'for i,T in enumerate(Ts));parts.append(f'<path d="{d}" fill="none" stroke="{c["accent"]}" stroke-width="2.5"/>')
   wrap('temperature-'+kind,w,h,parts,'人工的な固定logit z=(2,1,0)から計算した、Temperatureに対する'+('候補A・B・Cの確率。順位を保ちながら確率差が縮まる。'if kind=='probability'else'エントロピー。T>0、自然対数の条件。'))
  # Physical boundaries, access and data flow. No decorative outer frame.
  if narrow:
   w,h=300,520;parts=[icon(40,6,'screen'),icon(83,2,'phone'),text(118,18,'Windows / Android',16),text(118,40,'ブラウザー・PWA',16),line(151,56,151,105,c['muted'],arrow=True),text(164,87,'Tailscale',16,c['muted']),rect(16,118,268,226,8),text(32,145,'Windows PC',18,c['accent'],weight=600),text(32,178,'資産管理アプリA',18),text(32,204,'画面への応答・計算・保存',16),icon(34,224,'folder'),text(78,246,'ソースファイル',16),icon(34,275,'data'),text(78,297,'金融データの正本',16),line(74,400,74,349,c['muted'],arrow=True),line(225,349,225,400,c['muted'],arrow=True),text(56,383,'夜間',16,c['muted'],'end'),text(244,383,'月末',16,c['muted']),icon(56,420,'market'),icon(207,420,'disk'),text(74,473,'市場公開データ',16,anchor='middle'),text(225,473,'外付けHDD',16,anchor='middle'),text(225,499,'最新3回分',16,c['muted'],'middle')]
  else:
   w,h=760,340;parts=[icon(22,120,'screen'),icon(70,116,'phone'),text(13,183,'Windows / Android',16),text(13,208,'ブラウザー・PWA',16),line(115,134,209,134,c['muted'],arrow=True),text(117,114,'Tailscale',16,c['muted']),rect(223,26,288,279,8),text(242,56,'Windows PC',19,c['accent'],weight=600),text(242,100,'資産管理アプリA',19),text(242,130,'画面への応答・計算・保存',17),icon(243,163,'folder'),text(290,184,'ソースファイル',17),icon(243,223,'data'),text(290,246,'金融データの正本',17),line(597,98,517,98,c['muted'],arrow=True),text(542,79,'夜間取得',16,c['muted']),icon(643,47,'market'),text(659,114,'市場公開データ',16,anchor='middle'),line(517,229,600,229,c['muted'],arrow=True),text(548,209,'月末',16,c['muted']),icon(642,197,'disk'),text(659,266,'外付けHDD',16,anchor='middle'),text(659,292,'最新3回分を保持',16,c['muted'],'middle')]
  wrap('asset-local-boundary',w,h,parts,'Windows・Androidの共通Web UIからTailscale経由でWindows PCのアプリへ接続する。ソースと金融データの正本はPC内に置き、夜間の市場公開情報の取得と月末の外付けHDDへのバックアップを行う。PCとネットワークの接続が前提。')
# Independent checks cover the numeric table, ordering, normalization and derivative.
checks=[]
for T,expected in[(.5,[86.7,11.7,1.6]),(1,[66.5,24.5,9.0]),(2,[50.6,30.7,18.6])]:
 ps=probs(T);assert all(abs(a*100-b)<.06 for a,b in zip(ps,expected));checks.append({'T':T,'probability':ps})
for T in[.3,.5,1,2,3]:
 ps=probs(T);mu=sum(p*z for p,z in zip(ps,[2,1,0]));v=sum(p*(z-mu)**2 for p,z in zip(ps,[2,1,0]));entropy=lambda t:-sum(p*math.log(p)for p in probs(t));h=1e-5;diff=(entropy(T+h)-entropy(T-h))/(2*h);assert abs(diff-v/T**3)<1e-6;checks.append({'T':T,'derivative':v/T**3,'finiteDifference':diff})
for T in Ts:
 ps=probs(T);assert abs(sum(ps)-1)<1e-12;assert ps[0]>ps[1]>ps[2]>0
Path('docs/visual-editorial/math-verification.json').write_text(json.dumps({'model':'finite fixed artificial logits (2,1,0), T>0, natural logarithms; not empirical outcomes','checks':checks,'normalizationAndOrderPoints':len(Ts),'pass':True},ensure_ascii=False,indent=2),encoding='utf8')
print('Representative SVG sources generated, math checks passed')



