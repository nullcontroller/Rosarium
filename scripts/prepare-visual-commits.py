from pathlib import Path
import json,subprocess
D=Path('docs/visual-enrichment'); A=Path('../review-artifacts/visual-enrichment-implementation-20261203'); changed=subprocess.check_output(['git','status','--porcelain','-z']).decode().split('\0'); paths={s[3:] for s in changed if s and not s.startswith('!!')}; used=set();groups={}
sets={'system-design':['system-architecture','system-evaluation','system-delegation','system-delegation-overview','system-knowledge','system-remaining'],'ai-math':['ai-math-authored','ai-math-curves','ai-math-concepts'],'cases':['cases-personal','cases-investigation','cases-support-one','cases-support-two','cases-virtual','cases-maintenance'],'career':['career'],'reference':['reference-selected']}
# Use exact discovered set names; group source-owned sets without assuming an unregistered seed.
for f in (D/'sets').glob('*.json'):
 name=f.stem;specs=json.loads(f.read_text(encoding='utf8')); group='ai-math' if name.startswith('ai-math') else 'system-design' if name.startswith('system-') or name=='delegation-overview' else 'cases' if name.startswith('cases-') else 'career' if name=='career' else 'reference' if name=='reference-selected' else 'common-final'
 q=groups.setdefault(group,set());q|={str(f).replace('\\','/'),f'docs/visual-enrichment/applied/{name}.json',f'docs/visual-enrichment/generated-assets/{name}.json'}
 for s in specs:
  if s.get('source'):q.add(s['source'])
  q.update(f'public/assets/visual-enrichment/{s["id"]}-{layout}-{theme}.svg' for layout in ['desktop','mobile'] for theme in ['light','dark'])
# Expand directory statuses into explicit files, then restrict shared to owned namespaces.
allpaths=set(subprocess.check_output(['git','ls-files','-m','-d','--others','--exclude-standard','-z']).decode().split('\0'));allpaths.discard('')
for group,q in groups.items():
 selected=sorted(q&allpaths-used);used.update(selected);(A/f'commit-{group}.paths').write_bytes(b'\0'.join(p.encode() for p in selected)+b'\0')
shared=[p for p in allpaths-used if p.startswith(('docs/visual-enrichment/','public/assets/visual-enrichment/','public/diagrams/','scripts/','src/','migration/')) and p!='scripts/review-targets.json']
# review-targets should be unchanged after successful review build; preserve if external.
(A/'commit-shared.paths').write_bytes(b'\0'.join(p.encode() for p in sorted(shared))+b'\0');(A/'commit-worklog.paths').write_bytes(b'docs/work-tracking/2026-12-03-visual-implementation.md\0')
print({g:len(q&allpaths) for g,q in groups.items()},'shared',len(shared));print('Excluded',sorted(allpaths-used-set(shared)))
