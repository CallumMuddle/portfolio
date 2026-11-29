/** Navigation: mobile menu, Projects dropdown and current-section highlight. */

export function initNav() {
  const nav = document.querySelector<HTMLElement>('[data-site-nav]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const dropdown = document.querySelector<HTMLElement>('[data-dropdown]');
  const caret = dropdown?.querySelector<HTMLButtonElement>('[data-dropdown-toggle]');
  const menu = dropdown?.querySelector<HTMLElement>('[data-dropdown-menu]');
  if (!nav) return;

  // ── Mobile menu ─────────────────────────────────────────────────────────
  const setMenu = (open: boolean, { focusToggle = false } = {}) => {
    if (!toggle) return;
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    const label = toggle.querySelector('[data-nav-toggle-label]');
    if (label) label.textContent = open ? 'Close' : 'Menu';
    if (!open && focusToggle) toggle.focus();
  };

  toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));

  // ── Projects dropdown (disclosure pattern) ──────────────────────────────
  const setDropdown = (open: boolean, { focusCaret = false } = {}) => {
    if (!caret || !menu) return;
    menu.hidden = !open;
    caret.setAttribute('aria-expanded', String(open));
    if (!open && focusCaret) caret.focus();
  };

  caret?.addEventListener('click', () => setDropdown(caret.getAttribute('aria-expanded') !== 'true'));

  caret?.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setDropdown(true);
      menu?.querySelector<HTMLAnchorElement>('a')?.focus();
    }
  });

  menu?.addEventListener('keydown', (event) => {
    const links = [...menu.querySelectorAll<HTMLAnchorElement>('a')];
    const index = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const next = event.key === 'ArrowDown' ? index + 1 : index - 1;
      if (next < 0) caret?.focus();
      else links[Math.min(next, links.length - 1)]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      links[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      links.at(-1)?.focus();
    }
  });

  // Close on Escape, outside click, or when focus leaves.
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (caret?.getAttribute('aria-expanded') === 'true') setDropdown(false, { focusCaret: true });
    else if (toggle?.getAttribute('aria-expanded') === 'true') setMenu(false, { focusToggle: true });
  });

  document.addEventListener('click', (event) => {
    const target = event.target as Node;
    if (dropdown && !dropdown.contains(target)) setDropdown(false);
    if (toggle && !nav.contains(target) && !toggle.contains(target)) setMenu(false);
  });

  dropdown?.addEventListener('focusout', (event) => {
    const next = event.relatedTarget as Node | null;
    if (next && !dropdown.contains(next)) setDropdown(false);
  });

  // Following a link inside the menu closes it (same-page anchors).
  nav.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) {
      setDropdown(false);
      setMenu(false);
    }
  });

  document.addEventListener('portfolio:close-menus', () => {
    setDropdown(false);
    setMenu(false);
  });

  // ── Highlight the section in view (homepage only) ───────────────────────
  if (document.body.dataset.page !== 'home') return;
  const links = new Map<string, HTMLElement>();
  nav.querySelectorAll<HTMLElement>('[data-nav-section]').forEach((link) => links.set(link.dataset.navSection!, link));
  const sections = [...links.keys()]
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => !!el);

  let queued = false;
  const update = () => {
    queued = false;
    // The last section whose top has passed the upper third of the screen wins.
    const line = window.innerHeight * 0.35;
    let active: string | undefined = sections[0]?.id;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= line) active = section.id;
    }
    // At the very bottom, the last section is active.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) active = sections.at(-1)?.id;
    links.forEach((link, id) => link.classList.toggle('is-active', id === active));
  };
  const schedule = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  update();
}
