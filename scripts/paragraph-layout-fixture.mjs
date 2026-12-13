import {beforeEssayEditorial} from './investment-restoration-fixture.mjs';
import {beforeLegacyRestoration} from './legacy-restoration-fixture.mjs';
// Author-requested paragraph layout only, 2026-12-12. Exact body hashes keep later edits visible.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
export const paragraphLayoutHashes = {
  "src/content/cases/asset-management-app-a-architecture/business-requirements.md": "68f001f8a00e2686272020bac9e51f194d82ace63529261d083d292047d3ddc7",
  "src/content/cases/customer-support-ai-dx/customer-experience.md": "0cb5d2c7a23bebf177da0d2a468c3a9dfd8739ba52dbf4befa88e8e5050acc8c",
  "src/content/cases/customer-support-ai-dx/design-principles.md": "8c04fc149e8d905a90798ab9b22836dacb068d174d6a66354f4cffdfe31d6135",
  "src/content/cases/customer-support-ai-dx/human-handoff.md": "34fa57159311d6eac31a8aa2ce2e00f2c48837a58da75b145ac46a550050ae45",
  "src/content/essays/ai-capability-and-organization.md": "4b8c669fe174a4f1a670500ed52e512f2a1a0b94c59829ecc7addc60486eae55",
  "src/content/essays/ai-case-sharing-and-judgment.md": "581f32e353e8af48dccd5690450c89cff5bd5b4a7b4e16cebca4006b814b0725",
  "src/content/essays/ai-verification-cost-and-learning.md": "0362fca9fb17c30056276137b2f3754cb75d4722618bc9e9f7392172818955b4",
  "src/content/essays/legacy-change-and-retirement.md": "b713aa41ddb50196af30b983e30a6589146193aced1925bafe5fa981b880dfe0"
};
export const paragraphBody = s => s.replace(/^---\n[\s\S]*?\n---\n/,'');
export const paragraphOriginal = file => execFileSync('git',['show','7d3e7241:'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');
export function beforeParagraphLayout(file, source) {
 source=beforeEssayEditorial(file,source);
 source=beforeLegacyRestoration(file,source);
 const expected=paragraphLayoutHashes[file];
 if(!expected)return source;
 const current=paragraphBody(source),previous=paragraphBody(paragraphOriginal(file));
 assert.equal(createHash('sha256').update(current).digest('hex'),expected,file+': reviewed paragraph layout changed');
 assert.equal(current.replace(/\s/g,''),previous.replace(/\s/g,''),file+': content changed');
 return source.slice(0,source.length-current.length)+previous;
}
