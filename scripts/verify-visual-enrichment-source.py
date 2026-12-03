"""Verify diagram authoring never changes the approved manuscript prose."""
from pathlib import Path
import json,re,subprocess
baseline='fee37ff1142140f82816cd207e35bf9ab24049c7'
records=[]
for file in sorted(Path('docs/visual-enrichment/sets').glob('*.json')):
 specs=json.loads(file.read_text(encoding='utf-8'))
 for source in sorted({s['source'] for s in specs}):
  original=subprocess.check_output(['git','show',baseline+':'+source]).decode('utf-8').replace('\r\n','\n')
  current=Path(source).read_text(encoding='utf-8').replace('\r\n','\n')
  expected=sorted(s['id'] for s in specs if s['source']==source)
  actual=sorted(re.findall(r'data-visual-enrichment="([^"]+)"',current))
  assert actual==expected,(source,'Missing or duplicate figures',actual,expected)
  restored=current
  for spec in [s for s in specs if s['source']==source and s.get('replaceAsset')]:
   matches=[m.group() for m in re.finditer(r'<figure\b[^>]*>[\s\S]*?</figure>',original) if spec['replaceAsset'] in m.group()]
   assert len(matches)==1,(source,'Original replacement not unique')
   pattern=r'<figure\b[^>]*data-visual-enrichment="'+re.escape(spec['id'])+r'"[^>]*>[\s\S]*?</figure>'
   now=re.findall(pattern,restored);assert len(now)==1
   old_ids=re.findall(r'\bid="([^"]+)"',matches[0]);new_ids=re.findall(r'\bid="([^"]+)"',now[0]);assert set(old_ids)<=set(new_ids)
   restored=re.sub(pattern,lambda _:matches[0],restored)
  restored=re.sub(r'<figure\b[^>]*data-visual-enrichment="[^"]+"[^>]*>[\s\S]*?</figure>\n?','',restored)
  old_date=re.search(r'^last_updated:.*$',original,re.M).group()
  restored=re.sub(r'^last_updated:.*$',old_date,restored,flags=re.M)
  normalize=lambda s:re.sub(r'\n{3,}','\n\n',s).strip()
  assert normalize(original)==normalize(restored),(source,'Original prose or metadata changed')
  records.append({'set':file.stem,'source':source,'allOriginalProsePreserved':True,'allOriginalMetadataExceptRevisionDatePreserved':True,'figures':expected})
for record in json.loads(Path('docs/visual-enrichment/existing-only-revisions.json').read_text(encoding='utf8')):
 source=record['source'];original=subprocess.check_output(['git','show',baseline+':'+source]).decode('utf8').replace('\r\n','\n');current=Path(source).read_text(encoding='utf8')
 old_date=re.search(r'^last_updated:.*$',original,re.M).group();restored=re.sub(r'^last_updated:.*$',old_date,current,flags=re.M)
 assert normalize(original)==normalize(restored),(source,'Existing-only diagram revision changed prose')
 records.append({'set':'existing-only','source':source,'allOriginalProsePreserved':True,'allOriginalMetadataExceptRevisionDatePreserved':True,'figures':[]})
Path('docs/visual-enrichment/source-preservation.json').write_text(json.dumps({'baseline':baseline,'articles':records},ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print('Preserved',len(records),'article sources')
