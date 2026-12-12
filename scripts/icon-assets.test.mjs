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
  assert.deepEqual(pngSize(await readFile('brand/site-icon-source.png')),[1280,1280]);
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


test("approved rose source produces an opaque, independently versioned ICO", async () => {
  const source = await readFile("brand/site-icon-original.jpg");
  assert.equal(createHash("sha256").update(source).digest("hex"), "7e8a5c90af375306742b5774997ed455c9aec242898f78b9389efa421c52456f");
  const ico = await readFile("public/favicon.ico");
  const alpha = (x, y) => ico[62 + ((31 - y) * 32 + x) * 4 + 3];
  for (const [x, y] of [[0, 0], [31, 0], [0, 31], [31, 31]]) assert.equal(alpha(x, y), 255);
  assert(alpha(16, 16) > 240);
  assert(ico.subarray(4158).every(byte => byte === 0), "opaque ICO has no transparent mask pixels");
  assert.equal(brandAsset("favicon.ico"), `favicon.ico?v=${createHash("sha256").update(ico).digest("hex").slice(0, 12)}`);

});


// Decode the generated RGBA PNGs to verify actual transparency, not filenames.
function rgbaPixels(png) {
  assert.equal(png[24], 8);
  assert([2, 6].includes(png[25]));
  const channels = png[25] === 2 ? 3 : 4;
  const [width, height] = pngSize(png), chunks = [];
  for (let offset = 8; offset < png.length;) {
    const length = png.readUInt32BE(offset);
    if (png.toString("ascii", offset + 4, offset + 8) === "IDAT") chunks.push(png.subarray(offset + 8, offset + 8 + length));
    offset += length + 12;
  }
  const raw = inflateSync(Buffer.concat(chunks)), stride = width * channels, pixels = Buffer.alloc(stride * height);
  const paeth = (a,b,c) => { const p=a+b-c, pa=Math.abs(p-a), pb=Math.abs(p-b), pc=Math.abs(p-c); return pa<=pb && pa<=pc?a:pb<=pc?b:c; };
  for (let y=0; y<height; y++) {
    const filter=raw[y*(stride+1)];
    assert(filter<=4);
    for (let x=0; x<stride; x++) {
      const i=y*stride+x, a=x>=channels?pixels[i-channels]:0, b=y?pixels[i-stride]:0, c=y && x>=channels?pixels[i-stride-channels]:0;
      const predictor=[0,a,b,Math.floor((a+b)/2),paeth(a,b,c)][filter];
      pixels[i]=(raw[y*(stride+1)+x+1]+predictor)&255;
    }
  }
  if (channels === 3) {
    const rgba=Buffer.alloc(width*height*4,255);
    for(let i=0;i<width*height;i++) pixels.copy(rgba,i*4,i*3,i*3+3);
    return {width,height,pixels:rgba};
  }
  return {width,height,pixels};
}

test("all brand icons are opaque, full-bleed purple and share the new source", async () => {
  for (const name of ["favicon-32x32.png", "favicon-96.png", "favicon-512.png", "apple-touch-icon.png", "brand-mark-96.png"]) {
    const {width,height,pixels}=rgbaPixels(await readFile("public/"+brandAsset("icons/"+name)));
    for (const [x,y] of [[0,0],[width-1,0],[0,height-1],[width-1,height-1]])
      {
        const [r,g,b,a]=pixels.subarray((y*width+x)*4,(y*width+x)*4+4);
        assert(Math.abs(r-55)<=1 && g===0 && Math.abs(b-31)<=1 && a===255,name);
      }
    for (let i=3; i<pixels.length; i+=4) assert.equal(pixels[i],255,name);
  }
  assert.deepEqual(await readFile("public/"+brandAsset("icons/brand-mark-96.png")), await readFile("public/"+brandAsset("icons/favicon-96.png")));
});

test("full-bleed preparation preserves every non-exterior flower and gold pixel", async () => {
  const original=rgbaPixels(await readFile("brand/site-icon-source.png"));
  const rendered=rgbaPixels(await readFile("brand/site-icon-fullbleed.png"));
  assert.equal(original.width,rendered.width);
  assert.equal(original.height,rendered.height);
  let preserved=0, outsideCircle=0;
  for(let i=0;i<original.pixels.length;i+=4){
    const [r,g,b]=original.pixels.subarray(i,i+3);
    const x=(i/4)%original.width+0.5, y=Math.floor(i/4/original.width)+0.5;
    if((r>90||g>30)&&Math.hypot(x-original.width/2,y-original.height/2)>original.width/2) outsideCircle++;

    if(r>=45||g>=12||b>=25){
      assert.equal(rendered.pixels.readUInt32LE(i),original.pixels.readUInt32LE(i),`pixel ${i/4}`);
      preserved++;
    }
  }
  assert(preserved>1000000);
  assert.equal(outsideCircle,0,"flower and gold fit inside a centered circular crop; not an Android rendering claim");
  for(const obsolete of ["brand/favicon-circle-source.png","brand/site-icon-transparent.png"]) assert(!existsSync(obsolete));
});


test("OGP replacement changes only the brand-icon rectangle", async () => {
  const {execFileSync}=await import("node:child_process");
  const before=JSON.parse(execFileSync("git",["show","b4dbff27:brand/icon-provenance.json"],{encoding:"utf8"}));
  for(const record of before.files.filter(r=>r.path.startsWith("public/og/"))){
    const name=record.path.slice(7).replace(/\.[a-f0-9]{12}(?=\.png$)/,"");
    const original=rgbaPixels(execFileSync("git",["show",`b4dbff27:${record.path}`]));
    const current=rgbaPixels(await readFile("public/"+brandAsset(name)));
    for(let y=0;y<630;y++) for(let x=0;x<1200;x++) {
      if(x>=865&&x<1115&&y>=148&&y<398) continue;
      const offset=(y*1200+x)*4;
      assert.equal(current.pixels.readUInt32LE(offset),original.pixels.readUInt32LE(offset),`${name} (${x},${y})`);
    }
    assert.notDeepEqual(current.pixels,original.pixels,name);
  }
});
