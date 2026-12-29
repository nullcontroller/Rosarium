import {isRemovedPersonalFile} from "./personal-retirement-fixture.mjs";
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { load } from 'cheerio';
const digest = s => crypto.createHash('sha256').update(s).digest('hex');
const points = s => (s.match(/[-+]?(?:\d*\.\d+|\d+\.?\d*)/g)||[]).map(Number);
const near = (a,b) => assert(Math.abs(a-b)<.002, `${a} != ${b}`);

test('native narrow diagrams retain labels, identifiers and plotted geometry', () => {
  const report=JSON.parse(fs.readFileSync('docs/visual-editorial/native-reflow-integrity.json'));
  assert.deepEqual(report.unresolved,[], 'Unverified geometry cannot be released');
  for(const row of report.assets.filter(row=>!isRemovedPersonalFile(row.source)&&!isRemovedPersonalFile(row.output))){
    const source=load(fs.readFileSync(row.source,'utf8'),{xmlMode:true});
    const output=load(fs.readFileSync(row.output,'utf8'),{xmlMode:true});
    assert.equal(output('script,foreignObject,image').length,0);
    if(row.representation){
      assert.equal(row.representation,'dedicated compact role/phase matrix');
      assert.match(row.source,/\/investigation\/swimlanes-(?:light|dark)\.svg$/);
      for(const fact of ['約2週間','2人日','不関与','クラッシュ解消','残存リーク解消'])assert(output('text').text().includes(fact),fact);
      continue;
    }
    const canonicalSource=fs.readFileSync(row.source,'utf8').replaceAll('\r\n','\n');
    assert.equal(digest(canonicalSource),row.sourceContentSha256);
    assert.equal(digest(canonicalSource.replaceAll('\n','\r\n').replaceAll('\r\n','\n')),row.sourceContentSha256,'Git line-ending conversion must not invalidate content identity');
    assert.equal(row.allLabelsPreserved,true);
    assert.deepEqual(output('text').map((_,n)=>output(n).text()).get(),source('text').map((_,n)=>source(n).text()).get());
    source('text').toArray().forEach((node, index) => {
      const lines = output(output('text').toArray()[index]).find('tspan').toArray().map(line => output(line).text());
      const decimals = value => value.match(/\d*\.\d+/g) || [];
      assert.deepEqual(lines.flatMap(decimals), decimals(source(node).text()), row.output + ': decimals must not split across lines');
      for (const line of lines.slice(1)) assert(!/^[、。，．）)\]}〉》」』】％%]/u.test(line), row.output + ': closing punctuation must not start a line');
    });
    assert.deepEqual(new Set(output('[id]').map((_,n)=>output(n).attr('id')).get()),new Set(source('[id]').map((_,n)=>source(n).attr('id')).get()));
    const X=x=>row.xMapping.offset+row.xMapping.scale*x;
    const Y=y=>y+row.yExpansionRows.reduce((sum,r)=>sum+(y>r.y+.1?r.extra:0),0);
    const shapes=source('polygon,polyline').toArray(),changed=output('polygon,polyline').toArray();
    assert.equal(shapes.length,changed.length);
    shapes.forEach((n,i)=>{
      const before=points(source(n).attr('points')),after=points(output(changed[i]).attr('points'));
      assert.equal(before.length,after.length);
      const shifts=[];
      for(let j=0;j<before.length;j+=2){near(after[j],X(before[j]));near(after[j+1],Y(before[j+1]));shifts.push(Y(before[j+1])-before[j+1]);}
      assert(Math.max(...shifts)-Math.min(...shifts)<.01,'A plotted curve must translate uniformly in y');
    });
    const oldLines=source('line').toArray(),newLines=output('line').toArray();
    assert.equal(oldLines.length,newLines.length);
    oldLines.forEach((n,i)=>{
      for(const a of ['x1','x2'])if(source(n).attr(a)!==undefined)near(+output(newLines[i]).attr(a),X(+source(n).attr(a)));
      for(const a of ['y1','y2'])if(source(n).attr(a)!==undefined)near(+output(newLines[i]).attr(a),Y(+source(n).attr(a)));
    });
    if(/(?:moe-load|scaling)-/.test(row.source)){
      const before=source('rect').toArray(),after=output('rect').toArray();assert.equal(before.length,after.length);
      before.forEach((n,i)=>{near(+source(n).attr('height'),+output(after[i]).attr('height'));near(+output(after[i]).attr('width'),+source(n).attr('width')*row.xMapping.scale);assert.equal(source(n).attr('fill'),output(after[i]).attr('fill'));});
    }
  }
});
