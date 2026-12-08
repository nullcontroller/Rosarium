from pathlib import Path
import html,re
out=Path('public/diagrams/ai-design-essays')
for theme in ['light','dark']:
 c={'text':'#243439','line':'#527d70','fill':'#edf2e9'} if theme=='light' else {'text':'#e3ece8','line':'#8db9a8','fill':'#24383a'}
 for mode in ['wide','narrow']:
  W,H=(680,542) if mode=='wide' else (280,978)
  title='過去・現在・再設計案の業務フロー'
  desc='架空の例。過去は転記と照合で情報を渡し、現在は自動連携と従来の手作業が併存する。再設計案では必要な検知を維持し、正常データを後工程へ渡し、異常は担当者が確認・是正する。'
  a=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-labelledby="title desc"><title id="title">{title}</title><desc id="desc">{desc}</desc><defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="{c["line"]}"/></marker></defs><g font-family="Yu Gothic UI,Yu Gothic,system-ui,sans-serif">']
  def text(x,y,s,size=17):a.append(f'<text x="{x}" y="{y}" text-anchor="middle" font-size="{size}" fill="{c["text"]}">{html.escape(s)}</text>')
  def box(x,y,w,h,lines,dash=False):
   a.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="5" fill="{c["fill"]}" stroke="{c["line"]}" stroke-width="1.5"'+(' stroke-dasharray="5 4"' if dash else '')+'/>')
   for i,s in enumerate(lines):text(x+w/2,y+h/2+6+(i-(len(lines)-1)/2)*23,s)
  def path(s):a.append(f'<path d="{s}" fill="none" stroke="{c["line"]}" stroke-width="1.6" marker-end="url(#arrow)"/>')
  if mode=='wide':
   for y,label in [(25,'過去：連携できなかった'),(178,'現在（As-Is）：技術と手順が不一致'),(358,'再設計案（To-Be）：目的に必要な確認を残す')]:text(340,y,label,18)
   for y,mid in [(45,['手動の転記・照合']),(198,['自動連携']),(378,['自動連携','必要な異常検知'])]:
    box(5,y,170,64,['Aの確定データ']);box(235,y,190,64,mid);box(485,y,190,64,['B・後工程へ']);path(f'M175 {y+32}H235');path(f'M425 {y+32}H485')
   text(340,133,'正しい情報を渡すため、人が補っていた',16)
   box(235,282,190,48,['再入力・全件照合'],True);text(549,312,'従来手順も残存',16)
   path('M330 442V474');text(402,465,'異常時',15);text(455,398,'正常',15);box(235,480,190,48,['例外確認・是正']);text(550,512,'是正後に再検証',16)
  else:
   text(140,25,'過去：連携できなかった',18)
   for y,lines in [(45,['Aの確定データ']),(121,['手動の転記・照合']),(197,['B・後工程へ'])]:box(30,y,220,48,lines)
   path('M140 93V121');path('M140 169V197')
   text(140,288,'現在（As-Is）',18);text(140,313,'技術が変わっても手順は残る',16)
   for y,lines in [(332,['Aの確定データ']),(408,['自動連携']),(484,['B・後工程へ'])]:box(30,y,220,48,lines)
   path('M140 380V408');path('M140 456V484');box(30,550,220,48,['残存：再入力・全件照合'],True)
   text(140,641,'再設計案（To-Be）',18)
   for y,h,lines in [(661,48,['Aの確定データ']),(737,66,['自動連携','必要な異常検知']),(839,48,['B・後工程へ']),(918,48,['例外確認・是正'])]:box(30,y,220,h,lines)
   path('M140 709V737');path('M140 803V839');text(166,826,'正常',15)
   path('M30 770H12V942H30');text(140,909,'異常時は是正・再検証',15)
  a.append('</g></svg>');(out/f'integration-and-residual-work-{mode}-{theme}.svg').write_text(''.join(a)+'\n',encoding='utf-8')
p=Path('src/content/essays/rethink-work-before-ai.md');s=p.read_text(encoding='utf-8');s=s.replace('width="680" height="310"','width="680" height="542"').replace('width="280" height="620"','width="280" height="978"');s=s.replace('連携が変わっても、手順が残るを拡大表示','過去・現在・再設計案の業務フローを拡大表示');s=s.replace('架空の企業の説明用モデル。自動連携の実現後も残った転記・照合の必要性を再確認し、不要な作業と必要な統制・例外処理を分ける。','架空の業務フロー。過去の手作業、現在の自動連携と残存手順、不要な作業を除いた再設計案を比較する。再設計案でも正常データの受渡しと異常の確認・是正を分け、必要な統制を維持する。');p.write_text(s,encoding='utf-8')
