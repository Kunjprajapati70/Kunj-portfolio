/**
 * projects.js
 * Project and certification data, rendering, and filtering.
 *
 * Fixed:
 *  - XSS: all user-controlled strings sanitized via escapeHTML() before innerHTML injection
 *  - observeRevealElements called via window.observeRevealElements (set by scroll.js)
 *  - Filter buttons update aria-pressed state
 *  - Project card uses aria-label for accessible overlay buttons
 *  - Certification "View" links properly marked as external
 */

/* ============================================
   SANITIZE UTILITY (prevents XSS in innerHTML)
   ============================================ */
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ============================================
   PROJECT DATA
   ============================================ */
const PROJECTS = [
  {
    id: 1,
    name: 'E-Commerce Platform',
    category: 'fullstack',
    description: 'A full-featured online shopping platform with cart, payments, authentication, and admin dashboard.',
    image: 'images/projects/ecommerce.jpg',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    id: 2,
    name: 'Portfolio Generator',
    category: 'frontend',
    description: 'A drag-and-drop portfolio builder with real-time preview and export to HTML/PDF.',
    image: 'images/projects/portfolio-gen.jpg',
    tech: ['HTML5', 'CSS3', 'Vanilla JS'],
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    id: 3,
    name: 'REST API Service',
    category: 'backend',
    description: 'Scalable RESTful API with JWT auth, rate limiting, caching, and Swagger documentation.',
    image: 'images/projects/api.jpg',
    tech: ['Node.js', 'Express', 'PostgreSQL', 'Redis'],
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    id: 4,
    name: 'Real-Time Chat App',
    category: 'fullstack',
    description: 'WebSocket-powered chat application with rooms, direct messages, and file sharing.',
    image: 'images/projects/chat.jpg',
    tech: ['Socket.io', 'Node.js', 'React', 'MongoDB'],
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    id: 5,
    name: 'Weather Dashboard',
    category: 'frontend',
    description: 'Beautiful weather app with 7-day forecast, maps integration, and geolocation support.',
    image: 'images/projects/weather.jpg',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'OpenWeather API'],
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    id: 6,
    name: 'Task Management API',
    category: 'backend',
    description: 'GraphQL API for task management with subscriptions, file uploads, and team collaboration.',
    image: 'images/projects/tasks.jpg',
    tech: ['GraphQL', 'Apollo', 'PostgreSQL', 'TypeScript'],
    github: 'https://github.com',
    demo: 'https://example.com',
  },
];

/* ============================================
   CERTIFICATION DATA
   ============================================ */
const CERTIFICATIONS = [
  { name: 'AWS Certified Developer',    org: 'Amazon Web Services', year: '2023', icon: 'fab fa-aws',        link: '#' },
  { name: 'Meta Front-End Developer',   org: 'Meta / Coursera',     year: '2023', icon: 'fab fa-react',      link: '#' },
  { name: 'Google UX Design',           org: 'Google / Coursera',   year: '2022', icon: 'fab fa-google',     link: '#' },
  { name: 'MongoDB Developer',          org: 'MongoDB University',  year: '2022', icon: 'fas fa-database',   link: '#' },
  { name: 'JavaScript Algorithms',      org: 'freeCodeCamp',        year: '2021', icon: 'fab fa-js',         link: '#' },
  { name: 'Responsive Web Design',      org: 'freeCodeCamp',        year: '2021', icon: 'fas fa-mobile-alt', link: '#' },
];

/* ============================================
   RENDER PROJECTS
   ============================================ */
function renderProjects(filter) {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  const list = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === filter);

  if (list.length === 0) {
    grid.innerHTML = '<p class="no-results" style="text-align:center;color:var(--text-muted);padding:2rem;">No projects found for this category.</p>';
    return;
  }

  grid.innerHTML = list.map(p => {
    const safeName  = escapeHTML(p.name);
    const safeDesc  = escapeHTML(p.description);
    const safeCat   = escapeHTML(p.category);
    const safeGh    = escapeHTML(p.github);
    const safeDemo  = escapeHTML(p.demo);
    const safeImg   = escapeHTML(p.image);
    const safeTech  = p.tech.map(t => `<span class="tech-tag">${escapeHTML(t)}</span>`).join('');

    return `
    <article class="project-card reveal" data-category="${safeCat}">
      <div class="project-img">
        <img
          src="${safeImg}"
          alt="${safeName} project screenshot"
          loading="lazy"
          width="600"
          height="200"
        />
        <div class="project-img-overlay">
          <a href="${safeGh}" target="_blank" rel="noopener noreferrer" class="overlay-btn" aria-label="View ${safeName} on GitHub (opens in new tab)">
            <i class="fab fa-github" aria-hidden="true"></i>
          </a>
          <a href="${safeDemo}" target="_blank" rel="noopener noreferrer" class="overlay-btn" aria-label="View ${safeName} live demo (opens in new tab)">
            <i class="fas fa-external-link-alt" aria-hidden="true"></i>
          </a>
        </div>
      </div>
      <div class="project-body">
        <p class="project-category" aria-label="Category: ${safeCat}">${safeCat}</p>
        <h3 class="project-name">${safeName}</h3>
        <p class="project-desc">${safeDesc}</p>
        <div class="project-tech" aria-label="Technologies used">${safeTech}</div>
        <div class="project-links">
          <a href="${safeGh}" target="_blank" rel="noopener noreferrer" class="project-link">
            <i class="fab fa-github" aria-hidden="true"></i> GitHub
          </a>
          <a href="${safeDemo}" target="_blank" rel="noopener noreferrer" class="project-link">
            <i class="fas fa-rocket" aria-hidden="true"></i> Live Demo
          </a>
        </div>
      </div>
    </article>`;
  }).join('');

  /* Trigger reveal for newly injected cards */
  if (typeof window.observeRevealElements === 'function') {
    window.observeRevealElements();
  }
}

/* ============================================
   RENDER CERTIFICATIONS
   ============================================ */
function renderCertifications() {
  const grid = document.getElementById('certsGrid');
  if (!grid) return;

  grid.innerHTML = CERTIFICATIONS.map(c => {
    const safeName = escapeHTML(c.name);
    const safeOrg  = escapeHTML(c.org);
    const safeYear = escapeHTML(c.year);
    const safeIcon = escapeHTML(c.icon);
    const safeLink = escapeHTML(c.link);

    const isExternal = safeLink !== '#';
    const linkAttrs  = isExternal
      ? `target="_blank" rel="noopener noreferrer" aria-label="View ${safeName} certificate (opens in new tab)"`
      : `aria-label="View ${safeName} certificate"`;

    return `
    <article class="cert-card reveal">
      <div class="cert-img" aria-hidden="true">
        <div class="cert-img-placeholder">
          <i class="${safeIcon}"></i>
        </div>
      </div>
      <div class="cert-body">
        <p class="cert-org">${safeOrg}</p>
        <h3 class="cert-name">${safeName}</h3>
        <p class="cert-year"><i class="fas fa-calendar-alt" aria-hidden="true"></i> ${safeYear}</p>
        <a href="${safeLink}" ${linkAttrs} class="cert-link">
          View Certificate <i class="fas fa-arrow-right" aria-hidden="true"></i>
        </a>
      </div>
    </article>`;
  }).join('');

  if (typeof window.observeRevealElements === 'function') {
    window.observeRevealElements();
  }
}

/* ============================================
   PROJECT FILTER
   ============================================ */
function initProjectFilter() {
  const btns = document.querySelectorAll('.filter-btn');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      /* Update active state and aria-pressed */
      btns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      renderProjects(btn.dataset.filter);
    });
  });
}

/* ============================================
   INIT
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderProjects('all');
  renderCertifications();
  initProjectFilter();
});
