"""Keep the full approved scope visible while domain changesets are produced."""
import json,pathlib,re
plan=json.load(open('docs/visual-enrichment/approved-plan.json',encoding='utf-8'))
specs=json.load(open('src/data/visual-enrichment.json',encoding='utf-8'))
for p in pathlib.Path('docs/visual-enrichment/sets').glob('*.json'):specs+=json.loads(p.read_text(encoding='utf-8'))
rows=[]
for r in plan['rows']:
 current=[s for s in specs if s['route']==r['route']]
 rows.append({'route':r['route'],'domain':r['domain'],'plannedAdditional':r['plannedAdditionalCount'],'plannedModificationCandidates':r['plannedModificationCount'],'materializedFigures':len(current),'newAdditions':sum(d.get('operation')!='replace' for d in current),'replacements':sum(d.get('operation')=='replace' for d in current),'ids':[s['id'] for s in current],'verification':'See per-set logs; materialized does not mean final accepted','remaining':max(0,r['plannedAdditionalCount']-sum(d.get('operation')!='replace' for d in current)),'existingFigureReview':'pending, except common sitemap replacement'})
out={'approvalScope':plan['summary'],'implementedFigures':len(specs),'newAdditions':sum(d.get('operation')!='replace' for d in specs),'replacements':sum(d.get('operation')=='replace' for d in specs),'coveredRoutes':len({s['route'] for s in specs}),'productionPublished':False,'fullAcceptanceComplete':False,'rows':rows}
pathlib.Path('docs/visual-enrichment/implementation-progress.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(out['implementedFigures'],'materialized figures,',out['coveredRoutes'],'routes; final acceptance incomplete')
