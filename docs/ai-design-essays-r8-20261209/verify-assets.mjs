import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const base='f6c26d5d1b345552e3a81f6ef7949deb44e1ae2a';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
const files=git('ls-tree','-r','--name-only',base,'public').split('\n');
for(const file of files) assert.equal(git('hash-object',file),git('rev-parse',base+':'+file),file);
fs.writeFileSync('docs/ai-design-essays-r8-20261209/assets.json',JSON.stringify({base,unchangedPublicAssets:files.length,status:'passed'},null,2));
console.log(`Public assets unchanged: ${files.length}`);
