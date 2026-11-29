/**
 * Working hardware on the terminal casing:
 * - BRIGHT and CRT knobs (drag, or arrow keys / Page Up / Page Down / Home / End)
 * - selector dial: projects on the homepage, article sections on project pages
 * - MODE and SOUND switches, COLOUR and RESET buttons
 * - CRT / SOUND LEDs and the LED meter
 *
 * Everything reads and writes the same settings store as the Display settings
 * dialog, so the two always agree.
 */
import {
  colourLabel,
  colourOptions,
  getSettings,
  onSettingsChange,
  resetSettings,
  updateSettings,
  type DisplaySettings,
} from './settings';
import { playSound } from './audio';
import { ACTIVE_PROJECT_EVENT, TIMELINE_PROGRESS_EVENT, scrollEntryToLine, type ActiveProjectDetail } from './timeline';

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const scrollBehavior = (): ScrollBehavior => (reducedMotion() ? 'instant' : 'smooth');

type Announce = (message: string) => void;

export function initHardware() {
  const bezel = document.querySelector<HTMLElement>('[data-bezel]');
  if (!bezel) return;

  const status = document.querySelector<HTMLElement>('[data-hw-status]');
  const announce: Announce = (message) => {
    if (!status) return;
    status.textContent = '';
    requestAnimationFrame(() => (status.textContent = message));
  };

  initKnobs(bezel);
  initSwitches(bezel, announce);
  initReset(bezel, announce);
  initColour(bezel, announce);
  initDial(bezel);
  initLedBar(bezel);
}

/** In Clean mode the casing (and the control just used) disappears: hand focus to the nav's Display button. */
function leaveCasing(announce: Announce) {
  if (getSettings().mode !== 'clean') return;
  document.querySelector<HTMLElement>('.site-header [data-open-settings]')?.focus();
  announce('Clean mode on. The casing and CRT effects are hidden. The Display button switches them back on.');
}

// ── Shared rotary behaviour (knobs and dial) ───────────────────────────────
interface Rotary {
  min: number;
  max: number;
  step: number;
  pageStep: number;
  /** Drag distance (px) for one unit of value. */
  pixelsPerUnit: number;
  get(): number;
  set(value: number, via: 'key' | 'drag'): void;
}

function bindRotary(handle: HTMLElement, rotary: Rotary) {
  const disabled = () => handle.getAttribute('aria-disabled') === 'true';

  handle.addEventListener('keydown', (event) => {
    if (disabled()) return;
    const value = rotary.get();
    let next: number;
    switch (event.key) {
      case 'ArrowUp':
      case 'ArrowRight':
        next = value + rotary.step;
        break;
      case 'ArrowDown':
      case 'ArrowLeft':
        next = value - rotary.step;
        break;
      case 'PageUp':
        next = value + rotary.pageStep;
        break;
      case 'PageDown':
        next = value - rotary.pageStep;
        break;
      case 'Home':
        next = rotary.min;
        break;
      case 'End':
        next = rotary.max;
        break;
      default:
        return;
    }
    event.preventDefault();
    rotary.set(clamp(next, rotary.min, rotary.max), 'key');
  });

  // Drag up or right to turn clockwise.
  handle.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || disabled()) return;
    event.preventDefault();
    handle.focus({ preventScroll: true });
    handle.setPointerCapture(event.pointerId);
    const startX = event.clientX;
    const startY = event.clientY;
    const start = rotary.get();
    document.documentElement.classList.add('is-turning');

    const move = (e: PointerEvent) => {
      const delta = startY - e.clientY + (e.clientX - startX);
      rotary.set(clamp(start + delta / rotary.pixelsPerUnit, rotary.min, rotary.max), 'drag');
    };
    const end = () => {
      handle.removeEventListener('pointermove', move);
      handle.removeEventListener('pointerup', end);
      handle.removeEventListener('pointercancel', end);
      document.documentElement.classList.remove('is-turning');
    };
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
  });
}

// ── Knobs ──────────────────────────────────────────────────────────────────
function initKnobs(bezel: HTMLElement) {
  bezel.querySelectorAll<HTMLElement>('[data-hw-knob]').forEach((knob) => {
    const handle = knob.querySelector<HTMLElement>('[data-hw-handle]');
    const control = knob.dataset.control as 'brightness' | 'crt';
    if (!handle || (control !== 'brightness' && control !== 'crt')) return;

    const min = Number(handle.getAttribute('aria-valuemin'));
    const max = Number(handle.getAttribute('aria-valuemax'));
    const read = (s: DisplaySettings = getSettings()) => Math.round(s[control] * 100);

    const render = (s: DisplaySettings) => {
      const value = read(s);
      handle.setAttribute('aria-valuenow', String(value));
      handle.setAttribute('aria-valuetext', control === 'crt' && value === 0 ? 'Off' : `${value} percent`);
      handle.style.setProperty('--turn', `${-135 + ((value - min) / (max - min)) * 270}deg`);
    };
    render(getSettings());
    onSettingsChange(render);

    bindRotary(handle, {
      min,
      max,
      step: 5,
      pageStep: 10,
      pixelsPerUnit: 160 / (max - min), // a full turn is about 160px of drag
      get: () => read(),
      set: (raw, via) => {
        const value = Math.round(raw);
        const previous = read();
        if (value === previous) return;
        updateSettings({ [control]: value / 100 }, 'hardware');
        // Click once per 5% while dragging, and on every key press.
        if (via === 'key' || Math.floor(value / 5) !== Math.floor(previous / 5)) playSound('tick');
      },
    });
  });
}

// ── Switches ───────────────────────────────────────────────────────────────
function initSwitches(bezel: HTMLElement, announce: Announce) {
  bezel.querySelectorAll<HTMLElement>('[data-hw-switch]').forEach((wrapper) => {
    const button = wrapper.querySelector<HTMLButtonElement>('[data-hw-handle]');
    const control = wrapper.dataset.control as 'mode' | 'audio';
    if (!button) return;

    const isOn = (s: DisplaySettings) => (control === 'mode' ? s.mode === 'terminal' : s.audio);
    const render = (s: DisplaySettings) => button.setAttribute('aria-checked', String(isOn(s)));
    render(getSettings());
    onSettingsChange(render);

    button.addEventListener('click', () => {
      const on = !isOn(getSettings());
      if (control === 'audio') {
        updateSettings({ audio: on }, 'hardware');
        playSound('switch'); // only heard when it has just been switched on
      } else {
        playSound('switch');
        updateSettings({ mode: on ? 'terminal' : 'clean' }, 'hardware');
        leaveCasing(announce);
      }
    });
  });
}

// ── Push buttons ───────────────────────────────────────────────────────────
/** Shows the button pressed in briefly (keyboard presses don't trigger :active everywhere). */
function flashPressed(button: HTMLElement) {
  button.classList.add('is-pressed');
  clearTimeout(Number(button.dataset.pressTimer));
  button.dataset.pressTimer = String(window.setTimeout(() => button.classList.remove('is-pressed'), 160));
}

function initReset(bezel: HTMLElement, announce: Announce) {
  const button = bezel.querySelector<HTMLButtonElement>('[data-hw-action="reset"]');
  if (!button) return;
  button.addEventListener('click', () => {
    flashPressed(button);
    playSound('press');
    resetSettings('hardware');
    announce('Display settings reset to defaults.');
    leaveCasing(announce);
  });
}

/** COLOUR steps through the screen colours in the order set in site.config.ts. */
function initColour(bezel: HTMLElement, announce: Announce) {
  const button = bezel.querySelector<HTMLButtonElement>('[data-hw-action="colour"]');
  if (!button) return;
  button.addEventListener('click', () => {
    const options = colourOptions();
    const next = options[(options.indexOf(getSettings().colour) + 1) % options.length]!;
    flashPressed(button);
    playSound('press');
    updateSettings({ colour: next }, 'hardware');
    announce(`Display colour: ${colourLabel(next)}`);
  });
}

// ── Selector dial ──────────────────────────────────────────────────────────
interface Stop {
  el: HTMLElement;
  /** Short read-out, e.g. "004" or "S02". */
  code: string;
  /** Spoken value, e.g. "Entry 004: Unsubscribe". */
  text: string;
  id?: string;
}

const titleCase = (text: string) => text.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

function initDial(bezel: HTMLElement) {
  const dial = bezel.querySelector<HTMLElement>('[data-hw-dial]');
  const handle = dial?.querySelector<HTMLElement>('[data-hw-handle]');
  const marks = dial?.querySelector<HTMLElement>('[data-hw-marks]');
  const readout = dial?.querySelector<HTMLElement>('[data-hw-readout]');
  if (!dial || !handle || !marks || !readout) return;
  const mode = dial.dataset.mode;

  let stops: Stop[] = [];
  if (mode === 'home') {
    stops = [...document.querySelectorAll<HTMLElement>('.tl-entry')].map((el) => ({
      el,
      id: el.dataset.project,
      code: (el.dataset.entry ?? '').split(' ').pop() ?? '',
      text: `${titleCase(el.dataset.entry ?? 'Entry')}: ${el.dataset.title ?? ''}`,
    }));
  } else if (mode === 'project') {
    const header = document.querySelector<HTMLElement>('.file__header');
    const title = document.querySelector('#file-title')?.textContent?.trim() ?? document.title;
    const headings = [...document.querySelectorAll<HTMLElement>('.prose h2')];
    if (header && headings.length > 0) {
      stops = [
        { el: header, code: 'TOP', text: `Top: ${title}` },
        ...headings.map((el, i) => ({
          el,
          code: `S${String(i + 1).padStart(2, '0')}`,
          text: el.textContent?.trim() || `Section ${i + 1}`,
        })),
      ];
    }
  }

  if (stops.length === 0) {
    handle.setAttribute('aria-disabled', 'true');
    handle.tabIndex = -1;
    return;
  }

  const count = stops.length;
  const arc = count > 1 ? Math.min(270, (count - 1) * 50) : 0;
  const angle = (i: number) => (count > 1 ? -arc / 2 + (i * arc) / (count - 1) : 0);

  const markEls = stops.map((_, i) => {
    const mark = document.createElement('span');
    mark.className = 'hw-dial__mark';
    mark.style.setProperty('--a', `${angle(i)}deg`);
    marks.append(mark);
    return mark;
  });

  let index = 0;
  let steering = false;
  let settleTimer: number | undefined;

  handle.setAttribute('aria-valuemax', String(count));

  const render = () => {
    const stop = stops[index];
    handle.setAttribute('aria-valuenow', String(index + 1));
    handle.setAttribute('aria-valuetext', count > 1 ? `${stop.text}, ${index + 1} of ${count}` : stop.text);
    handle.style.setProperty('--turn', `${angle(index)}deg`);
    markEls.forEach((mark, i) => mark.classList.toggle('is-current', i === index));
    readout.textContent = stop.code;
  };

  /** Scroll to a stop. The dial ignores the scroll it caused until it settles. */
  const steer = (stop: Stop) => {
    steering = true;
    if (mode === 'home') {
      if (stop.el.closest('[data-overflow]')) {
        (window as unknown as { portfolioRevealTimeline?: () => void }).portfolioRevealTimeline?.();
      }
      scrollEntryToLine(stop.el, scrollBehavior());
    } else {
      const header = document.querySelector<HTMLElement>('[data-site-header]');
      const offset = (header?.getBoundingClientRect().bottom ?? 0) + 16;
      const top = stop === stops[0] ? 0 : stop.el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: scrollBehavior() });
    }
    const settle = () => {
      clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        window.removeEventListener('scroll', settle);
        steering = false;
        syncFromPage();
      }, 200);
    };
    window.addEventListener('scroll', settle, { passive: true });
    settle();
  };

  const choose = (raw: number) => {
    const next = clamp(Math.round(raw), 0, count - 1);
    if (next === index) return;
    index = next;
    render();
    playSound('detent');
    steer(stops[index]);
  };

  // Follow the page when the visitor scrolls.
  let syncFromPage = () => {};
  if (mode === 'home') {
    const setFromId = (id: string | null | undefined) => {
      dial.classList.toggle('is-idle', !id);
      const i = stops.findIndex((s) => s.id === id);
      if (i >= 0 && i !== index) {
        index = i;
        render();
      }
    };
    syncFromPage = () => setFromId(document.querySelector<HTMLElement>('.tl-entry.is-active')?.dataset.project);
    document.addEventListener(ACTIVE_PROJECT_EVENT, (event) => {
      if (!steering) setFromId((event as CustomEvent<ActiveProjectDetail>).detail.id);
    });
  } else {
    let queued = false;
    syncFromPage = () => {
      queued = false;
      // The section being read is the last one whose heading has reached the
      // top of the screen (just under the nav, where the dial puts headings).
      const header = document.querySelector<HTMLElement>('[data-site-header]');
      const line = (header?.getBoundingClientRect().bottom ?? 0) + 48;
      let current = 0;
      stops.forEach((stop, i) => {
        if (i > 0 && stop.el.getBoundingClientRect().top <= line) current = i;
      });
      // At the very bottom, short final sections can't reach the top: pick the last.
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom && window.scrollY > 0) current = count - 1;
      if (current !== index) {
        index = current;
        render();
      }
    };
    window.addEventListener(
      'scroll',
      () => {
        if (steering || queued) return;
        queued = true;
        requestAnimationFrame(syncFromPage);
      },
      { passive: true },
    );
  }

  render();
  syncFromPage();

  bindRotary(handle, {
    min: 0,
    max: count - 1,
    step: 1,
    pageStep: 3,
    pixelsPerUnit: 26, // one click-stop per 26px of drag
    get: () => index,
    set: (value) => choose(value),
  });
}

// ── LED meter ──────────────────────────────────────────────────────────────
function initLedBar(bezel: HTMLElement) {
  const bar = bezel.querySelector<HTMLElement>('[data-led-bar]');
  if (!bar) return;
  const segments = [...bar.children];
  const show = (progress: number) => {
    const lit = Math.round(clamp(progress, 0, 1) * segments.length);
    segments.forEach((segment, i) => segment.classList.toggle('is-on', i < lit));
  };

  // Homepage: how far through the timeline. Elsewhere: how far down the page.
  if (document.querySelector('[data-timeline]')) {
    document.addEventListener(TIMELINE_PROGRESS_EVENT, (event) => show((event as CustomEvent<{ progress: number }>).detail.progress));
    return;
  }
  let queued = false;
  const update = () => {
    queued = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    show(max > 0 ? window.scrollY / max : 1);
  };
  window.addEventListener(
    'scroll',
    () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
  update();
}
