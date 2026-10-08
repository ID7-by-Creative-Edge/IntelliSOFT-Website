#!/usr/bin/env node
/**
 * Project rule: every image on the site is a WebP, as small as it can be without visible quality loss.
 *
 *   node scripts/optimize-images.mjs <input> <output.webp> [options]
 *
 * Options
 *   --logo          logos and graphics: near-lossless WebP (crisp edges, exact transparency, ~30% smaller than lossless)
 *   --lossless      with --logo: keep every bit (larger files)
 *   --clear-white   turn a white background transparent (for logos supplied on white)
 *   --trim          crop away empty margins around a logo (needs a transparent or --clear-white background)
 *   --box WxH       fit the logo inside this box (2x the size it is shown at, so it stays sharp on retina screens).
 *                   Small sources are enlarged with a high-quality filter, never more than 2.5x.
 *   --width <px>    longest allowed width (default 2000 for photos, 800 for logos); never enlarges
 *   --quality <n>   photo quality 1-100 (default 80)
 *
 * Photos are re-encoded at the chosen quality and compared with the original: the script reports the
 * saving and a PSNR figure (above ~38 dB is visually indistinguishable). A source that is already a
 * smaller WebP is copied instead of being re-compressed, because compressing twice only loses quality.
 */
import { copyFile, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const kb = (n) => `${(n / 1024).toFixed(0)} KB`;
const MAX_UPSCALE = 2.5;

async function psnr(a, b) {
  const [x, y] = await Promise.all(
    [a, b].map((s) => sharp(s).removeAlpha().resize(512, 512, { fit: "inside" }).raw().toBuffer({ resolveWithObject: true })),
  );
  if (x.data.length !== y.data.length) return NaN;
  let se = 0;
  for (let i = 0; i < x.data.length; i++) se += (x.data[i] - y.data[i]) ** 2;
  const mse = se / x.data.length;
  return mse === 0 ? Infinity : 10 * Math.log10(255 ** 2 / mse);
}

const rawRgba = (pipeline) => pipeline.ensureAlpha().raw().toBuffer({ resolveWithObject: true });

/** White -> transparent: opaque up to a light grey, feathered to clear over the last few levels. */
async function clearWhite(pipeline) {
  const { data, info } = await rawRgba(pipeline);
  for (let i = 0; i < data.length; i += 4) {
    const lowest = Math.min(data[i], data[i + 1], data[i + 2]);
    const a = lowest <= 200 ? 255 : lowest >= 250 ? 0 : Math.round(((250 - lowest) / 50) * 255);
    data[i + 3] = Math.min(data[i + 3], a);
  }
  return sharp(data, { raw: info });
}

/** Crop to the visible pixels (alpha above a small threshold) plus a hair of padding. */
async function trimTransparent(pipeline, pad = 2) {
  const { data, info } = await rawRgba(pipeline);
  let x0 = info.width, y0 = info.height, x1 = -1, y1 = -1;
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      if (data[(y * info.width + x) * 4 + 3] > 12) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  }
  if (x1 < 0) return sharp(data, { raw: info }); // nothing visible: leave as is
  const left = Math.max(0, x0 - pad);
  const top = Math.max(0, y0 - pad);
  const width = Math.min(info.width - left, x1 - x0 + 1 + pad * 2);
  const height = Math.min(info.height - top, y1 - y0 + 1 + pad * 2);
  return sharp(data, { raw: info }).extract({ left, top, width, height });
}

export async function optimize(
  input,
  output,
  { logo = false, clearBg = false, trim = false, lossless = false, box, width, quality = 80 } = {},
) {
  const maxWidth = width ?? (logo ? 800 : 2000);
  const original = (await stat(input)).size;
  await mkdir(path.dirname(output), { recursive: true });

  const meta = await sharp(input).metadata();
  const graphic = logo || clearBg || trim || Boolean(box);
  const alreadySmallWebp = meta.format === "webp" && !graphic && (meta.width ?? 0) <= maxWidth;

  let base = sharp(input).rotate();
  if (clearBg) base = await clearWhite(base);
  if (trim) base = await trimTransparent(base);

  if (box) {
    const current = await sharp(await base.png().toBuffer()).metadata();
    const scale = Math.min(box[0] / current.width, box[1] / current.height, MAX_UPSCALE);
    base = sharp(await base.png().toBuffer()).resize({
      width: Math.max(1, Math.round(current.width * scale)),
      height: Math.max(1, Math.round(current.height * scale)),
      kernel: "lanczos3",
    });
    if (scale > 1) base = base.sharpen({ sigma: 0.5, m1: 0.4, m2: 1.2 }); // a touch of edge definition after enlarging
  } else if ((meta.width ?? 0) > maxWidth) {
    base = base.resize({ width: maxWidth, withoutEnlargement: true });
  }

  // Logos use near-lossless: the edges and flat colours stay pixel-clean (about 48 dB or better, visually identical)
  // but the file is roughly 30% smaller than fully lossless. `--lossless` keeps every bit when that matters.
  const encoded = await (graphic
    ? lossless
      ? base.webp({ lossless: true, effort: 6 })
      : base.webp({ nearLossless: true, quality: 60, effort: 6 })
    : base.webp({ quality, effort: 6, smartSubsample: true })
  ).toBuffer({ resolveWithObject: true });

  let size = encoded.data.length;
  let note = "";
  if (alreadySmallWebp && size >= original * 0.9) {
    await copyFile(input, output); // re-compressing a WebP would only lose quality for a negligible saving
    size = original;
    note = "kept original (already an efficient WebP)";
  } else {
    await sharp(encoded.data).toFile(output);
    if (!graphic) {
      const db = await psnr(input, encoded.data);
      note = `PSNR ${Number.isFinite(db) ? db.toFixed(1) : "n/a"} dB`;
    }
  }
  const out = await sharp(output).metadata();
  return { output, width: out.width, height: out.height, from: original, to: size, note };
}

// CLI
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const [input, output, ...rest] = process.argv.slice(2);
  if (!input || !output) {
    console.error(
      "usage: node scripts/optimize-images.mjs <input> <output.webp> [--logo] [--clear-white] [--trim] [--box WxH] [--width N] [--quality N]",
    );
    process.exit(1);
  }
  const flag = (name) => rest.includes(name);
  const val = (name) => (rest.includes(name) ? rest[rest.indexOf(name) + 1] : undefined);
  const r = await optimize(input, output, {
    logo: flag("--logo"),
    clearBg: flag("--clear-white"),
    trim: flag("--trim"),
    lossless: flag("--lossless"),
    box: val("--box")?.split("x").map(Number),
    width: val("--width") ? Number(val("--width")) : undefined,
    quality: val("--quality") ? Number(val("--quality")) : 80,
  });
  console.log(`${path.basename(output)}  ${r.width}x${r.height}  ${kb(r.from)} -> ${kb(r.to)}  ${r.note}`);
}
