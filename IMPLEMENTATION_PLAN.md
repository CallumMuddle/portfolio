# Portfolio Terminal — Implementation Plan

Status: **approved 2026-11-29.** Phases 0–6 complete. Phase 7 (optional extras) only on request.

Implementation notes (differences from the plan):
- The site uses Astro 7, whose default Markdown engine is Sätteri rather than remark. The Markdown media conventions are a Sätteri plugin (`src/integrations/markdown-media.ts`), so there are still no extra dependencies.
- Dev-only dependencies: `@astrojs/check`, `typescript` 6 and `@types/node` (used for `npm run check`).
- The project moved out of OneDrive to `C:\Users\muddl\Projects\portfolio`.
- Active-project detection reads card positions in one scroll handler (also used for the spine) instead of an IntersectionObserver; IntersectionObserver drives the card reveal. Backgrounds are generated at 960/1440/1920px.
- The timeline panel is more see-through than other panels (60% instead of 90%) so the background crossfade is visible between cards; cards themselves stay at 90%.
- Bezel: one masked metal sheet under a nine-slice grid of rails and corners (so texture and lighting are continuous), rather than separate textured pieces. The wear texture is generated once by `npm run casing-texture` into `src/assets/textures/metal-wear.svg`, which is also the slot for a photographed texture later. The right rail is 1.2× (77px max) to make room for the Phase 5 controls.
- Hardware layout: BRIGHT and CRT knobs and the selector dial on the right rail, MODE and SOUND switches under the PWR lamp on the left rail, and RESET as the lit button in the middle of the bottom rail. The LED meter on the top rail shows timeline progress on the homepage and reading progress elsewhere. Brightness uses the configured 80–115% range.
- Timeline entries are centred on the reading line with a shared helper (`scrollEntryToLine`). The browser's own `scrollIntoView` includes the space kept clear for the sticky nav, which put entries about 120px low and could make the entry above the active one. This also fixes "Return to timeline".
- Display colours (added after Phase 6, on request): Amber (default, per the brief), Yellow, Green, Blue and White presets in `theme.css`, chosen in Display settings or cycled with a COLOUR button on the casing's left rail. Palette tokens were renamed `--c-amber*` → `--c-primary*`; see-through colours use relative colour syntax and lamps/LEDs/code colours are derived, so a preset is just eight colours and two tint filters. Every preset keeps text at WCAG AA (lowest measured 5.4:1). The casing metal does not change.
- Real project content: `collaborate/` became `eco-warriors/` (Eco-Warriors, written up from the team documentation and the reflective journal, with a YouTube video, a landscape home-screen cover, Unity game-view, 3D cast and editor screenshots, two excerpts from GameLogic.cs, and the Android APK as a download; dated 2025-12-04, the hand-in deadline). `npm run placeholders` now skips project folders that no longer exist.
- New project: `purging-soul/` (Purging Soul, the solo Game Boy-style vertical slice from March–May 2025), written up from the reflective journal and NPC document. Images were extracted straight from the journal PDF: the three rooms, the tileset, walk cycle and props sheets (padded to 16:10 so gallery thumbnails show them whole), and the planning sketch and LibreSprite map. The mood board, AI-generated concept images and other people's screenshots were left out. Dated 2025-05-20 with displayDate "March – May 2025"; status Prototype.
- New project: `shroombiosis/` (Shroombiosis, a UV-triggered plant-monitoring mushroom on a XIAO ESP32-S3 Sense, December 2025), written up from the repository README, the Initial ideas and Technical design PDFs and the final sketch. Photos come from the repository's originals (no GPS metadata) plus the finished shot from the PDF. Product photos and the two webcam shots showing a face were left out. The project zip is the full repository with the Wi-Fi name and password in Shroombiosis.ino replaced by placeholders, plus a RUNNING THE CODE.txt note.
- New project: `cultured/` (Cultured, a college brand-identity brief from May 2023), kept shorter on request and written up from the feedback-and-justifications document. The seven logo drafts were rendered from the Illustrator file and laid out in two columns. The cover is the logo on a gradient sampled from the banner. The mood board (stock photos and Sonic/Mario art), classmates' names and work, and Twitter profile screenshots were left out; the merchandise mock-ups are cropped to the product. The logo animation is the updated MP4 (black background, silent audio track) with a poster frame. That needed a small feature: `clip.poster.jpg` beside `clip.mp4` becomes the video's poster, and such poster images are published as-is. Gallery items now align to the top, so captions of different lengths no longer push images out of line.
- New project: `sky-skater/` (Sky Skater, a college Unity platformer from May 2024), written up from the Sky Skater design doc and evaluation PDFs in Downloads (the PDFs attached in chat were the Cultured and Shroombiosis ones) and the scripts in the Unity project. The cover is the gameplay screenshot and the background is the level map. Also on the page: the Level 5 blockout and the built level from the PDFs, a tileset board and a character sprite board built from the project's own sprite files (nearest-neighbour, on the game's sky blue), and the blue palette test. Discord feedback screenshots (classmates' names), the keyboard diagram, the HUD wireframe and the concept painting were left out. In the CloudSpawn excerpt, commented-out leftovers were removed; nothing else was changed. Gameplay is on YouTube, and the Windows build (`sky-skater-windows.zip`, 32.7 MB, supplied by the owner) is the download.
- New project: `garden-festival/` (The Garden Festival, the festival's website, built February – May 2026 as a Creative Industries live brief), written up from the reflective live-brief PDF, the Industry and Project Case Study PDF, the site's source and the live site at garden-festival.co.uk, which has moved on from the repository copy (pink rather than beige, clustered map pins, the 360° toggle commented out); the page describes the live version and shows the GitLab Pages build as the earlier beige one. Screenshots were taken from the live site in headless Edge (desktop at 1440×900; phones at 390×844, shown side by side on the site's sage green). Planning images come from the case study's appendix; its client email list, GitLab project page and FileZilla window were left out. The client, Stephanie Swann, is named at the owner's request (she is credited publicly as the festival's organiser on the live site); her family, the lecturer and performers are referred to by role only, and the hosting login trouble is described without details. The three festival photos and the background were supplied by the owner and are captioned as festival events, not as the owner's photography. The festival's logo (its own artwork, supplied by the owner and added on request) sits in the Overview, padded to 16:10 on its own pink (#f9c6d1) and described as the festival's logo, not the owner's design. The JSON excerpt is a real listing with its empty organiser block, its null panorama and one gallery image removed; the filter code is unchanged. Both pitch videos are on YouTube (the EA one is linked, the Garden Festival one embedded). The live site and the public GitLab repository are in `links`, and the page ends with a "Visit the site" row of buttons for the live site, the code and the GitLab Pages version.
- Unsubscribe (`unsubscribe/`) is no longer a placeholder. It's written up from the owner's "week 7 year 3" deck (the Downloads and OneDrive copies are byte-identical) and the "prot type.mp4" Unity prototype, and marked as a work in progress to update as the project develops. Date 2026-11-06 (the deck and video), shown as "Autumn 2026 – ongoing"; status In Development; still featured. The placeholder cover and background were replaced: the cover is the hand-drawn overview sheet, the background the storyboard, softened. The seven sketch photos were rotated upright as the slide shows them (no EXIF or GPS), cropped to the paper and levelled. The video is the original file (7.3 s, 1920×1080 H.264, 3.8 MB, silent audio track) as `prototype.mp4`, with PowerPoint's preview frame of the same clip as `prototype.poster.jpg`. Left out: the stock pop-art illustration on the pitch slide, the third-party Adobe cancellation screenshot (described in words instead) and the web diagram of an Arduino keypad (the Arduino phone is described as planned). The deck's empty title subtitle, empty "Research & inspiration" slide and blank last slide had nothing to use.
- About Me filled in from the owner's own draft (used as written, minus its "About Me" heading, since the panel shows the name), with the site name set to "Callum Muddle" (nav bar, page titles, footer). The portrait is the owner's photo, cropped square to 800 px with no metadata. Interests and expertise come from the draft and the projects on the site. The CV PDF was not added as a download, and nothing else was taken from it, because it holds a home address, phone number and a referee's contact details. Location is left empty and the Contact section is unchanged.
- About panel rework (on request, "a bit all over the place"): the right-hand readout box and the "// Operator record" kicker are gone. Handle, location, status and entries now sit with the archive stats in one "Operator record" panel under the portrait, hidden on phones below 760 px (on request). The name and role use `text-wrap: balance`, and Interests and Areas of expertise are stacked, not side by side. The decode effect is now site-wide (`src/scripts/decode.ts`, replacing `stats.ts`): panel tags, titles and meta, the record values, About list headings, timeline year badges and card entry/title/date/status, the project path, title, file data values, article h2s and pager labels. Each decodes once on first view (IntersectionObserver, staggered 70 ms, settling left to right over 350–900 ms by length) by rewriting text nodes, so child elements such as the name's cursor are kept. It's skipped with prefers-reduced-motion and in Clean mode, and nothing nested inside another target animates twice. All the fonts are monospaced, so nothing reflows while text decodes.
- About panel "Archive stats" (added on request, to fill the space under the portrait on desktop): `src/lib/stats.ts` counts from the published projects at build time: logging since (oldest year), latest entry (newest month), downloads (projects with a stand-alone link to a local file), live sites (status "Live"), in development (status mentions development, progress or ongoing), and projects by field (categories with "game" count as Games). It's a framed panel with a dl and a field bar plus a legend for screen readers, hidden below 760 px. Motion: the bar segments grow in (CSS) and `src/scripts/stats.ts` flickers each value through random characters before settling, once, when the panel first comes into view. Both are skipped with prefers-reduced-motion, and the real values are in the HTML throughout. The About text was also shortened to about 150 words on request and links to Unsubscribe.
- Site icons (added on request, after Google showed a blank globe for mrmuddle.co.uk): `npm run favicons` (`scripts/make-favicons.mjs`) renders `public/favicon.svg` into `favicon.ico` (PNG-based, 16/32/48), `icon-192.png`, `icon-512.png` and `apple-touch-icon.png` (180). BaseLayout links the .ico (48×48), the SVG, the 192 PNG and the Apple icon, all base-path aware. Search engines pick up new icons on their next crawl.
- Gamifying Cheating (`cheating-card-game/`, folder name kept so the address doesn't change) is no longer a placeholder. It's written up from the "Gamifying Cheating" report, the how-to-play deck (cards.pptx, rendered with PowerPoint), the pitch deck (text only; its slides are stock and game images), the repository and its YOLO training output. The project is dated 2026-05-23, when the public GitLab repository was created; it's for ARTD2144 Interactivity and Play. Left out: the Colab tutorial screenshot, a stock photo of cards on a laptop, the Yu-Gi-Oh! playmat and Monopoly reference images, and an illustrated interaction-loop diagram of unclear origin. The playtest photo shows a tester from behind; the report says participants consented to recordings for portfolio documentation. The code excerpt is the cheat check from card_game..py, unchanged apart from indentation. Captions say what the camera actually read: the first test reads a 3 of spades as the 3 of clubs, and the game reads the king of diamonds as "JS" throughout, so the "Cheating!" screen is that same card being reused. The template's sample gallery images, sample PDF and placeholder web build were deleted from the folder, and ASSETS.md no longer lists them.
- Dark Souls TTRPG (`dark-souls-ttrpg/`) is no longer a placeholder: a work-in-progress write-up of the owner's passion project (started July 2026, not coursework), from the Obsidian vault (Overview, Attributes & Stats, Classes, Combat, Scaling, Upgrades, Armor, Carry weight; Weapons is still an empty template) and the "Dark Souls.xlsx" export of the Google Sheet (stats, levels, scaling, life and skill-check tests, weapon damage per stamina, and the conversions from the games' armour, shield and weapon data). Tables on the page are copied from the notes; only five sample armour sets are shown, without the vault's armour icons (game assets) and without the S–F tier column, whose meaning isn't stated. The two images supplied as concept art were not used: one is a painting signed by another artist (2019), and the other has no credit. The cover and background are drawn from the system itself (title in Garamond, the Knight's level-1 attributes with tier pips, an ember glow), so the page has no game or third-party art. Date 2026-07-01, shown as "July 2026 – ongoing"; status In Development.
- GitHub Pages (added on request): the code now lives at github.com/CallumMuddle/portfolio. `.github/workflows/pages.yml` mirrors the GitLab pipeline: the default branch is built with `SITE_URL`/`BASE_PATH` taken from `actions/configure-pages` (origin and base path), link-checked and deployed with `upload-pages-artifact` + `deploy-pages`; other branches and pull requests run `check`, `build` and `check-links` without publishing. Action versions were the latest releases at the time (checkout v7, setup-node v7, configure-pages v6, upload-pages-artifact v5, deploy-pages v5), on Node 24. A local build with `BASE_PATH=/portfolio/` passed the link check and was served by `astro preview` at /portfolio/ with no failed requests. The owner switches Pages on once (Settings → Pages → Source: GitHub Actions); a private repository needs GitHub Pro. README §17 gained a "Deploy with GitHub Pages" part.
- Link buttons (added on request): a labelled web link on a line of its own (`[Label](https://…)`) becomes a button in the download-button style, with a ↗ icon and the site's name in the meta slot (`garden-festival.co.uk`, `GitLab`, `GitLab Pages`, `GitHub`, `itch.io`), or the link's quoted title if it has one. Button links (and download links) on consecutive lines stack as one block, all as wide as the widest (capped at the column), with the meta lined up on the right; a lone button looks exactly as before. Bare URLs are untouched, so YouTube and Vimeo players still work. No existing page had a stand-alone labelled web link, so nothing else changed.
- Project hover sound (added on request): with SOUND on, moving a mouse or pen onto a timeline card plays a single soft synthesised tick (a band-passed noise click, slightly lower and quieter than a knob tick). It started as a static crackle over a swelling buzz, which was swapped for the tick as too much. It doesn't play for touch, when cards scroll under a still mouse, more than once per card within 0.5 s, or more than once every 120 ms. Because browsers block audio until a click or key press, the first click or key press on each page wakes audio, and hovers before that are skipped rather than queued. `HOVER_LEVEL` sets its level, and an optional `src/assets/audio/hover.*` file replaces it.
- Phase 6 additions: Markdown links to another note's `index.md` become page links (base-path safe); optional `src/assets/icons/logo.svg`, `src/assets/og.*` and `src/assets/audio/*` slots are wired up; buttons that need JavaScript are hidden without it; `scroll-padding-bottom` keeps keyboard focus clear of the casing's bottom rail; the contact list shows full addresses (single column, wrapping). CI uses `node:24`, a `check` job on branches/merge requests and a `pages` job on the default branch.

Sources: `brief.md`, `references/Screenshot 2026-11-29 005946.png` (wireframe), `references/Untitled.png` (concept).

---

## 1. Approach in one paragraph

This is a static **Astro** site with **no UI framework**: Astro components, plain CSS with custom properties, inline SVG, and a few small vanilla TypeScript modules. Every project is one **folder** in `src/content/projects/<slug>/` holding an `index.md` and its media. An Astro content collection reads those folders and builds the timeline, the navigation dropdown, the project pages and the backgrounds automatically. Project content uses **plain Markdown with a few documented conventions** (no MDX), so it renders properly in Obsidian too. The terminal look is built in layers: amber theme tokens, then a CRT overlay, then a procedural **CSS/SVG bezel** with working hardware controls. Each layer can be switched off, and the site stays fully usable without any of them. The only runtime dependency is `astro`.

---

## 2. Reading the references

| Element | Wireframe (structure) | Concept (aesthetic) | What I'll build |
|---|---|---|---|
| Nav | Logo cell + Home / Projects-dropdown / Contacts | Three large tabbed buttons, logo plate on the bezel | Logo/name + Home, Projects with a **separate ▾ arrow**, Contact, plus a small **Display** settings button. Concept button styling. |
| About | Full-width block | Image left, "// ABOUT" tab header, text, interest chips | Concept layout presented as a **user profile / system readout** |
| Timeline | Year circle at the top of a group; cards alternate; elbow connectors from the card's bottom | Year badge per card, "ARCHIVE" cap, horizontal connectors, "ENTRY 004" labels, "4 ENTRIES" count | **One year marker per year group** (brief §9) styled as an archive chapter tab. Alternating, **staggered** cards with horizontal connectors and nodes. Auto entry numbers and entry count. |
| Card | Image above, name + date below | Text left, thumbnail right, status row, "OPEN FILE ›" | Concept card on desktop. Image on top when stacked on mobile. |
| See more | "See more" button under the spine | "View full archive" | **"See More Entries"**, revealed in place and hidden once everything is visible (brief §9) |
| Contact | Full-width block | Image left, "GET IN TOUCH", email button, icon buttons | Concept layout styled as a **comms directory**. Visible text labels as well as icons (accessibility). |
| Bezel | — | Heavy, asymmetric casing, about 8–10% of each edge | Same *vocabulary* (screws, vents, plates, hazard stripes, LEDs, knobs) held to the brief's **≈5% cap**. Controls sit on the right rail and the logo plate on the top rail, as in the concept. |

The concept's sample text ("first-person narrative game about digital burnout", "Environmental Game") conflicts with the brief. I'll use the brief's project names and descriptions.

**Notes on how I read the brief:** the export seems to have dropped colons and slashes, so I've read it this way:
`projectsunsubscribe` → `/projects/unsubscribe/` · `cover .cover.webp` → `cover: ./cover.webp` · "Contrast  CRT Intensity" → "Contrast / CRT Intensity" · "Terminal Mode Physical bezel…" → "Terminal Mode: physical bezel…".

---

## 3. Architecture

### 3.1 Folder structure

```
/
├─ .gitlab-ci.yml                ← GitLab Pages deployment
├─ astro.config.mjs              ← auto-detects GitLab base path
├─ package.json / tsconfig.json
├─ README.md                     ← beginner guide (brief §20)
├─ ASSETS.md                     ← asset register: sources, licences, sizes, what to replace
├─ public/
│  ├─ fonts/                     ← self-hosted WOFF2 + OFL licence files
│  └─ favicon.svg
├─ scripts/
│  └─ make-placeholders.mjs      ← generates labelled placeholder images (uses Astro's bundled sharp)
└─ src/
   ├─ content.config.ts          ← collection schemas (validated frontmatter)
   ├─ config/
   │  └─ site.config.ts          ← name, bezel labels, visible project count, feature switches, control ranges
   ├─ content/                   ← ★ open THIS folder as your Obsidian vault
   │  ├─ .obsidian/app.json      ← preconfigured: Markdown links, relative paths, attachments beside the note
   │  ├─ about/index.md          ← About Me text and frontmatter
   │  ├─ contact/index.md        ← contact blurb and links (empty = hidden)
   │  ├─ projects/
   │  │  ├─ unsubscribe/         index.md, cover.webp, background.webp, …
   │  │  ├─ dark-souls-ttrpg/
   │  │  ├─ eco-warriors/        (was collaborate/)
   │  │  └─ cheating-card-game/
   │  └─ _template/project/      ← duplicate-me template (underscore = never published)
   ├─ assets/
   │  ├─ casing/  textures/  hardware/  icons/  backgrounds/  audio/   ← brief §16 folders
   ├─ components/
   │  ├─ nav/       NavBar, ProjectsDropdown, MobileMenu
   │  ├─ home/      AboutPanel, Timeline, TimelineYear, ProjectCard, SeeMore, ContactPanel
   │  ├─ project/   ProjectHeader, ProjectMeta, ProjectPager
   │  ├─ terminal/  Panel, Label, Cursor, CrtOverlay, BackgroundStage, Screen
   │  ├─ bezel/     TerminalBezel (+ corner/edge/screw/vent/plate sub-parts)
   │  ├─ hardware/  Knob, Dial, ToggleSwitch, PushButton, IndicatorLight, LedBar
   │  └─ settings/  DisplaySettingsPanel
   ├─ layouts/      BaseLayout, ProjectLayout
   ├─ lib/
   │  ├─ projects.ts             ← published filter, sort, year grouping, entry numbers
   │  ├─ url.ts                  ← base-path-safe link helper
   │  ├─ remark-media.ts         ← Markdown conventions (gallery/video/download/embed)
   │  └─ project-files.ts        ← integration: publishes non-image files from project folders
   ├─ pages/        index.astro, projects/[slug].astro, 404.astro
   ├─ scripts/      settings.ts, nav.ts, timeline.ts, backgrounds.ts, hardware.ts, audio.ts
   └─ styles/
      ├─ theme.css               ← ★ CUSTOMISE HERE: colours, fonts, bezel size, CRT, speeds
      ├─ base.css  typography.css  prose.css  panels.css  timeline.css  crt.css  bezel.css
```

Content (Markdown in `src/content`), appearance (`theme.css`), settings (`site.config.ts`) and behaviour (`components` and `scripts`) live in separate places.

### 3.2 Content model

**Projects** use the glob loader on `projects/*/index.md`, so the folder name becomes the URL slug. Images go through Astro's `image()` schema helper, which resolves relative paths and optimises them at build time.

| Field | Req. | Example | Default / notes |
|---|---|---|---|
| `title` | ✔ | `Unsubscribe` | |
| `date` | ✔ | `2026-11-29` | Used for sorting and year grouping |
| `displayDate` | | `"2024 – 2025"` | Overrides the shown date (date ranges, year-only) |
| `category` | ✔ | `Game Development` | |
| `description` | ✔ | one or two sentences | Card text and page meta description |
| `status` | | `In Development` | Hidden if empty. Known values get a coloured status LED. |
| `cover` | | `./cover.webp` | Falls back to a "NO SIGNAL" graphic |
| `coverAlt` | | text | Falls back to "Cover image for {title}" |
| `coverPosition` | | `center top` | Focal point for cropping |
| `background` | | `./background.webp` | Falls back to the site default |
| `backgroundPosition` | | `center` | |
| `backgroundOverlay` | | `0.7` | Darkness 0–1 |
| `backgroundTint` | | `amber` \| `mono` \| `none` | `none` keeps the image's original look (brief §10) |
| `accent` | | `"#FFB347"` | **Must be quoted.** In YAML an unquoted `#` starts a comment. Used for decoration only, never body text, so contrast is safe. |
| `skills` | | `[Unity, C#, Game Design]` | |
| `links` | | list of `{label, url}` | Itch page, repo and so on, shown in the page's metadata panel |
| `featured` | | `true` | **Behaviour undefined in the brief.** See §8. |
| `draft` | | `true` | Hidden from the public build. Shown in `npm run dev` with a DRAFT tag. |
| `entryId` | | `4` | Pins the "ENTRY 004" number. Otherwise it's automatic, oldest = 001. |

The schema validates every field. A typo in a date or a missing title stops the build with a readable message that names the file.

**About** (`about/index.md`) frontmatter: `name`, `handle`, `role`, `interests[]`, `expertise[]`, `portrait`, `portraitAlt`, optional `cv` file. The intro goes in the body.
**Contact** (`contact/index.md`) frontmatter: `email`, `gitlab`, `github`, `linkedin`, `itch`, plus `other: [{label, url}]`. Blank or missing entries aren't rendered.

### 3.3 Markdown extras: plain `.md`, Obsidian-friendly

MDX would allow `<Gallery/>`-style components, but Obsidian can't open or preview `.mdx` files. So I'll keep standard Markdown and add a **small custom remark plugin with no dependencies**. All of these conventions display sensibly in Obsidian too:

| Feature | Syntax | Result |
|---|---|---|
| Gallery | Two or more images on consecutive lines, no blank line between | Responsive grid. Alt text becomes the caption. Click opens an accessible lightbox. |
| Local video | `![Gameplay capture](./gameplay.mp4)` | `<video controls preload="metadata">` |
| YouTube / Vimeo | A bare video URL on its own line | Privacy-enhanced embed behind a click-to-load facade (fast, no tracking until clicked) |
| Download | `[Download the rulebook](./rulebook.pdf)` on its own line | Download button showing file type and size, e.g. "PDF · 2.4 MB" |
| Game / web embed | ` ```embed ` fenced block with `src`, `title`, `aspect` | Click-to-play iframe with a fullscreen button. Works for itch.io embeds or a web build in the project folder. |
| Code | Standard fenced code | Shiki highlighting with a custom amber theme (built in, no dependency) |

Astro only bundles *images* referenced from Markdown. A small integration (`project-files.ts`) publishes the other files in each project folder (PDFs, videos, zips, web builds) to `/projects/<slug>/…` and serves them in dev. The remark plugin rewrites their links so they respect the base path.

### 3.4 Screen model and layers

The **window scrolls normally**, which keeps native scrolling, back/forward position restore, anchor links and keyboard scrolling working. Everything else is fixed around it. CSS variables `--screen-top / right / bottom / left` describe the visible screen area. They are 0 on mobile and in Clean mode, and equal the bezel thickness in Terminal mode. Every layer is positioned with them, so adding the bezel in Phase 4 doesn't change any layout code.

Back to front:
1. **Background stage**: fixed to the screen area. Default background plus two image layers for crossfading, then tint and overlay.
2. **Content**: scrolls, padded by the screen insets. The nav is `position: sticky` at the top of the screen area.
3. **CRT overlay**: fixed, `pointer-events: none`. Scanlines, grain, vignette, glass reflection, brightness dimming.
4. **Bezel**: fixed nine-slice frame. Its decorative parts are `pointer-events: none` and `aria-hidden`. Only the hardware controls are interactive.
5. **Dialogs**: settings panel, mobile menu, lightbox.

### 3.5 Behaviour (vanilla TS, about 10–15 KB total)
- `settings.ts`: one store for brightness, CRT intensity, mode and audio. Saved in localStorage, with a safe fallback when storage is blocked. It broadcasts changes so the hardware controls and the settings panel stay in sync. A tiny inline `<head>` script applies saved settings **before first paint**, so there's no flash of the wrong mode.
- `nav.ts`: disclosure dropdown (mouse, keyboard, Esc, click outside), mobile menu, highlighting of the current section.
- `timeline.ts`: See More, card reveal, spine illumination, active project detection.
- `backgrounds.ts`: crossfade and lazy loading.
- `hardware.ts`: knobs, dial and switches as small custom elements.
- `audio.ts`: Web Audio clicks, synthesised in code, so no audio files are needed.

---

## 4. Feature design notes

**Navigation.** Home → `/#top`, Projects → `/#timeline`, Contact → `/#contact`. These are real links, so they also work from project pages and without JS. Smooth scrolling turns off under reduced motion. The dropdown follows the accessible *disclosure* pattern rather than an ARIA menu. On mobile it becomes a full-height menu sheet with an expandable project list and a Display Settings entry.

**Timeline.** At build time projects are sorted newest first (ties broken by title), grouped by year and numbered. The markup is semantic: one `<section>` per year containing a list of cards. The whole card is clickable, and the "Open Entry" button is the real link. On desktop, staggered alternating cards use a two-column grid where each card spans two rows. The spine has a dim base line with a lit line that grows with scroll progress. Cards fade and slide in slightly. The active card gets a brighter border, an accent LED and an "ACCESSING" label. Cards beyond `initialVisible` (default **3**, so the four examples demonstrate See More) are hidden only when JS runs. Without JS all cards show and the button is hidden. If the dial selects a hidden project, the hidden entries are revealed automatically.

**Covers.** Covers are amber-duotoned at rest and change to full colour on hover or when active. Project pages show images in true colour, in line with "preserve original appearance". Covers can opt out of the tint.

**Dynamic backgrounds.** The site decides which card is active when it crosses the middle band of the viewport, using an IntersectionObserver. Each background is pre-generated at about 1920px and 1024px WebP. Only the active background and its neighbours load, so large images are never downloaded up front. Outside the timeline the site shows the procedural default (grid + grain), or your image if you provide one. Optional parallax on desktop only, disabled under reduced motion.

**Project pages** look like an opened archive file. A header strip reads "ACCESSING FILE /archive/2026/unsubscribe · ENTRY 004". The cover comes next, then a metadata panel (date, category, status, skills, links) and then free-form Markdown. No headings are enforced. The page also has **"← Return to timeline"** (which goes back to that project's card), previous/next entry links, and the project's own background.

**Contact.** A comms-directory list ("CHANNEL 01 · EMAIL …"). Only the platforms you configure appear. Icons are inline SVG, recorded in ASSETS.md.

**CRT effects** are driven by one `--crt` value (0–1):
- Scanlines: a static gradient, no animation.
- Grain: a static procedural SVG tile.
- Vignette, plus inner shadow and a glass highlight to suggest curvature.
- Text glow on headings and labels only. Body text stays crisp.
- Blinking cursors that **stop after about 5 seconds** (WCAG 2.2.2).
- No flicker by default.

**Clean mode** keeps the amber palette, fonts and backgrounds but removes the bezel and CRT layers.

---

## 5. Physical terminal bezel (procedural CSS + SVG)

- **Structure:** a reusable `<TerminalBezel>` built as a **nine-slice** CSS grid. Corners have a fixed size, so screws and chamfers keep their proportions. Edges stretch using repeating textures.
- **Thickness:** `--bezel-x: min(5vw, var(--bezel-max))` for the sides and `--bezel-y: min(5vh, var(--bezel-max))` for the top and bottom. The default `--bezel-max` is 64px and can be changed in `theme.css`. The right rail may go up to about 1.2× to fit the controls.
- **Metal:** base `#302B25`, layered gradients for light falloff and an SVG `feTurbulence` grain tile. **Scratches and wear are generated at build time** from a seeded random generator into a small repeating SVG tile, which gives realistic variety at no runtime cost. Edges catch highlights and recesses hold dark grime.
- **Details:**
  - SVG screws, each rotated slightly differently.
  - Vent grilles from repeating gradients with inset shadows.
  - Engraved ID plates with real text that you can configure ("P-07 FIELD TERMINAL / PERSONAL PORTFOLIO UNIT").
  - Hazard stripes and "UNIT ONLINE" / "v1.0" status plates.
- **Recessed screen:** rounded inner cutout, inset shadows and a thin lip highlight.
- **Responsive:** the full bezel shows from ≥1024px wide and ≥640px tall. Tablets get a thin plain frame without hardware. Phones get no bezel at all.
- **Between pages:** with native cross-document View Transitions, the bezel stays still while only the screen content changes. Browsers without support simply navigate normally.
- **Escalation path:** if the procedural metal doesn't look convincing at the Phase 4 review, I'll document the one asset that would help most, a **seamless 512×512 metal texture tile**, and leave a slot for it. I won't ask for any assets before then.

---

## 6. Hardware controls (Phase 5)

| Control | Implementation | Keyboard / ARIA |
|---|---|---|
| Brightness knob | Drag or arrow keys. Range clamped to **0.75–1.15** so text always stays above 4.5:1 contrast. Uses a dimming overlay plus token lightness. **Not** CSS `filter` on the page, which would break the sticky nav. | `role="slider"`, arrows / PgUp / PgDn / Home / End, `aria-valuetext` |
| CRT intensity knob | Drives `--crt` from 0 to 1 | same |
| Project dial | Detented rotary with one position per project. Turning it scrolls to the card, highlights it and swaps the background. Normal scrolling turns the dial back, and the dial ignores its own programmatic scroll so it doesn't jitter. Proposed: on project pages it steps through the article's sections. | `role="slider"`, `aria-valuetext="Entry 003: Dark Souls TTRPG"` |
| Display mode switch | Terminal / Clean | `role="switch"` + `aria-checked` |
| Audio switch | **Off by default.** Synthesised clicks start only after you switch it on. | `role="switch"` |
| Reset | Restores defaults | button |
| Indicators | Power, CRT, audio LEDs, plus a segmented **LED bar** for timeline progress (the concept's top-right bar) | decorative, `aria-hidden` |

Every control also exists in the **Display Settings panel**, which can be reached from the nav at every screen size. The bezel controls are a mirror of that panel and are never the only way to do something. They give visual feedback through a knob pointer, LED changes and a click animation.

---

## 7. Responsive matrix

| Viewport | Bezel | Controls | Timeline | Nav |
|---|---|---|---|---|
| Mobile < 768 (or short landscape) | none | settings sheet | single-sided, spine on the left, cards stacked | compact bar + menu sheet |
| Tablet 768–1023 | thin frame, no hardware | settings panel | single- or two-sided depending on container width (container queries) | full nav |
| Laptop 1024–1439 | full, ≈5% | right-rail knobs, switches, dial | two-sided | full |
| Desktop ≥ 1440 | full, capped at 64px | all | two-sided, content max-width ≈ 1240px | full |
| Ultrawide ≥ 2200 | capped | all | centred column; background fills the screen | full |

I'll use `dvh`/`svh` units for mobile browser bars and add guards against horizontal scrolling. Mobile is laid out separately rather than scaled down from desktop.

---

## 8. Missing requirements and decisions (with my defaults)

| # | Gap | My default if you don't say otherwise |
|---|---|---|
| 1 | **`featured`** is in the frontmatter but has no defined behaviour | A "★ FEATURED" tag and a stronger card style. Doesn't affect order or See More. |
| 2 | Name, identity, logo, bezel model label | Placeholders: "OPERATOR NAME", "P-07 FIELD TERMINAL", a text logo |
| 3 | GitLab host: gitlab.com or a university instance? Pages enabled? | Write CI that works on both (see §10) |
| 4 | Date precision and ranges | `date` for sorting, optional `displayDate` for display |
| 5 | Status vocabulary | Free text. Complete / In Development / Prototype / On Hold / Archived get coloured LEDs. |
| 6 | Initial visible project count | 3 (to demo See More). Raise it to about 6 once you have more projects. |
| 7 | Dial behaviour on project pages | Steps through the article's sections |
| 8 | Placeholder dates for the examples | Unsubscribe 2026-11-29 (from the brief), Dark Souls TTRPG 2026-05, Collaborate 2025-03, Cheating Card Game 2024-10. All marked `# PLACEHOLDER`. Status left empty unless the brief gives one. No invented outcomes. |
| 9 | CV / résumé download | Optional `cv` field in about.md, hidden if not set |
| 10 | Analytics, cookies, contact form | None, so no cookie banner is needed. Email uses a plain `mailto:` (spam risk noted in the README). |
| 11 | Language and date format | `en-GB` (the brief uses British spelling), e.g. "29 NOV 2026" |
| 12 | Browser support | Current Chrome, Edge, Firefox and Safari. Effects degrade gracefully. |
| 13 | SEO / social | Meta descriptions, a hand-built sitemap (no plugin), and an optional share image |
| 14 | What Clean mode keeps | Amber palette, fonts and backgrounds. Drops the bezel, scanlines, glow, grain and vignette. |

## 9. Technical limitations and mitigations

1. **True CRT curvature isn't practical.** Bending live HTML needs SVG displacement filters or WebGL, which blur text and hurt scrolling performance. Instead I'll suggest curvature with the vignette, rounded recessed corners, inner shadow and a glass highlight.
2. **Scrollbar position.** Because the window scrolls, the browser's scrollbar sits at the far right edge, outside the bezel. I'll theme it thin and amber so it reads as part of the casing. An inner scroll container would put it inside the screen, but it breaks keyboard scrolling, scroll restoration and mobile behaviour, so I don't recommend it.
3. **Muted amber `#99703C` fails WCAG AA for small text.** I measured about **4.4:1** on `#100D08` and less on `#21180E`, against a 4.5:1 requirement. I'll use it only for borders, decoration and large labels, and add a `--text-dim` token (≈ `#B58648`, ≈ 5.4–6:1 on both backgrounds) for small secondary text. Translucent panels stay opaque enough to keep this contrast over any background image.
4. **Obsidian defaults to wikilinks** (`![[image.png]]`), which Astro can't resolve. The vault config I'll ship switches Obsidian to standard relative Markdown links. As a safety net, the remark plugin will also convert wikilink *image embeds*.
5. **GitLab Pages can't send custom HTTP headers.** Threaded Godot 4 web exports need SharedArrayBuffer and won't run there; use a single-threaded export or an itch.io embed. Unity WebGL needs "Decompression Fallback" turned on, or compression turned off.
6. **Large binaries in Git.** Big videos and game builds bloat the repo. The README will recommend YouTube or itch.io for anything over about 20 MB.
7. **Automatic entry numbers shift** if you add a project dated earlier than existing ones. Pin a number with `entryId` if you need it to stay stable.
8. **View Transitions** aren't supported in every browser. Where they aren't, pages load normally.
9. **Testing coverage.** My browser pane is Chromium. I'll test layouts at every size there, but real iOS Safari, Firefox and NVDA checks will need a quick pass on your devices.
10. **⚠ The project is inside OneDrive.** `node_modules` (tens of thousands of files) and Astro's build folders sync badly. This causes `EPERM` errors during `npm install`, slow file watching and wasted sync. Git plus GitLab will be your backup once deployed anyway.

## 10. GitLab Pages

- `astro.config.mjs` reads GitLab's predefined `CI_PAGES_URL` during the CI build and sets `site` and `base` automatically. That covers both `https://user.gitlab.io/repo/` (base `/repo/`) and GitLab's default unique domains (base `/`). Locally, base is `/`, and you can override it with an env var.
- `.gitlab-ci.yml` uses a Node image and runs `npm ci` and `npm run build`. It then publishes `dist` by moving it to `public/`, which works on **every GitLab version** without the newer `pages.publish` keyword. It runs only on the default branch and caches npm.
- `trailingSlash: 'always'`, directory-style output, and a themed `404.html` (GitLab serves it automatically).
- All internal links go through `url.ts`, so nothing hard-codes `/`. Phase 6 checks this by building with a fake base of `/portfolio-test/` and crawling `dist` for broken links with a small script (no dependency).

---

## 11. Phases

Each phase ends with the site building and working. Responsive behaviour is built into every phase rather than left to the end.

**Phase 0: Setup and spike** (about 1 short step)
- Agree the project location (see §9.10), run `git init`, scaffold a minimal Astro project and set up the in-app preview.
- Spike the three risky pieces before building on them:
  1. glob loader + folder-per-project + `image()` relative paths
  2. my remark plugin running before Astro's image pass (needed for `![](clip.mp4)`)
  3. publishing non-image project files
- Generate labelled placeholder images.

**Phase 1: Foundation**
- Content schemas, the 4 example projects, about and contact content, `lib/projects.ts`.
- BaseLayout, the nav with an auto-populated dropdown and mobile menu, and the homepage sections in order.
- Semantic timeline markup with year groups and See More.
- Project route and layout with prose styles, the Markdown extras plugin and the file integration.
- 404 page and the `_template` project.

*Acceptance:* copy `_template` to a new folder and it appears in the timeline, the dropdown and its own page under the right year. Setting `draft: true` removes it everywhere.

**Phase 2: Terminal aesthetic**
- `theme.css` tokens and self-hosted fonts: VT323 for large display headings only, Share Tech Mono for nav, labels and dates, IBM Plex Mono for body text.
- The Panel component (tab headers, corner ticks, hazard stripes), typography and prose (tables, code, quotes).
- CRT overlay and cursors, focus styles, two- and one-sided timeline layouts with connectors.
- Settings store and Display Settings panel (brightness, CRT, mode, audio, reset) with persistence and pre-paint apply. Clean mode.

*🔎 Checkpoint:* screenshots at mobile, tablet, laptop and desktop for your review.

**Phase 3: Dynamic backgrounds and animation**
- Background stage, active-project detection, crossfade, lazy loading, tint and overlay, optional parallax.
- Spine illumination, card reveal, active highlight, hover effects, nav section highlighting.
- Reduced-motion paths for all of it.

**Phase 4: Physical bezel**
- Nine-slice `TerminalBezel`, procedural metal, wear and scratches, screws, vents, plates and LEDs.
- Recessed screen, responsive thickness, a simplified tablet frame, persistence across page transitions.

*🔎 Checkpoint:* screenshots, then decide whether a texture asset is worth adding.

**Phase 5: Interactive hardware**
- Knob, Dial, ToggleSwitch, PushButton, IndicatorLight and LedBar components wired to the settings store and the timeline.
- Web Audio clicks, full keyboard and ARIA support.

**Phase 6: Testing and documentation**
- Viewport sweep: 375×812, 768×1024, 1366×768, 1920×1080, 2560×1080.
- Keyboard-only pass, accessibility-tree review, reduced motion, contrast checks, no-JS check, `astro check`, base-path build with link crawl.
- `.gitlab-ci.yml`, a beginner README covering every item in brief §20, ASSETS.md, and a polished template with a sample of every Markdown feature.

**Phase 7: Optional extras** (only after you've approved 1–6)
- A skippable boot sequence: first visit per session only, never blocks content, off under reduced motion.
- An "Accessing archive" page transition, system readouts, an animated background grid, and a hidden command-prompt Easter egg.

---

## 12. Assets

**I'll create (no request needed):** the procedural bezel, metal, screws, vents and hardware (CSS/SVG); the procedural default background and grain; UI icons (hand-written SVG); labelled placeholder covers and backgrounds for all 4 projects; synthesised interface sounds; a favicon.

**You'll eventually provide** (placeholders until then):

| Asset | Where | Format | Recommended size |
|---|---|---|---|
| Project cover | `projects/<slug>/cover.webp` | WebP / JPG / PNG | 1600×900 (16:9), subject centred |
| Project background | `projects/<slug>/background.webp` | WebP / JPG | 2560×1440, ≤ 1 MB (Astro makes smaller copies) |
| Portrait / artwork (optional) | `about/portrait.webp` | WebP / JPG | 800×800 |
| Default background (optional) | `src/assets/backgrounds/default.webp` | WebP / JPG | 2560×1440 |
| Logo (optional) | `src/assets/icons/logo.svg` | SVG | single colour |
| Share image (optional) | `src/assets/og.png` | PNG | 1200×630 |
| CV (optional) | `about/cv.pdf` | PDF | — |
| Metal texture (only if Phase 4 needs it) | `src/assets/textures/metal.webp` | WebP, seamless | 512×512 |
| Custom sounds (optional) | `src/assets/audio/` | OGG + MP3 | < 50 KB each |

Brand icons for GitLab, GitHub and itch.io ~~come from Simple Icons (CC0) where available~~ are simplified glyphs drawn for the project (no download needed); ASSETS.md points to Simple Icons for anyone who wants the official marks. Licences for every asset are recorded in ASSETS.md.

## 13. Dependencies and downloads (approving this plan authorises these)

- **npm:** `astro` and its own dependencies (Vite, sharp and so on; roughly 150–250 MB in `node_modules`). Optional dev-only: `@astrojs/check` + `typescript` for `npm run check`. **No** UI frameworks, animation libraries or icon packs.
- **Fonts:** VT323, Share Tech Mono and IBM Plex Mono (regular/italic/bold) as WOFF2 files plus their OFL licences, from Google Fonts / Fontsource. Roughly 200–300 KB.
- Nothing else is downloaded. No external requests happen at runtime (fonts are self-hosted, video embeds are click-to-load).
