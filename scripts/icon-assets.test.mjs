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
    ["public/icons/apple-touch-icon.png", [180, 180]],
    ["public/icons/favicon-32x32.png", [32, 32]],
    ["public/icons/brand-mark-96.png", [96, 96]],
  ]);
  for (const [path, size] of expected) {
    const png = await readFile(path);
    assert.deepEqual(pngSize(png), size, path);
  }
});
