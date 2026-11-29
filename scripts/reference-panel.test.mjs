import assert from "node:assert/strict";
import test from "node:test";
import { referenceEntries, referenceSearchText } from "../src/lib/reference.ts";

test("reference index and panel use canonical collection entries in source order", () => {
  const entries = [
    { id: "reference/math", data: { layer: "reference", order: 20 } },
    { id: "reference/terms", data: { layer: "reference", order: 10 } },
    { id: "foundations/glossary", data: { layer: "reference", order: 0 } },
    { id: "essay", data: { layer: "publication", order: 0 } },
  ];
  assert.deepEqual(referenceEntries(entries).map((entry) => entry.id), ["reference/terms", "reference/math"]);
});
test("Japanese queries match existing English reference terminology", () => {
  assert.equal(referenceSearchText("コンテキスト"), referenceSearchText("Context"));
  assert.equal(referenceSearchText("ナレッジ"), referenceSearchText("Knowledge"));
  assert.equal(referenceSearchText("ＲＡＧ"), referenceSearchText("RAG"));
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
