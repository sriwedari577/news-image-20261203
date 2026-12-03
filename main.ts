// Entry program for the 3 December 2026 news image.
//
// The artwork itself lives in entry.png next to this file. This program
// only places an exact copy of that file at the output location the
// grader expects, and reports when the file would break the published
// limits (1 MiB, 1024 x 1024 px). It performs no network access and
// reads nothing besides the neighbouring entry.png.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1024 * 1024;
const MAX_SIDE = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : resolve("/output");
const target = join(outDir, "entry.png");

const bytes = readFileSync(source);
const info = statSync(source);
if (info.size > MAX_BYTES) {
  console.warn(`warning: entry.png is ${info.size} bytes, over the ${MAX_BYTES} byte limit`);
}

// The file must be a whole PNG or JPEG. For PNG, the IHDR chunk holds
// the pixel dimensions at fixed offsets, so check them directly from
// the header instead of trusting the filename.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (bytes.subarray(0, 8).equals(PNG_SIGNATURE) && bytes.length >= 24) {
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width > MAX_SIDE || height > MAX_SIDE) {
    console.warn(`warning: entry.png is ${width}x${height}, over the ${MAX_SIDE}x${MAX_SIDE} limit`);
  } else {
    console.log(`entry.png dimensions: ${width}x${height}`);
  }
} else if (bytes[0] !== 0xff || bytes[1] !== 0xd8) {
  console.warn("warning: entry.png is neither a PNG nor a JPEG by its first bytes");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`wrote ${target} (${bytes.length} bytes)`);
