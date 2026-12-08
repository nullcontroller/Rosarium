"""Project-local SVG originals using the existing editorial wide/narrow markup and palette.
No data, fonts, libraries or external services are embedded. All arrows have semantic meaning.
"""
from pathlib import Path
import html,json
ROOT=Path('public/diagrams/ai-design-essays');ROOT.mkdir(parents=True,exist_ok=True)
FIGS={
'business-existence':('retire-work-before-ai','Eliminateを先に問うが、先に実行はしない','廃止の前に、必要性と影響を確認する','目的・利用・義務を確かめ、不要という根拠がある場合だけ影響確認を経て廃止を検討する。必要又は不明なら調査・簡素化・実行方式の比較へ進む。'),
'retirement-boundary':('software-feature-retirement','非表示は、廃止の完了条件にならない','画面と実行経路は別の境界','非表示では入口を隠してもバックグラウンド処理と保存領域は残る。廃止では対象処理を止め、残す保存データへの経路を別に維持する。'),
'debt-principal':('ai-technical-debt-and-maintenance','元本と利息は、異なる費用である','同じ変更を、異なる構造で考える','負債を残す経路は変更ごとに追加の調査や修正を要し得る。返済する経路は先に整理と検証の費用を払い、その後の追加負担を減らすことを狙う。費用の尺度を示さない。'),
'debt-capacity':('ai-technical-debt-and-maintenance','発見から返済までを、通常の変更管理へ入れる','取り込む速さと、維持する仕事を分ける','変更候補は理解と検証を経て採用する。未確認の候補は保留する。採用後も運用と負債の観測を行い、次の変更と資源配分へ戻す。流入が確認能力を超えると保留が増え得る。'),
'review-oracle':('human-ai-collaborative-review','100を108にする実装は、なぜテストに通るのか','正しい期待値は、要求から作る','架空の10パーセント加算要求では100の期待値は110。誤実装の結果108を期待値へ転記すると一致してしまう。要求からの独立計算110と比較すれば不一致を検出できる。'),
'review-paths':('human-ai-collaborative-review','人間とAIに、同じ実物を見る経路を用意する','結論を引き継がず、根拠へ戻る','要求と対象版を共有し、Codexの実装・テスト、セリーヌの根拠・論理の評価、著者の実物・目的の評価を照合する。不一致は根拠と対象版へ戻って確認し、人間が最終判断する。')}
class Canvas:
 def __init__(self,w,h,dark):
  self.w=w;self.h=h;self.p=[];self.ink,self.muted,self.line,self.fill=('#e3ece8','#a6b9ba','#92b4aa','#243d36') if dark else ('#243439','#4a6057','#527d70','#edf2e9')
 def t(self,x,y,lines,size=18,bold=False):
  if isinstance(lines,str):lines=[lines]
  for i,s in enumerate(lines):self.p.append(f'<text x="{x}" y="{y+i*24}" text-anchor="middle" font-size="{size}" font-weight="{700 if bold else 400}" fill="{self.ink}">{html.escape(s)}</text>')
 def box(self,x,y,w,h,lines,dash=False):
  self.p.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="5" fill="{self.fill}" stroke="{self.line}" stroke-width="1.5" '+('stroke-dasharray="5 4"' if dash else '')+'/>');self.t(x+w/2,y+h/2-(len(lines)-1)*12+6,lines)
 def a(self,d):self.p.append(f'<path d="{d}" fill="none" stroke="{self.line}" stroke-width="1.6" marker-end="url(#arrow)"/>')
 def svg(self,title,desc):return f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.w}" height="{self.h}" viewBox="0 0 {self.w} {self.h}" role="img" aria-labelledby="title desc"><title id="title">{html.escape(title)}</title><desc id="desc">{html.escape(desc)}</desc><defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="{self.line}"/></marker></defs><g font-family="Yu Gothic UI,Yu Gothic,system-ui,sans-serif">'+''.join(self.p)+'</g></svg>\n'
def draw(key,narrow,dark):
 w=280 if narrow else 680
 if key=='business-existence':
  c=Canvas(w,514 if narrow else 320,dark)
  if narrow:
   c.box(20,8,240,62,['目的・利用・義務を確認']);c.a('M140 70V104');c.box(20,106,240,62,['必要性の根拠はあるか']);
   c.a('M76 168V210');c.t(72,198,'不要',15);c.box(12,214,122,74,['他工程と','統制を確認']);c.a('M76 288V334');c.box(12,338,122,78,['廃止可否を','権限者が判断']);
   c.a('M206 168V210');c.t(204,198,'必要・不明',15);c.box(146,214,122,74,['必要なら維持','不明なら調査']);c.a('M206 288V334');c.box(146,338,122,78,['簡素化・方式','を比較する']);c.t(140,460,['AI活用は、残す業務の','実行方式の一つ'],16)
  else:
   c.box(8,22,192,68,['目的・利用・義務','を確認']);c.a('M200 56H244');c.box(246,22,184,68,['必要性の根拠']);c.a('M338 90V132H116V158');c.t(202,126,'不要と判断できる根拠',16);c.box(12,162,210,64,['他工程・統制を確認']);c.a('M222 194H264');c.box(266,162,180,64,['廃止可否を判断']);c.a('M430 56H476');c.t(552,22,'必要・不明',16);c.box(478,32,194,64,['維持・追加調査']);c.a('M574 96V158');c.box(478,162,194,64,['簡素化・方式比較']);c.t(340,283,'AIは、残す業務の実行方式の一つ',17)
 elif key=='retirement-boundary':
  c=Canvas(w,480 if narrow else 280,dark)
  if narrow:
   c.t(140,23,'非表示：入口を隠す',18,True);c.box(20,40,240,55,['画面には出さない'],True);c.a('M140 95V125');c.box(20,129,240,65,['処理・キャッシュは残る']);c.t(140,251,'廃止：責務とデータを分ける',17,True);c.box(20,268,240,65,['対象処理は停止・撤去']);c.box(10,384,114,65,['残す機能']);c.a('M124 416H152');c.box(156,384,114,65,['保存データ']);c.t(140,367,'別の利用経路は維持',16)
  else:
   c.t(162,25,'非表示',19,True);c.box(12,45,300,65,['画面には出さない'],True);c.a('M162 110V145');c.box(12,149,300,65,['処理・キャッシュは残る']);c.t(518,25,'廃止',19,True);c.box(368,45,300,65,['対象処理は停止・撤去']);c.box(368,149,126,65,['残す機能']);c.a('M494 181H536');c.box(540,149,128,65,['保存データ']);c.t(518,245,'別の利用経路は維持',17)
 elif key=='debt-principal':
  c=Canvas(w,468 if narrow else 290,dark)
  if narrow:
   c.t(140,24,'負債を残す経路',18,True);c.box(18,42,244,65,['既存構造へ変更']);c.a('M140 107V142');c.box(18,146,244,65,['変更時の追加負担：利息']);c.t(140,260,'返済する経路',18,True);c.box(18,278,244,65,['整理・検証の費用：元本']);c.a('M140 343V378');c.box(18,382,244,65,['以後の追加負担を減らす'])
  else:
   c.t(100,30,'同じ変更要求',18,True);c.box(10,52,180,65,['既存構造を残す']);c.a('M190 84H238');c.box(242,52,420,65,['変更時に余分な調査・修正：利息']);c.box(10,174,180,65,['構造を改善する']);c.a('M190 206H238');c.box(242,174,200,65,['整理・検証：元本']);c.a('M442 206H478');c.box(482,174,180,65,['追加負担を減らす']);c.t(340,276,'概念比較。費用の大小・回収時期は示さない',16)
 elif key=='debt-capacity':
  c=Canvas(w,538 if narrow else 320,dark)
  if narrow:
   c.box(20,8,240,62,['変更候補の流入']);c.a('M140 70V108');c.box(20,112,240,62,['理解・検証']);c.a('M76 174V230');c.a('M204 174V230');c.box(8,234,128,74,['未確認','保留する'],True);c.box(144,234,128,74,['確認済み','採用する']);c.a('M208 308V356');c.box(20,360,240,62,['運用・負債を観測']);c.t(140,475,['観測を次の変更と','資源配分へ戻す'],17)
  else:
   for x,lines in [(8,['変更候補']),(242,['理解・検証']),(476,['採用・運用'])]:c.box(x,24,196,68,lines)
   c.a('M204 58H238');c.a('M438 58H472');c.a('M340 92V146');c.box(242,150,196,64,['未確認の候補を保留'],True);c.a('M574 92V246H210');c.box(8,214,196,66,['負債と負荷を観測']);c.t(450,286,'観測を次の変更と資源配分へ戻す',17)
 elif key=='review-oracle':
  c=Canvas(w,528 if narrow else 352,dark)
  if narrow:
   c.box(20,8,240,62,['要求：10%を加算']);c.a('M76 70V132');c.a('M204 70V132');c.t(76,108,'実装経路',14);c.t(204,108,'独立計算',14);c.box(8,136,128,86,['入力100','8%で108']);c.box(144,136,128,86,['入力100','10%で110']);c.a('M76 222V278');c.a('M204 222V278');c.box(8,282,128,86,['108を転記','結果と一致']);c.box(144,282,128,86,['108 ≠ 110','誤りを検出']);c.t(140,429,['「一致」と「要求を満たす」は','同じではない'],17);c.t(140,501,'架空計算・丸めなし',16)
  else:
   c.box(10,8,660,54,['要求：入力値に10%を加算']);c.a('M156 62V113');c.a('M524 62V113');c.t(156,95,'実装経路',16);c.t(524,95,'要求からの独立計算',16);c.box(10,117,292,66,['入力100 → 誤実装108']);c.box(378,117,292,66,['100 × 1.10 = 110']);c.a('M156 183V224');c.a('M524 183V224');c.box(10,228,292,74,['108を期待値へ転記','一致しても要求を満たさない']);c.box(378,228,292,74,['結果108 ≠ 期待値110','誤りを検出']);c.t(340,342,'架空計算。税制・実制度ではなく、丸めも考慮しない',16)
 elif key=='review-paths':
  c=Canvas(w,650 if narrow else 354,dark)
  if narrow:
   c.box(20,8,240,62,['要求・原資料・対象版']);c.a('M140 70V101');c.t(140,128,'以下は並列の確認経路',16)
   for y,lines in [(146,['Codex：実装・テスト']),(242,['セリーヌ：根拠と論理']),(338,['著者：実物と利用目的'])]:c.box(20,y,240,62,lines)
   c.t(140,445,['判断を照合する','不一致は根拠へ戻す'],17);c.a('M140 474V508');c.box(20,512,240,70,['人間による最終受入']);c.t(140,623,'担当範囲は排他的ではない',16)
  else:
   c.box(214,8,252,62,['要求・原資料・対象版']);
   for x,lines in [(8,['Codex','実装・テスト']),(242,['セリーヌ','根拠・論理']),(476,['著者','実物・目的'])]:
    c.a(f'M{340 if x==242 else (258 if x==8 else 422)} 70V90H{x+98}V117');c.box(x,121,196,78,lines)
   c.a('M106 199V246');c.a('M340 199V246');c.a('M574 199V246');c.box(10,250,660,68,['三者の判断を照合し、人間が最終受入を決める']);c.t(340,347,'不一致は多数決にせず、根拠と対象版へ戻す',16)
 return c
ledger=[]
for key,(slug,section,title,desc) in FIGS.items():
 assets=[]
 for narrow in [False,True]:
  for dark in [False,True]:
   c=draw(key,narrow,dark);name=f'{key}-{"narrow" if narrow else "wide"}-{"dark" if dark else "light"}.svg';(ROOT/name).write_text(c.svg(title,desc),encoding='utf8');assets.append({'path':'/diagrams/ai-design-essays/'+name,'width':c.w,'height':c.h})
 file=Path('src/content/essays/'+slug+'.md');s=file.read_text(encoding='utf-8-sig')
 parts=['<figure class="diagram diagram-static editorial-figure">']
 for i,layout in enumerate(['wide','narrow']):
  parts.append(f'<div class="editorial-{layout}">')
  for a,theme in zip(assets[i*2:i*2+2],['light','dark']):parts.append(f'<a class="diagram-{theme}" href="{a["path"]}" aria-label="{title}を拡大表示"><img class="diagram-{theme}" src="{a["path"]}" width="{a["width"]}" height="{a["height"]}" alt="{desc}" loading="lazy" decoding="async" /></a>')
  parts.append('</div>')
 parts.append('</figure>');token='{{figure:'+key+'}}'
 if token in s:file.write_text(s.replace(token,'\n'.join(parts)),encoding='utf8')
 ledger.append({'id':key,'article':'essays/'+slug,'section':section,'title':title,'purpose':desc,'decision':'新規採用。条件分岐、境界又は独立経路の関係を可視化。単なる本文要約はしない。','assets':assets})
Path('docs/ai-design-essays-20261208/figures.json').write_text(json.dumps(ledger,ensure_ascii=False,indent=2),encoding='utf8')
print('Created',len(ledger),'figures and',len(ledger)*4,'SVG variants')
