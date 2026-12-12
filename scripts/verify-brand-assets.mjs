import { brandAsset } from "../src/lib/brand-assets.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";

const dimensions = (file) => {
  const bytes = fs.readFileSync(file);
  assert.equal(bytes.toString("ascii", 1, 4), "PNG", file);
  return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
};

for (const [file, size] of [
  ["public/" + brandAsset("icons/favicon-32x32.png"), 32],
  ["public/" + brandAsset("icons/favicon-96.png"), 96],
  ["public/" + brandAsset("icons/favicon-512.png"), 512],
  ["public/" + brandAsset("icons/apple-touch-icon.png"), 180],
  ["public/" + brandAsset("icons/brand-mark-96.png"), 96],
]) assert.deepEqual(dimensions(file), [size, size], file);

assert(!fs.existsSync("public/favicon.svg"), "Old book icon must not return");

for (const file of ["site.png", "career.png", "ai-design.png"])
  assert.deepEqual(dimensions("public/" + brandAsset("og/" + file)), [1200, 630], file);

const home = fs.readFileSync("dist/index.html", "utf8");
for (const path of ["icons/brand-mark-96.png", "icons/favicon-32x32.png", "icons/apple-touch-icon.png", "icons/favicon-96.png", "icons/favicon-512.png", "favicon.ico"])
  assert(home.includes("/" + brandAsset(path)), path);
assert(!home.includes('/favicon.svg'));
const obsolete = JSON.parse((await import("node:child_process")).execFileSync("git",["show","5234e410:brand/icon-provenance.json"],{encoding:"utf8"}));
for (const path of fs.readdirSync("dist", {recursive:true}).filter(p => p.endsWith(".html"))) {
  const html = fs.readFileSync("dist/" + path, "utf8");
  if (!html.includes('rel="icon"')) continue;
  for (const icon of ["icons/apple-touch-icon.png", "favicon.ico", "icons/favicon-32x32.png", "icons/favicon-96.png", "icons/favicon-512.png"])
    assert(html.includes("/" + brandAsset(icon)), `${path}: ${icon}`);
  assert.equal((html.match(/<link[^>]+rel="manifest"/g) || []).length, 1, path);
  for(const record of obsolete.files.filter(r=>/^public\/(icons|og)\//.test(r.path)))
    assert(!html.includes("/"+record.path.slice(7)),`${path}: obsolete icon ${record.path}`);
}
console.log("Verified browser favicons and opaque shortcut icon references on every page; new header icon and OGP icon replacements verified.");
