/**
 * Checks every internal link and asset in the built site (dist/) points at a
 * file that exists. Run after a build:
 *
 *   npm run build && npm run check-links
 *
 * Set BASE_PATH to the same value used for the build when testing a sub-folder,
 * e.g. BASE_PATH=/portfolio/ npm run build && BASE_PATH=/portfolio/ npm run check-links
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
// Same rule as astro.config.ts: BASE_PATH, else GitLab's CI_PAGES_URL, else "/".
let base = process.env.BASE_PATH ?? (process.env.CI_PAGES_URL ? new URL(process.env.CI_PAGES_URL).pathname : '/');
if (!base.endsWith('/')) base += '/';

if (!fs.existsSync(dist)) {
  console.error('No dist/ folder. Run `npm run build` first.');
  process.exit(1);
}

const htmlFiles = [];
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(abs);
    else if (entry.name.endsWith('.html')) htmlFiles.push(abs);
  }
};
walk(dist);

const problems = [];
const attr = /\s(?:href|src|srcset|data-embed-src|data-bg-src|data-bg-srcset)="([^"]+)"/g;

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const page = '/' + path.relative(dist, file).split(path.sep).join('/');
  for (const match of html.matchAll(attr)) {
    const values = match[0].includes('srcset') ? match[1].split(',').map((s) => s.trim().split(/\s+/)[0]) : [match[1]];
    for (const raw of values) {
      if (!raw || /^(https?:|mailto:|tel:|data:|#|javascript:)/i.test(raw)) continue;
      const value = raw.replace(/&amp;/g, '&');
      if (!value.startsWith('/')) {
        problems.push(`${page}: relative URL "${value}" (should use the url() helper)`);
        continue;
      }
      if (!value.startsWith(base)) {
        problems.push(`${page}: "${value}" is missing the base path ${base}`);
        continue;
      }
      const clean = decodeURIComponent(value.slice(base.length).split(/[?#]/)[0]);
      let target = path.join(dist, clean);
      if (clean === '' || clean.endsWith('/')) target = path.join(target, 'index.html');
      if (!fs.existsSync(target)) problems.push(`${page}: broken link "${value}"`);
    }
  }
}

if (problems.length) {
  console.error(`✗ ${problems.length} problem(s) found:\n  ${[...new Set(problems)].join('\n  ')}`);
  process.exit(1);
}
console.log(`✓ Checked ${htmlFiles.length} pages: every internal link resolves (base ${base}).`);
