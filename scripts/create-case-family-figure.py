from pathlib import Path
for theme,ink,muted,line,accent in [('light','#243439','#4a6057','#718b7e','#145b4f'),('dark','#e3ece8','#a6b9ba','#637b79','#92d5c1')]:
 for layout in ['wide','narrow']:
  small=layout=='narrow';w=300 if small else 680;h=260 if small else 230;x1=73 if small else 170;x2=228 if small else 510
  parts=[]
  for x,title,lines in [(x1,'業務実務事例',['実際の課題・担当','設計判断・確認結果']),(x2,'個人開発事例',['企画・設計・開発','運用での実践'])]:
   parts.append(f'<text x="{x}" y="34" text-anchor="middle" fill="{accent}" font-size="18">{title}</text>')
   for i,l in enumerate(lines):parts.append(f'<text x="{x}" y="{61+i*23}" text-anchor="middle" fill="{ink}" font-size="14">{l}</text>')
  parts.append(f'<path d="M{x1},98 V141" fill="none" stroke="{line}" stroke-width="1.5" marker-end="url(#arrow)"/><text x="{x1+13}" y="125" fill="{muted}" font-size="14">派生</text>')
  parts.append(f'<text x="{x1}" y="169" text-anchor="middle" fill="{accent}" font-size="18">仮想設計事例</text><text x="{x1}" y="195" text-anchor="middle" fill="{ink}" font-size="14">条件を変えた設計</text><text x="{x1}" y="218" text-anchor="middle" fill="{ink}" font-size="14">判断と検証方法</text>')
  if small:parts.append(f'<path d="M156,10V238" fill="none" stroke="{line}" stroke-dasharray="3 5"/>')
  svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-labelledby="title desc"><title id="title">実務・個人開発と仮想設計の関係</title><desc id="desc">業務実務事例と個人開発事例は対等な区分。業務実務から条件を変えた仮想設計が派生する。仮想設計は実際の業務成果ではない。</desc><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0L6,3.5L0,7" fill="none" stroke="{line}"/></marker></defs><g font-family="Yu Gothic UI,Yu Gothic,system-ui,sans-serif">'+''.join(parts)+'</g></svg>'
  Path(f'public/diagrams/editorial/case-families-{layout}-{theme}.svg').write_text(svg,encoding='utf-8')
