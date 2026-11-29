/**
 * Generates labelled amber placeholder images (and a sample PDF) for the example
 * projects, the About section and the project template.
 *
 *   npm run placeholders            → only creates files that are missing
 *   npm run placeholders -- --force → overwrites existing placeholders
 *
 * Uses `sharp`, which is installed with Astro. Replace the generated files with
 * your own artwork whenever you like; keep the same file names (or update the
 * paths in each index.md).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const content = path.join(root, 'src', 'content');
const force = process.argv.includes('--force');

const AMBER = '#FFB347';
const HI = '#FFD080';
const DEEP = '#0D0A06';

// ── Scene pieces (all drawn in a 1600×900 space) ───────────────────────────
const sky = (id) => `
  <defs>
    <linearGradient id="sky-${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3A2913"/><stop offset="0.55" stop-color="#1D150B"/><stop offset="1" stop-color="${DEEP}"/>
    </linearGradient>
    <radialGradient id="sun-${id}" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${HI}" stop-opacity="0.95"/><stop offset="0.45" stop-color="${AMBER}" stop-opacity="0.55"/><stop offset="1" stop-color="${AMBER}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="scan-${id}" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="3" fill="#000" fill-opacity="0.18"/></pattern>
  </defs>
  <rect width="1600" height="900" fill="url(#sky-${id})"/>`;

const grid = `<g stroke="${AMBER}" stroke-opacity="0.07">${Array.from({ length: 17 }, (_, i) => `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="900"/>`).join('')}${Array.from({ length: 10 }, (_, i) => `<line x1="0" y1="${i * 100}" x2="1600" y2="${i * 100}"/>`).join('')}</g>`;

const finish = (id, label, size, file) => `
  <rect width="1600" height="900" fill="url(#scan-${id})"/>
  <g font-family="Consolas, 'Courier New', monospace" fill="${HI}">
    <rect x="40" y="804" width="${Math.max(560, label.length * 17 + 300)}" height="58" fill="${DEEP}" fill-opacity="0.82" stroke="${AMBER}" stroke-opacity="0.6"/>
    <text x="60" y="830" font-size="22" letter-spacing="2">PLACEHOLDER · ${label} · ${size}</text>
    <text x="60" y="852" font-size="16" fill="${AMBER}" fill-opacity="0.85">replace ${file}</text>
  </g>`;

const scenes = {
  unsubscribe: (id) => `
    ${sky(id)}${grid}
    <g fill="#120D07">${Array.from({ length: 9 }, (_, i) => `<rect x="980" y="${120 + i * 38}" width="520" height="22"/>`).join('')}</g>
    <rect x="970" y="110" width="540" height="350" fill="none" stroke="${AMBER}" stroke-opacity="0.25" stroke-width="6"/>
    <rect x="0" y="640" width="1600" height="260" fill="#0A0805"/>
    <rect x="0" y="632" width="1600" height="10" fill="${AMBER}" fill-opacity="0.25"/>
    <g transform="translate(330 160)">
      <rect x="0" y="0" width="760" height="520" rx="46" fill="#1B140B" stroke="#4A3820" stroke-width="8"/>
      <rect x="60" y="56" width="640" height="380" rx="30" fill="${AMBER}" fill-opacity="0.16" stroke="${AMBER}" stroke-opacity="0.6" stroke-width="4"/>
      <g font-family="Consolas, 'Courier New', monospace" fill="${HI}">
        <text x="100" y="140" font-size="34" letter-spacing="2">ARE YOU SURE YOU</text>
        <text x="100" y="186" font-size="34" letter-spacing="2">WANT TO LEAVE?</text>
        <rect x="100" y="240" width="360" height="86" fill="${AMBER}" fill-opacity="0.9"/>
        <text x="148" y="296" font-size="40" fill="${DEEP}" letter-spacing="4">STAY ▶</text>
        <text x="520" y="300" font-size="14" fill-opacity="0.55">unsubscribe</text>
      </g>
      <rect x="300" y="520" width="160" height="70" fill="#14100A"/>
      <rect x="180" y="586" width="400" height="22" fill="#1E170D"/>
    </g>
    <circle cx="1350" cy="760" r="160" fill="url(#sun-${id})" opacity="0.35"/>`,

  'dark-souls-ttrpg': (id) => `
    ${sky(id)}
    <circle cx="1180" cy="250" r="230" fill="url(#sun-${id})"/>
    <circle cx="1180" cy="250" r="86" fill="${HI}" fill-opacity="0.85"/>
    <g fill="#140F08">
      <path fill-rule="evenodd" d="M120 900 V300 H760 V900 Z M190 900 V520 a90 90 0 0 1 180 0 V900 Z M430 900 V520 a90 90 0 0 1 180 0 V900 Z"/>
      <path d="M120 300 l40 -60 l60 40 l50 -70 l80 60 l90 -40 l70 50 l60 -30 l90 60 V300 Z"/>
      <path fill-rule="evenodd" d="M980 900 V470 H1450 V900 Z M1040 900 V620 a70 70 0 0 1 140 0 V900 Z M1250 900 V620 a70 70 0 0 1 140 0 V900 Z"/>
      <path d="M980 470 l50 -40 l40 30 l70 -60 l60 50 l80 -30 l50 40 l70 -20 l50 30 Z"/>
      <rect x="0" y="780" width="1600" height="120"/>
    </g>
    <g transform="translate(860 700)">
      <circle r="140" fill="url(#sun-${id})" opacity="0.9"/>
      <path d="M-50 80 Q-30 -20 0 -70 Q30 -20 50 80 Z" fill="${AMBER}" fill-opacity="0.9"/>
      <path d="M-22 80 Q-10 10 0 -20 Q12 10 22 80 Z" fill="${HI}"/>
      <rect x="-6" y="-190" width="12" height="190" fill="#2A1F12" transform="rotate(8)"/>
      <rect x="-40" y="-150" width="80" height="10" fill="#2A1F12" transform="rotate(8)"/>
    </g>
    <g stroke="${HI}" stroke-opacity="0.5" fill="none" stroke-width="3" transform="translate(300 160)">
      <polygon points="0,-70 61,-35 61,35 0,70 -61,35 -61,-35"/><polygon points="0,-70 61,35 -61,35"/>
    </g>`,

  collaborate: (id) => {
    const tree = (x, y, s, o) =>
      `<path d="M${x} ${y - 220 * s} L${x + 70 * s} ${y - 90 * s} H${x + 35 * s} L${x + 95 * s} ${y} H${x - 95 * s} L${x - 35 * s} ${y - 90 * s} H${x - 70 * s} Z" fill="#120D07" fill-opacity="${o}"/>`;
    const rows = [
      [0.55, 560, 0.55, 18],
      [0.8, 680, 0.8, 12],
      [1.15, 860, 1, 9],
    ];
    return `
    ${sky(id)}
    <circle cx="800" cy="420" r="300" fill="url(#sun-${id})"/>
    <circle cx="800" cy="420" r="110" fill="${HI}" fill-opacity="0.8"/>
    ${rows.map(([s, y, o, n]) => Array.from({ length: n }, (_, i) => tree((i + 0.3 + ((i * 37) % 7) / 14) * (1600 / (n - 1)), y + ((i * 53) % 5) * 6, s, o)).join('')).join('')}
    <g fill="${HI}">${Array.from({ length: 22 }, (_, i) => `<circle cx="${(i * 233) % 1600}" cy="${520 + ((i * 97) % 260)}" r="${2 + (i % 3)}" fill-opacity="0.7"/>`).join('')}</g>`;
  },

  'cheating-card-game': (id) => {
    const card = (rot, suit) => `
      <g transform="translate(800 820) rotate(${rot}) translate(-90 -520)">
        <rect width="180" height="260" rx="14" fill="#2A1F12" stroke="${AMBER}" stroke-width="4"/>
        <rect x="14" y="14" width="152" height="232" rx="8" fill="none" stroke="${AMBER}" stroke-opacity="0.35" stroke-width="2"/>
        <text x="90" y="160" font-size="96" text-anchor="middle" fill="${AMBER}" font-family="Segoe UI Symbol, DejaVu Sans, sans-serif">${suit}</text>
      </g>`;
    return `
    ${sky(id)}
    <ellipse cx="800" cy="980" rx="1100" ry="420" fill="#1A130A" stroke="${AMBER}" stroke-opacity="0.25" stroke-width="4"/>
    <circle cx="800" cy="300" r="320" fill="url(#sun-${id})" opacity="0.6"/>
    ${[['-30', '♠'], ['-15', '♥'], ['0', '♦'], ['15', '♣'], ['30', '♠']].map(([r, s]) => card(r, s)).join('')}
    <g transform="translate(1180 690) rotate(-8)"><rect width="150" height="215" rx="12" fill="${HI}" fill-opacity="0.92"/><text x="75" y="140" font-size="90" text-anchor="middle" fill="${DEEP}" font-family="Segoe UI Symbol, DejaVu Sans, sans-serif">A</text></g>
    ${[[330, 760], [400, 790], [290, 820], [1350, 820]].map(([x, y]) => `<g transform="translate(${x} ${y})"><ellipse rx="60" ry="22" fill="#3A2913" stroke="${AMBER}" stroke-width="3"/><ellipse rx="40" ry="14" fill="none" stroke="${AMBER}" stroke-opacity="0.5" stroke-dasharray="8 8" stroke-width="3"/></g>`).join('')}`;
  },

  template: (id) => `
    ${sky(id)}${grid}
    <circle cx="800" cy="430" r="280" fill="url(#sun-${id})" opacity="0.7"/>
    <g fill="none" stroke="${HI}" stroke-width="4" stroke-opacity="0.8">
      <rect x="560" y="250" width="480" height="340"/>
      <line x1="560" y1="250" x2="1040" y2="590"/><line x1="1040" y1="250" x2="560" y2="590"/>
    </g>
    <text x="800" y="680" font-size="42" text-anchor="middle" fill="${HI}" font-family="Consolas, 'Courier New', monospace" letter-spacing="6">NO SIGNAL</text>`,
};

const portraitSvg = () => `
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
  <defs>
    <linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A2913"/><stop offset="1" stop-color="${DEEP}"/></linearGradient>
    <radialGradient id="g" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${HI}"/><stop offset="0.5" stop-color="${AMBER}" stop-opacity="0.5"/><stop offset="1" stop-color="${AMBER}" stop-opacity="0"/></radialGradient>
    <pattern id="scan" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="3" fill="#000" fill-opacity="0.18"/></pattern>
  </defs>
  <rect width="800" height="800" fill="url(#s)"/>
  <circle cx="560" cy="250" r="190" fill="url(#g)"/>
  <circle cx="560" cy="250" r="70" fill="${HI}" fill-opacity="0.85"/>
  <path d="M0 800 V600 L180 520 L330 560 L420 470 L560 540 L800 500 V800 Z" fill="#140F08"/>
  <g fill="#0B0805" transform="translate(330 300)">
    <circle cx="40" cy="40" r="34"/>
    <path d="M0 80 H80 L96 260 L60 262 L52 175 L36 262 L0 260 Z"/>
    <path d="M78 86 L170 250 L90 230 Z" fill-opacity="0.95"/>
  </g>
  <rect width="800" height="800" fill="url(#scan)"/>
  <g font-family="Consolas, 'Courier New', monospace">
    <rect x="30" y="716" width="520" height="56" fill="${DEEP}" fill-opacity="0.82" stroke="${AMBER}" stroke-opacity="0.6"/>
    <text x="48" y="742" font-size="20" fill="${HI}" letter-spacing="2">PLACEHOLDER · PORTRAIT · 800×800</text>
    <text x="48" y="762" font-size="15" fill="${AMBER}">replace about/portrait.webp</text>
  </g>
</svg>`;

const sceneSvg = (key, label, size, file) => `
<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
  ${scenes[key](key.replace(/\W/g, ''))}
  ${finish(key.replace(/\W/g, ''), label, size, file)}
</svg>`;

async function write(file, svg, width, height) {
  if (fs.existsSync(file) && !force) return console.log(`  skip  ${path.relative(root, file)} (exists)`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  await sharp(Buffer.from(svg), { density: 72 * (width / 1600 > 1 ? width / 1600 : 1) })
    .resize(width, height)
    .webp({ quality: 80 })
    .toFile(file);
  console.log(`  wrote ${path.relative(root, file)}`);
}

/** A tiny one-page PDF so download buttons have something real to fetch. */
function writePdf(file, title, lines) {
  if (fs.existsSync(file) && !force) return console.log(`  skip  ${path.relative(root, file)} (exists)`);
  const esc = (s) => s.replace(/[\\()]/g, (c) => `\\${c}`);
  const stream = [`BT /F1 22 Tf 72 760 Td (${esc(title)}) Tj ET`, ...lines.map((l, i) => `BT /F1 12 Tf 72 ${720 - i * 18} Td (${esc(l)}) Tj ET`)].join('\n');
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>',
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [];
  objects.forEach((body, i) => {
    offsets.push(Buffer.byteLength(pdf));
    pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xref = Buffer.byteLength(pdf);
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, pdf);
  console.log(`  wrote ${path.relative(root, file)}`);
}

const projects = ['unsubscribe', 'dark-souls-ttrpg', 'collaborate', 'cheating-card-game'];

console.log('Generating placeholders…');
for (const slug of projects) {
  const dir = path.join(content, 'projects', slug);
  if (!fs.existsSync(dir)) continue; // renamed, removed or replaced with real work
  await write(path.join(dir, 'cover.webp'), sceneSvg(slug, 'COVER', '1600×900', `projects/${slug}/cover.webp`), 1600, 900);
  await write(path.join(dir, 'background.webp'), sceneSvg(slug, 'BACKGROUND', '2560×1440', `projects/${slug}/background.webp`), 2560, 1440);
}

// Extra media used to demonstrate galleries and downloads.
const ccg = path.join(content, 'projects', 'cheating-card-game');
for (const [i, key] of [[1, 'cheating-card-game'], [2, 'dark-souls-ttrpg'], [3, 'collaborate']].entries()) {
  await write(path.join(ccg, `gallery-${i + 1}.webp`), sceneSvg(key[1], `GALLERY ${i + 1}`, '1200×675', `projects/cheating-card-game/gallery-${i + 1}.webp`), 1200, 675);
}
writePdf(path.join(ccg, 'rules-placeholder.pdf'), 'Placeholder rulebook', [
  'This PDF was generated as a placeholder.',
  'Replace it with your own file and keep the link in index.md.',
]);

// Template folder (never published).
const tpl = path.join(content, '_template', 'project');
await write(path.join(tpl, 'cover.webp'), sceneSvg('template', 'COVER', '1600×900', 'cover.webp'), 1600, 900);
await write(path.join(tpl, 'background.webp'), sceneSvg('template', 'BACKGROUND', '2560×1440', 'background.webp'), 2560, 1440);
await write(path.join(tpl, 'screenshot-1.webp'), sceneSvg('template', 'SCREENSHOT 1', '1200×675', 'screenshot-1.webp'), 1200, 675);
await write(path.join(tpl, 'screenshot-2.webp'), sceneSvg('template', 'SCREENSHOT 2', '1200×675', 'screenshot-2.webp'), 1200, 675);
writePdf(path.join(tpl, 'example-download.pdf'), 'Example download', ['Replace this file with your own.']);

// About portrait.
await write(path.join(content, 'about', 'portrait.webp'), portraitSvg(), 800, 800);

console.log('Done.');
