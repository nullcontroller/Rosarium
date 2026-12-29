import {preservedSource,removedPersonalManuscripts} from "./personal-retirement-fixture.mjs";
import {beforeCustomerRevision} from './customer-revision-fixture.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createMarkdownProcessor} from '@astrojs/markdown-remark';
import {load} from 'cheerio';
import {paragraphLayoutHashes, paragraphBody, paragraphOriginal, beforeParagraphLayout} from './paragraph-layout-fixture.mjs';
for(const file of Object.keys(paragraphLayoutHashes))test('Paragraph layout preserves rendered words, headings, lists and tables: '+file,async()=>{
 const originalCurrent=preservedSource(file).replaceAll('\r\n','\n'),current=beforeCustomerRevision(file,originalCurrent),previous=paragraphOriginal(file);
 beforeParagraphLayout(file,originalCurrent);
 assert.equal(current.slice(0,current.length-paragraphBody(current).length),previous.slice(0,previous.length-paragraphBody(previous).length));
 const processor=await createMarkdownProcessor(),[a,b]=await Promise.all([current,previous].map(async text=>load((await processor.render(paragraphBody(text))).code)));
 assert.equal(a.root().text().replace(/\s/g,''),b.root().text().replace(/\s/g,''));
 for(const selector of ['h1,h2,h3,h4,h5,h6','li','td,th','blockquote','pre','figure'])assert.deepEqual(a(selector).map((_,e)=>a(e).text().replace(/\s/g,'')).get(),b(selector).map((_,e)=>b(e).text().replace(/\s/g,'')).get(),selector);
 for(const [selector,attr] of [['a','href'],['img','src']])assert.deepEqual(a(selector).map((_,e)=>a(e).attr(attr)).get(),b(selector).map((_,e)=>b(e).attr(attr)).get());
});
