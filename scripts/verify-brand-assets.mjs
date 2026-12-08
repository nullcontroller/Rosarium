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
]) assert.deepEqual(dimensions(file), [size, size], file);

const favicon = fs.readFileSync("public/favicon.svg", "utf8");
assert.match(favicon, /^<svg[\s\S]*<\/svg>\s*$/);
for (const term of ["本と薔薇と光", "#17383b", "#87dfcd"])
  assert(favicon.includes(term), term);

for (const file of ["site.png", "career.png", "ai-design.png"])
  assert.deepEqual(dimensions("public/og/" + file), [1200, 630], file);

const home = fs.readFileSync("dist/index.html", "utf8");
for (const path of ["favicon.svg", "icons/favicon-32x32.png", "icons/apple-touch-icon.png"])
  assert(home.includes("/" + path), path);
console.log("Verified SVG favicon, 2 browser icons, 3 OGP images and HTML head assets.");
