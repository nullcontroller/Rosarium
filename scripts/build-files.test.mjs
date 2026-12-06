import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { walkFiles, readSearchFragments } from "./lib/build-files.mjs";
function fixture(t) {const root=fs.mkdtempSync(path.join(os.tmpdir(),"rosarium-build-files-"));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));return root;}
test("traversal retains nested, hidden and non-HTML files; missing roots stay fatal",t=>{
 const root=fixture(t);fs.mkdirSync(path.join(root,"empty"));fs.mkdirSync(path.join(root,"nested","deep"),{recursive:true});
 const names=[".hidden","index.html","nested/data.json","nested/deep/image.svg"];
 for(const f of names)fs.writeFileSync(path.join(root,f),f);
 assert.deepEqual(walkFiles(root).map(p=>path.relative(root,p).split(path.sep).join("/")).sort(),names.sort());
 assert.throws(()=>walkFiles(path.join(root,"missing")),{code:"ENOENT"});
});
test("Pagefind prefix and complete Japanese metadata decode without loss",t=>{
 const root=fixture(t),dir=path.join(root,"pagefind","fragment");fs.mkdirSync(dir,{recursive:true});
 const data={url:"/example/",meta:{title:"日本語",last_updated:"2026-12-06"},content:"本文と数式"};
 fs.writeFileSync(path.join(dir,"one.pf_fragment"),gzipSync("pagefind_dcd"+JSON.stringify(data)));
 assert.deepEqual(readSearchFragments(root),[data]);
});
test("missing or corrupt search input cannot silently pass a quality check",t=>{
 const root=fixture(t),dir=path.join(root,"pagefind","fragment");assert.throws(()=>readSearchFragments(root),{code:"ENOENT"});
 fs.mkdirSync(dir,{recursive:true});const file=path.join(dir,"bad.pf_fragment");fs.writeFileSync(file,"not gzip");assert.throws(()=>readSearchFragments(root));
 fs.writeFileSync(file,gzipSync('pagefind_{broken'));assert.throws(()=>readSearchFragments(root),SyntaxError);
});
