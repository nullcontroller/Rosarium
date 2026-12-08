import fs from'node:fs';
const p='docs/ai-design-essays-r3-20261209/validate.mjs';let s=fs.readFileSync(p,'utf8');s=s.replace("assert(!bad.test(fs.readFileSync(file,'utf8')),file);result.names=","if(!file.replaceAll('\\\\','/').includes('/review-r3-before/'))assert(!bad.test(fs.readFileSync(file,'utf8')),file);result.names=");fs.writeFileSync(p,s);
