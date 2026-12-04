// Resolve the persisted palette before the browser paints the shared startup scene.
(() => {
  let theme = 'dark';
  try {
    if (localStorage.getItem('studyhub-theme') === 'light') theme = 'light';
  } catch {
    // The default palette remains available when storage is disabled.
  }
  document.documentElement.dataset.studyHubTheme = theme;
  document.documentElement.style.colorScheme = theme;
})();
