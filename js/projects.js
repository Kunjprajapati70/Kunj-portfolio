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
    name: 'Airport Management System',
    category: 'fullstack',
    description: 'Developed a full-stack Airport Management System that streamlines flight scheduling, passenger management, staff operations, and airport administration using the MERN stack.',
    image: 'images/projects/airportimg.png',
    tech: ['React', 'Vite', 'Tailwind css', 'Node.js', 'Express.js', 'JWT', 'Socket.IO', 'MongoDB'],
    github: 'https://github.com/Kunjprajapati70/Airport-managemant',
    demo: 'https://airport-managemant-1.onrender.com',
  },
  {
    id: 2,
    name: 'Web-Extnsion',
    category: 'fullstack',
    description: 'Developed a web extension for hackathon that can help to learners to analyze their performance and provide them a report of their online learning.',
    image: 'images/projects/eximg.png',
    tech: ['HTML5', 'CSS3', 'JS', 'React.js', 'Vite', 'python', 'Flask', 'Cors'],
    github: 'https://github.com/Kunjprajapati70/web-extension-hackathone',
    demo: 'https://example.com',
  },
  {
    id: 3,
    name: 'Transport Management System',
    category: 'fullstack',
    description: 'Developed a Transport Management System (TMS) during the ODOO Hackathon to streamline fleet operations, including vehicle tracking, trip scheduling, driver management, fuel logging, and maintenance records.',
    image: 'images/projects/tmsimg.png',
    tech: ['Node.js', 'Express', 'MongoDB', 'JSON'],
    github: 'https://github.com/Kunjprajapati70/TransitOps-odoo-hack',
    demo: 'https://odoo-dupli-main.onrender.com',
  },
  {
    id: 4,
    name: 'Garage Management System',
    category: 'fullstack',
    description: 'A full-stack web application for managing garage operations, including vehicle tracking, service scheduling, and inventory management.',
    image: 'images/projects/gms.png',
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'React.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/Kunjprajapati70/garage-management-system.git',
    demo: 'https://kunj-gms.vercel.app',
  },
  {
    id: 5,
    name: 'ERP-System',
    category: 'fullstack',
    description: 'A full-stack MERN ERP web application built to streamline business operations—including inventory, sales/purchase orders, GRN tracking, and PDF invoicing—with role-based access control and real-time analytics.',
    image: 'images/projects/erp.png',
    tech: ['HTML5', 'CSS3', 'JavaScript','React.js', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/Kunjprajapati70/ERP-MS.git',
    demo: 'https://kunj-erp.vercel.app',
  },
  // {
  //   id: 6,
  //   name: 'CRM-Software',
  //   category: 'fullstack',
  //   description: 'A full-stack CRM web application built with Java (Spring Boot), React.js, and MySQL to streamline lead tracking, customer management, task workflows, and sales pipelines with JWT-based role-based security.',
  //   image: 'images/projects/crm.png',
  //   tech: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
  //   github: 'https://github.com/Kunjprajapati70/ERP-MS.git',
  //   demo: 'https://kunj-erp.vercel.app',
  // },
  {
    id: 6,
    name: 'Bookstore Management System',
    category: 'fullstack',
    description: 'A full-stack MERN bookstore web application built to streamline business operations—including inventory, sales/purchase orders, GRN tracking, and PDF invoicing—with role-based access control and real-time analytics.',
    image: 'images/projects/bms.png',
    tech: ['HTML5', 'CSS3', 'JavaScript','React.js', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/Kunjprajapati70/Book-store-management.git',
    demo: 'https://bookstore-management-kunj.vercel.app',
  },
];

/* ============================================
   CERTIFICATION DATA
   ============================================ */
const CERTIFICATIONS = [
  { name: 'Foundation of Coding Full-Stack',    org: 'Microsoft/Coursera', year: '2026', icon: 'fas fa-code',        link: 'images/certificates/fsmicro.jpeg' },
  { name: 'Machine Learning',   org: 'IEEE',     year: '2026', icon: 'fas fa-brain',      link: 'images/certificates/ml.jpeg' },
  { name: 'Website Development with Wordpress',           org: 'Coursera',   year: '2026', icon: 'fab fa-wordpress',     link: 'images/certificates/wp.jpeg' },
  { name: 'Microsoft Excel',          org: 'Coursera',  year: '2026', icon: 'fas fa-file-excel',   link: 'images/certificates/excel.jpeg' },
  { name: 'JavaScript',      org: 'Scaler',        year: '2025', icon: 'fab fa-js',         link: 'images/certificates/js.jpeg' },
  { name: 'Java',      org: 'Scaler',        year: '2024', icon: 'fab fa-java', link: 'images/certificates/java.jpeg' },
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
