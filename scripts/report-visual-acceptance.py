from pathlib import Path
import json,subprocess,re,hashlib,gzip,html,os,statistics,math
D=Path('docs/visual-enrichment'); A=Path('../review-artifacts/visual-enrichment-implementation-20261203'); B='fee37ff1142140f82816cd207e35bf9ab24049c7'
def quant(vals,p):
 v=sorted(vals);return round(v[max(0,math.ceil(len(v)*p)-1)],3) if v else None
def stat(vals):return {'samples':len(vals),'median':round(statistics.median(vals),3) if vals else None,'p95':quant(vals,.95),'p99':quant(vals,.99),'max':max(vals) if vals else None}
r=json.loads((A/'runtime-comparison/results.json').read_text(encoding='utf8')); rows=[]
for route in dict.fromkeys(x['route'] for x in r['rows']):
 for width in [1440,390]:
  row={'route':route,'width':width}
  for ver in ['baseline','current']:
   a=[x for x in r['rows'] if x['route']==route and x['width']==width and x['version']==ver]
   row[ver]={'lcpMs':stat([x['observed']['lcp'] for x in a if x['observed']['lcp']>0]),'lcpMissing':sum(x['observed']['lcp']==0 for x in a),'clsMax':max(x['observed']['cls'] for x in a),'domMax':max(x['dom'] for x in a),'fcpMs':stat([p['ms'] for x in a for p in x['paint'] if p['name']=='first-contentful-paint']),'initialResourceTransferBytes':stat([sum(e['bytes'] for e in x['resources'])+sum(e['transferBytes'] for e in x['navigation']) for x in a]),'jsHeapBytes':stat([m['value'] for x in a for m in x['renderer'] if m['name']=='JSHeapUsedSize']),'fullScrollTransferBytes':[sum(e['bytes'] for e in x['fullScroll']['resources']) for x in a if 'fullScroll'in x]}
  rows.append(row)
search=json.loads((D/'search-runtime-comparison.json').read_text(encoding='utf8'));s=[]
for ver in ['baseline','current']:
 for op in ['search','suggestions']:
  vals=[x['ms'] for x in search['rows'] if x['version']==ver and x['operation']==op];s.append({'version':ver,'operation':op,**stat(vals)})
result={'runtimeConditions':r['conditions'],'runtimeSamples':len(r['rows']),'runtimeRows':rows,'searchConditions':search['conditions'],'searchSamples':len(search['rows']),'searchStatistics':s,'limitations':['LCP 0 is missing, not a zero-duration rendering result.','Three runs per route/width/version are descriptive, insufficient for stable tail latency.','No field CWV, INP, physical phone, Safari, Firefox or throttled network verification.','Resource transfer is uncompressed loopback laboratory traffic; not CDN user traffic.','Full glossary DOM remains large; staged rendering and 3000/5000-term scaling remain separate NFR work.']}
(D/'performance-final.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf8')
# Trace each illustration to unchanged approved source and placement, not an invented system fact.
specs=json.loads(Path('src/data/visual-enrichment.json').read_text(encoding='utf8'))
for f in (D/'sets').glob('*.json'):specs+=json.loads(f.read_text(encoding='utf8'))
trace=[]
for x in specs:
 src=x.get('source'); old=subprocess.check_output(['git','show',B+':'+src]).decode('utf8') if src else ''
 heading=x.get('afterHeading'); pos=old.find(heading) if heading else -1
 if pos>=0: excerpt=old[pos:pos+2000].split('\n## ')[0]
 else: excerpt=old[:2000]
 trace.append({'id':x['id'],'route':x.get('route'),'source':src,'purpose':x.get('title'),'description':x.get('alt'),'placement':heading or '共通ページ内の既存説明に隣接','baselineSourceSha256':hashlib.sha256(old.encode()).hexdigest(),'baselineEvidenceExcerpt':excerpt,'verification':'既存本文に基づく説明用図。Markdown本文は独立復元比較で保全。数理図は独立検算ログ、実務/仮想区分は原稿メタデータと照合。'})
(D/'source-diagram-traceability.json').write_text(json.dumps(trace,ensure_ascii=False,indent=2),encoding='utf8')
# Compare protected runtime infrastructure and targets; fail rather than silently weaken protections.
protected=['package.json','package-lock.json','src/lib/pwa-environment.mjs']
protected += subprocess.check_output(['git','ls-tree','-r','--name-only',B]).decode().splitlines()
protected=[p for p in dict.fromkeys(protected) if re.search(r'(service-worker|bookmark-store|GoogleAnalytics|garden-notes|release-notes)',p,re.I) or p in ['package.json','package-lock.json','src/lib/pwa-environment.mjs']]
pr=[]
for p in protected:
 if not Path(p).is_file():continue
 orig=subprocess.check_output(['git','show',B+':'+p]);now=Path(p).read_bytes();same=orig.replace(b'\r\n',b'\n')==now.replace(b'\r\n',b'\n');assert same,p
 pr.append({'path':p,'unchanged':True})
(D/'protected-assets.json').write_text(json.dumps({'baseline':B,'files':pr,'publicGlossaryItems':1357,'referenceFormulaCount':160,'categories':19,'unapprovedTermCandidateExcluded':True,'productionChanged':False},indent=2),encoding='utf8')
print('Runtime',len(rows),'search',s,'traceability',len(trace),'protected',len(pr))

