/** Click-to-load embeds (video players, web builds) and the gallery lightbox. */

export function initEmbeds() {
  document.querySelectorAll<HTMLElement>('.md-embed[data-embed-src]').forEach((figure) => {
    const button = figure.querySelector<HTMLButtonElement>('.md-embed__load');
    const frame = figure.querySelector<HTMLElement>('.md-embed__frame');
    if (!button || !frame) return;
    button.addEventListener('click', () => {
      const iframe = document.createElement('iframe');
      iframe.src = figure.dataset.embedSrc!;
      iframe.title = figure.dataset.embedTitle || 'Embedded content';
      iframe.allow = 'autoplay; fullscreen; gamepad; picture-in-picture; xr-spatial-tracking';
      iframe.allowFullscreen = true;
      iframe.loading = 'eager';
      button.replaceWith(iframe);
      iframe.focus();

      if (figure.classList.contains('md-embed--program') && document.fullscreenEnabled) {
        const fs = document.createElement('button');
        fs.type = 'button';
        fs.className = 'btn frame md-embed__fullscreen';
        fs.innerHTML =
          '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg><span>Fullscreen</span>';
        fs.addEventListener('click', () => frame.requestFullscreen?.());
        frame.append(fs);
      }
    });
  });
}

export function initLightbox() {
  const dialog = document.querySelector<HTMLDialogElement>('[data-lightbox]');
  const img = dialog?.querySelector<HTMLImageElement>('[data-lightbox-img]');
  const caption = dialog?.querySelector<HTMLElement>('[data-lightbox-caption]');
  if (!dialog || !img || !caption) return;

  let opener: HTMLElement | null = null;

  document.querySelectorAll<HTMLImageElement>('.md-gallery img').forEach((thumb) => {
    // Wrap each gallery image in a button so it works with the keyboard.
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'md-zoom';
    button.setAttribute('aria-label', `Enlarge image: ${thumb.alt || 'gallery image'}`);
    thumb.replaceWith(button);
    button.append(thumb);
    button.addEventListener('click', () => {
      opener = button;
      img.src = thumb.currentSrc || thumb.src;
      img.alt = thumb.alt;
      caption.textContent = thumb.alt;
      dialog.showModal();
    });
  });

  dialog.querySelector('[data-lightbox-close]')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || (event.target as HTMLElement).classList.contains('lightbox__stage')) dialog.close();
  });
  dialog.addEventListener('close', () => opener?.focus());
}
