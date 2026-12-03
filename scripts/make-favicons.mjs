/**
 * Makes the site's icon files from public/favicon.svg, so search results,
 * phones and older browsers all have a version they can use:
 *
 *   public/favicon.ico          16, 32 and 48 px (Google and older browsers)
 *   public/icon-192.png         192 px (search results, Android)
 *   public/icon-512.png         512 px (large previews)
 *   public/apple-touch-icon.png 180 px (iPhone and iPad home screens)
 *
 *   npm run favicons
 *
 * Run it again whenever you change public/favicon.svg. Uses `sharp`, which is
 * installed with Astro.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.join(root, 'public');
const svg = fs.readFileSync(path.join(pub, 'favicon.svg'));

/** Renders the SVG sharply at the given size (as a square PNG). */
const png = (size) =>
  sharp(svg, { density: Math.max(72, Math.ceil((72 * size) / 32) * 2) })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer();

/** An .ico file holding PNG images, which every current browser and Windows understand. */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  const entries = [];
  let offset = 6 + 16 * images.length;
  for (const { size, data } of images) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); // width
    e.writeUInt8(size >= 256 ? 0 : size, 1); // height
    e.writeUInt8(0, 2); // no palette
    e.writeUInt8(0, 3); // reserved
    e.writeUInt16LE(1, 4); // colour planes
    e.writeUInt16LE(32, 6); // bits per pixel
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

const icoSizes = [16, 32, 48];
const icoImages = [];
for (const size of icoSizes) icoImages.push({ size, data: await png(size) });
fs.writeFileSync(path.join(pub, 'favicon.ico'), ico(icoImages));

const outputs = [
  ['icon-192.png', 192],
  ['icon-512.png', 512],
  ['apple-touch-icon.png', 180],
];
for (const [name, size] of outputs) fs.writeFileSync(path.join(pub, name), await png(size));

for (const name of ['favicon.ico', ...outputs.map(([n]) => n)]) {
  console.log(`✓ public/${name} (${fs.statSync(path.join(pub, name)).size} bytes)`);
}
