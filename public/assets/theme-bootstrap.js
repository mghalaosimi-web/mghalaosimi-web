(() => {
  try {
    const stored = window.localStorage.getItem('mghal:theme');
    document.documentElement.setAttribute('data-mghal-theme', stored === 'light' ? 'light' : 'dark');
  } catch {
    document.documentElement.setAttribute('data-mghal-theme', 'dark');
  }
})();
