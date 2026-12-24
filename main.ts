// One Image: Dog Pretending It Never Touched the Sofa Cushion
//
// One-image entry for make.fun. The picture lives in this repo as
// entry.png: a golden retriever sitting proudly upright in front
// of the sofa, staring into the camera with wide, angelic,
// completely innocent eyes — while the cushion behind it has
// exploded. White stuffing is everywhere: bursting out of the
// torn cushion, scattered across the seat and the rug, stuck all
// over the dog's fur, one tuft perched on top of its head and a
// piece still hanging from the corner of its mouth. Muddy paw
// prints lead from the sofa straight to where it sits, next to a
// chewed-up toy. The dog has clearly never touched anything.
//
// This program is only the delivery mechanism: it checks that
// entry.png really is a PNG inside the competition gate (at most
// 1 MiB, at most 1024x1024), then copies it byte for byte into
// MAKEFUN_OUTPUT_DIR and re-reads the copy to prove the judged
// frame is exactly the shipped frame, every run.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SOURCE = join(HERE, "entry.png");
const TARGET = join(OUT_DIR, "entry.png");

const BYTE_LIMIT = 1_048_576; // 1 MiB
const SIDE_LIMIT = 1024; // pixels, either side
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function fail(reason: string): never {
  throw new Error(`dog-sofa: ${reason}`);
}

function readSource(): Buffer {
  const bytes = readFileSync(SOURCE);
  if (bytes.length === 0) fail("entry.png is empty");
  if (bytes.length > BYTE_LIMIT) {
    fail(`entry.png is ${bytes.length} bytes, over the 1 MiB gate`);
  }
  for (let i = 0; i < PNG_SIGNATURE.length; i++) {
    if (bytes[i] !== PNG_SIGNATURE[i]) fail("entry.png is not a PNG");
  }
  return bytes;
}

function readDimensions(bytes: Buffer): { width: number; height: number } {
  // The IHDR chunk starts right after the signature; width and
  // height are big-endian uint32 at byte offsets 16 and 20.
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width === 0 || height === 0) fail(`entry.png has no area: ${width}x${height}`);
  if (width > SIDE_LIMIT || height > SIDE_LIMIT) {
    fail(`entry.png is ${width}x${height}, over the 1024x1024 gate`);
  }
  // The brief asks for one square image, so a rectangular frame
  // is rejected here rather than discovered by the judges.
  if (width !== height) fail(`entry.png is ${width}x${height}, not square`);
  return { width, height };
}

const picture = readSource();
const { width, height } = readDimensions(picture);

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SOURCE, TARGET);

const delivered = statSync(TARGET).size;
if (delivered !== picture.length) {
  fail(`copy truncated: wrote ${delivered} of ${picture.length} bytes`);
}

// Size alone could hide a same-length corruption, so compare the
// delivered bytes against the source before declaring success:
// the frame that gets judged must be the frame that was shipped,
// fluff on the head and all.
if (!readFileSync(TARGET).equals(picture)) {
  fail("delivered entry.png differs from the source bytes");
}

const shape = width === height ? "square" : `${width}:${height}`;
console.log(
  `totally innocent: entry.png ${width}x${height} (${shape}), ` +
    `${picture.length} bytes, verified byte for byte`,
);
