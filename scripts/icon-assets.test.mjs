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
