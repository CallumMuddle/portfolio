---
title: Project Title
date: 2026-01-01
displayDate:
category: Game Development
description: One or two sentences shown on the timeline card and in search results.
status: In Development
cover: ./cover.webp
coverAlt: Describe the cover image for people who can't see it.
coverPosition: center
coverTint: amber
background: ./background.webp
backgroundPosition: center
backgroundOverlay: 0.72
backgroundTint: amber
accent: "#FFB347"
skills:
  - Skill one
  - Skill two
links:
  - label: Play on itch.io
    url: https://example.itch.io/project
  - label: Source code
    url: https://gitlab.com/your-username/project
featured: false
draft: true
entryId:
---

<!--
  PROJECT TEMPLATE
  ================
  1. Copy this whole folder into src/content/projects/
  2. Rename the copy. The folder name becomes the address: /projects/<folder-name>/
     Use lowercase letters, numbers and hyphens, e.g. "my-new-game".
  3. Edit the properties above, replace the images, write the page below.
  4. Change `draft: true` to `draft: false` to publish it.

  PROPERTIES (only title, date, category and description are required)
  ─────────────────────────────────────────────────────────────────────
  title              Project name.
  date               YYYY-MM-DD. Sets timeline order and year group.
  displayDate        Optional text shown instead of the date, e.g. "2024 – 2025".
  category           Short label, e.g. Game Design.
  description        Card text. Keep it to one or two sentences.
  status             Optional. Complete / In Development / Prototype / On Hold /
                     Archived get a matching status light; any other text works too.
  cover              Image beside the card and at the top of the page. 1600×900 recommended.
  coverAlt           Description of the cover for screen readers.
  coverPosition      Which part of the cover to keep when cropped: center, top, "center 30%"…
  coverTint          amber (tinted in the screen colour until hovered) or none (always full colour).
  background         Full-screen background while this project is in view. 2560×1440 recommended.
  backgroundPosition Which part of the background to keep in view.
  backgroundOverlay  0 to 1. How much to darken the background (default 0.72).
  backgroundTint     amber (tinted in the screen colour), mono or none (keep original colours).
  accent             Small highlight colour. MUST be in quotes: "#FFB347". It stays fixed
                     whichever screen colour visitors choose; leave empty to follow it.
  skills             List of tools and skills.
  links              List of external links shown beside the page.
  featured           true adds a FEATURED tag to the card.
  draft              true hides the project from the published site.
  entryId            Optional fixed entry number (otherwise numbered automatically).

  Everything below the closing --- is the page itself. Use any headings you like;
  no structure is required. This comment block is hidden on the website.
-->

## Overview

Write a short introduction to the project: what it is, your role, and what you were exploring.

Every `##` heading on the page becomes a stop on the SECTION dial on the terminal casing, so use them for the main parts of the page.

### Smaller headings

Use `###` for sub-sections. They don't get a dial stop.

## Text formatting

Paragraphs, **bold**, *italic*, `inline code` and [links to other websites](https://example.com) all work as normal.

- Bullet lists
- work like this

1. Numbered lists
2. work like this

> Blockquotes are good for quotes, references or design pillars.

| Tables | work | too |
| --- | --- | --- |
| one | two | three |

A line of three dashes on its own makes a divider:

---

## Linking to other pages

Link to another project by linking to its `index.md`, the way Obsidian does. On the website it becomes a link to that project's page:

[Read about Unsubscribe](../unsubscribe/index.md)

(That example works once this folder has been copied into `projects/`.) Links to `../../about/index.md` and `../../contact/index.md` go to those sections of the homepage.

## Images

A single image (the text in square brackets describes it for screen readers):

![Describe the image](./screenshot-1.webp)

A gallery: two or more images on consecutive lines, with no blank line between them. The text in square brackets becomes each caption, and clicking an image opens it full size.

![First caption](./screenshot-1.webp)
![Second caption](./screenshot-2.webp)

Obsidian's own image syntax works too:

![[screenshot-2.webp|Caption written the Obsidian way]]

## Code

```js
// Code blocks get syntax highlighting. Name the language after the backticks.
const greeting = 'Hello, archive';
console.log(greeting);
```

## Downloads

A link to a file in this folder, on its own line, becomes a download button showing the file type and size:

[Download the example file](./example-download.pdf)

## Video and audio

A video or audio file in this folder, written like an image, becomes a player:

<!-- ![Gameplay capture](./gameplay.mp4) -->
<!-- ![Main theme](./theme.mp3) -->

A YouTube or Vimeo address on its own line becomes a player that only loads when clicked (nothing is fetched from YouTube or Vimeo until then):

<!-- https://www.youtube.com/watch?v=VIDEO_ID -->

(Remove the `<!--` and `-->` around these examples and point them at real files or videos to use them.)

## Playable embed

Put a web build (for example a Unity WebGL or Godot web export) in a sub-folder and point an embed block at its `index.html`. It shows a "Run program" button and only loads when clicked. An itch.io embed address works too.

<!--
```embed
src: ./web-build/index.html
title: Play the prototype
aspect: 16/9
```
-->
