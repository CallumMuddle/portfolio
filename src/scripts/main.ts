/** Client-side entry point: every interactive feature starts here. */
import { initNav } from './nav';
import { initSettingsPanel } from './settings-panel';
import { initTimeline, scrollEntryToLine } from './timeline';
import { initEmbeds, initLightbox } from './media';
import { getStageElement, initParallax } from './backgrounds';
import { initHardware } from './hardware';
import { initHoverSounds } from './audio';
import { initDecode } from './decode';

initNav();
initSettingsPanel();
initHardware(); // before the timeline, so it hears the timeline's first update
initTimeline();
initParallax(getStageElement());
initEmbeds();
initLightbox();
initHoverSounds('.tl-card'); // a soft tick as the mouse moves onto a project (only with sound on)
initDecode(); // headings, labels and readout values decode into place as they appear (not with reduced motion or in Clean mode)

// Arriving at /#section: fonts and images can shift the page slightly after the
// browser's first jump, so settle on the target once they've loaded
// (unless the visitor has already scrolled).
if (location.hash.length > 1) {
  const startY = window.scrollY;
  window.addEventListener('load', () => {
    if (Math.abs(window.scrollY - startY) > 40) return;
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target?.matches('.tl-entry')) scrollEntryToLine(target, 'instant');
    else target?.scrollIntoView({ block: 'start', behavior: 'instant' });
  });
}
