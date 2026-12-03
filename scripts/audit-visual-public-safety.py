import os,json,re,html,gzip,hashlib,unicodedata
from pathlib import Path
roots=[Path('dist'),Path('dist-review')];needles=[x for x in os.environ.get('ROSARIUM_PRIVATE_AUDIT_TERMS','').split('|') if x]
def norm(s):return unicodedata.normalize('NFKC',html.unescape(s)).casefold()
rows=[];bad=[]
for root in roots:
 count=0;names=0;svgunsafe=0;privateassets=[]
 for f in root.rglob('*'):
  if not f.is_file():continue
  if f.suffix.lower() in ['.pdf','.zip','.pem','.key'] or '.codex-attachments' in str(f):privateassets.append(str(f.relative_to(root)))
  if f.suffix.lower() not in ['.html','.svg','.js','.json','.xml','.txt','.gz']:continue
  try:
   b=f.read_bytes();s=(gzip.decompress(b) if f.suffix=='.gz' else b).decode('utf8');s=re.sub(r'\\u([0-9a-fA-F]{4})',lambda m:chr(int(m[1],16)),s)
  except (UnicodeError,ValueError,OSError):continue
  count+=1;n=norm(s)
  if any(norm(t) in n for t in needles):names+=1;bad.append({'root':str(root),'path':str(f.relative_to(root)),'kind':'private-name'})
  if f.suffix=='.svg' and ('/assets/visual-enrichment/'in f.as_posix()):
   if re.search(r'<script\b|\son\w+\s*=|(?:href|src)\s*=\s*["\'](?:https?:|javascript:)',s,re.I):svgunsafe+=1;bad.append({'root':str(root),'path':str(f.relative_to(root)),'kind':'active-or-remote-SVG'})
 rows.append({'root':str(root),'textFilesScanned':count,'privateNameMatches':names,'unsafeNewSvg':svgunsafe,'forbiddenPrivateFiles':privateassets})
assert needles,'Private audit inputs must be supplied separately, never written to the repository'
report={'scope':'Built public HTML/JS/JSON/XML/SVG/text, gzip JSON decoded, HTML/Unicode/NFKC/case normalization. Private-name needles supplied transiently, never recorded. This is not a general proof of absence of all possible personal information.','rows':rows,'pass':not bad and all(not r['forbiddenPrivateFiles'] for r in rows)}
Path('docs/visual-enrichment/public-safety-audit.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8');print(json.dumps(report,ensure_ascii=False));assert report['pass']
