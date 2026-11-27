// The World Today — entry program for make.fun "news-image-20261127".
//
// The artwork lives in this repository as entry.png (a 1024x1024 front page
// summing up the world news of Friday 27 November 2026; its hand-built
// HTML/SVG source is artwork.html). This program's whole job is to deliver
// that image, byte for byte, to the output directory as entry.png.
//
// Output directory: $MAKEFUN_OUTPUT_DIR when set, otherwise /output.
// In the grader /output is a mount point, so the directory itself is never
// removed — only stale contents inside it are cleared before copying.

import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const imageSource = new URL('./entry.png', import.meta.url);

function prepareOutputDir(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  // Clear the directory's contents only; the directory itself must survive
  // because it may be a mount point.
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

prepareOutputDir(outputDir);
const target = join(outputDir, 'entry.png');
copyFileSync(imageSource, target);

// The contest runs the program twice and both runs must produce identical
// bytes, so verify the copy landed intact before exiting.
const written = readFileSync(target);
const original = readFileSync(imageSource);
if (written.length !== original.length || !written.equals(original)) {
  throw new Error(`entry.png copy mismatch: wrote ${written.length} of ${original.length} bytes`);
}
