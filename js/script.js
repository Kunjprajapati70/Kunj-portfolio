/**
 * script.js - Core UI: mobile menu, copyright year, stagger animations.
 *
 * Fixed:
 *  - staggerCards now uses a MutationObserver to handle dynamically injected cards
 *    instead of relying on a fragile setTimeout race with projects.js
 */
document.addEventListener('DOMContentLoaded', () => {

  /* ============================================
     MOBILE MENU (Hamburger)
     ============================================ */
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('navMenu');

  function closeMenu() {
    if (!navMenu || !hamburger) return;
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open navigation menu');
  }

  function openMenu() {
    if (!navMenu || !hamburger) return;
    navMenu.classList.add('open');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.setAttribute('aria-label', 'Close navigation menu');
  }

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.contains('open') ? closeMenu() : openMenu();
    });

    /* Close on nav link click */
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    /* Close on outside click */
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') &&
          !hamburger.contains(e.target) &&
          !navMenu.contains(e.target)) {
        closeMenu();
      }
    });

    /* Close on Escape key */
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        closeMenu();
        hamburger.focus();
      }
    });
  }

  /* ============================================
     AUTO COPYRIGHT YEAR
     ============================================ */
  const yearEl = document.getElementById('copyrightYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ============================================
     STAGGER DELAYS FOR CARDS
     Uses MutationObserver so it reacts to dynamically injected cards
     from projects.js instead of guessing with setTimeout.
     ============================================ */
  function applyStagger(cards, moduloCount) {
    cards.forEach((card, i) => {
      card.style.transitionDelay = (i % moduloCount * 0.08) + 's';
    });
  }

  function staggerAll() {
    applyStagger(document.querySelectorAll('.project-card'), 3);
    applyStagger(document.querySelectorAll('.cert-card'),    3);
  }

  /* Watch #projectsGrid and #certsGrid for child changes */
  const gridObserver = new MutationObserver(staggerAll);
  const observeGrid  = id => {
    const el = document.getElementById(id);
    if (el) gridObserver.observe(el, { childList: true });
  };

  observeGrid('projectsGrid');
  observeGrid('certsGrid');

  /* Also stagger timeline cards once at load */
  document.querySelectorAll('.timeline-item').forEach((item, i) => {
    const card = item.querySelector('.timeline-card');
    if (card) card.style.transitionDelay = (i * 0.1) + 's';
  });

  /* Re-stagger after filter button clicks */
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => setTimeout(staggerAll, 50));
  });

});
