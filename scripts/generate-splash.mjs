import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const SRC_TRANSPARENT = "public/images/brand/logomark-transparent.png";
const SPLASH_DIR = "public/splash";
const BACKGROUND = "#0B4C7A"; // navy-600, matches manifest theme_color family

// A representative (not exhaustive) set of iOS device splash sizes, covering the
// most common iPhone/iPad classes in use. Apple ties apple-touch-startup-image
// selection to an exact device-width/device-height/-webkit-device-pixel-ratio
// media query match with no fallback for unmatched devices, so an unlisted
// device simply skips the custom splash and shows a blank themed screen for
// a moment instead - a soft failure, not a broken one. Re-run this script with
// an updated SPLASH_SCREENS list if Apple ships new screen dimensions.
const SPLASH_SCREENS = [
  { width: 640, height: 1136, dpr: 2 }, // iPhone SE (1st gen), 5/5s/5c
  { width: 750, height: 1334, dpr: 2 }, // iPhone 6/7/8, SE (2nd/3rd gen)
  { width: 1170, height: 2532, dpr: 3 }, // iPhone 12/13/14
  { width: 1179, height: 2556, dpr: 3 }, // iPhone 14 Pro/15/16
  { width: 1284, height: 2778, dpr: 3 }, // iPhone 12/13/14 Pro Max
  { width: 1290, height: 2796, dpr: 3 }, // iPhone 14/15/16 Pro Max
  { width: 1536, height: 2048, dpr: 2 }, // iPad 9.7"/10.2"
  { width: 1668, height: 2388, dpr: 2 }, // iPad Air/Pro 11"
  { width: 2048, height: 2732, dpr: 2 }, // iPad Pro 12.9"
];

async function ensureDir(dir) {
  await mkdir(dir, { recursive: true });
}

async function makeSplash(width, height) {
  const markWidth = Math.round(Math.min(width, height) * 0.32);
  const mark = await sharp(SRC_TRANSPARENT).resize({ width: markWidth, fit: "contain" }).toBuffer();

  return sharp({
    create: { width, height, channels: 4, background: BACKGROUND },
  })
    .composite([{ input: mark, gravity: "center" }])
    .png()
    .toBuffer();
}

async function main() {
  await ensureDir(SPLASH_DIR);

  for (const { width, height } of SPLASH_SCREENS) {
    const buf = await makeSplash(width, height);
    await sharp(buf).toFile(`${SPLASH_DIR}/splash-${width}x${height}.png`);
  }

  console.log(`Generated ${SPLASH_SCREENS.length} portrait splash screens in ${SPLASH_DIR}/ (the manifest is portrait-primary, so landscape variants aren't generated)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
