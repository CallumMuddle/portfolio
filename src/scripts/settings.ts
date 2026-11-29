/**
 * Display settings store. One source of truth for brightness, CRT intensity,
 * display mode, screen colour and audio. The settings dialog and the hardware controls on the
 * terminal casing both read and write through here, so they stay in sync.
 * Settings persist in localStorage (when the browser allows it).
 */
export type DisplayMode = 'terminal' | 'clean';

export interface DisplaySettings {
  mode: DisplayMode;
  brightness: number;
  crt: number;
  audio: boolean;
  /** Screen colour preset, e.g. "amber" (see src/styles/theme.css). */
  colour: string;
}

interface Defaults extends DisplaySettings {
  range: [number, number];
  colours: string[];
}

const root = document.documentElement;
const defaults: Defaults = JSON.parse(root.dataset.displayDefaults ?? '{}');
const KEY = root.dataset.storageKey ?? 'portfolio-terminal:display:v1';
const events = new EventTarget();

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function sanitise(input: Partial<DisplaySettings>): DisplaySettings {
  const [minB, maxB] = defaults.range ?? [0.8, 1.15];
  const brightness = Number(input.brightness);
  const crt = Number(input.crt);
  return {
    mode: input.mode === 'clean' ? 'clean' : 'terminal',
    brightness: clamp(Number.isFinite(brightness) ? brightness : defaults.brightness, minB, maxB),
    crt: clamp(Number.isFinite(crt) ? crt : defaults.crt, 0, 1),
    audio: input.audio === true,
    colour: typeof input.colour === 'string' && colourOptions().includes(input.colour) ? input.colour : defaults.colour,
  };
}

/** The screen colours visitors can choose, in order. */
export const colourOptions = (): string[] => (defaults.colours?.length ? defaults.colours : ['amber']);

/** "amber" → "Amber" */
export const colourLabel = (name: string) => name.charAt(0).toUpperCase() + name.slice(1).replace(/[-_]/g, ' ');

function load(): DisplaySettings {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    return sanitise({ ...defaults, ...(saved ?? {}) });
  } catch {
    return sanitise(defaults);
  }
}

let current = load();

function apply(settings: DisplaySettings) {
  root.dataset.mode = settings.mode;
  root.dataset.audio = settings.audio ? 'on' : 'off';
  root.dataset.colour = settings.colour;
  root.style.setProperty('--brightness', String(settings.brightness));
  root.style.setProperty('--crt', String(settings.crt));
}

export const brightnessRange = (): [number, number] => defaults.range ?? [0.8, 1.15];

export function getSettings(): DisplaySettings {
  return { ...current };
}

export function updateSettings(patch: Partial<DisplaySettings>, source?: string) {
  current = sanitise({ ...current, ...patch });
  apply(current);
  try {
    localStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    /* storage blocked: settings still apply for this page view */
  }
  events.dispatchEvent(new CustomEvent('change', { detail: { settings: getSettings(), source } }));
}

export function resetSettings(source?: string) {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
  current = sanitise(defaults);
  apply(current);
  events.dispatchEvent(new CustomEvent('change', { detail: { settings: getSettings(), source, reset: true } }));
}

export function onSettingsChange(
  listener: (settings: DisplaySettings, meta: { source?: string; reset?: boolean }) => void,
) {
  const handler = (event: Event) => {
    const { settings, source, reset } = (event as CustomEvent).detail;
    listener(settings, { source, reset });
  };
  events.addEventListener('change', handler);
  return () => events.removeEventListener('change', handler);
}

// Keep other open tabs in sync.
window.addEventListener('storage', (event) => {
  if (event.key !== KEY) return;
  current = load();
  apply(current);
  events.dispatchEvent(new CustomEvent('change', { detail: { settings: getSettings(), source: 'storage' } }));
});
