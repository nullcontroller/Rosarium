import fs from 'node:fs';
import assert from 'node:assert/strict';
import {load} from 'cheerio';
import {businessArchitectureId as id,businessArchitectureRelated} from '../src/lib/business-architecture-discovery.mjs';
import YAML from 'yaml';
const root=process.argv[2]??'dist';
const data=YAML.parse(fs.readFileSync('src/content/'+id+'.md','utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
const visible=root==='dist-review'||(data.status!=='draft'&&data.public!==false);
for(const path of ['index.html','career/index.html','essays/index.html','essays/work-and-ai/index.html',...[...businessArchitectureRelated].map(id=>id+'/index.html')]){
 const $=load(fs.readFileSync(root+'/'+path,'utf8'));
 assert.equal($('main a[href="/'+id+'/"]').length>0,visible,path+': draft isolation or discovery');
}
if(visible){
 const $=load(fs.readFileSync(root+'/'+id+'/index.html','utf8'));
 for(const key of ['guild','ilo','aea','ipa']){assert.equal($('li[id="reference-'+key+'"] a[href^="https://"]').length,1);assert.equal($('a[href="#reference-'+key+'"]').length,1);}
 assert.equal($('h2').first().text(),'作業が速くなっても、業務価値が高まるとは限らない');
}
console.log(`Business architecture: 7 entry pages verified; ${visible?'visible through normal navigation':'nonpublic draft absent'}; sources and opening heading verified when available.`);
