"""Compact role/phase view of the published investigation; not a scaled timeline."""
from pathlib import Path
import html

def render(theme):
 ink,muted,line,accent=('#243439','#4a6057','#718b7e','#145b4f')if theme=='light'else('#e3ece8','#a6b9ba','#637b79','#92d5c1')
 rows=[('第1段階：初期調査・引継ぎ',80,('Bの調査','根拠を確認','証拠を引き継ぐ'),('証拠・候補を','受領し追加確認')),
 ('第2段階：引継ぎ後の約2週間',225,('追加調査・修正','には不関与','報告を待つ'),('共同で原因調査','修正を実施','クラッシュ解消')),
 ('第3段階：残存リークの再調査',370,('履歴と差分調査','候補の照合・採否','修正案と確認依頼'),('担当実装を確認','修正・効果検証','残存リーク解消'))]
 def text(x,y,s,size=16,color=None):return f'<text x="{x}" y="{y}" text-anchor="middle" font-size="{size}" fill="{color or ink}">{html.escape(s)}</text>'
 parts=[text(80,24,'私',18,accent),text(240,24,'担当者側',18,accent),text(240,46,'C担当者・委託先',14,muted)]
 for label,y,left,right in rows:
  parts.append(text(160,y,label,16,accent))
  for x,lines in [(8,left),(168,right)]:
   parts.append(f'<rect x="{x}" y="{y+13}" width="144" height="98" rx="3" fill="none" stroke="{line}"/>')
   for i,s in enumerate(lines):parts.append(text(x+72,y+39+i*24,s))
 parts.extend([text(160,522,'私の残存リーク対応：2人日',16,accent),text(160,549,'縦は段階の順序。2人日は稼働工数。',14,muted),text(160,572,'担当者側の共同作業をまとめて示す。',14,muted)])
 desc='第1段階で著者がBを調査し証拠と候補を引き継ぐ。引継ぎ後の約2週間はC担当者と委託先が調査・修正し、著者は追加調査や修正に不関与。第3段階で著者が残存リークを再調査し担当者が修正・検証。著者の残存リーク対応の稼働工数は2人日であり、経過日数の尺度ではない。'
 svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 590" width="320" height="590" role="img" aria-labelledby="title desc"><title id="title">調査の三段階と担当範囲</title><desc id="desc">'+desc+'</desc><g font-family="Yu Gothic UI,Yu Gothic,system-ui,sans-serif">'+''.join(parts)+'</g></svg>'
 return svg,590
