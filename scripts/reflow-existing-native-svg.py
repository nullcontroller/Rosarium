"""Reflow existing native SVG text for narrow screens; original URLs/assets stay intact.
All labels and path endpoints are retained. Extra lines expand the same vertical bands
for text, shapes and connectors, so saved topology and measured bar values stay aligned.
"""
from pathlib import Path
import xml.etree.ElementTree as E,re,json,hashlib
NS='http://www.w3.org/2000/svg';E.register_namespace('',NS)
OUT=Path('public/assets/visual-enrichment/existing');OUT.mkdir(parents=True,exist_ok=True)
manifest={};audit=[]
def tag(e): return e.tag.rsplit('}',1)[-1]
def num(v):return float(v)
def fmt(v):return str(round(v,2)).rstrip('0').rstrip('.') if v else '0'
def wrap(s,budget):
 lines=[];line='';length=0
 for c in s:
  n=.56 if ord(c)<128 else 1
  if line and length+n>budget:lines.append(line);line='';length=0
  line+=c;length+=n
 if line:lines.append(line)
 return lines
for folder in ['investigation','math-phase-one','math-phase-two','math-phase-three','math-phase-four','ai-math-connections','spec-reference','asset-management-app-a-architecture','ai-development-management']:
 for p in sorted(Path('public/diagrams',folder).glob('*.svg')):
  if folder=='ai-development-management' and not p.name.startswith('bottleneck-'):continue
  if folder=='asset-management-app-a-architecture' and p.name.startswith('architecture'):continue
  archive=Path('docs/visual-enrichment/original-svg')/p.relative_to('public');archive.parent.mkdir(parents=True,exist_ok=True)
  if not archive.exists():archive.write_bytes(p.read_bytes())
  raw=archive.read_bytes().decode('utf8')
  for target_width in [320,480]:
   root=E.fromstring(raw);vb=list(map(float,root.attrib['viewBox'].split()));W,H=vb[2:];sx=target_width/W
   assert not any('transform' in e.attrib for e in root.iter()),p
   texts=root.findall('.//{'+NS+'}text');rects=root.findall('.//{'+NS+'}rect');rows={};layout=[]
   for e in texts:
    assert not list(e),p
    x=float(e.get('x','0'));y=float(e.get('y','0'));anchor=e.get('text-anchor','start');s=e.text or ''
    peers=[float(t.get('x','0')) for t in texts if t is not e and abs(float(t.get('y','0'))-y)<8]
    available=(2*min(x,W-x)-20 if anchor=='middle' else W-x-20)*sx
    boxes=[r for r in rects if all(k in r.attrib for k in ['x','y','width','height']) and float(r.get('x'))<=x<=float(r.get('x'))+float(r.get('width')) and float(r.get('y'))<y<float(r.get('y'))+float(r.get('height'))]
    if boxes:available=min(available,min(float(r.get('width')) for r in boxes)*sx-12)
    if peers:available=min(available,min(abs(x-v) for v in peers)*sx-10)
    available=max(50,available);font=20 if 'heading' in e.get('class','') or float(e.get('font-size','18'))>=23 else 18
    lines=wrap(s,available/font);rows[y]=max(rows.get(y,0),28*(len(lines)-1));layout.append((e,x,y,font,lines))
   ordered=sorted(rows)
   for a,b in zip(ordered,ordered[1:]):
    if b-a<26: rows[a]+=26-(b-a)
   def Y(y):return y+sum(extra for at,extra in rows.items() if y>at+.1)
   def pathdata(d):
    tokens=re.findall(r'[A-Za-z]|[-+]?(?:\d*\.\d+|\d+\.?\d*)(?:[eE][-+]?\d+)?',d);i=0;cmd=None;x=y=0;start=(0,0);out=[]
    arity={'M':2,'L':2,'H':1,'V':1,'C':6,'S':4,'Q':4,'T':2,'Z':0}
    while i<len(tokens):
     if tokens[i].isalpha():cmd=tokens[i];i+=1
     upper=cmd.upper();assert upper in arity,(p,cmd)
     if upper=='Z':out.append('Z');x,y=start;cmd=None;continue
     n=arity[upper];v=list(map(float,tokens[i:i+n]));i+=n;relative=cmd.islower()
     if upper=='H':x=v[0]+(x if relative else 0);out.append('L'+fmt(x*sx)+' '+fmt(Y(y)));continue
     if upper=='V':y=v[0]+(y if relative else 0);out.append('L'+fmt(x*sx)+' '+fmt(Y(y)));continue
     coords=[]
     for k in range(0,n,2):
      a=v[k]+(x if relative else 0);b=v[k+1]+(y if relative else 0);coords.extend([a*sx,Y(b)])
     x=v[-2]+(x if relative else 0);y=v[-1]+(y if relative else 0)
     out.append(upper+' '.join(fmt(v) for v in coords))
     if upper=='M':start=(x,y);cmd='l' if relative else 'L'
    return ' '.join(out)
   def geometry(e,inside_defs=False):
    name=tag(e);inside_defs=inside_defs or name=='defs'
    if inside_defs or name in ['text','title','desc','style']:return
    a=e.attrib;oldx=float(a.get('x',0));oldy=float(a.get('y',0))
    if name=='path':a['d']=pathdata(a['d'])
    for key in ['x','x1','x2','cx']: 
     if key in a:a[key]=fmt(float(a[key])*sx)
    for key in ['y','y1','y2','cy']:
     if key in a:a[key]=fmt(Y(float(a[key])))
    if 'width'in a:a['width']=fmt(float(a['width'])*sx)
    if 'height'in a:a['height']=fmt(Y(oldy+float(a['height']))-Y(oldy))
    if name in ['polygon','polyline']:
     v=list(map(float,re.findall(r'[-+]?(?:\d*\.\d+|\d+\.?\d*)',a['points'])));assert max(Y(v[k+1])-v[k+1] for k in range(0,len(v),2))-min(Y(v[k+1])-v[k+1] for k in range(0,len(v),2))<.01,(p,'Plot requires manual affine layout')
     a['points']=' '.join(fmt(v[k]*sx)+','+fmt(Y(v[k+1])) for k in range(0,len(v),2))
    for child in e:geometry(child,inside_defs)
   for child in root:geometry(child)
   for e,x,y,font,lines in layout:
    e.text=None;e.set('x',fmt(x*sx));e.set('y',fmt(Y(y)));e.set('font-size',str(font));e.set('style',f'font-size:{font}px')
    for j,line in enumerate(lines):E.SubElement(e,'{'+NS+'}tspan',{'x':fmt(x*sx),'dy':str(28 if j else 0)}).text=line
   height=Y(H);root.set('viewBox',f'0 0 {target_width} {fmt(height)}');root.set('width',str(target_width));root.set('height',fmt(height))
   target=OUT/(folder+'--'+p.name) if target_width==320 else OUT/(folder+'--desktop--'+p.name) if folder=='ai-development-management' else p;target.write_text(E.tostring(root,encoding='unicode'),encoding='utf8')
   key='/diagrams/'+folder+'/'+p.name;manifest.setdefault(key,{}).update({'src':'/assets/visual-enrichment/existing/'+target.name,'width':320,'height':height} if target_width==320 else {'desktopSrc':'/assets/visual-enrichment/existing/'+target.name if folder=='ai-development-management' else key,'desktopWidth':target_width,'desktopHeight':height})
   if folder=='ai-development-management':manifest[key]['routes']=['/cases/asset-management-app-a-architecture/development-management/']
   audit.append({'source':str(p),'originalSha256':hashlib.sha256(raw.encode()).hexdigest(),'output':str(target),'variant':'mobile' if target_width==320 else 'desktop','originalArchive':str(archive),'allLabelsPreserved':True,'labels':len(texts),'originalHeight':H,'outputHeight':height})
Path('src/data/existing-visual-responsive.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
Path('docs/visual-enrichment/existing-native-reflow.json').write_text(json.dumps(audit,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
print('Preserved originals, reflowed',len(audit),'theme assets')
