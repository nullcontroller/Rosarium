import {beforeCareerRedesign} from './essay-visual-fixture.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
const hash=s=>createHash('sha256').update(s).digest('hex');
const structure=s=>s.replace(/<style data-typography-font="noto-sans-jp">[\s\S]*?<\/style>/g,'').replace(/font-family="[^"]*"/g,'font-family="FONT"').replace(/font-family:[^;}]+/g,'font-family:FONT').replace(/font-weight="(?:400|500|600|650|700|800|900)"/g,'font-weight="WEIGHT"').replace(/font-weight:(?:400|500|600|650|700|800|900)/g,'font-weight:WEIGHT').replaceAll('\r\n','\n');
test('Noto fonts are self-hosted WOFF2 with distributed OFL notices',()=>{
 const manifest=JSON.parse(fs.readFileSync('public/fonts/provenance.json'));
 assert.equal(manifest.fonts.length,2);
 for(const row of manifest.fonts){const font=fs.readFileSync('public/fonts/'+row.file);assert.equal(font.subarray(0,4).toString(),'wOF2');assert.equal(hash(font),row.sha256);}
 for(const name of['NotoSansJP','NotoSerifJP'])assert.match(fs.readFileSync(`public/fonts/OFL-${name}.txt`,'utf8'),/SIL Open Font License/);
 const css=fs.readFileSync('src/styles/global.css','utf8').replaceAll('\r\n','\n');assert(!/fonts\.(?:googleapis|gstatic)\.com/.test(css));assert(Buffer.byteLength(css)<81920,'Maintain the 80 KiB source budget');
});
test('diagram typography preserves all text, colours and geometry',()=>{
 const audit=JSON.parse(fs.readFileSync('docs/visual-quality/typography-preservation.json'));assert.equal(audit.assets.length,124);
 for(const row of audit.assets){const svg=beforeCareerRedesign('public'+row.asset,fs.readFileSync('public'+row.asset,'utf8').replaceAll('\r\n','\n'));assert.equal(hash(structure(svg)),row.contentAndColourSha256,row.asset);assert.equal(hash(svg.replaceAll('\r\n','\n')),row.afterSha256,row.asset);const font=svg.match(/data:font\/woff2;base64,([A-Za-z0-9+/=]+)/)?.[1];assert(font,row.asset);assert.equal(Buffer.from(font,'base64').subarray(0,4).toString(),'wOF2');
  assert(!svg.includes(';Noto Sans JP&apos;,sans-serif'),row.asset+' must not contain an unterminated CSS string');
  if(row.fontCssRepair){const original=svg.replace('font-family:"Noto Sans JP",sans-serif','font-family:"Noto Sans JP",sans-serif'+row.fontCssRepair.removed).replaceAll('\r\n','\n');assert.equal(hash(original),row.fontCssRepair.beforeSha256,'Repair changes only the exact malformed font suffix');assert.equal(hash(structure(original)),row.fontCssRepair.beforeStructureSha256);}
 }
});
