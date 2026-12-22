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

// The enquiry form is not connected yet, so say so instead of appearing to send.
const submit = document.querySelector('[data-preview-submit]');
if (submit) {
  submit.addEventListener('click', () => {
    document.getElementById('form-note').textContent =
      'This is a design preview, so your enquiry was not sent.';
  });
}
