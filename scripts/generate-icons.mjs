import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";

const SRC = "public/images/brand/logomark-source.png";
const SRC_TRANSPARENT = "public/images/brand/logomark-transparent.png";
const ICONS_DIR = "public/icons";
const TEAL = "#1D4066";

async function ensureDir(dir) {
  await mkdir(dir, { recursive: true });
}

// Wraps a single PNG buffer in a minimal valid .ico container (ICONDIR + one
// ICONDIRENTRY + the raw PNG bytes). Every modern browser accepts a PNG-compressed
// ICO, so this avoids pulling in a dedicated ico-encoding dependency for what's
// otherwise just a legacy /favicon.ico request browsers make regardless of the
// <link rel="icon"> tag Next.js already generates from app/icon.png.
function pngToIco(pngBuffer, size) {
  const iconDir = Buffer.alloc(6);
  iconDir.writeUInt16LE(0, 0); // reserved
  iconDir.writeUInt16LE(1, 2); // type: 1 = icon
  iconDir.writeUInt16LE(1, 4); // image count

  const entry = Buffer.alloc(16);
  entry.writeUInt8(size >= 256 ? 0 : size, 0); // width (0 means 256)
  entry.writeUInt8(size >= 256 ? 0 : size, 1); // height (0 means 256)
  entry.writeUInt8(0, 2); // color palette size (0 = no palette)
  entry.writeUInt8(0, 3); // reserved
  entry.writeUInt16LE(1, 4); // color planes
  entry.writeUInt16LE(32, 6); // bits per pixel
  entry.writeUInt32LE(pngBuffer.length, 8); // image data size
  entry.writeUInt32LE(iconDir.length + entry.length, 12); // offset to image data

  return Buffer.concat([iconDir, entry, pngBuffer]);
}

// Converts the near-white background of the source mark to transparent,
// so the mark can be composited cleanly onto any brand-color background.
async function makeTransparentSource() {
  const img = sharp(SRC).ensureAlpha();
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  for (let i = 0; i < data.length; i += channels) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (r > 235 && g > 235 && b > 235) {
      data[i + 3] = 0;
    }
  }
  await sharp(data, { raw: { width, height, channels } })
    .png()
    .toFile(SRC_TRANSPARENT);
}

async function squareOnColor(size, background, padPercent = 0.12, useTransparentSrc = false) {
  const inner = Math.round(size * (1 - padPercent * 2));
  const markBuffer = await sharp(useTransparentSrc ? SRC_TRANSPARENT : SRC)
    .resize({ width: inner, height: inner, fit: "contain", background: useTransparentSrc ? { r: 0, g: 0, b: 0, alpha: 0 } : background })
    .toBuffer();

  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background,
    },
  })
    .composite([{ input: markBuffer, gravity: "center" }])
    .png()
    .toBuffer();
}

async function main() {
  await ensureDir(ICONS_DIR);
  await ensureDir("public/images/brand");
  await makeTransparentSource();

  // Standard (white background) icons for favicons / general app icons
  const standardSizes = [16, 32, 48, 72, 96, 128, 144, 152, 167, 180, 192, 256, 384, 512];
  for (const size of standardSizes) {
    const buf = await squareOnColor(size, "#FFFFFFFF", 0.08);
    await sharp(buf).toFile(`${ICONS_DIR}/icon-${size}x${size}.png`);
  }

  // Apple touch icon (no transparency, white bg, slight padding)
  await sharp(await squareOnColor(180, "#FFFFFFFF", 0.1)).toFile(
    `${ICONS_DIR}/apple-touch-icon.png`
  );

  // Maskable icons (brand teal background, generous safe-zone padding for OS masking)
  const maskableSizes = [192, 512];
  for (const size of maskableSizes) {
    const buf = await squareOnColor(size, TEAL, 0.22, true);
    await sharp(buf).toFile(`${ICONS_DIR}/maskable-icon-${size}x${size}.png`);
  }

  // Favicon-sized master used by app/icon.png & app/apple-icon.png (Next.js conventions)
  await sharp(await squareOnColor(32, "#FFFFFFFF", 0.06)).toFile("app/icon.png");
  await sharp(await squareOnColor(180, "#FFFFFFFF", 0.1)).toFile("app/apple-icon.png");

  // Legacy /favicon.ico - browsers request this directly regardless of <link rel="icon">,
  // so without it that request 404s (a real Lighthouse "errors in console" flag).
  const favicon32 = await squareOnColor(32, "#FFFFFFFF", 0.06);
  await writeFile("public/favicon.ico", pngToIco(favicon32, 32));

  // A clean square brand mark master (for use in components at any size)
  await sharp(await squareOnColor(1024, "#FFFFFFFF", 0.04)).toFile(
    "public/images/brand/logomark-square.png"
  );

  // Transparent-background mark for use directly in the header/footer UI
  await sharp(SRC_TRANSPARENT)
    .resize({ width: 512, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toFile("public/images/brand/logomark-header.png");

  console.log("Icons generated successfully.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
