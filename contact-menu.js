document.addEventListener('DOMContentLoaded', () => {
  const menu = document.getElementById('floatingContact');
  const toggle = document.getElementById('floatingContactToggle');
  const actions = document.getElementById('floatingContactActions');
  if (!menu || !toggle || !actions) return;

  const setOpen = (open) => {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close contact options' : 'Open contact options');
    actions.setAttribute('aria-hidden', String(!open));
    actions.querySelectorAll('a').forEach(link => {
      link.tabIndex = open ? 0 : -1;
    });
  };

  toggle.addEventListener('click', () => {
    setOpen(!menu.classList.contains('is-open'));
  });

  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target)) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setOpen(false);
      toggle.focus();
    }
  });
});
