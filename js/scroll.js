/**
 * scroll.js
 * Handles: sticky navbar, scroll progress, reveal animations,
 * active nav highlight, skill bars, counters, smooth scroll, back-to-top.
 *
 * Fixed:
 *  - All DOM queries moved inside DOMContentLoaded (no more null globals)
 *  - observeRevealElements only re-observes NEW elements, not already-visible ones
 *  - Counter animation uses elapsed-time approach for display-rate independence
 *  - window.observeRevealElements exported for projects.js
 */
document.addEventListener('DOMContentLoaded', () => {

  /* ---- DOM refs ---- */
  const navbar    = document.getElementById('navbar');
  const scrollBar = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');
  const navLinks  = document.querySelectorAll('.nav-link');
  const sections  = document.querySelectorAll('section[id]');

  /* ============================================
     SCROLL PROGRESS BAR
     ============================================ */
  function updateScrollProgress() {
    const scrollTop  = window.scrollY;
    const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
    const pct        = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (scrollBar) scrollBar.style.width = pct + '%';
  }

  /* ============================================
     STICKY NAVBAR
     ============================================ */
  function handleNavbarScroll() {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
  }

  /* ============================================
     BACK-TO-TOP VISIBILITY
     ============================================ */
  function handleBackToTop() {
    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 500);
  }

  /* ============================================
     ACTIVE NAV LINK
     ============================================ */
  function updateActiveNav() {
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 90) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      const isActive = link.getAttribute('href') === '#' + current;
      link.classList.toggle('active', isActive);
      link.setAttribute('aria-current', isActive ? 'true' : 'false');
    });
  }

  /* ============================================
     REVEAL ON SCROLL (Intersection Observer)
     Only observes elements that are NOT yet visible.
     ============================================ */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );

  function observeRevealElements() {
    /* Only observe elements that haven't been revealed yet */
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
      revealObserver.observe(el);
    });
  }

  /* ============================================
     SKILL BAR ANIMATION
     ============================================ */
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.skill-fill').forEach(fill => {
            fill.style.width = (fill.dataset.width || 0) + '%';
          });
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  function observeSkillSections() {
    document.querySelectorAll('.skills-category').forEach(cat => skillObserver.observe(cat));
  }

  /* ============================================
     COUNTER ANIMATION
     Uses elapsed time so speed is display-rate independent.
     ============================================ */
  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 1800; /* ms */
    const start    = performance.now();

    function step(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      /* Ease-out: fast start, slow finish */
      const value    = Math.floor(progress * (2 - progress) * target);
      el.textContent = value;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.counter').forEach(animateCounter);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  function observeCounters() {
    document.querySelectorAll('.about-stats, .about-img-badge').forEach(c => counterObserver.observe(c));
  }

  /* ============================================
     SMOOTH SCROLL
     ============================================ */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const href   = anchor.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ============================================
     BACK TO TOP CLICK
     ============================================ */
  function initBackToTop() {
    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ============================================
     THROTTLE UTILITY
     ============================================ */
  function throttle(fn, ms) {
    let last = 0;
    return function (...args) {
      const now = Date.now();
      if (now - last >= ms) {
        last = now;
        fn.apply(this, args);
      }
    };
  }

  /* ============================================
     SCROLL EVENT (throttled to ~60fps)
     ============================================ */
  const onScroll = throttle(() => {
    updateScrollProgress();
    handleNavbarScroll();
    handleBackToTop();
    updateActiveNav();
  }, 16);

  window.addEventListener('scroll', onScroll, { passive: true });

  /* ============================================
     INIT
     ============================================ */
  observeRevealElements();
  observeSkillSections();
  observeCounters();
  initSmoothScroll();
  initBackToTop();

  /* Run once immediately to set initial state */
  updateScrollProgress();
  handleNavbarScroll();
  handleBackToTop();
  updateActiveNav();

  /* Export for projects.js to call after DOM injection */
  window.observeRevealElements = observeRevealElements;

});
