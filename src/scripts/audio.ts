/**
 * Interface sounds, synthesised with the Web Audio API (no sound files).
 *
 * Silent unless the visitor has switched sound on (Display settings or the
 * SOUND switch). Nothing audio-related is created until then, and sounds only
 * ever play in direct response to the visitor's own clicks, drags or keys.
 */
import { getSettings } from './settings';

export type Sound = 'tick' | 'detent' | 'switch' | 'press';

const VOLUME = 0.5; // overall level, 0–1

/**
 * Your own sounds: put tick / detent / switch / press .ogg, .mp3 or .wav files
 * in src/assets/audio/ (e.g. src/assets/audio/press.mp3) and they're used
 * instead of the generated ones. Keep them short (under 50 KB).
 */
const SOUND_NAMES: Sound[] = ['tick', 'detent', 'switch', 'press'];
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
let noise: AudioBuffer | undefined;
let lastTick = 0;

type AudioWindow = Window & { webkitAudioContext?: typeof AudioContext };

function context() {
  const Ctor = window.AudioContext ?? (window as AudioWindow).webkitAudioContext;
  if (!Ctor) return undefined;
  if (!ctx) {
    ctx = new Ctor();
    master = ctx.createGain();
    master.gain.value = VOLUME;
    master.connect(ctx.destination);
    // A tenth of a second of white noise, reused for every click.
    noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.1), ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

/** A filtered burst of noise: the "click" part of each sound. */
function click(c: AudioContext, at: number, { freq = 3000, q = 1.2, gain = 0.15, length = 0.014, type = 'bandpass' as BiquadFilterType } = {}) {
  const src = c.createBufferSource();
  src.buffer = noise!;
  const filter = c.createBiquadFilter();
  filter.type = type;
  filter.frequency.value = freq;
  filter.Q.value = q;
  const env = c.createGain();
  env.gain.setValueAtTime(gain, at);
  env.gain.exponentialRampToValueAtTime(0.0001, at + length);
  src.connect(filter).connect(env).connect(master!);
  src.start(at);
  src.stop(at + length + 0.01);
}

/** A short falling tone: the "body" of switches and buttons. */
function thump(c: AudioContext, at: number, { from = 180, to = 90, gain = 0.22, length = 0.06 } = {}) {
  const osc = c.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(from, at);
  osc.frequency.exponentialRampToValueAtTime(to, at + length);
  const env = c.createGain();
  env.gain.setValueAtTime(0.0001, at);
  env.gain.exponentialRampToValueAtTime(gain, at + 0.004);
  env.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(env).connect(master!);
  osc.start(at);
  osc.stop(at + length + 0.01);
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

  // Knob ticks come in quick runs while dragging; keep them from piling up.
  if (kind === 'tick') {
    const now = performance.now();
    if (now - lastTick < 35) return;
    lastTick = now;
  }

  const c = context();
  if (!c || !master || !noise) return;
  const t = c.currentTime + 0.005;

  if (playFile(c, kind, t)) return;

  switch (kind) {
    case 'tick':
      click(c, t, { freq: 3400, gain: 0.1, length: 0.012 });
      break;
    case 'detent':
      click(c, t, { freq: 1900, q: 1.6, gain: 0.2, length: 0.02 });
      thump(c, t, { from: 900, to: 500, gain: 0.04, length: 0.02 });
      break;
    case 'switch':
      click(c, t, { freq: 2600, type: 'highpass', q: 0.7, gain: 0.22, length: 0.01 });
      thump(c, t, { from: 160, to: 80, gain: 0.25, length: 0.05 });
      click(c, t + 0.018, { freq: 2200, gain: 0.12, length: 0.012 });
      break;
    case 'press':
      thump(c, t, { from: 200, to: 95, gain: 0.3, length: 0.07 });
      click(c, t, { freq: 2800, gain: 0.14, length: 0.012 });
      break;
  }
}
