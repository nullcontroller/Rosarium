import test from'node:test';import assert from'node:assert/strict';import{reconstructVisualRevision}from'./visual-revision-test-support.mjs';
const baseline='---\nlast_updated: "2026-11-26"\npublished_at: "2026-10-29"\n---\nOriginal statement.\n',markup='<figure data-visual-enrichment="example"><img alt="Diagram" width="320" height="300"></figure>',spec={id:'example'};
const next=baseline.replace('last_updated: "2026-11-26"','last_updated: "2026-12-03"')+'\n'+markup+'\n';
test('diagram revisions retain historical content assertions and reject unrecorded changes',()=>{
 const check=source=>reconstructVisualRevision({source,baseline,specs:[spec],render:()=>markup});assert.equal(check(next),baseline);
 for(const invalid of [next.replace('Original statement.','Different claim.'),next.replace('2026-12-03','2026-12-02'),next.replace('published_at: "2026-10-29"','published_at: "2026-10-30"'),next.replace('alt="Diagram"','alt="Other"'),next+'<script>unexpected()</script>',next+markup])assert.throws(()=>check(invalid));
});
test('recorded figure replacement preserves its original anchors and all surrounding prose',()=>{
 const old='<figure id="old-anchor"><img src="/old.svg"></figure>',base=baseline+old,good='<figure data-visual-enrichment="replacement" id="old-anchor"><img src="/new.svg"></figure>',current=base.replace('last_updated: "2026-11-26"','last_updated: "2026-12-03"').replace(old,good),specs=[{id:'replacement',replaceAsset:'/old.svg'}];
 assert.equal(reconstructVisualRevision({source:current,baseline:base,specs,render:()=>good}),base);
 const broken=good.replace(' id="old-anchor"','');assert.throws(()=>reconstructVisualRevision({source:current.replace(good,broken),baseline:base,specs,render:()=>broken}));
});
