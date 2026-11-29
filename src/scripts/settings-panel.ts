/** Wires the Display settings dialog to the settings store. */
import { getSettings, onSettingsChange, resetSettings, updateSettings, type DisplaySettings } from './settings';
import { playSound } from './audio';

export function initSettingsPanel() {
  const dialog = document.querySelector<HTMLDialogElement>('[data-settings-dialog]');
  const form = dialog?.querySelector<HTMLFormElement>('[data-settings-form]');
  if (!dialog || !form) return;

  const brightness = form.elements.namedItem('brightness') as HTMLInputElement;
  const crt = form.elements.namedItem('crt') as HTMLInputElement;
  const audio = form.elements.namedItem('audio') as HTMLInputElement;
  const modes = form.querySelectorAll<HTMLInputElement>('input[name="mode"]');
  const colours = form.querySelectorAll<HTMLInputElement>('input[name="colour"]');
  const out = (name: string) => form.querySelector<HTMLElement>(`[data-output="${name}"]`);

  const render = (s: DisplaySettings) => {
    brightness.value = String(Math.round(s.brightness * 100));
    brightness.setAttribute('aria-valuetext', `${Math.round(s.brightness * 100)} percent`);
    crt.value = String(Math.round(s.crt * 100));
    crt.setAttribute('aria-valuetext', s.crt === 0 ? 'Off' : `${Math.round(s.crt * 100)} percent`);
    audio.checked = s.audio;
    modes.forEach((m) => (m.checked = m.value === s.mode));
    colours.forEach((c) => (c.checked = c.value === s.colour));
    const b = out('brightness');
    if (b) b.textContent = `${Math.round(s.brightness * 100)}%`;
    const c = out('crt');
    if (c) c.textContent = s.crt === 0 ? 'OFF' : `${Math.round(s.crt * 100)}%`;
    const a = out('audio');
    if (a) a.textContent = s.audio ? 'ON' : 'OFF';
  };

  render(getSettings());
  onSettingsChange((s) => render(s));

  // Interface sounds (silent unless sound is switched on).
  brightness.addEventListener('input', () => {
    updateSettings({ brightness: Number(brightness.value) / 100 }, 'panel');
    playSound('tick');
  });
  crt.addEventListener('input', () => {
    updateSettings({ crt: Number(crt.value) / 100 }, 'panel');
    playSound('tick');
  });
  audio.addEventListener('change', () => {
    updateSettings({ audio: audio.checked }, 'panel');
    playSound('switch'); // confirms sound is now on
  });
  modes.forEach((m) =>
    m.addEventListener('change', () => {
      if (!m.checked) return;
      updateSettings({ mode: m.value as DisplaySettings['mode'] }, 'panel');
      playSound('switch');
    }),
  );

  colours.forEach((c) =>
    c.addEventListener('change', () => {
      if (!c.checked) return;
      updateSettings({ colour: c.value }, 'panel');
      playSound('switch');
    }),
  );

  form.querySelector('[data-settings-reset]')?.addEventListener('click', () => {
    playSound('press');
    resetSettings('panel');
  });
  dialog.querySelector('[data-settings-close]')?.addEventListener('click', () => dialog.close());

  // Close when clicking the backdrop.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  let opener: HTMLElement | null = null;
  document.querySelectorAll<HTMLElement>('[data-open-settings]').forEach((button) =>
    button.addEventListener('click', () => {
      opener = button;
      document.dispatchEvent(new CustomEvent('portfolio:close-menus'));
      dialog.showModal();
    }),
  );
  dialog.addEventListener('close', () => opener?.focus());
}
