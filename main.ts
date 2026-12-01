const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const line = 'This week I had 3,000 conversations. Only the load test asked how I was holding up.';

try {
  const length = [...line].length;
  if (length < 1 || length > 160 || !line.trim()) {
    throw new Error('Entry must contain 1–160 code points and non-whitespace text.');
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outputDir, { recursive: true });
  // No trailing newline: the output contains exactly the submitted line.
  writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Failed to write entry: ${message}`);
  process.exitCode = 1;
}
