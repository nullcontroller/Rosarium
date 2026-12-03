import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { load } from "cheerio";

const limits = {
  html: 250 * 1024,
  javascript: 750 * 1024,
  css: 100 * 1024,
  image: 1100 * 1024,
  totalBase: 16 * 1024 * 1024,
};
const baselineHtmlPages = 113;
const additionalHtmlPageBudget = 48 * 1024;
const walk = (directory) =>
  fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const target = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(target) : [target];
  });
const buildRoot = process.argv[2] || "dist";
const files = walk(buildRoot).map((file) => ({
  file,
  size: fs.statSync(file).size,
}));
const largest = (extensions) =>
  files
    .filter(({ file }) =>
      extensions.some((extension) => file.endsWith(extension)),
    )
    .sort((a, b) => b.size - a.size)[0];
const measurements = {
  html: largest([".html"]),
  javascript: largest([".js"]),
  css: largest([".css"]),
  image: largest([".png", ".jpg", ".jpeg", ".webp", ".avif"]),
};
for (const [kind, measurement] of Object.entries(measurements)) {
  assert.ok(measurement, `No ${kind} output found`);
  // A large dictionary keeps definitions and anchors available without JS.
  // Retain the ordinary HTML cap; check large FAQ documents separately below.
  if (kind === "html") continue;
  assert.ok(
    measurement.size <= limits[kind],
    `${kind} budget exceeded: ${measurement.file} ${measurement.size} > ${limits[kind]}`,
  );
}
let dictionaryAllowance = 0;
for (const { file, size } of files.filter(({ file }) => file.endsWith(".html"))) {
  if (size <= limits.html) continue;
  const bytes = fs.readFileSync(file), document = load(bytes);
  const dictionary = document("main article .reference-faq-item").length >= 1000;
  assert.ok(dictionary, `html budget exceeded: ${file} ${size} > ${limits.html}`);
  assert.ok(size <= 768 * 1024, `Dictionary raw HTML budget exceeded: ${file}`);
  assert.ok(gzipSync(bytes).length <= 128 * 1024, `Dictionary gzip budget exceeded: ${file}`);
  assert.ok(document("*").length <= 10000, `Dictionary static DOM budget exceeded: ${file}`);
  // Covers definitions plus the shared compressed index and Pagefind records.
  // The allowance is bounded, not an increase to the budgets of other assets.
  dictionaryAllowance += Math.min(1024 * 1024,
    Math.max(0, document("main article .reference-faq-item").length - 300) * 1024);
}
const total = files.reduce((sum, file) => sum + file.size, 0);
const htmlPageCount = files.filter(({ file }) => file.endsWith(".html")).length;
const totalLimit =
  limits.totalBase +
  Math.max(0, htmlPageCount - baselineHtmlPages) * additionalHtmlPageBudget + dictionaryAllowance;
assert.ok(
  total <= totalLimit,
  `Total budget exceeded: ${total} > ${totalLimit} (${htmlPageCount} HTML pages)`,
);
const kb = (value) => `${(value / 1024).toFixed(1)} KiB`;
console.log(
  `Performance budget: HTML ${kb(measurements.html.size)}, JS ${kb(measurements.javascript.size)}, CSS ${kb(measurements.css.size)}, image ${kb(measurements.image.size)}, total ${(total / 1024 / 1024).toFixed(2)} MiB / ${(totalLimit / 1024 / 1024).toFixed(2)} MiB (${htmlPageCount} pages).`,
);
