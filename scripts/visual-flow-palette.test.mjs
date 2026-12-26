import {beforeCareerRedesign} from './essay-visual-fixture.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {diagramPalette, recolorSvg, colorInvariantSvg} from './visual-flow-palette.mjs';

test('diagram recolouring preserves labels, geometry and semantic colours', () => {
  const palette = diagramPalette(fs.readFileSync('src/styles/global.css', 'utf8'), 'light');
  const svg = '<svg viewBox="0 0 300 200"><style>.box{fill:#e0ece4;stroke:#657a77}</style><path d="M0 0L10 10" stroke="#165f54"/><text fill="#1d3032">#165f54 / 72% / 1,000</text><rect fill="#ff0000"/></svg>';
  const result = recolorSvg(svg, palette);
  assert(result.includes('<text fill="#493044">#165f54 / 72% / 1,000</text>'));
  assert(result.includes('viewBox="0 0 300 200"'));
  assert(result.includes('d="M0 0L10 10" stroke="#7b4861"'));
  assert(result.includes('fill:#eee4e9;stroke:#624c5c'));
  assert(result.includes('<rect fill="#ff0000"/>'));
  assert.equal(recolorSvg(result, palette), result);
});

test('both diagram palettes follow the existing theme tokens', () => {
  const css = fs.readFileSync('src/styles/global.css', 'utf8');
  assert.equal(diagramPalette(css, 'dark')['#96d1c2'], '#e0acc6');
  assert.equal(diagramPalette(css, 'dark')['#1c2b2e'], '#2d2730');
  assert.throws(() => diagramPalette('', 'light'), /Missing/);
});

test('every recoloured published SVG retains its complete non-colour source', () => {
  const records = JSON.parse(fs.readFileSync('docs/visual-quality/flow-palette-audit.json')).filter(row => row.nonColourSha256);
  assert.equal(records.length, 124);
  for (const row of records) {
    const source = beforeCareerRedesign('public'+row.asset,fs.readFileSync('public'+row.asset,'utf8').replaceAll('\r\n','\n'));
    assert.equal(createHash('sha256').update(colorInvariantSvg(source)).digest('hex'), row.nonColourSha256, row.asset);
    assert.equal(createHash('sha256').update(source.replaceAll('\r\n', '\n')).digest('hex'), row.afterSha256, row.asset);
  }
});

test('benefit curves and human-role identifiers retain their functional colours', () => {
  const css = fs.readFileSync('src/styles/global.css', 'utf8');
  assert.equal(diagramPalette(css, 'light', '/diagrams/editorial/it-investment-lifetime-wide-light.svg')['#145b4f'], '#145b4f');
  assert.equal(diagramPalette(css, 'dark', '/diagrams/editorial/ecrs-handoff-narrow-dark.svg')['#92d5c1'], '#92d5c1');
});
