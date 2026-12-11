import { brandAsset } from "../src/lib/brand-assets.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
import { load } from "cheerio";

const dimensions = (file) => {
  const bytes = fs.readFileSync(file);
  assert.equal(bytes.toString("ascii", 1, 4), "PNG", file);
  return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
};

for (const [file, size] of [
  ["public/" + brandAsset("icons/favicon-32x32.png"), 32],
  ["public/" + brandAsset("icons/apple-touch-icon.png"), 180],
  ["public/" + brandAsset("icons/brand-mark-96.png"), 96],
  ["public/" + brandAsset("icons/favicon-512.png"), 512],
]) assert.deepEqual(dimensions(file), [size, size], file);

assert(!fs.existsSync("public/favicon.svg"), "Old book icon must not return");

for (const file of ["site.png", "career.png", "ai-design.png"])
  assert.deepEqual(dimensions("public/" + brandAsset("og/" + file)), [1200, 630], file);

const home = fs.readFileSync("dist/index.html", "utf8");
for (const path of ["icons/brand-mark-96.png", "icons/favicon-32x32.png", "icons/apple-touch-icon.png"])
  assert(home.includes("/" + brandAsset(path)), path);
assert(!home.includes('/favicon.svg'));
let pages = 0;
for (const file of fs.readdirSync("dist", { recursive: true }).filter(file => file.endsWith(".html"))) {
  const $ = load(fs.readFileSync("dist/" + file, "utf8"));
  if (!$('link[rel="icon"]').length) continue;
  const highResolution = $('link[rel="icon"][sizes="512x512"]');
  assert.equal(highResolution.length, 1, file);
  assert.equal(highResolution.attr("href"), "/" + brandAsset("icons/favicon-512.png"), file);
  pages++;
}
console.log(`Verified rose icon dimensions and high-resolution PNG declarations on ${pages} HTML pages; no manifest required.`);
