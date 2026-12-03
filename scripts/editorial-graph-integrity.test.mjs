import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { load } from 'cheerio';

test('code-generation branches retain distinct tool and candidate paths', () => {
  for(const theme of ['light','dark']){
    const $=load(fs.readFileSync(`public/diagrams/editorial/software-engineering--code-generation-models-1-narrow-${theme}.svg`,'utf8'),{xmlMode:true});
    const center=id=>{const r=$(`[data-node="${id}"] rect`);return Number(r.attr('x'))+Number(r.attr('width'))/2;};
    assert.equal(center('E'),center('H'),'candidate goes to build/test/review');
    assert.equal(center('F'),center('G'),'tool execution goes to new evidence');
    for(const x of [center('E'),center('F')])assert.equal($(`path[d="M${x},516 V546 H${x} V577"][marker-end]`).length,1);
    assert.equal($('path[d="M81,652 V682 H160 V713"][marker-end]').length,1,'build/test/review reaches acceptance');
    assert($('desc').text().includes('F→G'));assert($('desc').text().includes('E→H'));
  }
});

test('narrow editorial graphs preserve the source states and all transitions', () => {
  const audits=JSON.parse(fs.readFileSync('docs/visual-editorial/graph-reflow-integrity.json'));
  const variants=JSON.parse(fs.readFileSync('src/data/editorial-responsive-diagrams.json'));
  assert(audits.length>0);
  for(const row of audits){
    const source=load(fs.readFileSync('public'+row.asset,'utf8'),{xmlMode:true});
    const ids=source('g.node').map((_,n)=>source(n).attr('id').match(/flowchart-(.+)-\d+$/)[1]).get();
    assert.deepEqual(new Set(row.nodes.map(n=>n.id)),new Set(ids));
    assert.equal(row.edges.length,source('path.flowchart-link').length);
    for(const theme of ['light','dark']){
      const v=variants[row.asset.replace('-light.svg',`-${theme}.svg`)];
      assert(v && v.src.startsWith('/diagrams/editorial/'));
      const rendered=load(fs.readFileSync('public'+v.src,'utf8'),{xmlMode:true});
      assert.equal(rendered('[data-node]').length,row.nodes.length);
      assert.equal(rendered('script,foreignObject,image').length,0);
      for(const n of row.nodes){
        const lines=rendered(`[data-node="${n.id}"] text`).map((_,e)=>rendered(e).text()).get().join('');
        assert.equal(lines,n.label);
      }
      assert.equal(row.positionCount,row.nodes.length);
      if(row.layout?.startsWith('fan-in')){
        assert.deepEqual(rendered('[data-merge-input]').map((_,e)=>rendered(e).attr('data-merge-input')).get(),['A-F','B-F','C-F','D-F','E-F']);
        assert.equal(rendered('path[data-merge-target="F"][marker-end]').length,1);
        for(const edge of ['F-G','G-H'])assert.equal(rendered(`path[data-transition="${edge}"][marker-end]`).length,1,'Every subsequent stage has its own arrow');
      }
      // Nonlocal transitions remain explicit text, rather than ambiguous crossing lines.
      for(const edge of row.returnEdgesExplainedInText){
        assert(rendered('desc').text().includes(`${edge.from}→${edge.to}`));
      }
    }
  }
});
