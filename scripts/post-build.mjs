// Runs after `next build` (npm "postbuild"): adds a Content-Signal line to every group of out/robots.txt.
// Next.js' robots.ts has no field for it. Terms: search and AI answers allowed, model training not.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const file = 'out/robots.txt';
const SIGNAL = 'Content-Signal: search=yes, ai-input=yes, ai-train=no';

if (!existsSync(file)) {
  console.warn(`post-build: ${file} not found, skipped`);
} else {
  const blocks = readFileSync(file, 'utf8').trim().split(/\n\s*\n/);
  const out = blocks.map((b) => (/^user-agent:/im.test(b) && !/^content-signal:/im.test(b) ? `${b}\n${SIGNAL}` : b));
  writeFileSync(file, out.join('\n\n') + '\n');
  console.log('post-build: Content-Signal added to robots.txt');
}
