import json,csv,subprocess
from pathlib import Path
p=Path('docs/search-content-strategy-audit-20261205')
load=lambda n:json.loads((p/n).read_text(encoding='utf-8-sig'))
a=load('inventory.json'); d=load('editorial-decisions.json'); c=load('improvement-candidates.json'); live=load('live-http.json')
by={x['route']:x for x in d}; titles={r:x for x in c if x['id'].startswith('T') for r in x['routes']}
def csvwrite(name,rows):
 with (p/name).open('w',encoding='utf-8-sig',newline='') as f:
  w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
def label(x):return '用語・数式集' if x.get('domainLabel')=='参照資料' else x.get('domainLabel') or 'サイト共通'
csvwrite('all-url-ledger.csv',[{'URL':x['url'],'役割':x['role'],'ライフサイクル':x['lifecycle'],'領域':label(x),'H1':x['title'],'HTML title':x['htmlTitle'],'canonical':x['canonical'],'robots':x['robots'],'sitemap':x['inSitemap'],'現行登録対象':x['currentTarget'],'登録許可':x['indexAllowed'],'対象外理由':x['excludedReason'] or '', '公開HTTP':next(v['status'] for v in live if v['route']==x['route']),'原稿':x['source'] or ''} for x in a])
rows=[]; keywords=[]
for x in a:
 if not x['currentTarget']:continue
 y=by[x['route']];t=titles.get(x['route']); role=x['role']
 purpose=('説明過程と根拠を章内で完結させる。Book・連載全体への導線を維持し、章を検索用に細分化しない。' if '章' in role or role=='連載記事' else '既存の目的別案内を維持し、新しいハブを重複作成しない。' if role=='カテゴリ・案内ページ' else '定義・成立条件を項目として参照する。用語ごとのSEOページは新設しない。' if role=='用語・数式集' else '中心的な問いと固有の説明範囲を維持する。')
 experience=('事例の本文に記載された担当範囲・確認結果のみを根拠とする。仮想設計と実務・個人開発を混同しない。' if x['domainLabel']=='事例' else '一般原理・概念モデルと著者の経験を区別する。実務での成果へ読み替えない。')
 rows.append({'URL':x['url'],'役割':role,'領域':label(x),'現在H1':x['title'],'現在HTML title':x['htmlTitle'],'現在description':x['description'],'中心的な問い':y['question'],'想定専門検索語（需要未確認）':' / '.join(y['terms']),'検索結果へ提供中の内容（実SERP未取得）':x['description'],'判断':'改訂候補・未適用' if t else '現状維持を基本','候補ID':t['id'] if t else '', 'タイトル案':t['proposedTitle'] if t else x['title'],'適用案':t.get('mode','') if t else 'H1・HTML titleを維持','理由':t['evidence'] if t else purpose,'優先度':t['priority'] if t else '変更不要','本文見出し':' / '.join(x['headings']),'本文文字数':x['bodyChars'],'数式数（抽出値）':x['formulaCount'],'図解数（抽出値）':x['figureCount'],'深さ・役割':purpose,'実務経験との接続':experience,'差別化':y['question']+'を主題とし、隣接領域の一般論へ広げない。','継続保守':'原稿を正本としURL・アンカーを維持。効果未確認のため新規記事の大量追加をしない。','未確認':'検索需要・現在順位・実CTR・登録状況・採用関係者の到達と接触'})
 corpus=' '.join([x['title'],x['description'] or '',*x['headings'],*x['paragraphEvidence'],*x['svgLabels']]).casefold()
 for term in y['terms']:
  keywords.append({'URL':x['url'],'役割':role,'中心的な問い':y['question'],'検索語仮説':term,'根拠区分':'抽出証拠に完全な文字列あり' if term.casefold() in corpus else '本文の概念から構成した検索意図仮説（逐語一致とは限らない）','需要': '未取得','実順位':'未取得','施策':'既存記事の維持・必要箇所だけ表現改善','候補ID':t['id'] if t else ''})
csvwrite('article-keyword-evaluation.csv',rows);csvwrite('keyword-map.csv',keywords)
md=['# 改善候補（未実装）','','検索表示・クリックの改善効果は仮説。P0の確定問題はなし。P1は測定設計上の不足であり、サイト故障を意味しない。','']
for x in c:
 md.extend([f"## {x['id']} / {x['priority']} / {x['kind']}",'', '対象：'+', '.join(x['routes']),''])
 for k,v in x.items():
  if k in ['id','priority','kind','routes']:continue
  md.append(f"- {k}：{' / '.join(v) if isinstance(v,list) else v}")
 md.append('')
(p/'improvement-plan.md').write_text('\n'.join(md).rstrip()+'\n',encoding='utf-8')
(p/'indexing-assessment.json').write_text(json.dumps({'currentTargetDenominator':119,'policyAllowedDenominator':134,'obsoleteAllowed':15,'intentionalNoindex':70,'actualIndexedCurrentNumerator':None,'actualIndexedPolicyNumerator':None,'currentRegistrationRate':None,'policyRegistrationRate':None,'unindexedReasons':None,'reason':'Search ConsoleのURL別登録データ未提供。公開HTMLの登録許可はGoogleの登録結果ではない。'},ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
(p/'README.md').write_text('''# 検索キーワード・コンテンツ戦略監査（2026年12月5日）

基準コミット：`99e7f920454677113863adbc82e9e824290b221a`

専用ブランチ：`codex/search-content-strategy-audit-20261205`

今回は監査・改善設計のみ。記事、分類、日付、GARDEN NOTES、サイト実装、計測設定及び本番環境は変更していない。資料のレビュー待ちであり、候補タイトルやリンクの採用を確定していない。

- [レビュー報告書](REVIEW.md)
- [全204 URLの役割・登録意図台帳](all-url-ledger.csv)
- [現行119ページの問い・タイトル・検索意図評価](article-keyword-evaluation.csv)
- [キーワード対応表](keyword-map.csv)
- [改善候補・優先順位](improvement-plan.md)
- [改善前後の観測設計](measurement-plan.md)
- [登録対象の分母と未取得の分子](indexing-assessment.json)
- [本文・見出し・図解ラベルの抽出証拠](body-evidence.md)
- [生成HTMLの全件調査](inventory.json)
- [公開HTMLのHTTP確認](live-http.json)
- [検証結果](VALIDATION.md)

CSVはUTF-8 BOM付き。検索語は需要の実測値ではなく、本文の概念と読者目的から作成した仮説。実際の検索結果表示・登録・順位を確認したものではない。

## 再開・再現

このディレクトリの `inventory.mjs` は既存distと原稿・既存ナビゲーション監査を読み、台帳の基礎を再生成する。`live-http.mjs` は公開204 URLへJavaScriptを実行せずGETする。`curation.py` と `candidates.py` は今回の編集判断の再生成、`assemble.py` は提出資料の再生成、`verify-audit.mjs` は整合検証に使用する。

今後の実装は別承認・別変更セット。Search Consoleのデータが取得可能になったらmeasurement-plan.mdに沿って実登録の分子・期間推移・理由別件数を補う。公開記事を自動変更する処理はない。masterへのマージ・Push・デプロイは本件の対象外。
''',encoding='utf-8')
print(json.dumps({'urls':len(a),'evaluations':len(rows),'keywords':len(keywords),'candidates':len(c)},ensure_ascii=False))
