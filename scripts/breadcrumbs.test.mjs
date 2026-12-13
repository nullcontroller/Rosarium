import test from "node:test";
import assert from "node:assert/strict";
import { buildBreadcrumbs, breadcrumbTitle } from "../src/lib/breadcrumbs.mjs";
const labels = {"system-design":"システム設計",ai:"AI", cases:"事例", "cases/design-studies":"発展ケーススタディ", "cases/customer-support-ai-dx":"顧客サポートDX", "ai-design":"AI設計", "ai-design/evaluation":"評価", dx:"DX", retired:"旧記事・退役記事", "retired/retired":"退役記事"};
const entries = [{id:"essays/series",data:{title:"連載",series:"series",order:0,layer:"publication"}},{id:"essays/chapter",data:{title:"第1回",series:"series",order:1,layer:"publication"}},{id:"cases/book",data:{title:"Book",series:"book",order:0,section:"cases"}},{id:"cases/book/chapter",data:{title:"章",series:"book",order:1,section:"cases"}}];
const resolve = (pathname, extra={}) => buildBreadcrumbs({pathname,title:"現在ページ",entries,labels,primaryPath:e=>e.data.section === "cases" ? "cases":"ai",archiveGroup:()=>undefined,designStudyIds:["cases/design-studies/example"],...extra});
test("Home has no breadcrumb; static pages have reader-facing current names",()=>{
  assert.deepEqual(resolve("/"),[]);
  assert.deepEqual(resolve("/ai/").map(c=>c.name),["庭","現在ページ"]);
  assert.equal(breadcrumbTitle('<h1>記事の題名</h1>', 'SEO用タイトル'),"記事の題名");
});
test("Book, essay series and design studies use real parent pages",()=>{
  for(const [route,expected] of [["/essays/chapter/",["","ai","essays/series","essays/chapter"]],["/cases/book/chapter/",["","cases","cases/book","cases/book/chapter"]]]) assert.deepEqual(resolve(route).map(c=>c.path),expected);
});
test("Private/unselected covers are not invented; archive routes use existing groups",()=>{
  assert(!resolve("/essays/chapter/",{entries:[entries[1]]}).some(c=>c.path==="essays/series"));
  assert.deepEqual(resolve("/essays/chapter/",{archiveGroup:()=>"retired"}).map(c=>c.path),["","cases","essays/series","essays/chapter"]);
  assert.deepEqual(resolve("/ai-design/evaluation/").map(c=>c.path),["","system-design","ai-design","ai-design/evaluation"]);
});

test('virtual Book and chapters belong below their visible source project without inventing a private parent',()=>{
 const source={id:'cases/customer-support-ai-dx',data:{title:'顧客サポートDX',section:'cases'}},cover={id:'cases/design-studies',data:{title:'仮想設計Book',section:'cases',series:'design-studies',order:0}},chapter={id:'cases/design-studies/inquiry-analysis',data:{title:'問い合わせ分析',section:'cases',series:'design-studies',order:1}};
 assert.deepEqual(resolve('/cases/design-studies/',{entries:[source,cover,chapter]}).map(c=>c.path),['','cases',source.id,cover.id]);
 assert.deepEqual(resolve('/cases/design-studies/inquiry-analysis/',{entries:[source,cover,chapter]}).map(c=>c.path),['','cases',source.id,cover.id,chapter.id]);
 assert(!resolve('/cases/design-studies/',{entries:[cover,chapter]}).some(c=>c.path===source.id));
});
