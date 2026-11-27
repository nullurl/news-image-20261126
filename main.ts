// News-image entry: the image beside this file is the entry; copy it to /output/entry.png.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const DEFAULT_OUTPUT_DIR = '/output';
const IMAGE_FILE = 'entry.png';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;

// The grader's /output may not exist yet; create it so the copy never fails.
mkdirSync(outputDir, { recursive: true });
copyFileSync(new URL(`./${IMAGE_FILE}`, import.meta.url), join(outputDir, IMAGE_FILE));
