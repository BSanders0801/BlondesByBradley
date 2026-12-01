const toggle = document.querySelector('.mobile-toggle');
const nav = document.querySelector('.navlinks');

// First-party event hooks for a future analytics destination. No network requests
// and no form data, visitor identifiers, or appointment claims.
document.addEventListener('click', (event) => {
  const link = event.target.closest?.('a[href]');
  if (!link) return;
  const url = new URL(link.href, location.href);
  if (url.hostname !== 'booking.mangomint.com') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({event: 'booking_link_click', page_path: location.pathname});
});

if (toggle && nav) {
  const setOpen = (open) => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.nav')) setOpen(false);
  });
}
