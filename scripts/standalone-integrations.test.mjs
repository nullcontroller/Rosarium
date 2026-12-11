import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import YAML from 'yaml';
import {standaloneIntegrationPlans as plans} from '../src/data/standalone-integrations.mjs';
import {compatibilityFor,compatibilityDestination,compatibilityUrls} from '../src/data/compatibility-urls.mjs';
import {contentHistory} from '../src/data/content-history.ts';
const read=id=>fs.readFileSync('src/content/'+id+'.md','utf8');
const data=raw=>YAML.parse(raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
const body=raw=>raw.replaceAll('\r\n','\n').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/,'');
const base='f132bb5fb2bfe2c893dc68def282d8bc681e8ec4';
test('approved integrated duplicates are absent and retained targets preserve first-publication dates',()=>{
 assert.equal(plans.length,7);
 for(const p of plans){assert(!fs.existsSync('src/content/'+p.sourceId+'.md'));assert.equal(compatibilityFor(p.sourceId),undefined);if(fs.existsSync('src/content/'+p.targetId+'.md')){const old=execFileSync('git',['show','9fa597b0dc8f9b213fe629e12c5ec2ec49f25977:src/content/'+p.targetId+'.md'],{encoding:'utf8'});assert.equal(data(read(p.targetId)).published_at,data(old).published_at);}}
});

test('every registered old fragment goes directly to its preserved section without redirect chains',()=>{
 for(const p of plans.filter(p=>fs.existsSync('src/content/'+p.targetId+'.md'))){assert(Object.keys(p.compatibility.fragments).length>0);for(const [fragment,target] of Object.entries(p.compatibility.fragments)){assert.equal(compatibilityDestination(p.compatibility,new URL('https://rosarium-tech.com/'+p.sourceId+'/?q=kept#'+encodeURIComponent(fragment))).pathname,'/'+p.targetId+'/');assert(!compatibilityUrls.some(r=>r.from===new URL(target,'https://rosarium-tech.com').pathname));assert(read(p.targetId).includes('id="'+decodeURIComponent(target.split('#')[1])+'"'));}}
});


test('retained integration targets keep their formal revised event and current dates',()=>{
 for(const p of plans.filter(p=>fs.existsSync('src/content/'+p.targetId+'.md'))){const d=data(read(p.targetId)),history=contentHistory(p.targetId,d);assert.equal(history[0].type,'published');assert(history.some(e=>e.date==='2026-12-04'&&e.type==='revised'));assert(d.last_updated>=history.filter(e=>e.type==='revised').map(e=>e.date).sort().at(-1));}
});
