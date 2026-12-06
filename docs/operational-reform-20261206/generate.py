from pathlib import Path
import json,re
from html import escape as E
r=Path('docs/operational-reform-20261206');out=Path('public/diagrams/editorial');p=Path('src/content/essays/ai-operational-reform-and-strategist.md');s=p.read_text(encoding='utf-8-sig')
prior=json.loads(Path('docs/it-investment-conclusion-20261206/figures.json').read_text(encoding='utf-8'))
reuse={'habit':'cycle','capability':'capability','organization':'boundary'}
meta=[]
for key,value in reuse.items():
 f=dict(next(x for x in prior if x['id']==value));f['id']=key;f['reuse']=True;f['reason']='同じ説明目的の既存資材を再利用。技術や実績を追加せず、本文で説明用モデルと明示する。';meta.append(f)
defs={
 'analysis':('申請業務の境界とタスクの構造','仮想の申請業務を、申請者、申請内容、受付・確認、決定・記録、結果利用者のSIPOCで捉え、入力・処理・出力と業務目標から分解したタスクを対応させる。実行計画では不備時に確認へ戻る。','情報の流れと目標分解の違いを同じ例で示す。',390,880),
 'redesign':('申請業務の現状と改善案','説明用の仮想例。現状の受付・繰り返し照会・承認に対し、改善案では提出時のルール確認、AIの整理、人間の承認、記録を分ける。重複台帳は必要性を確認して統合する。実装済みや効果測定済みの構成ではない。','同じ業務を単にAI化せず、入力・重複・役割を変える構造を示す。',350,820),
 'delegation':('候補の生成と、承認・実行の境界','権限内の申請と有効規程からAIが候補を作り、人間が根拠と例外を確認して承認し、正式記録へ反映する。根拠不足や例外なら止めて人間へ引き継ぐ。AIが承認を代行しない仮想設計。','参照・生成・承認・確定を異なる権限として可視化する。',360,610),
 'knowledge':('業務知識の正本と二つの利用経路','版・有効期間・権限を管理する規程と判断記録を、検索を経てAIへ渡す一方、人間も正本と根拠を確認する。例外の評価を人間が記録へ反映する。検索やAIの出力だけを正本にしない。','AI向け検索と人間の知識継承が同じ正本へ接続することを示す。',365,650),
 'evaluation':('出力品質・利用・業務成果を分ける','AIの出力品質、現業による利用と確認、業務全体の成果を別々の対象として測定する。目的と導入前の基準に照らして合わせて評価し、次の改善を決める。精度から成果への自動的な因果関係は示さない。','精度・利用回数・成果の混同を避け、並列の評価対象へ分ける。',330,600)}
for key,(title,alt,reason,wideh,narrowh) in defs.items():
 assets=[]
 for narrow in [False,True]:
  for dark in [False,True]:
   w=280 if narrow else 680;h=narrowh if narrow else wideh
   c={'ink':'#deebe6' if dark else '#243439','accent':'#9bd0bb' if dark else '#145b4f','line':'#92aa9e' if dark else '#718b7e','fill':'#20332d' if dark else '#f1f6f2'}
   a=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" style="background:{"#1c282c" if dark else "#f5f7f1"}" role="img" aria-labelledby="title desc"><title id="title">{E(title)}</title><desc id="desc">{E(alt)}</desc><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L6 3.5L0 7" fill="none" stroke="{c["line"]}" stroke-width="1.4"/></marker></defs><g font-family="Yu Gothic UI,Yu Gothic,system-ui,sans-serif">']
   def text(x,y,ls,size=16):
    if isinstance(ls,str):ls=[ls]
    for i,t in enumerate(ls):a.append(f'<text x="{x}" y="{y+i*22}" text-anchor="middle" font-size="{size}" font-weight="600" fill="{c["accent"]}">{E(t)}</text>')
   def box(x,y,ww,hh,ls,dash=False,size=16):
    if isinstance(ls,str):ls=[ls]
    a.append(f'<rect x="{x}" y="{y}" width="{ww}" height="{hh}" rx="7" fill="{c["fill"]}" stroke="{c["line"]}" stroke-width="1.5"'+(' stroke-dasharray="5 4"' if dash else '')+'/>');text(x+ww/2,y+hh/2+6-11*(len(ls)-1),ls,size)
   def line(d,arrow=True):a.append(f'<path d="{d}" fill="none" stroke="{c["line"]}" stroke-width="1.6"'+(' marker-end="url(#arrow)"' if arrow else '')+'/>')
   if key=='analysis':
    labels=[['供給者','申請者','規程管理者'],['入力','申請・規程'],['処理','受付・確認'],['出力','決定・記録'],['利用者','申請者・後続']]
    if not narrow:
     for i,ls in enumerate(labels):
      x=5+i*135;box(x,20,124,74,ls,size=14)
      if i<4:line(f'M{x+124} 57H{x+130}')
     text(340,132,'SIPOCは境界、IPOは入力・処理・出力を見る',15);box(215,167,250,60,['目標：必要な判断を完了']);line('M340 227V246',False);line('M115 246H565',False)
     for i,t in enumerate(['内容を確認','根拠を照合','権限者が判断']):x=10+i*225;line(f'M{x+105} 246V263');box(x,270,210,57,t)
     text(340,368,'HTAの実行計画：確認 → 照合 → 判断／不備時は確認へ',14)
    else:
     for i,ls in enumerate(labels):
      y=15+i*78;box(20,y,240,60,ls)
      if i<4:line(f'M140 {y+60}V{y+72}')
     text(140,427,['SIPOCは業務の境界','IPOは入力・処理・出力'],15);box(20,475,240,60,['目標：必要な判断を完了']);line('M140 535V553',False);line('M9 553H140',False);line('M9 553V752',False)
     for i,t in enumerate(['内容を確認','根拠を照合','権限者が判断']):y=566+i*80;line(f'M9 {y+27}H14');box(20,y,240,54,t)
     text(140,831,['HTA：確認 → 照合 → 判断','不備時は確認へ戻る'],14)
   elif key=='redesign':
    if not narrow:
     text(340,23,'As-Is：現在の業務を事実で捉える')
     for i,ls in enumerate([['申請を受付'],['不足を繰返し照会'],['権限者が承認']]):x=10+i*225;box(x,40,210,60,ls);(line(f'M{x+210} 70H{x+220}') if i<2 else None)
     text(340,144,'ECRS：不要・重複・順序・複雑さを見直す',16)
     for i,ls in enumerate([['提出時の','ルール確認'],['AIが整理','根拠候補'],['人間が確認','承認'],['正式な','記録']]):x=10+i*170;box(x,185,150,70,ls,size=16);(line(f'M{x+150} 220H{x+163}') if i<3 else None)
     text(340,298,['To-Be：役割と情報の流れを再設計','例外は人へ／重複台帳は必要性を確かめて統合'],15)
    else:
     text(140,22,'As-Is：現状')
     for i,t in enumerate(['申請を受付','不足を繰返し照会','権限者が承認']):y=38+i*80;box(20,y,240,56,t);(line(f'M140 {y+56}V{y+73}') if i<2 else None)
     text(140,298,['ECRSで仕事を見直す','To-Be：改善案'],15)
     for i,ls in enumerate([['提出時のルール確認'],['AIが整理・根拠候補'],['人間が確認・承認'],['正式な記録']]):y=354+i*85;box(20,y,240,60,ls,size=15);(line(f'M140 {y+60}V{y+78}') if i<3 else None)
     text(140,740,['例外は人へ戻す','重複台帳は必要性を確認して統合'],14);text(140,800,'仮想例・効果は未測定',14)
   elif key=='delegation':
    if not narrow:
     for x,ls in [(10,['権限内の申請','有効な規程']),(235,['AIの候補','未承認']),(460,['人間の確認','承認'])]:box(x,30,210,74,ls)
     line('M220 67H228');line('M445 67H453');box(235,174,210,60,['根拠不足・例外なら停止'],True,size=15);line('M340 104V167');line('M445 204H480V111');box(460,272,210,60,['正式記録へ反映']);line('M565 104V265');text(120,306,['人間が責任を持つ','AIに承認を移さない'],15)
    else:
     for i,ls in enumerate([['権限内の申請・有効規程'],['AIの候補：未承認'],['人間が根拠と例外を確認','権限に従って承認'],['正式記録へ反映']]):y=15+i*126;box(20,y,240,74,ls,size=15);(line(f'M140 {y+74}V{y+119}') if i<3 and i!=1 else None);(line('M140 215V222',False) if i==1 else None);(line('M140 250V260') if i==1 else None)
     text(140,246,'根拠不足・例外は停止し人へ',13);text(140,536,['作業の委任と責任の移転は別','承認前に正式データへ反映しない'],14)
   elif key=='knowledge':
    if not narrow:
     box(215,14,250,80,['規程・判断記録の正本','版・有効期間・権限']);line('M340 94V120',False);line('M130 120H550',False);line('M130 120V143');line('M550 120V143');box(10,150,240,70,['人間が根拠を確認','判断と知識継承']);box(430,150,240,70,['権限に沿って検索','AIへ文脈を組立て']);box(430,275,240,60,['候補生成・根拠の照合']);line('M550 220V268');line('M430 305H130V227');line('M130 150V54H208');text(340,350,'正本は人間が管理・更新する／AI出力を自動で正本にしない',13)
    else:
     box(20,10,240,80,['規程・判断記録の正本','版・有効期間・権限']);line('M140 90V117');box(20,124,240,70,['権限に沿って検索','AIへ文脈を組立て']);line('M140 194V233');box(20,240,240,65,['候補生成・根拠の照合']);line('M140 305V343');box(20,350,240,80,['人間が正本と根拠を確認','判断と知識継承']);line('M20 390H5V50H13');text(140,493,['人間が記録を評価・更新','AI出力だけを正本にしない'],15);text(140,580,'AI利用と組織の継承を両立',15)
   elif key=='evaluation':
    if not narrow:
     box(190,10,300,60,['業務目的と導入前の基準']);line('M340 70V93',False);line('M115 93H565',False)
     for i,ls in enumerate([['出力品質','根拠・欠落・誤り'],['現業での利用','確認・修正・停止'],['業務全体の成果','完了・待ち・手戻り']]):x=10+i*225;line(f'M{x+105} 93V113');box(x,120,210,80,ls,size=16);line(f'M{x+105} 200V225',False)
     line('M115 225H565',False);line('M340 225V249');box(190,256,300,60,['比較して、次の改善を決める'])
    else:
     box(20,10,240,70,['業務目的と導入前の基準']);line('M140 80V100H7V389',False)
     for i,ls in enumerate([['出力品質','根拠・欠落・誤り'],['現業での利用','確認・修正・停止'],['業務全体の成果','完了・待ち・手戻り']]):y=120+i*112;line(f'M7 {y+35}H13');box(20,y,240,70,ls);line(f'M260 {y+35}H274',False)
     line('M274 155V458H140V481');box(20,488,240,70,['合わせて比較し','次の改善を決める']);text(140,590,'精度から成果への因果図ではない',13)
   a.append('</g></svg>');name=f'operational-reform-{key}-'+('narrow' if narrow else 'wide')+'-'+('dark' if dark else 'light')+'.svg';(out/name).write_text(''.join(a),encoding='utf-8');assets.append({'path':'/diagrams/editorial/'+name,'width':w,'height':h})
 meta.append({'id':key,'title':title,'alt':alt,'reason':reason,'reuse':False,'assets':assets})
order=['habit','capability','analysis','redesign','delegation','knowledge','evaluation','organization'];meta=[next(x for x in meta if x['id']==i) for i in order]
for f in meta:
 a=['<figure class="diagram diagram-static editorial-figure">']
 for narrow in [False,True]:
  a.append('  <div class="editorial-'+('narrow' if narrow else 'wide')+'">')
  for asset in f['assets']:
   if ('-narrow-' in asset['path'])!=narrow:continue
   theme='dark' if '-dark.' in asset['path'] else 'light';a.append(f'    <a class="diagram-{theme}" href="{asset["path"]}" aria-label="{E(f["title"],quote=True)}を拡大表示"><img class="diagram-{theme}" src="{asset["path"]}" alt="{E(f["alt"],quote=True)}" width="{asset["width"]}" height="{asset["height"]}" loading="lazy" decoding="async" /></a>')
  a.append('  </div>')
 a.append('</figure>');html='\n'.join(a);token='[[figure:'+f['id']+']]';s=s.replace(token,html) if token in s else re.sub(r'<figure\b[^>]*>(?:(?!</figure>).)*?'+re.escape(f['assets'][0]['path'].rsplit('-wide-',1)[0])+r'-(?:(?!</figure>).)*?</figure>',lambda _:html,s,flags=re.S)
p.write_text(s.rstrip()+'\n',encoding='utf-8');(r/'figures.json').write_text(json.dumps(meta,ensure_ascii=False,indent=2),encoding='utf-8');print('8 figures: 5 new, 3 reused; 32 responsive assets.')
