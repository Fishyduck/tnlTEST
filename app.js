// Accessibility nicety for accordion aria-expanded
document.querySelectorAll('details.accordion > summary').forEach(s => {
  const details = s.parentElement;
  s.addEventListener('click', () => {
    setTimeout(() => {
      const open = details.hasAttribute('open');
      s.setAttribute('aria-expanded', String(open));
    }, 0);
  });
});
