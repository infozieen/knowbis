// Phone menu
const menuButton = document.querySelector('.mb');
const menu = document.getElementById('site-nav');
if (menuButton && menu) {
  menuButton.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? 'Close' : 'Menu';
  });
}

// Research topic filter (not used at the moment)
const filters = document.querySelectorAll('[data-filter]');
filters.forEach((button) => {
  button.addEventListener('click', () => {
    const topic = button.dataset.filter;
    filters.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    document.querySelectorAll('[data-topic]').forEach((card) => {
      card.hidden = topic !== 'all' && card.dataset.topic !== topic;
    });
  });
});

// Profile tabs
const tabs = document.querySelectorAll('[data-tab]');
const showTab = (tab) => {
  tabs.forEach((b) => { const on = b === tab; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
  document.querySelectorAll('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== tab.dataset.tab; });
};
tabs.forEach((tab, i) => {
  tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1;
  tab.addEventListener('click', () => showTab(tab));
  tab.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    next.focus(); showTab(next);
  });
});

// Publications slider
const track = document.querySelector('[data-track]');
document.querySelectorAll('[data-slide]').forEach((b) => {
  b.addEventListener('click', () => {
    if (!track) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({ left: Number(b.dataset.slide) * track.clientWidth * 0.85, behavior: still ? 'auto' : 'smooth' });
  });
});

// The enquiry form is not connected yet, so say so instead of appearing to send.
const submit = document.querySelector('[data-preview-submit]');
if (submit) {
  submit.addEventListener('click', () => {
    document.getElementById('form-note').textContent =
      'This is a design preview, so your enquiry was not sent.';
  });
}
