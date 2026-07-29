/**
 * theme.js - Dark/Light Theme Toggle
 * Reads/saves preference in localStorage.
 * Applies theme before DOMContentLoaded to prevent flash.
 */
(function () {
  const THEME_KEY = 'portfolio-theme';
  const html = document.documentElement;

  /* Apply saved (or default) theme immediately — runs before body renders */
  const savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
  html.setAttribute('data-theme', savedTheme);

  /* Wire up toggle button after DOM is ready */
  document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('themeToggle');
    const icon      = document.getElementById('themeIcon');

    function applyTheme(theme) {
      html.setAttribute('data-theme', theme);
      localStorage.setItem(THEME_KEY, theme);

      if (icon) {
        icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
      }

      /* Update aria-label to describe the NEXT action */
      if (toggleBtn) {
        toggleBtn.setAttribute(
          'aria-label',
          theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
        );
      }
    }

    /* Sync icon/label with current theme on load */
    applyTheme(savedTheme);

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });
    }
  });
})();
