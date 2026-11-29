/**
 * Image helpers shared by components. Nothing here needs editing.
 */
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

/**
 * Widths generated for full-screen backgrounds. Backgrounds sit behind a dark
 * overlay, so 1920px is plenty even on large screens; the browser picks the
 * smallest copy that fills the visitor's screen.
 */
const BACKGROUND_WIDTHS = [960, 1440, 1920];

export interface ResponsiveImage {
  src: string;
  srcset: string;
}

/** Resized WebP copies of a background image, ready for <img srcset>. */
export async function backgroundSrcset(img: ImageMetadata): Promise<ResponsiveImage> {
  const widths = BACKGROUND_WIDTHS.filter((w) => w <= img.width);
  if (widths.length === 0 || widths.at(-1)! < Math.min(img.width, BACKGROUND_WIDTHS.at(-1)!)) {
    widths.push(Math.min(img.width, BACKGROUND_WIDTHS.at(-1)!));
  }
  const variants = await Promise.all(widths.map((width) => getImage({ src: img, width, format: 'webp' })));
  return {
    src: variants.at(-1)!.src,
    srcset: variants.map((v, i) => `${v.src} ${widths[i]}w`).join(', '),
  };
}
