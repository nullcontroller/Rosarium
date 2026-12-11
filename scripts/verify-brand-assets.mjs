import assert from "node:assert/strict";
import fs from "node:fs";

const dimensions = (file) => {
  const bytes = fs.readFileSync(file);
  assert.equal(bytes.toString("ascii", 1, 4), "PNG", file);
  return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
};

for (const [file, size] of [
  ["public/icons/favicon-32x32.png", 32],
  ["public/icons/apple-touch-icon.png", 180],
  ["public/icons/brand-mark-96.png", 96],
]) assert.deepEqual(dimensions(file), [size, size], file);

assert(!fs.existsSync("public/favicon.svg"), "Old book icon must not return");

for (const file of ["site.png", "career.png", "ai-design.png"])
  assert.deepEqual(dimensions("public/og/" + file), [1200, 630], file);

const home = fs.readFileSync("dist/index.html", "utf8");
for (const path of ["icons/brand-mark-96.png", "icons/favicon-32x32.png", "icons/apple-touch-icon.png"])
  assert(home.includes("/" + path), path);
assert(!home.includes('/favicon.svg'));
console.log("Verified author-supplied rose header icon, 2 browser icons, 3 OGP images and HTML head assets.");
