import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { inflateSync } from "node:zlib";
import type { StarfieldStar } from "../app/starfield";
import { plates, selectPainting, SKY_PAINTINGS, SKY_RENDERERS, skyLightUrl, stellarIrradiance, strokeUrl } from "../app/nightSkyPaint";

test("all eight sky palettes separate both pigment and placement", () => {
  const keys = Object.keys(SKY_PAINTINGS) as (keyof typeof SKY_PAINTINGS)[];
  assert.equal(keys.length, 8);
  for (let channel=0; channel<7; channel++) {
    assert.equal(new Set(keys.map(key=>plates[key][channel])).size,keys.length);
  }
  assert.equal(selectPainting("ocean","night"),"iris");
  assert.equal(selectPainting("arctic","night"),"tide");
  assert.equal(selectPainting("antarctic","day"),"tide");
  assert.equal(selectPainting("ocean","dusk"),"ember");
});

test("each sky plate carries independent, nonempty brushwork within the offline asset budget", () => {
  const png=readFileSync(new URL(strokeUrl));
  assert.ok(png.length<7_000_000);
  const w=png.readUInt32BE(16),h=png.readUInt32BE(20);
  assert.equal(png.readUInt8(25),2);
  assert.equal(png.toString("ascii",37,41),"IDAT");
  const image=inflateSync(png.subarray(41,41+png.readUInt32BE(33)));
  const stride=1+3*w;
  assert.equal(image.length,h*stride);
  const dark=[0,0,0],lit=[0,0,0],distinct=[0,0,0];
  for(let y=0;y<h;y+=3) {
    assert.equal(image[y*stride],0);
    for(let x=0;x<w;x+=3) {
      const address=y*stride+1+3*x;
      for(let c=0;c<3;c++){
        const v=image[address+c];
        if(v<12) dark[c]++;
        if(v>128) lit[c]++;
        if(v>image[address+(c+1)%3]+70) distinct[c]++;
      }
    }
  }
  for(let c=0;c<3;c++) assert.ok(dark[c]>1000 && lit[c]>1000 && distinct[c]>1000);
});

test("atmospheric coverage tracks the two colour separations", () => {
  const strokes = readFileSync(new URL(strokeUrl));
  const light = readFileSync(new URL(skyLightUrl));
  assert.ok(strokes.length + light.length < 7_000_000);
  const w = strokes.readUInt32BE(16), h = strokes.readUInt32BE(20);
  assert.equal(light.readUInt32BE(16), w);
  assert.equal(light.readUInt32BE(20), h);
  const decode = (png: Buffer) => inflateSync(png.subarray(41, 41 + png.readUInt32BE(33)));
  const ink = decode(strokes), masks = decode(light);
  const stride = 3 * w + 1;
  assert.equal(masks.length, stride * h);
  let lit = 0, overlap = 0;
  for (let y = 0; y < h; y++) {
    assert.equal(masks[y * stride], 0);
    for (let i = y * stride + 1; i < (y + 1) * stride; i += 3) {
      if (masks[i] > 120) lit++;
      if (masks[i+1] && masks[i+2]) overlap++;
      if (masks[i+1] !== (ink[i+1] ? 255 : 0) || masks[i+2] !== (ink[i+2] ? 255 : 0)) {
        assert.fail("a cloud edge has mismatched coverage at byte " + i);
      }
    }
  }
  assert.ok(lit > 1000 && overlap > 1000);
});

test("diffuse starlight wraps at the meridian and only follows admitted nebular stars", () => {
  const source: StarfieldStar = {
    x:0, y:0, z:100, brightness:1, population:"nebula", colorIndex:0, scale:1,
    twinkleBand:0, depth:"near", motion:"still", prominence:"ambient", rotation:0,
  };
  const light = stellarIrradiance([source]);
  const pixels = light.image.data;
  assert.ok(pixels instanceof Uint8Array);
  assert.equal(pixels.byteLength, 32768);
  const stride = light.image.width, offset = stride * (light.image.height/2);
  assert.ok(pixels[offset]>0);
  assert.equal(pixels[offset], pixels[offset+stride-1]);
  assert.equal(pixels[offset], pixels[offset-stride]);
  assert.equal(pixels[offset+stride/2], 0);
  const unchanged = stellarIrradiance([source, {...source, population:"field"}, {...source, brightness:0}]);
  assert.deepEqual(unchanged.image.data, pixels);
  const saturated = stellarIrradiance(Array(16).fill(source));
  const bright = saturated.image.data;
  assert.ok(bright instanceof Uint8Array);
  assert.equal(bright[offset],255);
  const empty = stellarIrradiance([]);
  assert.deepEqual(empty.image.data,new Uint8Array(pixels.length));
  for (const t of [light,unchanged,saturated,empty]) t.dispose();
});

test("each renderer accepts a six-colour palette with an independent placement", () => {
  assert.deepEqual(Object.keys(SKY_RENDERERS), ["wash", "depth", "veils"]);
  for (const [ink, wash, foil, origin, glaze, accent, gold] of Object.values(plates)) {
    assert.ok(Number.isFinite(origin) && Math.abs(origin)<.5);
    const pigments = new Set([ink,wash,foil,glaze,accent,gold]);
    assert.equal(pigments.size,6);
    for (const rgb of pigments) assert.ok(Number.isInteger(rgb) && rgb>0 && rgb<=0xffffff);
  }
});
