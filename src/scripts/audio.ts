/**
 * Interface sounds, synthesised with the Web Audio API (no sound files).
 *
 * Silent unless the visitor has switched sound on (Display settings or the
 * SOUND switch). Nothing audio-related is created until then. Sounds play in
 * response to the visitor's own clicks, drags and keys, plus a soft tick when
 * the mouse moves onto a project card (see initHoverSounds).
 */
import { getSettings } from './settings';

export type Sound = 'tick' | 'detent' | 'switch' | 'press' | 'hover';

const VOLUME = 0.5; // overall level, 0–1
const HOVER_LEVEL = 1; // the project-card sound relative to the others (0 turns it off)

/**
 * Your own sounds: put tick / detent / switch / press / hover .ogg, .mp3 or
 * .wav files in src/assets/audio/ (e.g. src/assets/audio/press.mp3) and
 * they're used instead of the generated ones. Keep them short (under 50 KB).
 */
const SOUND_NAMES: Sound[] = ['tick', 'detent', 'switch', 'press', 'hover'];
const soundFiles = import.meta.glob<string>('/src/assets/audio/*.{ogg,mp3,wav}', {
  query: '?url',
  import: 'default',
  eager: true,
});
const customSounds = new Map<Sound, string>();
const canOgg = typeof Audio !== 'undefined' && new Audio().canPlayType('audio/ogg; codecs=vorbis') !== '';
for (const [file, url] of Object.entries(soundFiles)) {
  const name = file.split('/').pop()!.replace(/\.\w+$/, '') as Sound;
  if (!SOUND_NAMES.includes(name)) continue;
  const isOgg = file.endsWith('.ogg');
  if (isOgg && !canOgg) continue;
  if (!customSounds.has(name) || isOgg) customSounds.set(name, url);
}
const decoded = new Map<Sound, AudioBuffer | 'loading' | 'failed'>();

let ctx: AudioContext | undefined;
let master: GainNode | undefined;
let lastTick = 0;
let lastHover = 0;

type AudioWindow = Window & { webkitAudioContext?: typeof AudioContext };

function context() {
  const Ctor = window.AudioContext ?? (window as AudioWindow).webkitAudioContext;
  if (!Ctor) return undefined;
  if (!ctx) {
    ctx = new Ctor();
    master = ctx.createGain();
    master.gain.value = VOLUME;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

/** A tenth of a second of white noise per audio context, reused by every click. */
const noiseBuffers = new WeakMap<BaseAudioContext, AudioBuffer>();
function noise(c: BaseAudioContext) {
  let buffer = noiseBuffers.get(c);
  if (!buffer) {
    buffer = c.createBuffer(1, Math.ceil(c.sampleRate * 0.1), c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    noiseBuffers.set(c, buffer);
  }
  return buffer;
}

/** A filtered burst of noise: the "click" part of each sound. */
function click(c: BaseAudioContext, out: AudioNode, at: number, { freq = 3000, q = 1.2, gain = 0.15, length = 0.014, type = 'bandpass' as BiquadFilterType } = {}) {
  const src = c.createBufferSource();
  src.buffer = noise(c);
  const filter = c.createBiquadFilter();
  filter.type = type;
  filter.frequency.value = freq;
  filter.Q.value = q;
  const env = c.createGain();
  env.gain.setValueAtTime(gain, at);
  env.gain.exponentialRampToValueAtTime(0.0001, at + length);
  src.connect(filter).connect(env).connect(out);
  src.start(at);
  src.stop(at + length + 0.01);
}

/** A short falling tone: the "body" of switches and buttons. */
function thump(c: BaseAudioContext, out: AudioNode, at: number, { from = 180, to = 90, gain = 0.22, length = 0.06 } = {}) {
  const osc = c.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(from, at);
  osc.frequency.exponentialRampToValueAtTime(to, at + length);
  const env = c.createGain();
  env.gain.setValueAtTime(0.0001, at);
  env.gain.exponentialRampToValueAtTime(gain, at + 0.004);
  env.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(env).connect(out);
  osc.start(at);
  osc.stop(at + length + 0.01);
}

/** Builds one generated sound into `out`, starting at `at` seconds. */
export function synthesise(kind: Sound, c: BaseAudioContext, out: AudioNode, at: number) {
  switch (kind) {
    case 'tick':
      click(c, out, at, { freq: 3400, gain: 0.1, length: 0.012 });
      break;
    case 'detent':
      click(c, out, at, { freq: 1900, q: 1.6, gain: 0.2, length: 0.02 });
      thump(c, out, at, { from: 900, to: 500, gain: 0.04, length: 0.02 });
      break;
    case 'switch':
      click(c, out, at, { freq: 2600, type: 'highpass', q: 0.7, gain: 0.22, length: 0.01 });
      thump(c, out, at, { from: 160, to: 80, gain: 0.25, length: 0.05 });
      click(c, out, at + 0.018, { freq: 2200, gain: 0.12, length: 0.012 });
      break;
    case 'press':
      thump(c, out, at, { from: 200, to: 95, gain: 0.3, length: 0.07 });
      click(c, out, at, { freq: 2800, gain: 0.14, length: 0.012 });
      break;
    case 'hover':
      // A single soft tick: a little lower and quieter than a knob tick.
      click(c, out, at, { freq: 2400, q: 1.5, gain: 0.09 * HOVER_LEVEL, length: 0.012 });
      break;
  }
}

/** Plays your own sound file if there is one. The first time, it loads in the background and the generated sound plays instead. */
function playFile(c: AudioContext, kind: Sound, at: number) {
  const url = customSounds.get(kind);
  if (!url) return false;
  const buffer = decoded.get(kind);
  if (buffer instanceof AudioBuffer) {
    const src = c.createBufferSource();
    src.buffer = buffer;
    src.connect(master!);
    src.start(at);
    return true;
  }
  if (!buffer) {
    decoded.set(kind, 'loading');
    fetch(url)
      .then((response) => response.arrayBuffer())
      .then((data) => c.decodeAudioData(data))
      .then((audio) => decoded.set(kind, audio))
      .catch(() => decoded.set(kind, 'failed'));
  }
  return false;
}

export function playSound(kind: Sound) {
  if (!getSettings().audio) return;
  const now = performance.now();

  // Knob ticks come in quick runs while dragging; keep them from piling up.
  if (kind === 'tick') {
    if (now - lastTick < 35) return;
    lastTick = now;
  }

  if (kind === 'hover') {
    if (HOVER_LEVEL <= 0) return;
    // Browsers don't let a page start sound until the visitor has clicked or
    // pressed a key on it, and moving the mouse doesn't count. Until then,
    // skip hover sounds rather than letting them queue up.
    if (ctx?.state !== 'running') return;
    if (now - lastHover < 120) return;
    lastHover = now;
  }

  const c = context();
  if (!c || !master) return;
  const t = c.currentTime + 0.005;

  if (playFile(c, kind, t)) return;
  synthesise(kind, c, master, t);
}

/**
 * The tick when the mouse moves onto a project card. Only for a mouse or
 * pen (a tap opens the project straight away), and not when cards scroll
 * underneath a mouse that's standing still.
 */
export function initHoverSounds(selector: string) {
  const targets = document.querySelectorAll<HTMLElement>(selector);
  if (!targets.length) return;

  // Hovering can't start sound by itself, so wake it on the visitor's next
  // click or key press (only if they've switched sound on).
  const wake = () => {
    if (getSettings().audio && ctx?.state !== 'running') context();
  };
  document.addEventListener('pointerdown', wake, { capture: true, passive: true });
  document.addEventListener('keydown', wake, { capture: true, passive: true });

  // Where the mouse last moved to. Entering a card at that same spot means the
  // page scrolled under it, not that the visitor pointed at the card.
  let lastX = NaN;
  let lastY = NaN;
  document.addEventListener(
    'pointermove',
    (event) => {
      lastX = event.clientX;
      lastY = event.clientY;
    },
    { passive: true },
  );

  const lastPlayed = new WeakMap<HTMLElement, number>();
  for (const target of targets) {
    target.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      if (event.clientX === lastX && event.clientY === lastY) return;
      const now = performance.now();
      if (now - (lastPlayed.get(target) ?? -Infinity) < 500) return; // jitter at the edge
      lastPlayed.set(target, now);
      playSound('hover');
    });
  }
}
