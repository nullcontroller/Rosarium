"""Prototype-only size and DOM measurement; no changes to performance limits."""
from pathlib import Path
import json,gzip,xml.etree.ElementTree as ET,hashlib
base=Path('../review-artifacts/visual-enrichment-20261203/gallery');out=Path('docs/audits/visual-enrichment-20261203');rows=[]
for p in sorted((base/'assets').glob('*.svg')):
    b=p.read_bytes();root=ET.fromstring(b)
    assert not any(e.tag.endswith('script') for e in root.iter())
    rows.append({'file':p.name,'bytes':len(b),'gzip':len(gzip.compress(b,mtime=0)),'nodes':sum(1 for e in root.iter()),'sha256':hashlib.sha256(b).hexdigest()})
mobile=[r for r in rows if r['file'].endswith('-mobile-light.svg')];desktop=[r for r in rows if r['file'].endswith('-desktop-light.svg')]
plan=json.loads((out/'summary.json').read_text(encoding='utf-8'))
r={'scope':'Prototype measurements; production article assets unchanged','assets':len(rows),'totalVariantStorageBytes':sum(x['bytes'] for x in rows),'mobile14RawBytes':sum(x['bytes'] for x in mobile),'mobile14GzipBytes':sum(x['gzip'] for x in mobile),'desktop14RawBytes':sum(x['bytes'] for x in desktop),'galleryHtmlRawBytes':len((base/'index.html').read_bytes()),'galleryHtmlGzipBytes':len(gzip.compress((base/'index.html').read_bytes(),mtime=0)),'maxSvgNodes':max(x['nodes'] for x in rows),'projection':{'notMeasurement':True,'condition':'179 proposed additions at prototype mean raw size; one chosen responsive/theme variant per figure; not an actual site build or transfer measurement','additionalSelectedVariantRawBytes':round(sum(x['bytes'] for x in mobile)/len(mobile)*plan['additional'])},'rows':rows}
(out/'resource-analysis.json').write_text(json.dumps(r,ensure_ascii=False,indent=2),encoding='utf-8')
print({k:v for k,v in r.items() if k!='rows'})
