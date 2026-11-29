/**
 * Background stage: cross-fades between project backgrounds on the homepage
 * and adds the optional parallax drift on every page.
 *
 * Only the background being shown (plus its neighbours, so the next swap is
 * instant) is ever downloaded. Visitors who have asked their browser to save
 * data skip the neighbour downloads.
 */

export interface BackgroundSpec {
  key: string;
  src: string;
  srcset: string;
  position: string;
  overlay: number;
  tint: string;
}

export interface BackgroundStage {
  /** Show a project's background, or the default with `null`. */
  show(spec: BackgroundSpec | null): void;
  /** Start downloading a background so it's ready when needed. */
  preload(spec: BackgroundSpec | null): void;
}

type ConnectionInfo = { saveData?: boolean };
const saveData = () => Boolean((navigator as Navigator & { connection?: ConnectionInfo }).connection?.saveData);

/** Reads the data-bg-* attributes written on a timeline entry. */
export function readBackground(el: HTMLElement | undefined | null, fallbackOverlay: number): BackgroundSpec | null {
  const d = el?.dataset;
  if (!d?.bgSrc || !d.bgSrcset) return null;
  const overlay = Number(d.bgOverlay);
  return {
    key: d.project ?? d.bgSrc,
    src: d.bgSrc,
    srcset: d.bgSrcset,
    position: d.bgPosition || 'center',
    overlay: Number.isFinite(overlay) && d.bgOverlay !== '' ? overlay : fallbackOverlay,
    tint: d.bgTint || 'amber',
  };
}

export function getStageElement() {
  return document.querySelector<HTMLElement>('[data-bg-stage]');
}

export function createBackgroundStage(stage: HTMLElement): BackgroundStage | null {
  const layers = [...stage.querySelectorAll<HTMLElement>('[data-bg-layer]')];
  if (layers.length < 2) return null;

  /** Which background each layer currently holds. */
  const held: (string | null)[] = layers.map(() => null);
  let current: string | null = null;
  let front = -1;
  let request = 0;
  const preloaded = new Set<string>();

  const makeImage = (spec: BackgroundSpec) => {
    const img = new Image();
    img.alt = '';
    img.decoding = 'async';
    img.sizes = '100vw';
    img.srcset = spec.srcset;
    img.src = spec.src;
    return img;
  };

  /** Latest request aimed at each layer, so a slow download can't overwrite a newer one. */
  const claimed: number[] = layers.map(() => 0);

  /** Resolves false if a newer request took the layer while this one was downloading. */
  const load = async (index: number, spec: BackgroundSpec, mine: number) => {
    const layer = layers[index];
    claimed[index] = mine;
    const img = makeImage(spec);
    img.style.objectPosition = spec.position;
    try {
      await img.decode();
    } catch {
      // Still show it if it loaded but couldn't be pre-decoded; give up if it 404'd.
      if (!img.complete || img.naturalWidth === 0) throw new Error(`Background failed to load: ${spec.src}`);
    }
    if (claimed[index] !== mine) return false;
    // Hide the layer instantly before swapping, so no half-faded old image pops.
    layer.classList.add('is-resetting');
    layer.classList.remove('is-visible', 'is-front', 'is-leaving');
    layer.replaceChildren(img);
    layer.dataset.tint = spec.tint;
    layer.style.setProperty('--overlay', String(spec.overlay));
    void layer.offsetWidth; // apply the instant hide before fading in
    layer.classList.remove('is-resetting');
    held[index] = spec.key;
    preloaded.add(spec.key);
    return true;
  };

  const bringToFront = (index: number) => {
    layers.forEach((layer, i) => {
      if (i === index) {
        layer.classList.remove('is-leaving');
        layer.classList.add('is-front', 'is-visible');
      } else {
        layer.classList.remove('is-front');
        // The old background waits until the new one has fully faded in.
        if (layer.classList.contains('is-visible')) layer.classList.add('is-leaving');
        layer.classList.remove('is-visible');
      }
    });
    front = index;
  };

  const showDefault = () => {
    layers.forEach((layer) => layer.classList.remove('is-visible', 'is-leaving'));
    front = -1;
  };

  return {
    show(spec) {
      const key = spec?.key ?? null;
      if (key === current) return;
      current = key;
      const mine = ++request;

      if (!spec) {
        showDefault();
        return;
      }

      // Reuse a layer that already holds this background, otherwise the one behind.
      let index = held.indexOf(spec.key);
      if (index === -1) index = front === 0 ? 1 : 0;

      if (held[index] === spec.key) {
        claimed[index] = mine;
        bringToFront(index);
        return;
      }

      load(index, spec, mine)
        .then((loaded) => {
          if (loaded && mine === request) bringToFront(index);
        })
        .catch((error) => {
          console.warn(error);
          if (mine === request) showDefault();
        });
    },

    preload(spec) {
      if (!spec || preloaded.has(spec.key) || saveData()) return;
      preloaded.add(spec.key);
      makeImage(spec);
    },
  };
}

/** Background drifts a few pixels as the page scrolls: large screens with a mouse, no reduced motion. */
export function initParallax(stage: HTMLElement | null) {
  if (!stage || !('parallax' in stage.dataset)) return;
  const query = matchMedia('(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  let queued = false;

  const update = () => {
    queued = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0.5;
    stage.style.setProperty('--bg-drift', (progress * 2 - 1).toFixed(4));
  };
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  const apply = () => {
    stage.classList.toggle('has-parallax', query.matches);
    if (query.matches) {
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
      update();
    } else {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      stage.style.removeProperty('--bg-drift');
    }
  };

  query.addEventListener('change', apply);
  apply();
}
