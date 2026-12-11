"""Prepare self-hosted Noto fonts from official TTF inputs using FontTools.
Production builds need no Python or font service. Run after building retained content:
 python scripts/prepare-typography-fonts.py --sans FONT.ttf --serif FONT.ttf
Requires authoring-only fonttools[woff]; no application dependency is added.
"""
import argparse,base64,hashlib,io,json,re,copy
from html import unescape
from pathlib import Path
from html.parser import HTMLParser
from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.varLib.instancer import instantiateVariableFont
class Text(HTMLParser):
 def __init__(self):super().__init__();self.skip=0;self.heading=0;self.all='';self.head=''
 def handle_starttag(self,t,a):
  if t in ('script','style'):self.skip+=1
  if t in ('h1','h2'):self.heading+=1
 def handle_endtag(self,t):
  if t in ('script','style'):self.skip=max(0,self.skip-1)
  if t in ('h1','h2'):self.heading=max(0,self.heading-1)
 def handle_data(self,s):
  if not self.skip:
   self.all+=s
   if self.heading:self.head+=s
p=argparse.ArgumentParser();p.add_argument('--sans',required=True);p.add_argument('--serif',required=True);args=p.parse_args()
common=''.join(chr(c) for c in range(32,127))+'　、。，．・：；？！ー々「」『』（）［］【】〈〉《》〜～…―−±×÷→←↑↓0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
corpus=Text()
for f in Path('dist').rglob('*.html'):corpus.feed(f.read_text(encoding='utf8'))
records=json.loads(Path('docs/visual-quality/flow-palette-audit.json').read_text(encoding='utf8'));assets=[r['asset'] for r in records if r.get('nonColourSha256')]
originals={a:re.sub(r'<style data-typography-font="noto-sans-jp">.*?</style>','',Path('public'+a).read_text(encoding='utf8'),flags=re.S) for a in assets}
for svg in originals.values():
 t=Text();t.feed(svg);corpus.all+=t.all
sans=instantiateVariableFont(TTFont(args.sans),{'wght':(400,600)},inplace=True)
serif=instantiateVariableFont(TTFont(args.serif),{'wght':600},inplace=True)

def font_bytes(font,chars):
 f=copy.deepcopy(font);f.recalcTimestamp=False
 if 'gvar' in f:f['gvar'].variations={g:f['gvar'].variations.get(g,[]) for g in f.getGlyphOrder()}
 options=subset.Options();options.flavor='woff2';options.recalc_timestamp=False;options.layout_features=['ccmp','locl','kern']
 sub=subset.Subsetter(options=options);sub.populate(text=''.join(sorted(set(chars))));sub.subset(f);f.flavor='woff2';b=io.BytesIO();f.save(b);return b.getvalue()
out=Path('public/fonts');out.mkdir(exist_ok=True)
manifest=[]
for name,font,chars in [('noto-sans-jp-400-600',sans,corpus.all+common),('noto-serif-jp-600',serif,corpus.head+common)]:
 data=font_bytes(font,chars);(out/(name+'.woff2')).write_bytes(data);manifest.append({'file':name+'.woff2','bytes':len(data),'sha256':hashlib.sha256(data).hexdigest(),'characters':len(set(chars))})
cache={};embedded=0
for asset,svg in originals.items():
 # Replace only typography; preserve colour, labels, geometry and responsive variants.
 t=Text();t.feed(svg);chars=''.join(sorted(set(t.all+' ')));key=hashlib.sha256(chars.encode()).hexdigest()
 if key not in cache:cache[key]=font_bytes(sans,chars)
 data=cache[key];face='@font-face{font-family:"Noto Sans JP";font-style:normal;font-weight:400 600;font-display:swap;src:url(data:font/woff2;base64,'+base64.b64encode(data).decode()+') format("woff2")}';svg=re.sub(r'font-family="[^"]+"','font-family="Noto Sans JP, sans-serif"',svg)
 # Decode XML entities inside style text before matching CSS declarations: the
 # semicolon in &apos; is not a declaration separator.
 svg=re.sub(r'(<style\b[^>]*>)([\s\S]*?)(</style>)',lambda m:m[1]+re.sub(r'font-family:[^;}]+','font-family:"Noto Sans JP",sans-serif',unescape(m[2]).replace(';Noto Sans JP\',sans-serif',''))+m[3],svg)
 svg=re.sub(r'font-weight="(?:650|700|800|900)"','font-weight="600"',svg);svg=re.sub(r'font-weight:(?:650|700|800|900)','font-weight:600',svg)
 svg=svg.replace('</svg>','<style data-typography-font="noto-sans-jp">'+face+'</style></svg>')
 Path('public'+asset).write_text(svg,encoding='utf8');embedded+=len(data)
print(json.dumps({'fonts':manifest,'svgFiles':len(assets),'uniqueSvgSubsets':len(cache),'embeddedFontBytes':embedded},ensure_ascii=False,indent=2))
