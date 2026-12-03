"""Narrow typography for source-owned native SVGs. No original geometry is overwritten.
Derived from the earlier reflow utility, with affine curve/bar checks and ellipse handling.
Unresolved mathematical geometry is reported for dedicated editing, never silently accepted.
"""
from pathlib import Path
import xml.etree.ElementTree as E,re,json,hashlib,subprocess
NS='http://www.w3.org/2000/svg';E.register_namespace('',NS)
OUT=Path('public/diagrams/editorial');OUT.mkdir(parents=True,exist_ok=True)
manifest={};audit=[];errors=[];token_lookup={}
def tag(e): return e.tag.rsplit('}',1)[-1]
def num(v):return float(v)
def fmt(v):return format(float(v), '.3f').rstrip('0').rstrip('.') if v else '0'
def wrap(s,budget):
 lines=[];line='';length=0
 # Keep short technical acronyms (OSS, LLM, FFN) together on narrow screens.
 tokens=token_lookup.get(s) or re.findall(r'[A-Z]{2,4}|[+−-]?\d+(?:\.\d+)?|[A-Za-z][⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻½⁄₀-₉]+|.',s)
 closing='、。，．）)]}〉》」』】％%'
 for i,c in enumerate(tokens):
  n=sum(.56 if ord(ch)<128 else 1 for ch in c)
  reserve=0
  for following in tokens[i+1:]:
   if following not in closing:break
   reserve+=sum(.56 if ord(ch)<128 else 1 for ch in following)
  if line and length+n+reserve>budget and c not in closing:lines.append(line);line='';length=0
  line+=c;length+=n
 if line:lines.append(line)
 return lines

selected=set()
for row in json.loads(Path('docs/visual-editorial/article-evaluations.json').read_text(encoding='utf-8'))['rows']:
 if not row['source'].endswith('.md'):continue
 raw=Path(row['source']).read_text(encoding='utf-8')
 selected.update(Path('public'+s) for s in re.findall(r'src="(?:/Rosarium)?(/diagrams/(?!static/|editorial/)[^" ]+\.svg)"',raw))
# Use the same built-in Japanese word boundaries as the interactive SVG renderer.
labels=sorted({''.join(t.itertext()) for p in selected for t in E.fromstring(p.read_text(encoding='utf-8')).findall('.//{'+NS+'}text')})
segmented=subprocess.run(['node','scripts/segment-visual-labels.mjs'],input=json.dumps(labels,ensure_ascii=False),capture_output=True,text=True,encoding='utf-8',check=True)
token_lookup=dict(zip(labels,json.loads(segmented.stdout)))
for p in sorted(selected):
 try:
  folder=p.parent.name
  raw=p.read_text(encoding='utf-8')
  if p.name.startswith('swimlanes-'):
   from editorial_swimlane import render
   theme='dark' if '-dark.'in p.name else 'light'
   svg,height=render(theme);target=OUT/('native--'+folder+'--'+p.name)
   target.write_text(svg,encoding='utf-8');manifest['/diagrams/'+folder+'/'+p.name]={'src':'/diagrams/editorial/'+target.name,'width':320,'height':height}
   audit.append({'source':p.as_posix(),'output':target.as_posix(),'variant':'mobile','representation':'dedicated compact role/phase matrix','originalHeight':1050,'outputHeight':height,'literalLabelCopy':False,'editorialBasis':'Published crash-resolution and memory-leak chapters; roles condensed, no individual task allocation inferred; 2 person-days distinguished from two weeks','originalPreservation':'fee37ff / Git history; wide illustration unchanged'})
   continue
  for target_width in [320]:
   root=E.fromstring(raw);vb=list(map(float,root.attrib['viewBox'].split()));W,H=vb[2:];sx=(target_width-24)/W
   X=lambda x:12+x*sx
   assert not any('transform' in e.attrib for e in root.iter()),p
   texts=root.findall('.//{'+NS+'}text');original_labels=[(e,''.join(e.itertext()))for e in texts];rects=root.findall('.//{'+NS+'}rect');rows={};layout=[]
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
     if upper=='H':x=v[0]+(x if relative else 0);out.append('L'+fmt(X(x))+' '+fmt(Y(y)));continue
     if upper=='V':y=v[0]+(y if relative else 0);out.append('L'+fmt(X(x))+' '+fmt(Y(y)));continue
     coords=[]
     for k in range(0,n,2):
      a=v[k]+(x if relative else 0);b=v[k+1]+(y if relative else 0);coords.extend([X(a),Y(b)])
     x=v[-2]+(x if relative else 0);y=v[-1]+(y if relative else 0)
     out.append(upper+' '.join(fmt(v) for v in coords))
     if upper=='M':start=(x,y);cmd='l' if relative else 'L'
    return ' '.join(out)
   def geometry(e,inside_defs=False):
    name=tag(e);inside_defs=inside_defs or name=='defs'
    if inside_defs or name in ['text','title','desc','style']:return
    a=e.attrib;oldx=float(a.get('x',0));oldy=float(a.get('y',0));oldcy=float(a.get('cy','0'))
    if name=='path':a['d']=pathdata(a['d'])
    for key in ['x','x1','x2','cx']:
     if key in a:a[key]=fmt(X(float(a[key])))
    for key in ['y','y1','y2','cy']:
     if key in a:a[key]=fmt(Y(float(a[key])))
    if 'width'in a:a['width']=fmt(float(a['width'])*sx)
    if 'height'in a:
     original_height=float(a['height']);current_height=Y(oldy+original_height)-Y(oldy)
     if name=='rect' and p.stem.startswith(('moe-load-','scaling-')):assert abs(current_height-original_height)<.01,(p,'Data bar/heatmap requires affine layout')
     a['height']=fmt(current_height)
    if name in ['circle','ellipse']:
     ry=float(a.get('r',a.get('ry','0')));rx=float(a.get('r',a.get('rx','0')))
     assert abs((Y(oldcy-ry)-(oldcy-ry))-(Y(oldcy+ry)-(oldcy+ry)))<.01,(p,'Ellipse requires dedicated layout')
     e.tag='{'+NS+'}ellipse';a.pop('r',None);a['rx']=fmt(rx*sx);a['ry']=fmt(ry)
    if name in ['polygon','polyline']:
     v=list(map(float,re.findall(r'[-+]?(?:\d*\.\d+|\d+\.?\d*)',a['points'])))
     assert max(Y(v[k+1])-v[k+1] for k in range(0,len(v),2))-min(Y(v[k+1])-v[k+1] for k in range(0,len(v),2))<.01,(p,'Plot requires manual affine layout')
     a['points']=' '.join(fmt(X(v[k]))+','+fmt(Y(v[k+1])) for k in range(0,len(v),2))
    for child in e:geometry(child,inside_defs)
   # Folded-page glyphs are icons, not containers: keep their aspect ratio around the MD label.
   document_icons=[]
   if folder=='spec-reference':
    for icon in root.findall('.//{'+NS+'}path'):
     m=re.match(r'^M([0-9.]+) ([0-9.]+)h30l12 12v42h-42z',icon.get('d',''))
     if m:
      ix,iy=map(float,m.groups())
      labels=[e for e,x,y,font,lines in layout if ''.join(e.itertext())=='MD' and abs(x-(ix+21))<.01 and abs(y-(iy+34))<.01]
      assert len(labels)==1,(p,'Document icon must bind to exactly one MD label')
      document_icons.append((icon,labels[0]))
   for child in root:geometry(child)
   for e,x,y,font,lines in layout:
    e.text=None;e.set('x',fmt(X(x)));e.set('y',fmt(Y(y)));e.set('font-size',str(font));e.set('style',(e.get('style','').rstrip(';')+';' if e.get('style') else '')+f'font-size:{font}px')
    for j,line in enumerate(lines):E.SubElement(e,'{'+NS+'}tspan',{'x':fmt(X(x)),'dy':str(28 if j else 0)}).text=line
   for icon,label in document_icons:
    cx=float(label.get('x'));cy=float(label.get('y'));left=cx-16;top=cy-27
    icon.set('d',f'M{fmt(left)} {fmt(top)}h23l9 9v32h-32z M{fmt(left+23)} {fmt(top)}v9h9')
    icon.set('data-native-document-icon','32x41')
   height=Y(H);root.set('viewBox',f'0 0 {target_width} {fmt(height)}');root.set('width',str(target_width));root.set('height',fmt(height))
   target=OUT/('native--'+folder+'--'+p.name);target.write_text(E.tostring(root,encoding='unicode'),encoding='utf8')
   key='/diagrams/'+folder+'/'+p.name;manifest[key]={'src':'/diagrams/editorial/'+target.name,'width':320,'height':height}
   if folder=='ai-development-management':manifest[key]['routes']=['/cases/asset-management-app-a-architecture/development-management/']
   audit.append({'source':p.as_posix(),'originalSha256':hashlib.sha256(p.read_bytes()).hexdigest(),'sourceContentSha256':hashlib.sha256(raw.encode('utf-8')).hexdigest(),'hashNormalization':'UTF-8 with LF line endings; originalSha256 retains the measured raw bytes','output':target.as_posix(),'variant':'mobile' if target_width==320 else 'desktop','originalPreservation':'fee37ff / Git history; input is current wide presentation','allLabelsPreserved':all(''.join(e.itertext())==original for e,original in original_labels),'xMapping':{'scale':sx,'offset':12},'yExpansionRows':[{ 'y':at,'extra':extra}for at,extra in rows.items()if extra],'labels':len(texts),'originalHeight':H,'outputHeight':height})
 except (AssertionError,ValueError,KeyError) as error:
  errors.append({'source':p.as_posix(),'reason':str(error)})
Path('src/data/editorial-native-diagrams.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
Path('docs/visual-editorial/native-reflow-integrity.json').write_text(json.dumps({'assets':audit,'unresolved':errors},ensure_ascii=False,indent=2),encoding='utf-8')
print({'narrowAssets':len(audit),'unresolved':errors})
