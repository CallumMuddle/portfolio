/**
 * Project timeline:
 * - "See More Entries"
 * - the spine lights up as you scroll, along with each entry's node and year badge
 * - the card in the middle of the screen becomes active (highlighted) and the
 *   background switches to that project's artwork
 * - cards fade in as they scroll into view
 */
import { createBackgroundStage, getStageElement, readBackground } from './backgrounds';

export interface ActiveProjectDetail {
  id: string | null;
  index: number;
  total: number;
  title: string | null;
  entry: string | null;
}

/** Fired on document whenever the active project changes (drives the selector dial). */
export const ACTIVE_PROJECT_EVENT = 'portfolio:active-project';
/** Fired on document as the lit part of the spine grows or shrinks (drives the LED meter). */
export const TIMELINE_PROGRESS_EVENT = 'portfolio:timeline-progress';

const READING_LINE = 0.5; // middle of the screen
const NODE_OFFSET = 34; // px from the top of a card to its node on the spine

/**
 * Scrolls so an entry's centre sits on the reading line, which is what makes
 * it the active entry. (The browser's own scrollIntoView adds the space kept
 * clear for the sticky nav, which would land the entry lower than this.)
 */
export function scrollEntryToLine(entry: HTMLElement, behavior: ScrollBehavior = 'auto') {
  const r = entry.getBoundingClientRect();
  window.scrollTo({ top: r.top + window.scrollY + r.height / 2 - window.innerHeight * READING_LINE, behavior });
}

export function initTimeline() {
  const timeline = document.querySelector<HTMLElement>('[data-timeline]');
  if (!timeline) return;

  const button = timeline.querySelector<HTMLButtonElement>('[data-see-more]');
  const status = timeline.querySelector<HTMLElement>('[data-see-more-status]');
  const moreWrap = timeline.querySelector<HTMLElement>('[data-see-more-wrap]');

  // ── See more ────────────────────────────────────────────────────────────
  const reveal = (focusFirst = true) => {
    const hidden = [...timeline.querySelectorAll<HTMLElement>('[data-overflow]')];
    if (hidden.length === 0) return;
    hidden.forEach((el) => el.removeAttribute('data-overflow'));
    if (moreWrap) moreWrap.hidden = true;
    const count = hidden.filter((el) => el.matches('.tl-entry')).length;
    if (status) status.textContent = `${count} more ${count === 1 ? 'entry' : 'entries'} shown.`;
    if (focusFirst) {
      const firstNew = hidden.find((el) => el.matches('.tl-entry'));
      firstNew?.querySelector<HTMLAnchorElement>('.tl-card__link')?.focus({ preventScroll: false });
    }
    timeline.dispatchEvent(new CustomEvent('timeline:revealed'));
  };

  button?.addEventListener('click', () => reveal(true));

  // Arriving at /#entry-<id> for a hidden entry (e.g. "Return to timeline"): reveal it first.
  const revealForHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const target = document.getElementById(id);
    if (target && target.closest('[data-overflow]')) {
      reveal(false);
      if (target.matches('.tl-entry')) scrollEntryToLine(target, 'instant');
      else target.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  };
  revealForHash();
  window.addEventListener('hashchange', revealForHash);

  // Expose for the project dial (Phase 5).
  (window as unknown as { portfolioRevealTimeline?: () => void }).portfolioRevealTimeline = () => reveal(false);

  initCardReveal(timeline);
  initScrollTracking(timeline);
}

/** Spine illumination, lit nodes, active card and background switching. */
function initScrollTracking(timeline: HTMLElement) {
  const stageEl = getStageElement();
  const stage = stageEl ? createBackgroundStage(stageEl) : null;
  const fallbackOverlay = Number(stageEl?.dataset.defaultOverlay) || 0.72;

  const isShown = (el: Element) => !el.closest('[data-overflow]');
  const allEntries = [...timeline.querySelectorAll<HTMLElement>('.tl-entry')];
  const allYears = [...timeline.querySelectorAll<HTMLElement>('.tl-year')].map((year) => ({
    year,
    badge: year.querySelector<HTMLElement>('.tl-year__badge'),
  }));
  let entries = allEntries.filter(isShown);
  let years = allYears.filter(({ year }) => isShown(year));
  let active: HTMLElement | null = null;

  const setActive = (entry: HTMLElement | null) => {
    if (entry === active) return;
    active?.classList.remove('is-active');
    active = entry;
    entry?.classList.add('is-active');

    stage?.show(readBackground(entry, fallbackOverlay));
    if (entry) {
      // Have the neighbours' backgrounds ready before they're needed.
      const i = entries.indexOf(entry);
      stage?.preload(readBackground(entries[i + 1], fallbackOverlay));
      stage?.preload(readBackground(entries[i - 1], fallbackOverlay));
    }

    const detail: ActiveProjectDetail = {
      id: entry?.dataset.project ?? null,
      index: entry ? allEntries.indexOf(entry) : -1,
      total: allEntries.length,
      title: entry?.dataset.title ?? null,
      entry: entry?.dataset.entry ?? null,
    };
    document.dispatchEvent(new CustomEvent<ActiveProjectDetail>(ACTIVE_PROJECT_EVENT, { detail }));
  };

  let queued = false;
  let lastProgress = -1;
  const update = () => {
    queued = false;
    const line = window.innerHeight * READING_LINE;
    const box = timeline.getBoundingClientRect();

    // Spine: lit from the top down to the middle of the screen.
    const progress = box.height > 0 ? Math.min(1, Math.max(0, (line - box.top) / box.height)) : 0;
    timeline.style.setProperty('--tl-progress', progress.toFixed(4));
    if (Math.abs(progress - lastProgress) > 0.002 || (progress !== lastProgress && (progress === 0 || progress === 1))) {
      lastProgress = progress;
      document.dispatchEvent(new CustomEvent(TIMELINE_PROGRESS_EVENT, { detail: { progress } }));
    }

    // Read every position first, then write classes (avoids layout thrashing).
    const rects = entries.map((el) => el.getBoundingClientRect());
    const badgeTops = years.map(({ badge }) => {
      const r = badge?.getBoundingClientRect();
      return r ? r.top + r.height / 2 : Infinity;
    });

    entries.forEach((el, i) => el.classList.toggle('is-lit', rects[i].top + NODE_OFFSET <= line));
    years.forEach(({ year }, i) => year.classList.toggle('is-lit', badgeTops[i] <= line));

    // Active card: the one across the middle of the screen (closest centre wins
    // when two overlap); in the gaps between cards, the nearest one. Outside the
    // span of cards, nothing is active and the default background returns.
    let next: HTMLElement | null = null;
    if (rects.length > 0) {
      const top = Math.min(...rects.map((r) => r.top));
      const bottom = Math.max(...rects.map((r) => r.bottom));
      if (line >= top && line <= bottom) {
        let best = Infinity;
        rects.forEach((r, i) => {
          const centre = (r.top + r.bottom) / 2;
          const inside = line >= r.top && line <= r.bottom;
          // Cards containing the line always beat cards that don't.
          const score = inside ? Math.abs(centre - line) : 1e5 + Math.min(Math.abs(r.top - line), Math.abs(r.bottom - line));
          if (score < best) {
            best = score;
            next = entries[i];
          }
        });
      }
    }
    setActive(next);
  };

  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  timeline.addEventListener('timeline:revealed', () => {
    entries = allEntries.filter(isShown);
    years = allYears.filter(({ year }) => isShown(year));
    schedule();
  });

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  new ResizeObserver(schedule).observe(timeline);

  // Unlit nodes are dimmed only once tracking is running (without JavaScript
  // the whole spine simply shows as lit).
  timeline.classList.add('is-tracking');
  update();
}

/** Cards fade and rise into view the first time they scroll on screen. */
function initCardReveal(timeline: HTMLElement) {
  const enabled = 'reveal' in timeline.dataset;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!enabled || reduced || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (records) => {
      for (const record of records) {
        if (!record.isIntersecting) continue;
        record.target.classList.add('is-revealed');
        observer.unobserve(record.target);
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.1 },
  );

  // Cards already on screen (e.g. arriving at #timeline) appear immediately.
  const viewport = window.innerHeight;
  timeline.querySelectorAll<HTMLElement>('.tl-entry').forEach((entry) => {
    const r = entry.getBoundingClientRect();
    if (r.height > 0 && r.top < viewport && r.bottom > 0) entry.classList.add('is-revealed');
    else observer.observe(entry);
  });
  timeline.classList.add('has-reveal');
}
