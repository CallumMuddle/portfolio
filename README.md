# Portfolio Terminal

An amber CRT-terminal portfolio built with [Astro](https://astro.build). Projects are plain Markdown folders you can edit in VS Code or Obsidian. The finished site is a set of static files that GitLab Pages hosts for free.

You don't need to know how the code works to use it. Almost everything you'll want to change lives in four places:

| To change… | Edit |
| --- | --- |
| Your projects | `src/content/projects/` (one folder per project) |
| About Me and Contact text | `src/content/about/index.md`, `src/content/contact/index.md` |
| Site name, casing labels, visible project count, display defaults, effects on/off | `src/config/site.config.ts` |
| Colours, fonts, sizes, casing thickness, effect strength, animation speed | `src/styles/theme.css` |

## Contents

1. [Install what you need](#1-install-what-you-need)
2. [Open the project in VS Code](#2-open-the-project-in-vs-code)
3. [Run the website on your computer](#3-run-the-website-on-your-computer)
4. [Preview your changes](#4-preview-your-changes)
5. [Edit the About Me section](#5-edit-the-about-me-section)
6. [Change your contact information](#6-change-your-contact-information)
7. [Add a project](#7-add-a-project)
8. [Edit an existing project](#8-edit-an-existing-project)
9. [Hide or remove a project](#9-hide-or-remove-a-project)
10. [Add images and backgrounds](#10-add-images-and-backgrounds)
11. [Writing project pages](#11-writing-project-pages) (including [image galleries](#image-galleries) and [videos](#embed-videos))
12. [Customise colours and fonts](#12-customise-colours-and-fonts)
13. [Modify or replace the terminal casing](#13-modify-or-replace-the-terminal-casing)
14. [Configure the hardware controls](#14-configure-the-hardware-controls)
15. [Turn optional effects off](#15-turn-optional-effects-off)
16. [Build the website](#16-build-the-website)
17. [Deploy with GitLab Pages](#17-deploy-with-gitlab-pages)
18. [Using Obsidian](#18-using-obsidian)
19. [Commands](#19-commands)
20. [Troubleshooting](#20-troubleshooting)
21. [How it's organised](#21-how-its-organised)

---

## 1. Install what you need

You need three free programs. Install each with its default options.

1. **Node.js** runs the website on your computer. Download the **LTS** version from [nodejs.org](https://nodejs.org) (version 22.23 or newer).
2. **Visual Studio Code** is the editor. Download it from [code.visualstudio.com](https://code.visualstudio.com).
3. **Git** keeps the history of your changes and sends them to GitLab. Download it from [git-scm.com](https://git-scm.com).

Optional: **Obsidian** ([obsidian.md](https://obsidian.md)) if you'd like a friendlier writing app for your project pages (see [section 18](#18-using-obsidian)).

To check Node.js installed correctly, open a terminal (on Windows: PowerShell) and run:

```powershell
node --version
```

It should print a version number such as `v24.11.0`.

### Install the website's dependencies

Do this once after downloading the project, and again whenever `package.json` changes. In a terminal inside the project folder (see the next section), run:

```powershell
npm install
```

This downloads Astro and the tools it uses into a `node_modules` folder (a few hundred MB). Never edit or commit that folder; `npm install` can always recreate it.

> **Keep the project out of OneDrive, Dropbox or iCloud folders.** Syncing `node_modules` causes slow, failing installs. A folder like `C:\Users\you\Projects\portfolio` is ideal. Git and GitLab are your backup.

---

## 2. Open the project in VS Code

1. Open VS Code.
2. Choose **File → Open Folder…** and select the project folder (the one containing `package.json`).
3. If VS Code asks whether you trust the authors, choose **Yes**.
4. VS Code may suggest installing the **Astro** extension. Accept it: it adds colouring and error checking for `.astro` files.
5. Open a terminal inside VS Code with **Terminal → New Terminal** (or <kbd>Ctrl</kbd>+<kbd>`</kbd>). Commands in this guide are typed there.

---

## 3. Run the website on your computer

In the VS Code terminal:

```powershell
npm run dev
```

After a few seconds it prints an address. Open <http://localhost:4321> in your browser to see the site.

Leave the terminal running while you work. To stop it, click in the terminal and press <kbd>Ctrl</kbd>+<kbd>C</kbd>.

---

## 4. Preview your changes

While `npm run dev` is running, **every time you save a file the browser updates by itself**. Edit, save, look.

- **Drafts** (projects with `draft: true`) are shown while previewing, marked *Draft*, so you can check them before publishing. They're never included in the real website.
- **Phones and tablets:** in Chrome or Edge press <kbd>F12</kbd>, then <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>M</kbd> to switch between device sizes. To try it on your actual phone, run `npm run dev -- --host` and open the second address it prints on a phone connected to the same Wi-Fi.
- **The exact finished site:** `npm run build` followed by `npm run preview` shows the built version at <http://localhost:4321> (see [section 16](#16-build-the-website)).
- If the page shows an error box, read its first line: it names the file and the problem. Fix it, save, and the error disappears. See [Troubleshooting](#20-troubleshooting) for common ones.

---

## 5. Edit the About Me section

Open `src/content/about/index.md`. The block between the two `---` lines holds the details; the text underneath is your introduction.

```yaml
---
name: OPERATOR NAME          # big heading
handle: operator             # shown in the readout box
role: Creative computing student
location:                    # optional, e.g. Manchester, UK
status: Online               # optional, shown in the readout box
interests:                   # one per line, each starting with "- "
  - Game development
  - Game design
expertise:
  - Programming
portrait: ./portrait.webp    # picture beside the introduction
portraitAlt: Describe the picture for people who can't see it.
cv: ./cv.pdf                 # optional: put your CV in this folder to show a download button
cvLabel: Download CV
---

Two or three sentences about who you are and what you make.
You can use **bold**, *italics* and [links](https://example.com).
```

- Leave a line empty after the colon (like `location:`) to hide it.
- To change the portrait, replace `portrait.webp` with your own image (square, about 800×800) or change the file name after `portrait:`.
- The site's name in the nav bar and browser tab comes from `name` in `src/config/site.config.ts`, so change it there too.
- The **Operator record** panel under the portrait (wider screens only; hidden on phones) shows `handle`, `location` and `status`, then archive stats counted from your projects every time the site builds, so there's nothing to update: number of entries, the year of your oldest, the month of your newest, how many projects have a download, how many have the status `Live` or are still in development, and a bar of projects by field (every category with "game" in it counts as Games). The rules are in `src/lib/stats.ts`. Rows with nothing to count are hidden.
- **Decoding text:** headings, labels and short readout values across the site flicker through random characters and settle the first time they scroll into view. Add `data-decode` to any short piece of text in a page or component to give it the same effect, or edit the list at the top of `src/scripts/decode.ts`. It's off for visitors who prefer reduced motion and in the Clean display mode.

---

## 6. Change your contact information

Open `src/content/contact/index.md`:

```yaml
---
heading: Get in touch
email: your.name@example.com
gitlab: https://gitlab.com/your-username
github: https://github.com/your-username
linkedin: https://www.linkedin.com/in/your-username
itch: https://your-username.itch.io
other:
  - label: Portfolio PDF
    url: https://example.com/portfolio.pdf
  - label: Bluesky
    url: https://bsky.app/profile/you
---

A sentence or two inviting people to get in touch.
```

- **Any channel left empty is hidden automatically**, including its button. For example `github:` with nothing after it removes GitHub.
- `other` is for any extra links. Remove the example entries or write `other: []` if you have none.
- The "Email me" button appears only when `email` is filled in. Your address is visible to anyone (and to spam robots); a separate address for your portfolio is a good idea.

---

## 7. Add a project

1. In VS Code's file list, open `src/content/_template/`.
2. Copy the `project` folder (right-click → **Copy**) and paste it into `src/content/projects/`.
3. Rename the pasted folder. **The folder name becomes the web address**: `projects/my-game/` is published at `/projects/my-game/`. Use lowercase letters, numbers and hyphens only.
4. Open `index.md` inside it and fill in the details at the top (see the table below).
5. Replace `cover.webp` and `background.webp` with your images (see [section 10](#10-add-images-and-backgrounds)) and delete the sample images you don't need.
6. Write the page below the second `---`. The template shows every feature; delete what you don't use.
7. When it's ready, change `draft: true` to `draft: false`.

The project then appears automatically in the timeline (under its year, numbered in date order), in the Projects dropdown, on the casing's ENTRY dial, and on its own page. Nothing else needs editing.

### Project details

Only `title`, `date`, `category` and `description` are required. Anything left empty is simply not shown.

| Property | Example | What it does |
| --- | --- | --- |
| `title` | `Unsubscribe` | Project name |
| `date` | `2026-11-29` | Year-month-day. Sets the order and the year group on the timeline |
| `displayDate` | `2024 – 2025` | Text shown instead of the date |
| `category` | `Game Development` | Short label on the card |
| `description` | `A game about…` | One or two sentences for the card and for search engines |
| `status` | `In Development` | Shown with a status light. *Complete*, *In Development*, *Prototype*, *On Hold* and *Archived* get matching light colours; any other text works too |
| `cover` | `./cover.webp` | Image on the card and at the top of the page |
| `coverAlt` | `Title screen showing…` | Describes the cover for screen readers |
| `coverPosition` | `center top` | Which part of the cover to keep when it's cropped |
| `coverTint` | `amber` or `none` | `amber`: tinted in the screen colour on the timeline until hovered. `none`: always full colour |
| `background` | `./background.webp` | Full-screen background while the project is in view |
| `backgroundPosition` | `center` | Which part of the background to keep in view |
| `backgroundOverlay` | `0.72` | 0–1: how much to darken the background (higher = darker, easier to read over) |
| `backgroundTint` | `amber`, `mono` or `none` | Colour treatment of the background. `amber` tints it in the screen colour, `mono` makes it grey, `none` keeps its original colours |
| `accent` | `"#FFB347"` | Small highlight colour (stripes, timeline marker). It stays the same whichever screen colour is chosen; leave it empty to follow the screen colour. **Must be in quotes** |
| `skills` | list | Tools and skills, one per line starting with `- ` |
| `links` | list | External links shown beside the page, each with `label:` and `url:` |
| `featured` | `true` | Adds a ★ Featured tag to the card |
| `draft` | `true` | Hides the project from the published site |
| `entryId` | `7` | Fixes the entry number. Normally numbers are automatic (oldest = 001) |

---

## 8. Edit an existing project

Open `src/content/projects/<project-name>/index.md`, change the details or the text, and save. With `npm run dev` running you'll see the change immediately.

- **Change the date** to move it on the timeline. Entry numbers update automatically.
- **Rename the folder** to change the project's web address. Old links to the previous address will stop working.
- **Replace images** by saving new files with the same names, or by changing the file names in the details.

---

## 9. Hide or remove a project

- **Hide it** (keep it for later): set `draft: true`. It disappears from the published site, the timeline, the dropdown and the dial, but you can still preview it with `npm run dev`.
- **Remove it** permanently: delete its folder from `src/content/projects/`.
- **Show fewer projects at first:** the timeline shows the newest few and a "See more entries" button for the rest. Change how many in `src/config/site.config.ts`:

  ```ts
  timeline: {
    initialVisible: 3, // raise this as you add projects, e.g. 6
  ```

---

## 10. Add images and backgrounds

Put images **in the project's own folder**, next to its `index.md`, and refer to them with `./` and the file name. The site automatically makes smaller, faster copies for phones, so use good-quality originals.

| Image | Where | Recommended |
| --- | --- | --- |
| Project cover | `projects/<name>/cover.webp` | 1600×900 (16:9), main subject near the centre |
| Project background | `projects/<name>/background.webp` | 2560×1440, under about 1 MB |
| Images inside a page | `projects/<name>/` | Up to 2000px wide |
| Portrait | `about/portrait.webp` | 800×800 |
| Site-wide default background (optional) | `src/assets/backgrounds/default.webp` | 2560×1440 |

- **Formats:** WebP is smallest. JPG and PNG work too. Change the file name in the details if you use a different format (`cover: ./cover.jpg`).
- **Backgrounds** fill the screen behind the timeline and the project's page. On the homepage the background **cross-fades to each project's artwork as its card reaches the middle of the screen**, and only the backgrounds near what's on screen are downloaded. Projects without a background use the default.
- **Make backgrounds readable** with `backgroundOverlay` (darker) and `backgroundTint` (`amber` blends it into the terminal colours; `none` keeps the original look).
- **Default background:** with no file in `src/assets/backgrounds/`, the site draws an amber grid. Add `default.webp` (or `.jpg`/`.png`) there to use your own.
- **Your logo:** put a single-colour SVG at `src/assets/icons/logo.svg` and it replaces the terminal mark in the nav bar. Draw it with `fill="currentColor"` or `stroke="currentColor"` to make it amber.
- **Link previews** (the picture shown when your link is shared in chat apps and social media): add `src/assets/og.png` (or `.jpg`/`.webp`), 1200×630.
- **Site icon** (browser tabs, search results, phone home screens): replace `public/favicon.svg` (a square design works best), then run `npm run favicons` to remake `favicon.ico`, `icon-192.png`, `icon-512.png` and `apple-touch-icon.png` from it.

[ASSETS.md](ASSETS.md) lists every placeholder that needs replacing, with sizes and formats.

---

## 11. Writing project pages

Everything below the details block is the page itself, written in Markdown. **No particular headings are required**: write whatever suits the project. The template (`src/content/_template/project/index.md`) shows every feature below.

### Text

| You type | You get |
| --- | --- |
| `## Heading` | A section heading. Each `##` heading is also a stop on the casing's SECTION dial |
| `### Smaller heading` | A sub-heading |
| `**bold**`, `*italic*`, `` `code` `` | **bold**, *italic*, `code` |
| `[text](https://example.com)` | A link |
| `- item` | A bullet list |
| `1. item` | A numbered list |
| `> quote` | A quote box |
| `---` on its own line | A divider |

Tables and code blocks with syntax highlighting (put the language name after the three backticks, e.g. ```` ```csharp ````) work too.

### Link to another project

Link to the other project's `index.md`, the way Obsidian does. It becomes a link to that project's page:

```markdown
[Read about Unsubscribe](../unsubscribe/index.md)
```

### Images

```markdown
![Describe the image](./screenshot.webp)
```

The text in the square brackets is read aloud by screen readers, so describe what matters in the image.

### Image galleries

Put **two or more images on consecutive lines, with no blank line between them**. They become a grid with captions (from the square brackets), and visitors can click any image to see it full size:

```markdown
![Main menu](./menu.webp)
![Level one](./level-1.webp)
![Boss fight](./boss.webp)
```

Obsidian's own image format, `![[screenshot.webp|Caption]]`, works too.

### Embed videos

**A video file** in the project folder, written like an image, becomes a video player (`.mp4` or `.webm` work everywhere):

```markdown
![Gameplay capture](./gameplay.mp4)
```

To show a still image before the video plays (useful when the first frame is black), put an image with the same name plus `.poster` beside it, such as `gameplay.poster.jpg`. It's picked up automatically.

**A YouTube or Vimeo address on a line of its own** becomes a player:

```markdown
https://www.youtube.com/watch?v=VIDEO_ID
```

YouTube and Vimeo players only load when the visitor clicks *Load video*, so nothing is fetched from those sites (and no tracking happens) until then. YouTube uses its privacy-enhanced mode.

**Audio** works the same way as video files: `![Main theme](./theme.mp3)`.

Keep video files small (GitLab Pages limits a whole site to about 1 GB, and large files are slow to load). For long videos, YouTube or Vimeo is better.

### Downloads

A link to a file in the project folder, **on a line of its own**, becomes a download button showing the file type and size:

```markdown
[Download the rules (PDF)](./rules.pdf)
```

Any file type works: PDF, ZIP, game builds and so on. Files in the project folder are published with the site automatically.

### Link buttons

A link to a website, **on a line of its own**, becomes a button in the same style, showing the site's name (for example `garden-festival.co.uk`, `GitLab` or `GitLab Pages`). Put several on consecutive lines to stack them as one block of equal-width buttons:

```markdown
[Visit the live site](https://www.garden-festival.co.uk/)
[View the code](https://gitlab.com/you/project "Source on GitLab")
```

Text in quotes after the address replaces the site's name on the button. Download links can share the same row. A bare address with no label is left as a normal link, so YouTube and Vimeo addresses still become players.

### Playable builds and embeds

Put a web export of a game (Unity WebGL, Godot web, Twine, p5.js…) in a sub-folder of the project, then add an embed block pointing at its `index.html`:

````markdown
```embed
src: ./web-build/index.html
title: Play the prototype
aspect: 16/9
```
````

It shows a *Run program* button and only loads when clicked, with a full-screen button and an *Open in new tab* link. An itch.io embed address works as the `src` too. The Cheating Card Game example page has a working one.

- **Unity WebGL:** in Player Settings → Publishing Settings, turn on **Decompression Fallback** (or set Compression Format to *Disabled*), because GitLab Pages can't send the headers compressed Unity builds need.
- **Godot 4:** export with **Thread Support turned off**. Threaded exports need special server headers GitLab Pages can't send. Alternatively upload the game to itch.io and embed that.

---

## 12. Customise colours and fonts

Everything visual is controlled from `src/styles/theme.css`. Each line has a comment saying what it does.

### Colours

The screen comes in five colour schemes: **Amber** (the default), **Yellow**, **Green**, **Blue** and **White**. Visitors choose one under *Display colour* in the Display panel, or by pressing the **COLOUR** button on the casing, and their choice is remembered.

Each scheme is a short block near the top of `theme.css`:

```css
[data-colour='green'] {
  --c-bg: #06100a;            /* main background */
  --c-bg-2: #0c1f14;          /* secondary background */
  --c-primary: #4dff88;       /* main interface colour */
  --c-primary-hi: #a8ffc4;    /* bright highlights */
  --c-primary-muted: #3a8c56; /* borders and decoration only */
  --c-text: #7cffa4;          /* body text */
  --c-text-dim: #4fae70;      /* small secondary text */
  --c-ink: #04120a;           /* dark text on bright buttons */
  --tint-cover: …;            /* how tinted covers are recoloured */
  --tint-background: …;       /* how tinted backgrounds are recoloured */
}
```

Everything else (lines, glows, the casing's lamps and LEDs, code colours) follows automatically.

- **Change a scheme:** edit its values and save.
- **Change the default, or which schemes are offered and in what order:** edit `colour` and `colours` under `display` in `src/config/site.config.ts`. To offer only amber, write `colours: ['amber']`.
- **Add a scheme:** copy a block in `theme.css`, give it a new name (e.g. `[data-colour='red']`), and add `'red'` to `colours`. It appears in the Display panel and in the COLOUR button's cycle.
- **Keep text readable:** [WebAIM's contrast checker](https://webaim.org/resources/contrastchecker/) should report at least 4.5:1 for `--c-text` and `--c-text-dim` against `--c-bg-2`, and for `--c-ink` against `--c-primary`. (`--c-primary-muted` is dimmer than that, which is why it's only used for decoration.)

The casing's metal (`--c-metal` and the `--metal-…` values) stays the same in every scheme.

### Fonts

Three fonts are included (all free under the SIL Open Font Licence):

- **VT323**: big headings (`--font-display`)
- **Share Tech Mono**: navigation, labels and dates (`--font-ui`)
- **IBM Plex Mono**: paragraphs (`--font-body`)

To use a different font:

1. Download it as `.woff2` files (for example from [Fontsource](https://fontsource.org), choosing *latin* and the weights you need) into `src/assets/fonts/`.
2. Copy one of the `@font-face { … }` blocks at the top of `theme.css` and change the name and file.
3. Put the new name first in `--font-display`, `--font-ui` or `--font-body`.
4. Keep the font's licence file with the others in `public/licences/fonts/`.

### Sizes and spacing

Also in `theme.css`: the text sizes (`--step-…`), the widest the content gets (`--content-max`), corner cut size (`--cut`) and the animation speed (`--speed`: `2` makes every animation twice as slow, `0.5` twice as fast).

---

## 13. Modify or replace the terminal casing

The physical casing (bezel) appears on laptops and desktops (from 1024×640). Tablets get a thin plain frame, and phones and Clean mode get none. It's built entirely from CSS and SVG, with no images, so it stays sharp at any size.

**Thickness and look**, at the top of `src/styles/theme.css`:

```css
--bezel-max: 64px;            /* thickest the casing gets on large screens */
--bezel-share: 5;             /* % of each screen edge it uses, up to the max */
--bezel-controls-scale: 1.2;  /* the right-hand rail (controls) can be this much thicker */
--bezel-thin: 10px;           /* tablet frame thickness */
--screen-radius: 10px;        /* rounded corners of the recessed screen */
--metal-light: #3d362d;       /* casing metal, lit side */
--metal-dark: #221e19;        /* casing metal, shaded side */
--metal-engrave: #b09a76;     /* text engraved on the plates */
```

**Labels** on the casing ("P-07 FIELD TERMINAL", "UNIT ONLINE", "v1.0") are under `unit` in `src/config/site.config.ts`.

**Rearranging parts:** `src/components/bezel/TerminalBezel.astro` lists every part rail by rail (screws, plates, vents, lamps, knobs and switches). Move, copy or delete lines to change the layout. Each part is a small component in `src/components/bezel/` or `src/components/hardware/`, and the styles are in `src/styles/bezel.css` and `src/styles/hardware.css`.

**Scratches and wear** come from `src/assets/textures/metal-wear.svg`, generated by `npm run casing-texture`. For a different pattern, change `SEED` in `scripts/make-casing-texture.mjs` and run the command again. To use a photographed metal texture instead, save a seamless tile (about 512×512) in `src/assets/textures/` and point `--wear` at it in `src/styles/bezel.css`.

**Removing the casing:** to make Clean mode the default, set `mode: 'clean'` under `display` in `site.config.ts` (visitors can still switch to Terminal mode). To remove it completely, delete the `<TerminalBezel …>` lines from `src/layouts/BaseLayout.astro`.

---

## 14. Configure the hardware controls

The casing has working controls. Each one mirrors a setting in the **Display** panel (the button in the nav bar), so there's always an ordinary way to do the same thing, on every screen size.

| Control | Where | What it does |
| --- | --- | --- |
| **BRIGHT** knob | right rail | Screen brightness |
| **CRT** knob + light | right rail | Strength of the scanlines, glow, grain and vignette (0 = off) |
| **ENTRY** dial + read-out | right rail | One click per project: turning it scrolls to that project, highlights it and switches the background. Scrolling the page turns the dial to match. On project pages it becomes **SECTION** and steps through the page's `##` headings |
| **MODE** switch | left rail | Terminal mode (lever up) or Clean mode (no casing, no CRT effects) |
| **SOUND** switch + light | left rail | Interface sounds on or off |
| **COLOUR** button | left rail | Steps through the screen colours (Amber → Yellow → Green → Blue → White). Its light shows the current colour |
| **RESET** button | bottom rail | Restores the default display settings |
| LED meter | top rail | How far through the timeline you are (or down the page) |

Visitors can drag knobs up/right with the mouse, or focus them with <kbd>Tab</kbd> and use the arrow keys, <kbd>Page Up</kbd>/<kbd>Page Down</kbd>, <kbd>Home</kbd> and <kbd>End</kbd>. Settings are remembered between visits.

**Defaults and ranges** are in `src/config/site.config.ts`:

```ts
display: {
  mode: 'terminal',            // or 'clean'
  brightness: 1,               // 1 = normal
  brightnessRange: [0.8, 1.15],// the knob's lowest and highest setting
  crt: 0.6,                    // starting CRT strength, 0 to 1
  audio: false,                // sounds always start off
  colour: 'amber',             // starting screen colour
  colours: ['amber', 'yellow', 'green', 'blue', 'white'], // offered, in COLOUR-button order
},
```

**Sounds** are generated by the browser (there are no sound files) and only play after a visitor switches SOUND on. As well as the controls' clicks, moving the mouse onto a project card on the timeline plays a soft tick. It doesn't play on touch screens, or when cards scroll underneath a mouse that isn't moving. Browsers don't allow a page to make any sound until the visitor has clicked or pressed a key on it, so the tick starts after their first click on each page.

Change the overall volume with `VOLUME` at the top of `src/scripts/audio.ts`, and the card tick on its own with `HOVER_LEVEL` (`0` turns it off). To use your own sounds, add short files named `tick`, `detent`, `switch`, `press` and/or `hover` (`.ogg`, `.mp3` or `.wav`, under 50 KB) to `src/assets/audio/`. Any you add replace the generated ones.

**Moving or removing controls:** see `TerminalBezel.astro` ([section 13](#13-modify-or-replace-the-terminal-casing)). How far each key press turns a knob is set in `src/scripts/hardware.ts` (`step: 5`, `pageStep: 10`).

---

## 15. Turn optional effects off

| Effect | How to turn it off |
| --- | --- |
| Scanlines, glow, grain, vignette | Set `crt: 0` under `display` in `site.config.ts` (visitors can still turn them up). To weaken one effect, lower `--scanline-strength`, `--grain-strength`, `--vignette-strength` or `--glow-strength` in `theme.css` |
| The whole terminal look by default | `mode: 'clean'` under `display` in `site.config.ts` |
| Background drifting as you scroll (parallax) | `parallax: false` under `features` in `site.config.ts` |
| Cards sliding in on the timeline | `cardReveal: false` under `features` |
| Cross-fade between pages | `pageTransitions: false` under `features` |
| All animation slower or faster | `--speed` in `theme.css` |

Visitors who have asked their device to **reduce motion** automatically get no card animation, no parallax, no smooth scrolling and no blinking cursors. Visitors who ask for **more contrast** get the CRT effects switched off.

---

## 16. Build the website

```powershell
npm run build
```

This creates the finished website in the `dist/` folder: plain HTML, CSS, JavaScript and images that any web host can serve. You normally don't need to run it yourself, because GitLab does it for you when you publish. It's useful to check that everything works first:

```powershell
npm run build
npm run check-links
npm run preview
```

- `check-links` confirms every link and image inside the built site points at something that exists.
- `preview` serves the built site at <http://localhost:4321> so you can click through the real thing.
- `npm run check` looks for mistakes in the code and in your project details. It's handy if something won't build.

---

## 17. Deploy with GitLab Pages

The project includes `.gitlab-ci.yml`, a ready-made GitLab "pipeline". Every time you push changes to the `main` branch, GitLab builds the site, checks every link and publishes it. Other branches are built and checked but not published.

Using GitHub instead? See [Deploy with GitHub Pages](#deploy-with-github-pages) at the end of this section.

### First time

1. **Create a GitLab account** at [gitlab.com](https://gitlab.com) (or use your university's GitLab).
2. **Create a new project:** *New project → Create blank project*. Give it a name (e.g. `portfolio`), choose its visibility, and **untick** "Initialize repository with a README".
3. **Send your files to it.** In the VS Code terminal, inside the project folder (replace the address with the one GitLab shows on your new project's page, under *Clone → Clone with HTTPS*):

   ```powershell
   git add .
   git commit -m "First version of my portfolio"
   git remote add origin https://gitlab.com/your-username/portfolio.git
   git push -u origin main
   ```

   Git may ask you to sign in to GitLab the first time.
4. **Watch it build:** in GitLab open *Build → Pipelines*. A pipeline with a `pages` job runs for a minute or two. A green tick means it worked. (On gitlab.com you may be asked to verify your account before pipelines can run.)
5. **Find your address:** open *Deploy → Pages*. The site's address is shown there, e.g. `https://portfolio-a1b2c3.gitlab.io`.
6. **If your project is private**, choose who can see the site under *Settings → General → Visibility → Pages* (set it to *Everyone* for a public portfolio).

### Every time after that

Save your changes, then:

```powershell
git add .
git commit -m "Add my new game"
git push
```

The live site updates a couple of minutes later. In VS Code you can also use the *Source Control* panel instead of typing these commands.

### About the base path

Depending on your GitLab settings, the site is served either from its own address (`https://portfolio-a1b2c3.gitlab.io/`) or from a sub-folder (`https://your-username.gitlab.io/portfolio/`). Every link and image has to include that sub-folder. **This is handled automatically**: the build reads the address GitLab provides (`CI_PAGES_URL`) and adjusts every link to match. You don't need to set anything.

The *Use unique domain* option under *Deploy → Pages* switches between the two styles. If you change it, run the pipeline again (*Build → Pipelines → Run pipeline*) so the links are rebuilt for the new address.

### Custom domain

To use your own domain (e.g. `www.yourname.com`), add it under *Deploy → Pages → New Domain* and follow GitLab's instructions for your domain's DNS. Then tell the build the address in *Settings → CI/CD → Variables*:

| Key | Value |
| --- | --- |
| `SITE_URL` | `https://www.yourname.com` |
| `BASE_PATH` | `/` |

Run the pipeline again afterwards.

### University or self-hosted GitLab

The same file works on any GitLab version. Your administrator needs to have **Pages** and **CI/CD runners** switched on. If no pipeline starts, ask them, or check *Settings → CI/CD → Runners*.

### If the pipeline fails

Open the failed job in *Build → Pipelines* and scroll to the red text near the bottom. Usually it names a file and a problem (for example a missing image or a mistake in a project's details). Fix it on your computer, check with `npm run build`, then push again. The live site stays as it was until a pipeline succeeds.

### Deploy with GitHub Pages

The project also includes `.github/workflows/pages.yml`, which does the same job on GitHub. Every push to `main` builds the site, checks every link and publishes it. Other branches and pull requests are built and checked but not published. GitLab and GitHub each ignore the other's file, so you can use either or both.

1. **Create an empty repository** on [github.com/new](https://github.com/new). Give it a name (e.g. `portfolio`) and leave *Add a README*, *.gitignore* and *licence* unticked.
2. **Send your files to it**, as in step 3 above but with the GitHub address, e.g. `https://github.com/your-username/portfolio.git`. The first push opens a "Connect to GitHub" window: choose *Sign in with your browser*.
3. **Switch Pages on:** in the repository open *Settings → Pages → Build and deployment* and set **Source** to **GitHub Actions**.
4. **Run it:** push again, or open *Actions → GitHub Pages → Run workflow*. A green tick means it worked. The address is shown on the finished run and under *Settings → Pages*, e.g. `https://your-username.github.io/portfolio/`.

Good to know:

- **Public or private:** free GitHub accounts can only publish Pages from a **public** repository. Private needs GitHub Pro, which students can get free through the GitHub Student Developer Pack.
- **The base path is automatic.** The workflow reads the address from your Pages settings, so `/portfolio/` (or `/` for a repository named `your-username.github.io`, or a custom domain added under *Settings → Pages*) is picked up on the next run.
- **If the first run fails with "Get Pages site failed"**, Pages isn't switched on yet (step 3). Do that, then open the run and choose *Re-run all jobs*. For other failures, open the run, click the red step and read the message near the bottom, as with GitLab.
- **To try the GitHub address on your computer** before pushing, build with the same settings in PowerShell, then open `http://localhost:4321/portfolio/`:

  ```powershell
  $env:BASE_PATH = '/portfolio/'; npm run build; npm run check-links; npm run preview
  ```

  Close the terminal afterwards (or run `Remove-Item Env:BASE_PATH`) so your normal builds go back to `/`.

---

## 18. Using Obsidian

You can write and organise project pages in Obsidian instead of VS Code.

1. In Obsidian choose **Open folder as vault** and select the `src/content` folder inside the project.
2. That's it. The vault is already set up so new images and links use standard Markdown that the website understands, and attachments go into the note's own folder.

Tips:

- Each project is a folder containing `index.md`. To add one, copy `_template/project` into `projects/` in your file manager (Obsidian can't copy folders), then rename it.
- The details at the top appear as Obsidian **Properties**, so you can edit them in a form.
- Drag images into a note to add them; they're saved beside the note.
- Links between notes (`[Unsubscribe](../unsubscribe/index.md)`) become links between pages on the site.
- Keep `npm run dev` running in VS Code while you write to see the result live.

---

## 19. Commands

Run these in a terminal inside the project folder.

| Command | What it does |
| --- | --- |
| `npm install` | Installs the dependencies (once, and after `package.json` changes) |
| `npm run dev` | Live preview at <http://localhost:4321>, updating as you save |
| `npm run build` | Builds the finished site into `dist/` |
| `npm run preview` | Serves the built `dist/` folder |
| `npm run check` | Checks the code and project details for mistakes |
| `npm run check-links` | After a build, checks every internal link and image |
| `npm run placeholders` | Re-creates any missing placeholder images |
| `npm run casing-texture` | Re-creates the scratched-metal texture on the casing |
| `npm run favicons` | Re-creates the site icons from `public/favicon.svg` |

---

## 20. Troubleshooting

**"data does not match collection schema"**: something in a project's details (or About/Contact) isn't valid. The lines underneath name the project and the property:

- `title: Expected type "string", received "object"` (or the same for `category` or `description`) means that required property is empty. Give it a value.
- `date: Expected type "date"` means the date isn't in the `YYYY-MM-DD` format, e.g. `date: 2025-03-01`.
- `accent must be a hex colour in quotes` means the colour isn't written like `"#FFB347"`.

**The accent colour doesn't show**: put it in quotes, `accent: "#FFB347"`. Without them, the `#` starts a comment and the value is silently ignored.

**"Could not find requested image"**: the file name after `cover:`, `background:` or in `![…](…)` doesn't match a file in that folder. Check the spelling and that it starts with `./`.

**A project doesn't appear**: check it has `draft: false`, that its folder is inside `src/content/projects/` and contains `index.md`, and that the folder name doesn't start with `_`.

**A gallery shows as separate images**: the image lines must follow each other with no blank line in between.

**"Port 4321 is in use"**: another `npm run dev` is already running (check your other terminals), or use the address it suggests instead.

**`npm install` fails with EPERM or takes forever**: move the project out of OneDrive/Dropbox/iCloud, delete `node_modules`, and run `npm install` again.

**The published site has no styling, or images are missing**: the site was built for a different address. Run the pipeline again (*Build → Pipelines → Run pipeline*). With a custom domain, check `SITE_URL` and `BASE_PATH` ([section 17](#custom-domain)).

**Everything else**: stop the dev server (<kbd>Ctrl</kbd>+<kbd>C</kbd>), run `npm run check` to see a list of problems, then `npm run dev` again.

---

## 21. How it's organised

```
portfolio/
├─ src/
│  ├─ content/                 ← your writing (open this folder in Obsidian)
│  │  ├─ projects/             ← one folder per project: index.md + its images and files
│  │  ├─ about/index.md        ← About Me
│  │  ├─ contact/index.md      ← contact details
│  │  └─ _template/project/    ← copy this to start a new project (never published)
│  ├─ config/site.config.ts    ← site name, labels, timeline, display defaults, effects
│  ├─ styles/theme.css         ← colours, fonts, sizes, casing, effect strength, speed
│  ├─ assets/                  ← shared images, fonts, textures, optional sounds (see ASSETS.md)
│  ├─ components/              ← building blocks of the pages (bezel/, hardware/, home/, …)
│  ├─ layouts/  pages/         ← page templates
│  ├─ scripts/                 ← interactive behaviour (timeline, backgrounds, hardware, sounds)
│  └─ integrations/            ← the Markdown features (galleries, videos, downloads, embeds)
├─ public/                     ← files copied as they are (favicon, font licences)
├─ scripts/                    ← helper commands (placeholders, casing texture, link check)
├─ .gitlab-ci.yml              ← GitLab Pages publishing
├─ astro.config.ts             ← Astro settings, including the automatic base path
├─ ASSETS.md                   ← every image, font and sound: what to replace, sizes, licences
└─ IMPLEMENTATION_PLAN.md      ← how and why the site was built the way it is
```

### Accessibility built in

The site works with a keyboard alone (every control has a visible focus outline), with screen readers (real headings, landmarks, labelled controls and image descriptions), with reduced-motion and high-contrast settings, and without JavaScript (all content is still there). Text meets WCAG AA contrast. Keep it that way by writing `coverAlt` and image descriptions, and by using `##` headings in order.
