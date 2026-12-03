from pathlib import Path
import subprocess,io,tarfile,re,json,hashlib
base='66073b7037c42df37c8d4ce6eb3c91444066661d';d=Path('docs/release-candidate-20261204')
archive=subprocess.check_output(['git','archive','--format=tar',base,'src/content'])
rows=[]
with tarfile.open(fileobj=io.BytesIO(archive)) as t:
 for m in t.getmembers():
  if not m.name.endswith('.md'):continue
  old=t.extractfile(m).read().decode('utf-8').replace('\r\n','\n');now=Path(m.name).read_text(encoding='utf-8').replace('\r\n','\n')
  clean=lambda x:re.sub(r'^last_updated:.*\n','',x,flags=re.M)
  assert clean(old)==clean(now),m.name
  rows.append({'file':m.name,'contentAndOtherMetadataIdentical':True,'revisionDateChanged':old!=now,'sha256ExceptRevisionDate':hashlib.sha256(clean(now).encode()).hexdigest()})
changed=subprocess.check_output(['git','diff','--name-only',base,'--','public','src/components','src/styles','src/pwa','src/lib','package.json','package-lock.json'],text=True).strip().splitlines()
assert changed==['src/lib/site.ts'],changed
result={'pass':True,'approvedContent':base,'contentFiles':len(rows),'dateOnlyFiles':sum(x['revisionDateChanged'] for x in rows),'allBodiesTitlesIdsPublicationDatesAndBookStructuresPreserved':True,'publicAssetsComponentsStylesWorkerAndDependenciesIdentical':True,'allowedSharedDifference':changed,'rows':rows}
(d/'content-preservation.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n',encoding='utf-8');print({k:v for k,v in result.items() if k!='rows'})
