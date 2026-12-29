import {beforePersonalRetirement} from "./personal-retirement-fixture.mjs";
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import YAML from 'yaml';
import {load} from 'cheerio';
import {careerRedesign,beforeCareerRedesign,visualHash} from './essay-visual-fixture.mjs';
const file='src/content/career/overview.md';
const read=f=>beforePersonalRetirement(f,fs.readFileSync(f,'utf8').replaceAll('\r\n','\n'));
test('profile separates career aspirations and protects all original outcome cards and original dates',()=>{
 const source=read(file),data=YAML.parse(source.match(/^---\n([\s\S]*?)\n---/)[1]);
 assert.equal(data.created_at,careerRedesign.creationUnchanged);assert.equal(data.published_at,careerRedesign.initialPublicationUnchanged);assert.equal(data.last_updated,careerRedesign.lastUpdated);
 const previous=execFileSync('git',['show',careerRedesign.baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');
 for(const row of careerRedesign.protectedOriginalCaseCards){const block=previous.match(new RegExp('<section class="career-case"[^>]*data-career-case="'+row.id+'"[\\s\\S]*?</section>'))[0];assert.equal(visualHash(block),row.sha256);assert(source.includes(block),row.id+': confirmed outcomes and responsibilities');}
 assert(source.indexOf('ビジネスアーキテクトを志向')<source.indexOf('<figure'));
 for(const title of ['業務設計・業務改革','IT戦略・システム企画','システムアーキテクチャ','AI・デジタル技術の業務適用','ソフトウェアエンジニアリング'])assert(source.includes('### '+title));
 assert(source.includes('今後さらに深めたい領域'));assert(source.includes('これから判断領域を広げたい'));assert(source.includes('/cases/system-understanding/'));
 assert.equal(beforeCareerRedesign(file,source+'unapproved'),source+'unapproved','unknown edits remain visible');
});
test('profile diagram distinguishes current experience and future direction without interaction or invented results',()=>{
 for(const row of careerRedesign.files.filter(row=>row.file.endsWith('.svg'))){const source=read(row.file),$=load(source,{xmlMode:true});assert.equal(visualHash(source),row.afterSha256);assert.equal($('script,foreignObject,image,a,button').length,0);assert($('title').text());assert($('desc').text().includes('志向'));const labels=$('text').text();for(const label of ['現在の実務経験','中心となるキャリア志向','ビジネスアーキテクト','IT戦略','システムアーキテクチャ','ソフトウェアエンジニアリング'])assert(labels.includes(label),row.file+': '+label);assert($('rect[stroke-dasharray]').length>0);assert($('text').toArray().every(el=>Number($(el).attr('font-size'))>=14));}
});

test('profile-only routing removal preserves every other diagram model and responsive mapping',()=>{
 const original=file=>JSON.parse(execFileSync('git',['show',careerRedesign.baseline+':'+file],{encoding:'utf8'}));
 const modelsFile='src/data/flow-connections.json',models=JSON.parse(read(modelsFile));
 assert.deepEqual(models,original(modelsFile).filter(row=>row.key!=='editorial/career-expertise'));
 const mappingFile='src/data/editorial-native-diagrams.json',old=original(mappingFile),current=JSON.parse(read(mappingFile));
 for(const key of Object.keys(old).filter(key=>key.startsWith('/diagrams/editorial/career-expertise-')))delete old[key];
 assert.deepEqual(current,old);assert(!models.some(row=>row.key==='editorial/career-expertise'));
});
