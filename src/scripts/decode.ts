/**
 * Terminal "decode" effect: short pieces of text (headings, labels, readout
 * values) flicker through random characters and settle left to right, once,
 * the first time each one scrolls into view.
 *
 * Add `data-decode` to any element to give it the effect, or add a selector to
 * TARGETS. Keep it to short text: paragraphs would be unreadable while they
 * decode. The real text is in the HTML throughout, so nothing depends on this
 * running. It's skipped for visitors who prefer reduced motion and in the
 * Clean display mode.
 */
import { getSettings } from './settings';

const TARGETS = [
  '[data-decode]',
  // Panels on every page
  '.panel__tag',
  '.panel__title',
  '.panel__meta',
  // Home: About and the timeline
  '.stats__title',
  '.about__lists h2',
  '.tl-year__badge',
  '.tl-card__entry',
  '.tl-card__title a',
  '.tl-card__meta time',
  '.tl-card__status',
  // Project pages
  '.file__path',
  '.file__title',
  '.file__meta dd',
  '.prose h2',
  '.file__pager .label',
].join(',');

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const DIGITS = '0123456789';
const FRAME = 45; // ms between frames
const STAGGER = 70; // ms between elements that appear together
const MAX_STAGGER = 700;

const pick = (set: string) => set[Math.floor(Math.random() * set.length)]!;
const randomLike = (ch: string) =>
  /[A-Z]/.test(ch) ? pick(UPPER) : /[a-z]/.test(ch) ? pick(LOWER) : /\d/.test(ch) ? pick(DIGITS) : ch;
const scrambled = (text: string, settled: number) =>
  [...text].map((ch, i) => (i < settled ? ch : randomLike(ch))).join('');

function textNodes(el: HTMLElement) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) => (node.nodeValue?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
  });
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  return nodes;
}

/** Scramble straight away, then settle after `delay` ms. */
function decode(el: HTMLElement, delay: number) {
  const nodes = textNodes(el);
  if (nodes.length === 0) return;
  const finals = nodes.map((node) => node.data);
  const length = finals.reduce((sum, text) => sum + text.trim().length, 0);
  const duration = Math.min(900, 350 + length * 14);

  const start = performance.now() + delay;
  const tick = () => {
    const progress = Math.min(1, Math.max(0, (performance.now() - start) / duration));
    nodes.forEach((node, i) => {
      const text = finals[i]!;
      node.data = progress >= 1 ? text : scrambled(text, Math.floor(progress * text.length));
    });
    if (progress < 1) window.setTimeout(tick, FRAME);
  };
  tick();
}

export function initDecode() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (getSettings().mode === 'clean') return;
  if (!('IntersectionObserver' in window)) return;

  // Skip anything inside another target, so no text animates twice.
  const all = [...document.querySelectorAll<HTMLElement>(TARGETS)];
  const set = new Set(all);
  const targets = all.filter((el) => {
    for (let p = el.parentElement; p; p = p.parentElement) if (set.has(p)) return false;
    return true;
  });

  const observer = new IntersectionObserver(
    (records) => {
      let n = 0;
      for (const record of records) {
        if (!record.isIntersecting) continue;
        observer.unobserve(record.target);
        decode(record.target as HTMLElement, Math.min(n++ * STAGGER, MAX_STAGGER));
      }
    },
    { rootMargin: '0px 0px -4% 0px', threshold: 0.2 },
  );
  targets.forEach((el) => observer.observe(el));
}
