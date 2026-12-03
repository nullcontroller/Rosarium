import html
from pathlib import Path
out=Path('public/diagrams/editorial')
for theme,ink,muted,line,accent in [('light','#243439','#4a6057','#718b7e','#145b4f'),('dark','#e3ece8','#a6b9ba','#637b79','#92d5c1')]:
 for layout in ['wide','narrow']:
  narrow=layout=='narrow';w=300 if narrow else 680;h=375 if narrow else 300
  nodes=[(72,35,'IT戦略・企画','価値と構想'),(228,35,'DX','業務・組織の変革'),(72,130,'システム設計','技術による実現'),(228,130,'AI・数理','基礎原理')] if narrow else [(100,55,'IT戦略・企画','価値と構想'),(270,55,'DX','業務・組織の変革'),(440,55,'システム設計','技術による実現'),(610,55,'AI・数理','基礎原理')]
  cx=w/2;cy=230 if narrow else 160
  parts=[]
  for x,y,title,detail in nodes:
   # Directionless lines indicate related viewpoints, not a workflow or measured causality.
   if not narrow: parts.append(f'<path d="M{x},{y+42} L{x},{y+58} L{cx},{cy-22}" fill="none" stroke="{line}" stroke-width="1.2"/>')
   parts.append(f'<circle cx="{x}" cy="{y-17}" r="4" fill="none" stroke="{accent}" stroke-width="1.6"/>')
   parts.append(f'<text x="{x}" y="{y+5}" text-anchor="middle" font-size="17" fill="{accent}">{title}</text><text x="{x}" y="{y+28}" text-anchor="middle" font-size="14" fill="{muted}">{detail}</text>')
  if narrow: parts.append(f'<path d="M18,174v12H282v-12 M150,186v20" fill="none" stroke="{line}" stroke-width="1.2"/>')
  parts.append(f'<text x="{cx}" y="{cy}" text-anchor="middle" font-size="19" fill="{ink}">事例</text><text x="{cx}" y="{cy+24}" text-anchor="middle" font-size="14" fill="{muted}">具体的な問題解決・設計判断</text>')
  bottom=h-56
  parts.append(f'<path d="M14,{bottom-15} H{w-14}" stroke="{line}"/><text x="{cx}" y="{bottom+8}" text-anchor="middle" font-size="17" fill="{accent}">用語・数式集</text><text x="{cx}" y="{bottom+31}" text-anchor="middle" font-size="14" fill="{muted}">各領域を支える共通知識</text>')
  career_y=cy+65 if narrow else cy+53
  parts.append(f'<text x="{cx}" y="{career_y}" text-anchor="middle" font-size="15" fill="{ink}">キャリア：経験・専門性・方向性</text>')
  desc='四つの専門領域は対等な視点として事例に関係する。キャリアは著者の経験と専門性を示し、用語・数式集は領域共通の知識基盤となる。線は処理順や因果関係ではない。'
  svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-labelledby="title desc"><title id="title">Rosariumの知識体系</title><desc id="desc">{html.escape(desc)}</desc><g font-family="Yu Gothic UI,Yu Gothic,system-ui,sans-serif">'+''.join(parts)+'</g></svg>'
  (out/f'knowledge-map-{layout}-{theme}.svg').write_text(svg,encoding='utf-8')
