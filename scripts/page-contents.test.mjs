import test from "node:test";
import assert from "node:assert/strict";
import { load } from "cheerio";
import { pageContents, pageOpening } from "../src/lib/page-contents.mjs";

test('case covers show real chapters once, after the abstract, without a collapsed duplicate',()=>{
 const source='<header class="document-header"><h1>Case</h1><p>Summary</p></header><div class="prose" data-section-panels="opening"><h2 id="abstract">要旨</h2><p>Keep exact prose.</p><h2 id="chapters">全2章の構成</h2><ol><li><a href="/one/">One</a></li><li><a href="/two/">Two</a></li></ol></div>';
 const nav={items:[{title:'全体構成',href:'/case/',current:true},{title:'01. One',href:'/one/'},{title:'02. Two',href:'/two/'}]};
 const $=load(pageOpening(source,[{depth:2,slug:'abstract',text:'要旨'}],nav,{caseOverview:true}).html);
 assert.equal($('[data-case-contents] > h2').text(),'全2章の構成');assert.equal($('[data-case-contents] h2').attr('id'),'chapters');
 assert.deepEqual($('[data-case-contents] a').map((_,e)=>$(e).attr('href')).get(),['/one/','/two/']);assert.equal($('details').length,0);assert.equal($('[data-case-contents]').parents('.information-panel').length,0);assert.equal($('p').last().text(),'Keep exact prose.');
});
test('single-page case contents use existing section anchors and keep body text',()=>{
 const source='<header class="document-header"><h1>Case</h1><p>Summary</p></header><h2 id="scope">Scope</h2><p>Exact content</p><h2 id="result">Result</h2>';
 const headings=[{depth:2,slug:'scope',text:'Scope'},{depth:2,slug:'result',text:'Result'}];
 const $=load(pageOpening(source,headings,undefined,{caseOverview:true}).html);
 assert.equal($('[data-case-contents] h2').text(),'事例の構成');assert.deepEqual($('[data-case-contents] a').map((_,e)=>$(e).attr('href')).get(),['#scope','#result']);assert.equal($('.document-header').next().attr('data-case-contents'),'');assert.equal($('p').last().text(),'Exact content');assert.equal($('details').length,0);
});

test("entrance panels preserve content, anchors and controls without nested result cards", () => {
  const source='<h1>Case</h1><div class="prose" data-section-panels="all"><p>Opening</p><h2 id="role">Role</h2>Plain scope <p>My scope</p><button data-check>Check</button><h2 id="results">Results</h2><div class="career-case-grid"><section class="career-case"><h3>Evidence</h3><p>Observed</p></section></div><h2 id="future">Future</h2><p>Aspiration</p></div>';
  const contents=pageContents(source);
  const headings=contents.headings;
  const result=pageOpening(contents.html,headings);
  const $=load(result.html);
  assert.equal($('.information-panel').length,2);
  assert.equal($('.information-panel .career-case-grid').length,0);
  assert.equal($('.prose > p').first().text(),'Opening');
  assert.equal($('.prose').text(),load(contents.html)('.prose').text());
  assert.equal($('[data-check]').length,1);
  assert.equal($('.information-panel[aria-labelledby="role"] button').text(),'Check');
  for(const id of ['role','results','future'])assert.equal($('[id]').filter((_,node)=>$(node).attr('id')===id).length,1);
  assert.deepEqual(pageContents(result.html).headings.map(h=>h.slug),headings.map(h=>h.slug));
  assert.equal(pageOpening(result.html).html,result.html);
});

test("only the first two entrance sections are framed; ordinary article prose is unchanged",()=>{
  const source='<h1>Book</h1><div class="prose" data-section-panels="opening"><h2 id="a">A</h2><p>Role</p><h2 id="b">B</h2><figure><img src="/example.svg" alt="Evidence"></figure><h2 id="c">C</h2><p>Detail</p></div>';
  const $=load(pageOpening(source).html);
  assert.equal($('.information-panel').length,2);
  assert.equal($('.prose > h2').attr('id'),'c');
  assert.equal(load(pageOpening($.html()).html)('.information-panel').length,2);
  assert.equal($('figure img').attr('alt'),'Evidence');
  assert.equal(load(pageOpening('<h1>Essay</h1><div class="prose"><h2>Argument</h2><p>Text</p></div>').html)('.information-panel').length,0);
});

test("HTML and Markdown headings use the same rule and preserve old fragments", () => {
  const page = pageContents('<h2 id="old">First</h2><h3>Child</h3><h4>Detail</h4><h2>Second</h2>');
  assert.deepEqual(page.headings.map((h) => h.depth), [2, 3, 2]);
  assert.equal(page.headings[0].slug, "old");
  const $ = load(page.html);
  for (const h of page.headings) assert.equal($('[id]').filter((_, n) => $(n).attr('id') === h.slug).length, 1);
});
test("short and excluded pages have no contents; hidden and navigation headings do not count", () => {
  assert.equal(pageContents('<h2>One</h2><h3>Child</h3>').headings.length, 0);
  assert.equal(pageContents('<h2>One</h2><aside><h2>Sidebar</h2></aside><h2 hidden>Hidden</h2>').headings.length, 0);
  assert.equal(pageContents('<h2>One</h2><h2>Two</h2>', {mode:'never'}).headings.length, 0);
});
test("generated ids avoid existing ids and duplicate labels deterministically", () => {
  const html = '<div id="toc-section"></div><h2>Section</h2><h2>Section</h2>';
  assert.deepEqual(pageContents(html).headings.map(h => h.slug), ['toc-section-2', 'toc-section-3']);
  assert.equal(pageContents(pageContents(html).html).html, pageContents(html).html);
});
test("indexes use metadata ids and curated anchors, not title-derived ids", () => {
  const html='<div id="archive-heading"><h1>Archive</h1></div><section><h2 id="category">Category</h2><div id="entry" data-history-id="cases/one"><h3>Case</h3></div></section>';
  const headings=[{depth:2,slug:'archive-heading',text:'Archive'},{depth:3,slug:'entry',text:'Case'}];
  assert.deepEqual(pageContents(html, {headings, mode:'always'}).headings, headings);
  const one='<article data-content-id="articles/one"><h2>First</h2></article><article data-content-id="articles/two"><h2>Second</h2></article>';
  assert.equal(pageContents(one).headings[0].slug,'toc-entry-articles/one');
});
test("Garden Notes remains navigable within a single month and preserves source date anchors", () => {
  const html='<h2 id="month">Month</h2>'+['2026-10-01','2026-10-02'].map(date=>`<article data-growth-entry><time datetime="${date}"></time><h3>Update</h3></article>`).join('');
  assert.equal(pageContents(html).reason,'multiple-list-entries');
  assert.equal(pageContents(html).headings[1].slug,'toc-entry-2026-10-01');
});

test("long single-chapter and h3-only articles retain useful sections without including h4", () => {
  for (const prefix of ['<h2 id="title">Title</h2>', '']) {
    const page = pageContents(prefix+'<h3>First</h3><p>'+"文".repeat(1000)+'</p><h3>Second</h3><h4>Too deep</h4>');
    assert.equal(page.reason, 'long-page-sections');
    assert.equal(page.headings.filter(h => h.depth > 3).length, 0);
    assert.equal(page.headings.filter(h => h.text === 'Too deep').length, 0);
  }
});

test("page opening keeps metadata compact and places shared mobile contents after the title", () => {
  const result = pageOpening('<nav class="breadcrumb"><a href="/ai/">AI</a></nav><article><header class="document-header"><h1>Title</h1></header><h2 id="a">Section</h2></article>', [{depth:2,slug:'a',text:'A & B'}], {title:'Book',isCover:false,chapterCount:1,items:[{href:'/chapter/',title:'Chapter',current:true}]});
  const $ = load(result.html);
  assert.equal($('.breadcrumb').length, 0);
  assert.match(result.breadcrumbHtml, /href="\/ai\/"/);
  assert.equal($('.document-header').next().is('[data-page-heading-toc]'), true);assert.equal($('[data-book-contents]').length,0);
  assert.equal($('[data-page-heading-toc] a').attr('href'), '#a');
  assert.equal($('[data-page-heading-toc] a').text(), 'A & B');
  assert.equal($('a[aria-current="page"]').length, 0);
  assert.equal($('h1').text(), 'Title');
  assert.equal($('[data-page-heading-toc]').is('[open]'), false);
});

test("expanded page contents expose Japanese heading links and exclude history", () => {
  const contents = pageContents('<h1>Career</h1><section data-toc-exclude><h2>更新履歴</h2></section><h2 id="何をする人か">何をする人か</h2><h2 id="現在の専門性">現在の専門性</h2>');
  const $ = load(pageOpening(contents.html, contents.headings, undefined, { expanded: true }).html);
  assert($('[data-page-heading-toc]').is('[open]'));
  assert.deepEqual($('[data-page-heading-toc] a').map((_, link) => $(link).attr('href')).get(), ['#何をする人か', '#現在の専門性']);
  assert.equal($('[data-page-heading-toc] a').filter((_, link) => $(link).text() === '更新履歴').length, 0);
});

test("serial contents use issue labels while existing Books retain chapter labels", () => {
  const items = [{ title: "第1回", href: "/essays/first/" }];
  const serial = load(pageOpening("<header><h1>Series</h1></header>", [], { isCover: true, chapterCount: 6, tocLabel: "この連載の目次（全6回）", items }).html);
  assert.equal(serial("[data-book-contents] h2").text(), "この連載の目次（全6回）");
  const book = load(pageOpening("<header><h1>Book</h1></header>", [], { isCover: true, chapterCount: 11, items }).html);
  assert.equal(book("[data-book-contents] h2").text(), "全11章の構成");
});

test("a marked Book pitch precedes mobile contents and retained metadata", () => {
 const original='<article><header class="document-header"><h1>Book</h1><p class="lead" hidden data-pagefind-meta="summary">SEO summary</p><p class="meta">Last updated</p><p class="tags" data-pagefind-meta="tags">AI</p><p class="content-purpose">Read</p></header><p class="series-position-inline">12 chapters</p><div class="prose" data-book-introduction><p>Short pitch</p></div></article>';
 const result=pageOpening(original,[],{isCover:true,chapterCount:12,items:[{href:"/book/one/",title:"01. First"}]});
 const $=load(result.html);
 assert.equal($('.document-header').next().is('[data-book-contents]'),true);assert.equal($('[data-book-introduction]').text(),'Short pitch');assert.equal($('[data-book-contents]').closest('details').length,0);
 assert.equal($('.book-introduction-metadata .meta').length,1);
 assert.equal($('.book-introduction-metadata [data-pagefind-meta="tags"]').text(),'AI');
 assert.equal($('.document-header [data-pagefind-meta="summary"]').text(),'SEO summary');
 assert.equal($('.document-header .meta').length,0);
 assert.equal($('.series-position-inline').length,1);
});


test("h3-only articles render the same semantic hierarchy as their existing TOC without changing anchors or text", () => {
  const html = '<header><h1>Title</h1></header><div class="prose"><h3 id="first">First</h3><p>Body</p><h4 id="detail">Detail</h4><h3 id="second">Second</h3></div><aside><h3 id="aside">Aside</h3></aside>';
  const result = pageContents(html, { mode: "always" });
  const $ = load(result.html);
  assert.equal($('.prose h2#first').text(), 'First');
  assert.equal($('.prose h3#detail').text(), 'Detail');
  assert.equal($('.prose h2#second').text(), 'Second');
  assert.equal($('aside h3#aside').length, 1);
  assert.equal($('.prose').text(), 'FirstBodyDetailSecond');
  assert.deepEqual(result.headings.map(h => [h.depth, h.slug]), [[2, 'first'], [2, 'second']]);
});

test("collection contents include every listed article in body order under curated categories", () => {
  const html='<h1>Index</h1><h2>Intro</h2><section><h2 id="group">Group</h2>'+Array.from({length:35},(_,i)=>`<article data-content-id="articles/${i}"><h3><a href="/articles/${i}/">Title ${i}</a></h3></article>`).join('')+'</section>';
  const options={headings:[{depth:2,slug:'group',text:'Group'}],includeEntries:true};
  const result=pageContents(html,options);assert.equal(result.headings.length,36);
  assert.deepEqual(result.headings.slice(1).map(h=>h.text),Array.from({length:35},(_,i)=>`Title ${i}`));
  assert(result.headings.slice(1).every(h=>h.depth===3));assert(!result.headings.some(h=>h.text==='Intro'));
  const $=load(result.html);assert.equal($('h3 a').first().attr('href'),'/articles/0/');
  assert.deepEqual(pageContents(result.html,options).headings,result.headings);
});
test("collection contents preserve existing case wrapper anchors without duplicate title entries", () => {
  const html='<section><h2 id="business">Business</h2><div id="old-case"><div data-content-id="cases/one"><h3>Current title</h3></div></div></section>';
  const result=pageContents(html,{includeEntries:true,headings:[{depth:2,slug:'business',text:'Business'},{depth:3,slug:'old-case',text:'Previous title'}]});
  assert.deepEqual(result.headings,[{depth:2,slug:'business',text:'Business'},{depth:3,slug:'old-case',text:'Current title'}]);
  assert.equal(load(result.html)('#old-case[data-toc-target]').length,1);
});
test("plain title lists share collection contents without adding visible headings or changing article links", () => {
  const html='<section><h2 id="math">Math</h2><ul><li data-toc-entry data-content-id="articles/math"><a href="/articles/math/">Long title</a></li></ul></section>';
  const result=pageContents(html,{includeEntries:true,headings:[{depth:2,slug:'math',text:'Math'}]});
  assert.deepEqual(result.headings.map(h=>[h.depth,h.text]),[[2,'Math'],[3,'Long title']]);
  const $=load(result.html);assert.equal($('h3').length,0);assert.equal($('li a').attr('href'),'/articles/math/');
  assert.equal(pageContents(html,{includeEntries:true,mode:'never'}).headings.length,0);
});


test("month contents expose real links initially and skip nonexistent or empty targets",()=>{
 const source='<header class="page-heading"><h1>Garden Notes</h1></header><h2 id="notes-2026-12">2026年12月</h2><h3 id="day">記録</h3><h2 id="notes-2026-11">2026年11月</h2>';
 const headings=[{depth:2,slug:'notes-2026-12',text:'2026年12月'},{depth:3,slug:'day',text:'記録'},{depth:2,slug:'notes-2026-11',text:'2026年11月'},{depth:2,slug:'missing',text:'Missing'}];
 const $=load(pageOpening(source,headings,undefined,{expanded:true,mobileDepth:2}).html);
 assert($('details[data-page-heading-toc]').is('[open]'));
 assert.equal($('details summary').text(),'目次（2項目）');
 assert.deepEqual($('details a').map((_,el)=>$(el).attr('href')).get(),['#notes-2026-12','#notes-2026-11']);
 assert.equal($('[id="day"]').length,1);
 assert.equal(load(pageOpening('<h1>Short</h1>',[{depth:2,slug:'missing',text:'Missing'}]).html)('details').length,0);
});

test('Book creation and update dates remain directly below the title without duplicate metadata',()=>{
 const original='<article><header class="document-header"><h1>Book</h1><p class="meta" data-article-dates><span class="content-created-at">Created</span><span class="content-last-updated">Updated</span></p><p class="tags">AI</p></header><div class="prose" data-book-introduction><p>Pitch</p></div></article>';
 const $=load(pageOpening(original,[],{chapterCount:1,items:[{href:'/book/one/',title:'01. One'}]}).html);
 assert.equal($('.document-header [data-article-dates]').length,1);
 assert.equal($('.book-introduction-metadata [data-article-dates]').length,0);
 assert.equal($('.content-created-at').length,1);assert.equal($('.content-last-updated').length,1);
 assert.equal($('.book-introduction-metadata .tags').length,1);
});


test('static and article openings share title, dates and overview order without editing words',()=>{
 for(const header of ['page-heading','document-header']){
  const source=`<header class="${header}"><p class="lead">Exact overview</p><div class="document-title-row"><h1>Exact title</h1></div><p class="meta" data-article-dates>Exact dates</p></header><div class="prose"><h2>Exact heading</h2><p>Exact body.</p></div>`;
  const $=load(pageOpening(source,[],undefined,{dateHtml:'<p class="site-last-updated">Fallback date</p>'}).html);
  assert.deepEqual($('[data-page-opening]').children().map((_,el)=>$(el).text()).get(),['Exact title','Exact dates','Exact overview']);
  assert.equal($('.site-last-updated').length,0);assert.equal($('.prose').text(),'Exact headingExact body.');
 }
 const $=load(pageOpening('<header class="page-heading"><div><h1>Title</h1><p class="lead">Summary</p></div></header>',[],undefined,{dateHtml:'<p class="site-last-updated">Actual date</p>'}).html);
 assert.equal($('[data-page-opening] > h1').next().text(),'Actual date');
 assert.equal($('[data-page-opening] .lead').text(),'Summary');
 const again=load(pageOpening($.html(),[],undefined,{dateHtml:'<p class="site-last-updated">Actual date</p>'}).html);assert.equal(again('.site-last-updated').length,1);
});


test('Book covers alone show the complete chapter frame; detail pages retain only local contents',()=>{
 const source='<header class="document-header"><h1>Exact title</h1><p class="lead">Exact overview</p></header><div class="prose"><h2 id="scope">Scope</h2><p>Exact body</p></div>';
 const items=[{href:'/book/',title:'全体構成',current:true},{href:'/book/one/',title:'01. One',current:false},{href:'/book/two/',title:'02. Two',current:false}];
 const cover=load(pageOpening(source,[],{isCover:true,chapterCount:2,items}).html);
 assert.equal(cover('[data-book-contents] h2').text(),'全2章の構成');assert.equal(cover('[data-book-contents]').closest('details').length,0);
 assert.deepEqual(cover('[data-book-contents] a').map((_,a)=>cover(a).attr('href')).get(),['/book/one/','/book/two/']);
 const chapter=load(pageOpening(source,[{depth:2,slug:'scope',text:'Scope'}],{isCover:false,chapterCount:2,items:items.map(item=>({...item,current:item.href==='/book/one/'}))}).html);
 assert.equal(chapter('[data-book-contents],[data-case-contents]').length,0);assert.deepEqual(chapter('[data-page-heading-toc] a').map((_,a)=>chapter(a).attr('href')).get(),['#scope']);assert.equal(chapter('.prose').text(),'ScopeExact body');
});
