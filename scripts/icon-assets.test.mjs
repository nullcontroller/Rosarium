import { brandAsset } from "../src/lib/brand-assets.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { createHash } from "node:crypto";

const pngSize = (buffer) => [buffer.readUInt32BE(16), buffer.readUInt32BE(20)];

test("author-supplied rose original and its PNG derivatives retain verified identities and dimensions", async () => {
  assert(!existsSync("public/favicon.svg"));
  const provenance=JSON.parse(await readFile('brand/icon-provenance.json','utf8'));
  for(const record of provenance.files){const data=await readFile(record.path);assert.equal(createHash('sha256').update(data).digest('hex'),record.sha256,record.path);}
  assert.deepEqual(pngSize(await readFile('brand/site-icon-source.png')),[1254,1254]);
  const expected = new Map([
    ["public/" + brandAsset("icons/apple-touch-icon.png"), [180, 180]],
    ["public/" + brandAsset("icons/favicon-32x32.png"), [32, 32]],
    ["public/" + brandAsset("icons/brand-mark-96.png"), [96, 96]],
    ["public/" + brandAsset("icons/favicon-96.png"), [96, 96]],
    ["public/" + brandAsset("icons/favicon-512.png"), [512, 512]],
  ]);
  for (const [path, size] of expected) {
    const png = await readFile(path);
    assert.deepEqual(pngSize(png), size, path);
  }
});


test("cache-busted URLs match approved bytes and ICO uses a browser-compatible 32-bit bitmap", async () => {
  const provenance = JSON.parse(await readFile("brand/icon-provenance.json", "utf8"));
  for (const record of provenance.files.filter(r => r.path.startsWith("public/") && r.path.endsWith(".png"))) {
    assert(record.path.endsWith(`.${record.sha256.slice(0, 12)}.png`), record.path);
    assert(!existsSync(record.path.replace(/\.[a-f0-9]{12}(?=\.png$)/, "")), record.path);
  }
  const ico = await readFile("public/favicon.ico");
  assert.equal(ico.readUInt16LE(2), 1);
  assert.equal(ico.readUInt16LE(4), 1);
  assert.equal(ico[6], 32);
  assert.equal(ico[7], 32);
  assert.equal(ico.readUInt32LE(18), 22);
  assert.equal(ico.readUInt32LE(22), 40);
  assert.equal(ico.readInt32LE(26), 32);
  assert.equal(ico.readInt32LE(30), 64);
  assert.equal(ico.readUInt16LE(36), 32);
  assert.equal(ico.length, 4286);
});


test("circular favicon retains transparent corners, visible rose and independently versioned ICO", async () => {
  const source = await readFile("brand/favicon-circle-source.png");
  assert.equal(createHash("sha256").update(source).digest("hex"), "287edc0cd2d69bcbc738f5309af40027e8a49836d61e8b7507916f3f176666db");
  const ico = await readFile("public/favicon.ico");
  const alpha = (x, y) => ico[62 + ((31 - y) * 32 + x) * 4 + 3];
  for (const [x, y] of [[0, 0], [31, 0], [0, 31], [31, 31]]) assert.equal(alpha(x, y), 0);
  assert(alpha(16, 16) > 240);
  assert(ico[4158] & 128, "legacy transparency mask preserves exterior corner");
  assert.equal(brandAsset("favicon.ico"), `favicon.ico?v=${createHash("sha256").update(ico).digest("hex").slice(0, 12)}`);
  const before = JSON.parse((await import("node:child_process")).execFileSync("git", ["show", "b4dbff27:brand/icon-provenance.json"], {encoding:"utf8"}));
  for (const record of before.files.filter(r => /brand-mark-96|apple-touch-icon|public\/og\//.test(r.path))) {
    assert.equal(createHash("sha256").update(await readFile(record.path)).digest("hex"), record.sha256, record.path);
  }
});
