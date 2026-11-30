/**
 * Markdown media conventions (Sätteri mdast plugin, no extra dependencies).
 *
 * Plain Markdown stays the editing format. A few patterns are upgraded:
 *
 *   Gallery    Two or more images on consecutive lines (no blank line between).
 *              Alt text becomes the caption.
 *   Video      ![Caption](./clip.mp4)  (.mp4 .webm .m4v .ogv .mov)
 *              An optional clip.poster.jpg beside it is shown before it plays.
 *   Audio      ![Caption](./theme.mp3) (.mp3 .ogg .wav .m4a)
 *   YouTube /  A bare https://youtube.com/watch?v=… or https://vimeo.com/… URL
 *   Vimeo      on its own line. Rendered as a click-to-load player.
 *   Download   [Label](./file.pdf) on its own line becomes a download button.
 *              Any relative link to a non-image file is published with the site.
 *   Link       [Label](https://…) on its own line becomes a link button in the
 *   button     same style, showing the site's name (or the link's "title").
 *              Several button links on consecutive lines sit in one row.
 *   Embed      ```embed
 *              src: ./web-build/index.html   (or an https:// URL, e.g. itch.io)
 *              title: My prototype
 *              aspect: 16/9
 *              ```
 *   Obsidian   ![[image.png]] and ![[image.png|Caption]] are converted to
 *              standard images as a safety net.
 *
 * Every convention is documented in README.md ("Writing project pages").
 */
import { existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const IMAGE_EXT = new Set(['png', 'jpg', 'jpeg', 'webp', 'avif', 'gif', 'svg', 'tif', 'tiff']);
const VIDEO_EXT = new Set(['mp4', 'webm', 'm4v', 'ogv', 'mov']);
const AUDIO_EXT = new Set(['mp3', 'ogg', 'wav', 'm4a', 'oga']);
/** Still frames for videos: clip.poster.jpg beside clip.mp4 (published as-is, see portfolio-content.ts). */
const POSTER_EXT = ['jpg', 'jpeg', 'webp', 'png'];

type AnyNode = { type: string; [key: string]: any };
type Ctx = {
  replaceNode(node: AnyNode, next: AnyNode | AnyNode[]): void;
  wrapNode(node: AnyNode, parent: AnyNode): void;
  setField(node: AnyNode, key: string, value: unknown): void;
  setProperty(node: AnyNode, key: string, value: unknown): void;
  textContent(node: AnyNode, opts?: { includeImageAlt?: boolean }): string;
  report(opts: { message: string; node?: AnyNode; severity?: 'error' | 'warning' | 'info' }): void;
};

export interface MediaPluginOptions {
  /** Astro `base` (e.g. "/" or "/portfolio/"). */
  base: string;
  /** Absolute path of src/content. */
  contentDir: string;
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const extOf = (url: string) => {
  const clean = url.split(/[?#]/)[0] ?? '';
  const dot = clean.lastIndexOf('.');
  return dot === -1 ? '' : clean.slice(dot + 1).toLowerCase();
};

const isRelative = (url: string) =>
  !!url && !/^([a-z][a-z0-9+.-]*:|\/\/|\/|#|\?)/i.test(url);

/** Short name for a web address, shown on link buttons: "garden-festival.co.uk", "GitLab Pages". */
export const siteLabel = (url: string) => {
  let host: string;
  try {
    host = new URL(url).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return '';
  }
  if (host.endsWith('.gitlab.io')) return 'GitLab Pages';
  if (host.endsWith('.github.io')) return 'GitHub Pages';
  const named: Record<string, string> = { 'gitlab.com': 'GitLab', 'github.com': 'GitHub', 'itch.io': 'itch.io' };
  if (named[host]) return named[host]!;
  if (host.endsWith('.itch.io')) return 'itch.io';
  return host;
};

export const formatBytes = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
};

/** Recognise YouTube / Vimeo URLs and return a privacy-friendly embed URL. */
function videoEmbedFor(url: string): { src: string; provider: string } | null {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^www\.|^m\./, '');
  let id: string | null = null;
  if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    if (u.pathname === '/watch') id = u.searchParams.get('v');
    else {
      const m = u.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]{6,})/);
      if (m) id = m[1] ?? null;
    }
    if (id) return { src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`, provider: 'YouTube' };
  }
  if (host === 'youtu.be') {
    id = u.pathname.slice(1).split('/')[0] || null;
    if (id) return { src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`, provider: 'YouTube' };
  }
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const m = u.pathname.match(/(\d{5,})/);
    if (m) return { src: `https://player.vimeo.com/video/${m[1]}?autoplay=1&dnt=1`, provider: 'Vimeo' };
  }
  return null;
}

/** Click-to-load facade shared by video URLs and ```embed blocks. */
function embedFacade(opts: {
  src: string;
  title: string;
  aspect: string;
  kind: 'video' | 'program';
  provider?: string;
  fallbackHref: string;
}) {
  const label = opts.kind === 'video' ? 'Load video' : 'Run program';
  const note = opts.provider
    ? `${opts.provider} · loads external content`
    : opts.kind === 'program'
      ? 'Interactive embed · loads on request'
      : 'Loads on request';
  const aspect = /^\d+(\.\d+)?\s*\/\s*\d+(\.\d+)?$/.test(opts.aspect) ? opts.aspect : '16 / 9';
  return [
    `<figure class="md-embed md-embed--${opts.kind}" data-embed-src="${escapeHtml(opts.src)}" data-embed-title="${escapeHtml(opts.title)}" style="--embed-aspect: ${escapeHtml(aspect)}">`,
    `<div class="md-embed__frame">`,
    `<button type="button" class="md-embed__load"><span class="md-embed__icon" aria-hidden="true">▶</span><span class="md-embed__label">${label}<span class="visually-hidden">: ${escapeHtml(opts.title)}</span></span><span class="md-embed__note">${escapeHtml(note)}</span></button>`,
    `</div>`,
    `<figcaption><span>${escapeHtml(opts.title)}</span><a href="${escapeHtml(opts.fallbackHref)}" target="_blank" rel="noopener">Open in new tab<span class="visually-hidden"> (opens in a new tab)</span> ↗</a></figcaption>`,
    `</figure>`,
  ].join('');
}

export function createMediaPlugin({ base, contentDir }: MediaPluginOptions) {
  const baseUrl = base.endsWith('/') ? base : `${base}/`;

  // Plugin factory: called once per Markdown document.
  return (factory: { fileURL: URL | undefined }) => {
    if (!factory.fileURL) return null;
    const filePath = fileURLToPath(factory.fileURL);
    const docDir = path.dirname(filePath);
    const relDir = path.relative(contentDir, docDir).split(path.sep).join('/');
    if (relDir.startsWith('..') || path.isAbsolute(relDir)) return null;

    /** Published URL for a file that sits beside (or below) this Markdown file. */
    const publish = (url: string) => {
      const decoded = decodeURI(url.split(/[?#]/)[0] ?? '');
      const abs = path.resolve(docDir, decoded);
      const relToContent = path.relative(contentDir, abs).split(path.sep).join('/');
      const suffix = url.slice((url.split(/[?#]/)[0] ?? '').length);
      return {
        abs,
        exists: existsSync(abs),
        href: `${baseUrl}${relToContent.split('/').map(encodeURIComponent).join('/')}${suffix}`,
      };
    };

    const isWhitespace = (n: AnyNode) =>
      (n.type === 'text' && !String(n.value).trim()) || n.type === 'break';

    return {
      name: 'portfolio-media',

      paragraph(node: AnyNode, ctx: Ctx) {
        const kids: AnyNode[] = (node.children ?? []).filter((n: AnyNode) => !isWhitespace(n));
        if (kids.length === 0) return;

        // ── Gallery: only images, two or more ──────────────────────────────
        if (kids.length >= 2 && kids.every((k) => k.type === 'image' && IMAGE_EXT.has(extOf(k.url)))) {
          ctx.setProperty(node, 'data', {
            hName: 'div',
            hProperties: { className: ['md-gallery'], 'data-count': String(kids.length) },
          });
          for (const img of kids) {
            const caption = (img.alt ?? '').trim();
            ctx.wrapNode(img, {
              type: 'galleryItem',
              data: { hName: 'figure', hProperties: { className: ['md-gallery__item'] } },
              children: caption
                ? [{ type: 'galleryCaption', data: { hName: 'figcaption' }, children: [{ type: 'text', value: caption }] }]
                : [],
            });
          }
          return;
        }

        // ── Stand-alone links → a row of download / link buttons ───────────
        const isFileLink = (k: AnyNode) => {
          if (k.type !== 'link' || !isRelative(k.url ?? '')) return false;
          const ext = extOf(k.url);
          return !!ext && ext !== 'md' && ext !== 'html' && ext !== 'htm';
        };
        // A labelled web link. A bare URL is left alone (it may be a video).
        const isWebButton = (k: AnyNode) => {
          const url: string = k.url ?? '';
          if (k.type !== 'link' || !/^https?:\/\//i.test(url)) return false;
          const text = ctx.textContent(k).trim();
          return !!text && text !== url && text !== url.replace(/^https?:\/\//, '');
        };
        if (kids.every((k) => isFileLink(k) || isWebButton(k))) {
          ctx.setProperty(node, 'data', { hName: 'p', hProperties: { className: ['md-download-row'] } });
          for (const k of kids) {
            if (!isWebButton(k)) continue; // file links become download buttons in link() below
            const meta = String(k.title ?? '').trim() || siteLabel(k.url);
            if (k.title) ctx.setField(k, 'title', null);
            ctx.setProperty(k, 'data', {
              hProperties: { className: ['md-download', 'md-download--link'], 'data-meta': meta },
            });
          }
          return;
        }

        if (kids.length !== 1) return;
        const only = kids[0]!;

        // ── Single image pointing at video / audio ─────────────────────────
        if (only.type === 'image') {
          const ext = extOf(only.url);
          if (!VIDEO_EXT.has(ext) && !AUDIO_EXT.has(ext)) return;
          const caption = (only.alt ?? '').trim();
          let src = only.url;
          let poster = '';
          if (isRelative(only.url)) {
            const file = publish(only.url);
            if (!file.exists) ctx.report({ message: `Media file not found: ${only.url}`, node: only, severity: 'warning' });
            src = file.href;
            // clip.mp4 → clip.poster.jpg (or .webp / .png) beside it is shown before the video plays.
            if (VIDEO_EXT.has(ext)) {
              const stem = (only.url.split(/[?#]/)[0] ?? '').replace(/\.[^./]+$/, '');
              const found = POSTER_EXT.map((e) => publish(`${stem}.poster.${e}`)).find((p) => p.exists);
              if (found) poster = found.href;
            }
          }
          const media = VIDEO_EXT.has(ext)
            ? `<video controls preload="metadata" playsinline src="${escapeHtml(src)}"${poster ? ` poster="${escapeHtml(poster)}"` : ''}${caption ? ` aria-label="${escapeHtml(caption)}"` : ''}><a href="${escapeHtml(src)}">Download the video</a></video>`
            : `<audio controls preload="metadata" src="${escapeHtml(src)}"${caption ? ` aria-label="${escapeHtml(caption)}"` : ''}><a href="${escapeHtml(src)}">Download the audio</a></audio>`;
          ctx.replaceNode(node, {
            type: 'html',
            value: `<figure class="md-media md-media--${VIDEO_EXT.has(ext) ? 'video' : 'audio'}">${media}${caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : ''}</figure>`,
          });
          return;
        }

        if (only.type !== 'link') return;
        const url: string = only.url ?? '';
        const text = ctx.textContent(only).trim();

        // ── Bare YouTube / Vimeo URL ───────────────────────────────────────
        if (text === url || text === url.replace(/^https?:\/\//, '')) {
          const video = videoEmbedFor(url);
          if (video) {
            ctx.replaceNode(node, {
              type: 'html',
              value: embedFacade({ src: video.src, title: `${video.provider} video`, aspect: '16 / 9', kind: 'video', provider: video.provider, fallbackHref: url }),
            });
          }
        }
      },

      link(node: AnyNode, ctx: Ctx) {
        const url: string = node.url ?? '';
        if (!isRelative(url)) return;
        const ext = extOf(url);
        if (!ext) return;
        if (ext === 'md') {
          // A link to another note (as Obsidian writes it) becomes a link to
          // that page on the site: ../unsubscribe/index.md → /projects/unsubscribe/
          const file = publish(url);
          const rel = path.relative(contentDir, file.abs).split(path.sep).join('/');
          const hash = url.includes('#') ? url.slice(url.indexOf('#')) : '';
          const project = rel.match(/^projects\/([^/_.][^/]*)\/index\.md$/);
          const sections: Record<string, string> = { 'about/index.md': '#top', 'contact/index.md': '#contact' };
          if (project && file.exists) ctx.setField(node, 'url', `${baseUrl}projects/${encodeURIComponent(project[1]!)}/${hash}`);
          else if (sections[rel]) ctx.setField(node, 'url', `${baseUrl}${sections[rel]}`);
          else ctx.report({ message: `Link to a note that isn't a page on the site: ${url}`, node, severity: 'warning' });
          return;
        }
        const file = publish(url);
        if (!file.exists) {
          ctx.report({ message: `Linked file not found: ${url}`, node, severity: 'warning' });
          return;
        }
        ctx.setField(node, 'url', file.href);
        if (ext === 'html' || ext === 'htm') return;
        let meta = ext.toUpperCase();
        try {
          meta += ` · ${formatBytes(statSync(file.abs).size)}`;
        } catch {
          /* size unknown */
        }
        ctx.setProperty(node, 'data', {
          hProperties: { className: ['md-download'], download: '', 'data-meta': meta },
        });
      },

      code(node: AnyNode, ctx: Ctx) {
        if (node.lang !== 'embed') return;
        const fields: Record<string, string> = {};
        for (const line of String(node.value).split(/\r?\n/)) {
          const m = line.match(/^\s*([a-zA-Z]+)\s*:\s*(.+?)\s*$/);
          if (m) fields[m[1]!.toLowerCase()] = m[2]!.replace(/^["']|["']$/g, '');
        }
        if (!fields.src) {
          ctx.report({ message: '```embed block is missing a "src:" line', node, severity: 'warning' });
          return;
        }
        let src = fields.src;
        if (isRelative(src)) {
          const file = publish(src);
          if (!file.exists) ctx.report({ message: `Embed file not found: ${src}`, node, severity: 'warning' });
          src = file.href;
        }
        const video = videoEmbedFor(src);
        ctx.replaceNode(node, {
          type: 'html',
          value: embedFacade({
            src: video?.src ?? src,
            title: fields.title ?? 'Interactive embed',
            aspect: fields.aspect ?? '16 / 9',
            kind: video ? 'video' : 'program',
            provider: video?.provider,
            fallbackHref: video ? fields.src : src,
          }),
        });
      },

      text(node: AnyNode, ctx: Ctx) {
        const value = String(node.value ?? '');
        if (!value.includes('![[')) return;
        const re = /!\[\[([^\]|]+?)(?:\|([^\]]*))?\]\]/g;
        const parts: AnyNode[] = [];
        let last = 0;
        for (let m = re.exec(value); m; m = re.exec(value)) {
          if (m.index > last) parts.push({ type: 'text', value: value.slice(last, m.index) });
          const target = m[1]!.trim();
          const label = (m[2] ?? '').trim();
          const alt = label && !/^\d+(x\d+)?$/.test(label) ? label : '';
          parts.push({ type: 'image', url: `./${encodeURI(target)}`, alt });
          last = m.index + m[0].length;
        }
        if (parts.length === 0) return;
        if (last < value.length) parts.push({ type: 'text', value: value.slice(last) });
        ctx.replaceNode(node, parts);
      },
    };
  };
}
