import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";

test("abolished dictionaries and their dedicated panel are absent", () => {
  for(const file of ["src/pages/reference.astro","src/components/ReferencePanel.astro","src/components/ReferenceSearch.astro","src/styles/reference-search.css","src/lib/reference.ts"])
    assert(!fs.existsSync(file),file);
  assert(!fs.existsSync("src/content/reference/glossary.md"));
  assert(!fs.existsSync("src/content/reference/mathematical-reference.md"));
});
test("normal site search, mathematical rendering and ordinary TOC survive dictionary removal", () => {
  const config=fs.readFileSync("astro.config.mjs","utf8");
  assert(config.includes('"remark-math"'));
  assert(config.includes('"rehype-katex"'));
  assert(!config.includes("referenceSearchBuild"));
  for(const file of ["src/components/GlobalSearch.astro","src/lib/page-contents.mjs","src/components/RightSidebarControls.astro"])
    assert(fs.existsSync(file),file);
});

import { panelPreferences, panelWidthBounds } from "../src/lib/reference-panel.mjs";
test("panel preferences reject corrupt types and clamp supported view settings", () => {
  assert.deepEqual(panelPreferences(null), { version: 1, scale: 100, width: 420 });
  assert.equal(panelPreferences({ scale: "150", width: Infinity }).scale, 100);
  assert.equal(panelPreferences({ scale: 999, width: 9999 }).scale, 150);
  assert.equal(panelPreferences({ scale: -1, width: -1 }).width, 320);
  assert.equal(panelPreferences({ scale: 74 }).scale, 70);
});
test("desktop width budget preserves room for article and left rail", () => {
  assert.deepEqual(panelWidthBounds(1440, 220), { min: 320, max: 660 });
  assert.equal(panelWidthBounds(1920, 260).max, 720);
  assert.equal(panelWidthBounds(800, 220).max, 320);
});
