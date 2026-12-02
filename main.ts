// Cutest Kitten Picture Showdown — entry program.
//
// Reads the bundled AI-generated kitten picture (kitten.jpg) and writes it
// to /output/entry.png. The run is fully deterministic: the same bytes go
// out on every run. No network, no dependencies, no environment reads.
//
// Before writing, the picture is validated against the competition gate:
// a whole JPEG, at most 1,048,576 bytes, at most 1024x1024 pixels.
// Any failure exits non-zero with a clear message.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const MAX_DIMENSION = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "kitten.jpg");
const outputPath = "/output/entry.png";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Walk JPEG markers to find the Start Of Frame marker (SOF0/SOF2) and read
// the image dimensions stored there. Pure Node, no dependencies.
function jpegDimensions(bytes: Buffer): { width: number; height: number } {
  let offset = 2; // skip the SOI marker (FF D8)
  while (offset + 9 <= bytes.length) {
    if (bytes[offset] !== 0xff) {
      fail("invalid JPEG: expected a marker prefix 0xFF");
    }
    const marker = bytes[offset + 1];
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      offset += 2; // standalone marker, no length field
      continue;
    }
    const length = bytes.readUInt16BE(offset + 2);
    if (length < 2 || offset + 2 + length > bytes.length) {
      fail("invalid JPEG: truncated segment");
    }
    if (marker === 0xc0 || marker === 0xc2) {
      // SOF0/SOF2 layout: [length:2][precision:1][height:2][width:2]
      const height = bytes.readUInt16BE(offset + 5);
      const width = bytes.readUInt16BE(offset + 7);
      return { width, height };
    }
    offset += 2 + length;
  }
  fail("invalid JPEG: no Start Of Frame marker found");
}

const bytes = readFileSync(sourcePath);

if (bytes.length < 3 || bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) {
  fail("kitten.jpg is not a JPEG file (bad magic bytes)");
}
if (bytes.length > MAX_BYTES) {
  fail(`kitten.jpg is ${bytes.length} bytes, over the 1,048,576 byte limit`);
}
const { width, height } = jpegDimensions(bytes);
if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
  fail(`kitten.jpg is ${width}x${height}, over the 1024x1024 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, bytes);
console.log(`wrote ${outputPath} (${width}x${height}, ${bytes.length} bytes)`);
