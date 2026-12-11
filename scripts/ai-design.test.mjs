import assert from 'node:assert/strict';import fs from 'node:fs';import test from 'node:test';import YAML from 'yaml';import {systemDesignGroups,primaryDomain} from '../src/data/knowledge-domains.mjs';
const read=id=>({id,data:YAML.parse(fs.readFileSync(`src/content/${id}.md`,'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)[1])});
test('general architecture and context guides are absent rather than relocated',()=>{
 for(const group of systemDesignGroups.filter(g=>['architecture','knowledge-context'].includes(g.id)))for(const id of group.ids)assert(!fs.existsSync('src/content/'+id+'.md'),id);
});

test('technical Case chapters remain public with their existing identities',()=>{
 for(const id of ['cases/customer-support-ai-dx/design-principles','cases/asset-management-app-a-architecture/architecture']){
 const e=read(id);assert.notEqual(e.data.public,false);assert.equal(e.data.status,'published');assert.equal(primaryDomain(e),'cases');
 }
});

test('integrated guide summaries retain responsibility, information, verification and lifecycle distinctions',()=>{const text=systemDesignGroups.map(g=>g.summary).join('');for(const term of ['使わない選択','監視','再評価','切り戻し','終了','承認','プログラム','版','権限','人間が判断できない','回帰テスト','保守工程'])assert(text.includes(term),term);});
