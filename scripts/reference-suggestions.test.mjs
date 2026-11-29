import test from "node:test";
import assert from "node:assert/strict";
import { suggestReference, normalizeSuggestion } from "../src/lib/reference-suggestions.mjs";
const items = [
  ["Transformer", ["Transformer"]], ["注意機構（Attention）", ["Attention", "注意機構"]],
  ["検証（Verification）", ["Verification"]], ["ソフトマックス（Softmax）", ["ソフトマックス", "Softmax"]],
  ["LLM", ["LLM"]], ["τ", ["τ"]], ["Π", ["Π"]], ["π", ["π"]]
].map(([title, names]) => ({ title, names }));
test("typographic apostrophes in rendered aliases match typed apostrophes", () => {
  const entry = { title: "YAML", names: ["YAML Ain’t Markup Language"] };
  assert.equal(suggestReference([entry], "YAML Ain't")[0].item, entry);
});
test("suggestions correct registered English and Japanese misspellings without modifying input", () => {
  for (const [query, label] of [["Transfomer", "Transformer"], ["Atention", "Attention"], ["Verfication", "Verification"], ["ソフトマクス", "ソフトマックス"]]) {
    const result = suggestReference(items, query); assert.equal(result[0].label, label); assert.ok(result[0].correction);
  }
});
test("literal matches rank first, normalization supports kana and fullwidth, symbols remain distinct", () => {
  assert.equal(suggestReference(items, "ＡＴＴ")[0].item.title, items[1].title);
  assert.equal(suggestReference(items, "そふとまっくす")[0].label, "ソフトマックス");
  assert.equal(suggestReference(items, "LLM")[0].correction, false);
  for (const query of ["LLN", "τx", "ϑ", "__none__"]) assert.deepEqual(suggestReference(items, query), []);
  assert.notEqual(normalizeSuggestion("Π"), normalizeSuggestion("π"));
  assert.notEqual(normalizeSuggestion("ϑ"), normalizeSuggestion("θ"));
  assert.notEqual(normalizeSuggestion("ℝ"), normalizeSuggestion("R"));
  assert.equal(suggestReference(items, "π")[0].item.title, "π");
});
test("suggestions deduplicate titles, bound output and avoid fuzzy overrides on exact matches", () => {
  assert.ok(suggestReference(Array.from({length:10}, (_, i) => ({title:`Attention ${i}`, names:["Attention"]})), "Att").length <= 5);
  const result = suggestReference([...items, {title:"Atention", names:["Atention"]}], "Atention");
  assert.equal(result[0].item.title, "Atention"); assert.ok(result.every(c => !c.correction));
  assert.equal(suggestReference([items[0],items[0]], "Trans").length, 1);
  assert.deepEqual(suggestReference(items,"x".repeat(81)), []);
});
