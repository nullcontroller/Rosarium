import { brandAsset } from "../src/lib/brand-assets.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { inflateSync } from "node:zlib";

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
  for (const record of before.files.filter(r => /brand-mark-96|public\/og\//.test(r.path))) {
    assert.equal(createHash("sha256").update(await readFile(record.path)).digest("hex"), record.sha256, record.path);
  }
});


// Decode the generated RGBA PNGs to verify actual transparency, not filenames.
function rgbaPixels(png) {
  assert.equal(png[24], 8);
  assert.equal(png[25], 6);
  const [width, height] = pngSize(png), chunks = [];
  for (let offset = 8; offset < png.length;) {
    const length = png.readUInt32BE(offset);
    if (png.toString("ascii", offset + 4, offset + 8) === "IDAT") chunks.push(png.subarray(offset + 8, offset + 8 + length));
    offset += length + 12;
  }
  const raw = inflateSync(Buffer.concat(chunks)), stride = width * 4, pixels = Buffer.alloc(stride * height);
  const paeth = (a,b,c) => { const p=a+b-c, pa=Math.abs(p-a), pb=Math.abs(p-b), pc=Math.abs(p-c); return pa<=pb && pa<=pc?a:pb<=pc?b:c; };
  for (let y=0; y<height; y++) {
    const filter=raw[y*(stride+1)];
    assert(filter<=4);
    for (let x=0; x<stride; x++) {
      const i=y*stride+x, a=x>=4?pixels[i-4]:0, b=y?pixels[i-stride]:0, c=y && x>=4?pixels[i-stride-4]:0;
      const predictor=[0,a,b,Math.floor((a+b)/2),paeth(a,b,c)][filter];
      pixels[i]=(raw[y*(stride+1)+x+1]+predictor)&255;
    }
  }
  return {width,height,pixels};
}

test("small favicons remain transparent and home-screen candidates are opaque to every edge", async () => {
  for (const name of ["favicon-32x32.png", "favicon-96.png", "favicon-512.png", "apple-touch-icon.png"]) {
    const {width,height,pixels}=rgbaPixels(await readFile("public/"+brandAsset("icons/"+name)));
    const alpha=(x,y)=>pixels[(y*width+x)*4+3];
    const shortcut = ["favicon-512.png", "apple-touch-icon.png"].includes(name);
    for (const [x,y] of [[0,0],[width-1,0],[0,height-1],[width-1,height-1]]) {
      assert.equal(alpha(x,y),shortcut?255:0,name);
      if (shortcut) assert.deepEqual([...pixels.subarray((y*width+x)*4,(y*width+x)*4+4)],[73,48,68,255],name);
    }
    if (shortcut) for (let i=3; i<pixels.length; i+=4) assert.equal(pixels[i],255,name);
    assert(alpha(Math.floor(width/2),Math.floor(height/2))>240,name);
  }
});
