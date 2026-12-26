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
  LABELS.clear(); narrow=layout=='narrow'; w,h=(280,550) if narrow else (680,350)
  p=[text(w/2,22,'現在の実務経験',16,True,600)]
  titles=['ソフトウェア開発・保守','要件定義・システム設計','生成AI・RAGの業務適用']
  if narrow:
   for i,title in enumerate(titles):
    y=40+i*54; p += [box(12,y,256,46),text(140,y+29,title,16)]
   p += [path('M140 198V224',True),box(12,232,256,112,True),text(140,257,'今後の中心的な志向',15,True),text(140,285,'ビジネスアーキテクト',18,True,600),text(140,314,'業務価値から能力・構造を設計',15),text(140,375,'構想と実現を支える専門性を深める',14,True)]
   for y,title,detail in [(390,'ITストラテジスト','投資・経営資源の配分'),(464,'システムアーキテクト','要求・品質・実装・運用')]:
    p += [box(12,y,256,62,True),text(140,y+26,title,16,True,600),text(140,y+49,detail,14)]
  else:
   for i,title in enumerate(titles):
    x=8+i*226; p += [box(x,40,212,62),text(x+106,77,title,16),path(f'M{x+106} 102V116')]
   p += [path('M114 116H566'),path('M340 116V136',True),box(90,142,500,90,True),text(340,166,'今後の中心的な志向',15,True),text(340,194,'ビジネスアーキテクト',20,True,600),text(340,218,'業務価値から業務能力・業務構造を設計',16),text(340,258,'構想と実現を支える専門性を深める',15,True)]
   for x,title,detail in [(70,'ITストラテジスト','投資・経営資源の配分'),(360,'システムアーキテクト','要求・品質・実装・運用')]:
    p += [box(x,270,250,66,True),text(x+125,297,title,17,True,600),text(x+125,321,detail,15)]
  desc='現在のソフトウェア開発・保守、要件定義・システム設計、生成AI・RAGの経験を基盤に、業務価値から業務能力と企業の仕組みを設計するビジネスアーキテクトを志向する。IT戦略とシステムアーキテクチャの専門性を深め、構想から実現を支える。'
  svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-labelledby="title desc"><title id="title">現在の経験を基盤に広げたい専門領域</title><desc id="desc">{desc}</desc><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L6 3.5L0 7" fill="none" stroke="{c["line"]}" stroke-width="1.4"/></marker></defs><g font-family="Noto Sans JP, sans-serif">'+''.join(p)+'</g>'+font_style()+'</svg>\n'
  (OUT/f'career-expertise-{layout}-{theme}.svg').write_text(svg,encoding='utf-8')
print('Generated four profile-only career SVG variants')
