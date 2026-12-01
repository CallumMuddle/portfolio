// Astro configuration. Most people never need to edit this file.
// Site text and settings live in src/config/site.config.ts,
// colours and fonts in src/styles/theme.css.
import { defineConfig } from 'astro/config';
import portfolioContent from './src/integrations/portfolio-content';
import { amberCodeTheme } from './src/config/code-theme';

// ── Base path (GitLab Pages / GitHub Pages) ─────────────────────────────────
// GitLab's CI sets CI_PAGES_URL (for example https://name.gitlab.io/portfolio).
// Reading it means `site` and `base` are always correct, whether GitLab serves
// the site from a sub-folder (/portfolio/) or from its own domain (/).
// On GitHub, .github/workflows/pages.yml sets SITE_URL and BASE_PATH from the
// repository's Pages settings. Set them yourself to override either.
const pagesUrl = process.env.CI_PAGES_URL ? new URL(process.env.CI_PAGES_URL) : undefined;
const site = process.env.SITE_URL ?? pagesUrl?.origin ?? 'http://localhost:4321';
let base = process.env.BASE_PATH ?? pagesUrl?.pathname ?? '/';
if (!base.endsWith('/')) base += '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [portfolioContent()],
  markdown: {
    syntaxHighlight: 'shiki',
    shikiConfig: { theme: amberCodeTheme, wrap: true },
  },
  // The floating dev toolbar overlaps the bezel; switch on if you want it.
  devToolbar: { enabled: false },
});
