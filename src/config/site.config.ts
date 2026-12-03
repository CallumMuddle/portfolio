/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE SETTINGS
 *  Change the values on the right-hand side, save, and the site updates.
 *  Text content (About Me, Contact, projects) lives in src/content/ instead.
 *  Colours, fonts and sizes live in src/styles/theme.css.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const siteConfig = {
  /** Your name or portfolio identity. Shown in the nav bar and browser tab. */
  name: 'Callum Muddle',

  /** Short tag shown beside the name in the nav bar (keep it under ~12 characters). */
  callsign: 'PORTFOLIO',

  /** One sentence used by search engines and link previews. */
  description:
    'Portfolio archive of creative computing, game development, game design and interactive systems projects.',

  /** Language of the site (affects screen readers and date formatting). */
  lang: 'en-GB',

  /** Labels printed on the terminal casing (desktop only). */
  unit: {
    model: 'P-07 FIELD TERMINAL',
    subtitle: 'PERSONAL PORTFOLIO UNIT',
    status: 'UNIT ONLINE',
    version: 'v1.0',
  },

  timeline: {
    /** How many of the newest projects are shown before "See More Entries". */
    initialVisible: 3,
    /** Show draft projects (draft: true) while running `npm run dev`. Never shown in the built site. */
    showDraftsInDev: true,
    /** Digits in entry numbers: 3 → "ENTRY 004". */
    entryDigits: 3,
  },

  /** Starting display settings for first-time visitors. Visitors can change these. */
  display: {
    mode: 'terminal' as 'terminal' | 'clean',
    /** 1 = normal. The knob and slider stay within `brightnessRange`. */
    brightness: 1,
    brightnessRange: [0.8, 1.15] as [number, number],
    /** CRT effect strength from 0 (off) to 1 (full). */
    crt: 0.6,
    /** Interface sounds. Must stay off by default. */
    audio: false,
    /** Starting screen colour: one of `colours`. */
    colour: 'amber' as string,
    /**
     * Screen colours visitors can choose (Display settings, and the COLOUR
     * button on the casing, which steps through them in this order).
     * Each one is defined in src/styles/theme.css.
     */
    colours: ['amber', 'yellow', 'green', 'blue', 'white'] as string[],
  },

  /** Default dark overlay on project backgrounds (0 = none, 1 = black). Projects can override. */
  backgroundOverlay: 0.72,

  /** Switch optional extras on or off. */
  features: {
    /** Smooth cross-fade between pages in browsers that support it. */
    pageTransitions: true,
    /** Background drifts slightly as you scroll (large screens only, never with reduced motion). */
    parallax: true,
    /** Timeline cards fade and slide in as they scroll into view (never with reduced motion). */
    cardReveal: true,
  },
};

export type SiteConfig = typeof siteConfig;
