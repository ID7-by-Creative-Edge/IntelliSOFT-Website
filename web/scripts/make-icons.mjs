#!/usr/bin/env node
/**
 * Builds the site icons from the logo's mark (the cross and figure, without the wordmark):
 *
 *   src/app/icon.png        512 x 512  browser tab / search results (Next.js adds the <link> tag itself)
 *   src/app/apple-icon.png  180 x 180  iPhone / iPad home screen
 *   src/app/favicon.ico     16, 32, 48 older browsers and the plain /favicon.ico request
 *
 *   node scripts/make-icons.mjs "<path to the high-resolution logo PNG with a transparent background>"
 *
 * The icons sit on a white tile so they stay readable on dark browser tabs. They are PNG / ICO, not WebP: browsers do not
 * accept WebP for these, so they are the one exception to the "every image is WebP" rule.
 *
 * The crop box is for "main logo.png" (1927 x 1185): the mark is in the top-left corner, and the crop stops just above
 * the top of the wordmark letters. For a different logo file, change MARK below.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(here, "../src/app");
const source = process.argv[2];
if (!source) {
  console.error('Usage: node scripts/make-icons.mjs "<logo.png>"');
  process.exit(1);
}

const MARK = { left: 95, top: 30, width: 490, height: 535 };

const mark = await sharp(source).extract(MARK).png().toBuffer();
const ratio = MARK.width / MARK.height;

/** A square icon: the mark centred on a white tile. `radius` is a fraction of the size (0 = square corners). */
async function icon(size, { radius, fill }) {
  const h = Math.round(size * fill);
  const w = Math.round(h * ratio);
  const resized = await sharp(mark).resize(w, h, { fit: "contain", kernel: "lanczos3" }).png().toBuffer();
  const tile = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${size * radius}" fill="#fff"/></svg>`,
  );
  return sharp({ create: { width: size, height: size, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([
      { input: tile },
      { input: resized, left: Math.round((size - w) / 2), top: Math.round((size - h) / 2) },
    ])
    .png({ compressionLevel: 9 })
    .toBuffer();
}

/** An .ico file holding PNG images (supported by every current browser). */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  const entries = Buffer.alloc(16 * images.length);
  let offset = header.length + entries.length;
  images.forEach(({ size, data }, i) => {
    const e = i * 16;
    entries.writeUInt8(size >= 256 ? 0 : size, e);
    entries.writeUInt8(size >= 256 ? 0 : size, e + 1);
    entries.writeUInt16LE(1, e + 4); // colour planes
    entries.writeUInt16LE(32, e + 6); // bits per pixel
    entries.writeUInt32LE(data.length, e + 8);
    entries.writeUInt32LE(offset, e + 12);
    offset += data.length;
  });
  return Buffer.concat([header, entries, ...images.map((i) => i.data)]);
}

mkdirSync(out, { recursive: true });
const big = await icon(512, { radius: 0.2, fill: 0.84 });
writeFileSync(resolve(out, "icon.png"), big);
writeFileSync(resolve(out, "apple-icon.png"), await icon(180, { radius: 0, fill: 0.78 })); // iOS rounds the corners itself
// small sizes: less padding so the mark stays legible
const small = await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await icon(size, { radius: 0.18, fill: 0.9 }) })));
writeFileSync(resolve(out, "favicon.ico"), ico(small));
console.log("wrote icon.png, apple-icon.png, favicon.ico in", out);
