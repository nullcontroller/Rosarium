"""Record reversible figure-only additions without altering recovery checksums."""
from pathlib import Path
import json,re,difflib,subprocess,hashlib
p=Path('migration/zenn-recovery-2026-10-05.json');report=json.loads(p.read_text(encoding='utf-8'));baseline='fee37ff1142140f82816cd207e35bf9ab24049c7'
sources={d['source'] for f in Path('docs/visual-enrichment/sets').glob('*.json') for d in json.loads(f.read_text(encoding='utf-8'))}
for record in report['entries']:
 source='src/content/'+(record.get('destination') or '')+'.md'
 if source not in sources:continue
 original=subprocess.check_output(['git','show',baseline+':'+source]).decode('utf-8').replace('\r\n','\n');current=Path(source).read_text(encoding='utf-8')
 body=lambda t:re.sub(r'^---\n[\s\S]*?\n---\n','',t,count=1)
 x,y=body(original),body(current);insertions=[]
 for op,i,j,k,l in difflib.SequenceMatcher(None,x,y,autojunk=False).get_opcodes():
  if op=='equal':continue
  assert op=='insert',(source,'Prose is not an insert-only change',op)
  markup=y[k:l];assert 'data-visual-enrichment=' in markup
  insertions.append({'offset':k,'markup':markup,'sha256':hashlib.sha256(markup.encode()).hexdigest()})
 record['visual_revision']={'date':'2026-12-03','previous_last_updated':re.search(r'^last_updated: "([^"]+)"',original,re.M).group(1),'reason':'Approved visual enrichment; reversible figure-only insertions preserve recovered prose checksum','insertions':insertions}
p.write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print('Recovery records updated only for source-owned figure insertions')
