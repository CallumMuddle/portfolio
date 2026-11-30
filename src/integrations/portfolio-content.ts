/**
 * Portfolio content integration.
 *
 * 1. Registers the Markdown media conventions (see markdown-media.ts).
 * 2. Publishes non-image files that sit inside content folders (PDFs, videos,
 *    zips, web game builds…) so links such as [Rules](./rules.pdf) work.
 *
 *    src/content/projects/unsubscribe/rules.pdf → <site>/projects/unsubscribe/rules.pdf
 *
 *    Images are skipped at the top level of each folder because Astro already
 *    optimises the ones you use. Sub-folders (e.g. a web build) are copied whole.
 *    Folders starting with "_" or "." and projects marked `draft: true` are never
 *    published.
 */
import type { AstroIntegration } from 'astro';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createMediaPlugin } from './markdown-media';

const IMAGE_EXT = /\.(png|jpe?g|webp|avif|gif|svg|tiff?)$/i;
const POSTER = /\.poster\.(png|jpe?g|webp)$/i;
const MIME: Record<string, string> = {
  '.pdf': 'application/pdf', '.zip': 'application/zip', '.txt': 'text/plain; charset=utf-8',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.m4v': 'video/mp4', '.ogv': 'video/ogg', '.mov': 'video/quicktime',
  '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.oga': 'audio/ogg', '.wav': 'audio/wav', '.m4a': 'audio/mp4',
  '.html': 'text/html; charset=utf-8', '.htm': 'text/html; charset=utf-8', '.js': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm', '.data': 'application/octet-stream',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml',
  '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff2': 'font/woff2',
};

const isHidden = (name: string) => name.startsWith('_') || name.startsWith('.');

function isDraftProject(dir: string) {
  const md = path.join(dir, 'index.md');
  if (!fs.existsSync(md)) return false;
  const text = fs.readFileSync(md, 'utf8');
  const front = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return !!front && /^draft:\s*(true|yes)\s*$/im.test(front[1] ?? '');
}

/** Every publishable file below src/content, as paths relative to it. */
function collectPublishable(contentDir: string): string[] {
  const out: string[] = [];
  const walk = (dir: string, rel: string, depthInEntry: number) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (isHidden(entry.name)) continue;
      const abs = path.join(dir, entry.name);
      const relPath = rel ? `${rel}/${entry.name}` : entry.name;
      if (entry.isDirectory()) {
        // projects/<slug>/ → skip drafts
        if (rel === 'projects' && isDraftProject(abs)) continue;
        walk(abs, relPath, rel === '' || rel === 'projects' ? 0 : depthInEntry + 1);
      } else if (entry.isFile()) {
        if (/\.md$/i.test(entry.name)) continue;
        // Video posters (clip.poster.jpg) are referenced from HTML, not imported, so publish them as-is.
        if (depthInEntry === 0 && IMAGE_EXT.test(entry.name) && !POSTER.test(entry.name)) continue;
        if (rel === '') continue; // nothing loose at the content root
        out.push(relPath);
      }
    }
  };
  walk(contentDir, '', 0);
  return out;
}

export default function portfolioContent(): AstroIntegration {
  let contentDir = '';
  let base = '/';

  return {
    name: 'portfolio-content',
    hooks: {
      'astro:config:setup': ({ config, updateConfig, logger }) => {
        contentDir = fileURLToPath(new URL('./src/content/', config.root));
        base = config.base.endsWith('/') ? config.base : `${config.base}/`;

        const processor = config.markdown.processor as
          | { name: string; options: { mdastPlugins: unknown[] } }
          | undefined;
        if (processor?.name === 'satteri') {
          processor.options.mdastPlugins.push(createMediaPlugin({ base, contentDir }));
        } else {
          logger.warn('Markdown media conventions need Astro’s default Sätteri Markdown processor.');
        }

        // Dev server: serve the same files the build will publish.
        updateConfig({
          vite: {
            plugins: [
              {
                name: 'portfolio-content-files',
                configureServer(server) {
                  server.middlewares.use((req, res, next) => {
                    const url = (req.url ?? '').split('?')[0] ?? '';
                    if (!url.startsWith(base) || !/\.[a-z0-9]+$/i.test(url)) return next();
                    let rel: string;
                    try {
                      rel = decodeURIComponent(url.slice(base.length));
                    } catch {
                      return next();
                    }
                    if (rel.split('/').some((part) => isHidden(part) || part === '..')) return next();
                    const abs = path.join(contentDir, rel);
                    if (!abs.startsWith(contentDir) || /\.md$/i.test(abs)) return next();
                    if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) return next();
                    res.setHeader('Content-Type', MIME[path.extname(abs).toLowerCase()] ?? 'application/octet-stream');
                    fs.createReadStream(abs).pipe(res);
                  });
                },
              },
            ],
          },
        });
      },

      'astro:build:done': ({ dir, logger }) => {
        const outDir = fileURLToPath(dir);
        const files = collectPublishable(contentDir);
        for (const rel of files) {
          const dest = path.join(outDir, rel);
          fs.mkdirSync(path.dirname(dest), { recursive: true });
          fs.copyFileSync(path.join(contentDir, rel), dest);
        }
        if (files.length) logger.info(`Published ${files.length} project file(s) from src/content.`);
      },
    },
  };
}
