// Keep earlier links working after moving research and publications off Home.
if (document.body.dataset.page === 'home') {
  const destination = {
    '#research': 'research.html',
    '#compression': 'research.html#compression',
    '#publications': 'publications.html'
  }[window.location.hash];
  if (destination) window.location.replace(destination);
}

if (document.body.dataset.page === 'misc') {
  const params = new URLSearchParams(window.location.search);
  if (params.get('recommendation') === 'sent') {
    const status = document.querySelector('[data-recommendation-status]');
    if (status) status.hidden = false;
    window.history.replaceState(null, '', `${window.location.pathname}#recommend-book`);
  }
}
