from pathlib import Path
import json,subprocess,zipfile,hashlib,datetime
W=Path.cwd(); A=W.parent/'review-artifacts/visual-enrichment-implementation-20261203';out=A.parent/'Rosarium-visual-enrichment-final-review-20261203.zip';D=Path('docs/visual-enrichment');B='fee37ff1142140f82816cd207e35bf9ab24049c7';head=subprocess.check_output(['git','rev-parse','HEAD']).decode().strip()
exits=json.loads((A/'release-exits.json').read_text(encoding='utf-8-sig'));assert all(v==0 for v in exits.values()) and len(exits)==4,exits
inv=json.loads((D/'final-inventory.json').read_text(encoding='utf8'));stg=json.loads((D/'staging-result.json').read_text(encoding='utf8'));display=json.loads((D/'display-acceptance-summary.json').read_text(encoding='utf8'));assert sum(r['conditions'] for r in display)==756 and all(r['failures']==0 for r in display)
assert json.loads((D/'public-safety-audit.json').read_text(encoding='utf8'))['pass']
files={p for p in subprocess.check_output(['git','diff','--name-only',B,head,'-z']).decode().split('\0') if p and Path(p).is_file()};files|={r['source'] for r in inv['rows'] if r.get('source') and Path(r['source']).is_file()};files|={str(p).replace('\\','/') for p in D.rglob('*') if p.is_file()};files.discard('docs/work-tracking/2026-12-03-asset-security-design.md');files.discard('docs/toc-audit.md')
assert not any('.codex-attachments' in f or Path(f).suffix.lower() in ['.pdf','.zip','.pem','.key'] for f in files)
readme=f'''# 全公開記事 図解拡充・最終レビュー版\n\nこのZIPは制作計画・14図試作のみの旧ZIPではありません。全体実装と全件検証の提出物です。\n\n- 基準master: {B}\n- 実装コミット: {head}\n- 専用ブランチ: codex/visual-enrichment-implementation-20261203\n- 対象: 全126公開経路\n- SVG図解: 277点（98→277、新規179・既存置換1）、既存HTML説明図12点は別計上\n- 制作仕様: 180件、14試作すべて実記事へ組込み\n- 既存図: 再配置74、対話図再配置20、置換1、維持3。追加179にはHTML→SVG変換1を含む\n- 全記事表示: 756条件、不合格0\n- 型検査: 0errors/0warnings、241テスト成功、通常/レビュービルド成功\n- ステージング: {stg['url']}\n- 本番: 未反映・最終著者承認待ち\n\n## 参照順\n\n1. source/docs/visual-enrichment/FINAL-REVIEW.md\n2. final-inventory.md/json（全記事の図数・説明目的・新規/改修/維持）\n3. source-diagram-traceability.json（既存本文との整合性根拠）、source-preservation.json\n4. existing-candidate-dispositions.json（70候補）、prototype-integration.json（14試作）\n5. performance-final.json / static-capacity-comparison.json（前後比較）、public-safety-audit.json\n6. evidence/ の実記事スクリーンショット・操作/PWA試験結果・最新releaseログ\n7. changes.patch と commits.txt\n\n## 検証の限界\n\n画面検証はWindows ChromeのCSS viewportエミュレーションであり実機ではありません。PWA/IndexedDBは新規隔離contextで試験し、利用者データを使用していません。Safari/Firefox/実機Android/iOS、フィールドCWV/INP・低速回線は未検証。ReferenceのLCP欠測を0msとして扱っていません。全件FAQの大きなDOM、3000/5000件への拡張は別の非機能監査へ引継ぎます。\n\n私設8453はTailscale参加端末向け通常ブラウザーレビュー。正式STG PWA origin8450や既存ステージングは変更していません。PC/ネットワーク停止中は閲覧できません。\n\n## ソースと保全\n\nsource/ は基準commitからの変更ソースと全対象の原稿/メタデータ、図解資材、共通実装、原本保全、検証コードを含みます。全リポジトリの複製ではなく、上記基準commitへ適用する差分です。未承認用語候補、依存更新、MCP、別件セキュリティ原稿を含めていません。GARDEN NOTES・初回公開日・記事ID/URL・PWA/ブックマーク保存方式・GA4を維持。図追加の記事改訂日は2026-12-03です。\n\n未使用旧PNG7点の原本は内部docsへ保全。生成ページから参照0ですが外部画像直リンクの有無は未確認で、著者レビュー事項として記録しています。\n'''
with zipfile.ZipFile(out,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=6) as z:
 z.writestr('README.md',readme);z.writestr('commits.txt',subprocess.check_output(['git','log','--format=%H %s',B+'..'+head]));z.writestr('changes.patch',subprocess.check_output(['git','diff','--binary',B,head]));z.writestr('build-commits.json',json.dumps({'baseline':B,'implementation':head,'productionDeployed':False,'validationExits':exits},indent=2))
 for f in sorted(files):z.write(f,'source/'+f)
 for folder in ['accepted-pages-1440','accepted-pages-390','accepted-pages-320','all-assets-final','interaction-browser','staging-acceptance','pwa-browser','runtime-comparison']:
  for f in (A/folder).rglob('*'):
   if f.is_file():z.write(f,'evidence/'+folder+'/'+str(f.relative_to(A/folder)).replace('\\','/'))
 logs=['staging-pagefind.json','release-check.log','release-test.log','release-build.log','release-review-build.log','release-exits.json','acceptance-capacity.log','review-additional-validation-fixed.log','review-links.log','review-accessibility.log','math-final-combined.log','staging-acceptance.log','pwa-browser-attempt3.log','interaction-browser.log','runtime-comparison.log','search-comparison.log']
 logs += [p.name for p in A.glob('math-scripts*.log')]
 for name in logs:
  if(A/name).is_file():z.write(A/name,'evidence/logs/'+name)
 z.writestr('evidence/earlier-failure-notes.md','途中ログの不合格は、旧図の狭幅可読性・非表示画像の待機・非同期FAQ待機・検証側のIndexedDB保存先の前提を修正して再検証。最新版合格ログはrelease-*、accepted-pages-*、staging-acceptance、pwa-browser/results.json。Git保存の自動レビュー拒否は所有根拠を個別検証して分離保存し解消。')
with zipfile.ZipFile(out) as z:
 assert z.testzip() is None;assert len(z.namelist())==len(set(z.namelist()));assert len([n for n in z.namelist() if n.startswith('evidence/accepted-pages-') and n.endswith('.png')])==2436
result={'file':str(out),'bytes':out.stat().st_size,'sha256':hashlib.sha256(out.read_bytes()).hexdigest(),'implementationCommit':head,'validatedZipCrc':True}
(A/'final-package.json').write_text(json.dumps(result,indent=2),encoding='utf8');print(json.dumps(result,indent=2))


