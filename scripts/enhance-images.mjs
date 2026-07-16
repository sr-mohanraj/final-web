import sharp from "sharp";
import { readdir, stat } from "node:fs/promises";
import path from "node:path";

const ROOT = "public/images";
const SKIP_DIRS = new Set(["brand"]);
const TARGET_LONG_EDGE = 2400;
const exts = new Set([".jpg", ".jpeg", ".png", ".webp"]);

async function walk(dir, files = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      await walk(full, files);
    } else if (exts.has(path.extname(entry.name).toLowerCase())) {
      files.push(full);
    }
  }
  return files;
}

async function enhance(file) {
  const img = sharp(file);
  const meta = await img.metadata();
  const longEdge = Math.max(meta.width ?? 0, meta.height ?? 0);

  if (longEdge >= TARGET_LONG_EDGE) {
    console.log(`[skip] ${file}: already ${meta.width}x${meta.height}`);
    return;
  }

  const before = (await stat(file)).size;
  const scale = TARGET_LONG_EDGE / longEdge;
  let pipeline = sharp(file).resize({
    width: Math.round((meta.width ?? 0) * scale),
    height: Math.round((meta.height ?? 0) * scale),
    kernel: sharp.kernel.lanczos3,
  });

  pipeline = pipeline.sharpen({ sigma: 0.8 });

  const ext = path.extname(file).toLowerCase();
  if (ext === ".png") {
    pipeline = pipeline.png({ quality: 95, compressionLevel: 9 });
  } else if (ext === ".webp") {
    pipeline = pipeline.webp({ quality: 95 });
  } else {
    pipeline = pipeline.jpeg({ quality: 95, mozjpeg: true });
  }

  const buffer = await pipeline.toBuffer();
  const fs = await import("node:fs/promises");
  // Write to a fresh filename (not the OneDrive-synced original) to avoid
  // reparse-point/cloud-placeholder write errors; a separate step moves
  // these into place via PowerShell's Move-Item, which OneDrive handles cleanly.
  await fs.writeFile(file + ".tmp", buffer);

  console.log(
    `[upscaled] ${file}: ${meta.width}x${meta.height} (${(before / 1024).toFixed(0)}KB) -> ${(buffer.length / 1024).toFixed(0)}KB pending move`
  );
}

async function main() {
  const files = await walk(ROOT);
  for (const file of files) {
    await enhance(file);
  }
  console.log(`\nProcessed ${files.length} images.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
