"""Render the profile-only career diagram using existing Noto and editorial assets."""
import base64, copy, html, io
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools import subset

OUT = Path("public/diagrams/editorial")
PALETTES = {
 "light": {"ink":"#493044", "accent":"#7b4861", "line":"#624c5c", "paper":"#eee4e9"},
 "dark": {"ink":"#f7eff3", "accent":"#e0acc6", "line":"#d0afc1", "paper":"#2d2730"},
}
FONT = TTFont("public/fonts/noto-sans-jp-400-600.woff2")
LABELS = []
def text(x,y,label,size=16,accent=False,weight=400):
 LABELS.append(label)
 return f'<text x="{x}" y="{y}" text-anchor="middle" font-size="{size}" fill="{c["accent" if accent else "ink"]}" font-weight="{weight}">{html.escape(label)}</text>'
def box(x,y,w,h,future=False):
 return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="5" fill="{c["paper"]}" stroke="{c["line"]}" stroke-width="1.5"'+(' stroke-dasharray="5 4"' if future else '')+'/>'
def path(d,arrow=False):
 return f'<path d="{d}" fill="none" stroke="{c["line"]}" stroke-width="1.5"'+(' marker-end="url(#arrow)"' if arrow else '')+'/>'
def font_style():
 chars=''.join(LABELS)+' '
 missing=set(chars)-set(chr(k) for k in FONT.getBestCmap())
 assert not missing, f"Missing font glyphs: {missing}"
 font=copy.deepcopy(FONT); font.recalcTimestamp=False
 options=subset.Options(); options.flavor='woff2'; options.recalc_timestamp=False; options.layout_features=['ccmp','locl','kern']
 tool=subset.Subsetter(options=options); tool.populate(text=chars); tool.subset(font)
 font.flavor='woff2'; stream=io.BytesIO(); font.save(stream)
 return '<style data-typography-font="noto-sans-jp">@font-face{font-family:"Noto Sans JP";font-style:normal;font-weight:400 600;font-display:swap;src:url(data:font/woff2;base64,'+base64.b64encode(stream.getvalue()).decode()+') format("woff2")}</style>'

for theme,c in PALETTES.items():
 for layout in ['wide','narrow']:
  LABELS.clear(); narrow=layout=='narrow'; w,h=(280,550) if narrow else (680,400)
  p=[box(12,8,w-24,84,True),text(w/2,32,'中心となるキャリア志向',15,True),text(w/2,61,'ビジネスアーキテクト',20,True,600),text(w/2,82,'業務価値から仕組みを設計',15)]
  p += [text(w/2,122,'経験を基に深める四領域',16,True,600)]
  labels=[['業務設計・業務改革'],['IT戦略・システム企画'],['システムアーキテクチャ'],['AI・デジタル技術の業務適用']]
  if narrow:
   labels=[['業務設計・業務改革'],['IT戦略・システム企画'],['システムアーキテクチャ'],['AI・デジタル技術の','業務適用']]
  for i,lines in enumerate(labels):
   x,y,bw,bh=(12,138+i*65,256,54) if narrow else (12+(i%2)*334,138+(i//2)*66,322,54)
   p += [box(x,y,bw,bh,True)]
   for j,label in enumerate(lines):p += [text(x+bw/2,y+(22+j*22 if len(lines)>1 else 33),label,16)]
  y=416 if narrow else 293
  p += [box(12,y,w-24,112 if narrow else 92),text(w/2,y+24,'技術的基盤：現在の実務経験',15,True),text(w/2,y+49,'ソフトウェアエンジニアリング',16,True,600)]
  if narrow:p += [text(w/2,y+74,'2016年からの開発・保守',15),text(w/2,y+98,'既存分析・設計・実装・品質保証',14)]
  else:p += [text(w/2,y+75,'2016年からの開発・保守／既存分析・設計・実装・品質保証',16)]
  desc='中心となるキャリア志向はビジネスアーキテクト。業務設計・業務改革、IT戦略・システム企画、システムアーキテクチャ、AI・デジタル技術の業務適用を支える専門領域とし、2016年からのソフトウェアエンジニアリングの実務経験を共通基盤に置く。'
  svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-labelledby="title desc"><title id="title">ビジネスアーキテクトを中心とするキャリア構造</title><desc id="desc">{desc}</desc><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L6 3.5L0 7" fill="none" stroke="{c["line"]}" stroke-width="1.4"/></marker></defs><g font-family="Noto Sans JP, sans-serif">'+''.join(p)+'</g>'+font_style()+'</svg>\n'
  (OUT/f'career-expertise-{layout}-{theme}.svg').write_text(svg,encoding='utf-8')
print('Generated four profile-only career SVG variants')
