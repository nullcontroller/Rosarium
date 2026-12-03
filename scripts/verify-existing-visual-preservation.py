"""Independent source/label protection audit of re-laid-out pre-existing diagrams."""
from pathlib import Path
import json,subprocess,hashlib,xml.etree.ElementTree as E
BASE='fee37ff1142140f82816cd207e35bf9ab24049c7';NS={'s':'http://www.w3.org/2000/svg'};rows=[]
def normalized(b):return b.replace(b'\r\n',b'\n')
for record in json.loads(Path('docs/visual-enrichment/existing-native-reflow.json').read_text(encoding='utf8')):
 source=record['source'].replace('\\','/');archived=Path(record['originalArchive']).read_bytes();original=subprocess.check_output(['git','show',BASE+':'+source]);assert normalized(archived)==normalized(original),source
 assert hashlib.sha256(archived).hexdigest()==record['originalSha256'],source
 before=E.fromstring(archived);after=E.parse(record['output']).getroot();a=[''.join(e.itertext()) for e in before.findall('.//s:text',NS)];b=[''.join(e.itertext()) for e in after.findall('.//s:text',NS)];assert a==b,source
 rows.append({'source':source,'variant':record['variant'],'originalArchiveMatchesGit':True,'labelsPreserved':len(a),'originalSha256':record['originalSha256']})
for record in json.loads(Path('docs/visual-enrichment/existing-graph-reflow.json').read_text(encoding='utf8')):
 archive=Path(record['originalArchivedAt']).read_bytes();original=subprocess.check_output(['git','show',BASE+':public'+record['source']]);assert normalized(archive)==normalized(original)
 assert hashlib.sha256(archive).hexdigest()==record['sha256']
 for variant in [Path('public'+record['source']),Path('public/assets/visual-enrichment/existing/static--'+Path(record['source']).name.replace('.svg','-mobile.svg'))]:
  tree=E.parse(variant).getroot(); oldids={e.attrib['id'] for e in E.fromstring(archive).iter() if 'id' in e.attrib}; ids=[e.attrib['id'] for e in tree.iter() if 'id' in e.attrib]; assert len(ids)==len(set(ids)),variant; assert oldids.issubset(set(ids)),(variant,oldids-set(ids))
  flat=''.join(tree.itertext()).replace(' ','')
  for node in record['nodes']:assert node['label'].replace(' ','') in flat,(variant,node['id'])
 rows.append({'source':record['source'],'originalArchivedExact':True,'oldUrlPreserved':Path('public'+record['source']).exists(),'nodes':len(record['nodes']),'edges':len(record['edges']),'graphRecordSha256':hashlib.sha256(json.dumps(record['edges'],sort_keys=True).encode()).hexdigest()})
Path('docs/visual-enrichment/existing-label-preservation.json').write_text(json.dumps({'baseline':BASE,'scope':'All original visible labels; source topology retained by recorded edges. Geometric readability is checked separately in the browser.','records':rows},ensure_ascii=False,indent=2)+'\n',encoding='utf8');print('Verified',len(rows),'themed layout records')
