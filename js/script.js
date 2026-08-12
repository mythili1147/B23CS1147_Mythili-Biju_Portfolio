'use strict';

/* ===========================================================
   DATA — skills & projects live here as plain JS data.
   Nothing below is hard-coded into the HTML; it's rendered
   into the DOM at runtime from these arrays/objects.
   =========================================================== */

const coreSkills = [
  { name: 'Python', level: 85 },
  { name: 'Machine Learning (Scikit-learn)', level: 80 },
  { name: 'React.js / Node.js', level: 78 },
  { name: 'JavaScript', level: 70 },
];

const toolSkills = [
  'Python', 'C', 'Java', 'React.js', 'Node.js', 'Express.js',
  'MongoDB', 'MySQL', 'HTML', 'CSS', 'Flask', 'OpenCV', 'Streamlit', 'Scikit-Learn',
];

const projects = [
  {
    id: 'stampede',
    title: 'Stampede Detection & Early Warning System',
    description:
      'AI-based crowd monitoring system for early stampede-risk detection from video. ' +
      'Extracts crowd density with CSRNet and motion features via Optical Flow, engineers ' +
      '22 behavioural indicators over 10-second sliding windows, and classifies risk with a ' +
      'Gradient Boosting model — with a Flask dashboard for live alerts.',
    tech: ['Python', 'OpenCV', 'Flask', 'Scikit-Learn'],
    thumbColor: '#1B2A4A',
    codeUrl: 'https://github.com/mythilibiju/stampede_detection',
  },
  {
    id: 'activity',
    title: 'Activity Points Tracker',
    description:
      'A college tool that automates activity-point tracking. Uses OCR to read certificates ' +
      'and calculate points, lets students upload certificates for real-time updates, and gives ' +
      'teachers a simple interface to add students and verify submissions.',
    tech: ['JavaScript', 'Tesseract.js', 'OCR', 'HTML', 'CSS', 'React.js', 'Node.js', 'Express.js', 'MongoDB'],
    thumbColor: '#0EA5A0',
    codeUrl: 'https://github.com/mythilibiju/activity_point_tracker',
  },
  {
    id: 'bookstore',
    title: 'Bookstore Management System',
    description:
      'Full-stack MERN app for managing bookstore operations — a React UI for browsing and ' +
      'renting titles, secure user/admin login, RESTful APIs in Node.js and Express, and ' +
      'MongoDB for storage.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    thumbColor: '#E8963B',
    codeUrl: 'https://github.com/mythilibiju/book-store-mern',
  },
];

/* ===========================================================
   RENDER: skills (description list + tool chips)
   =========================================================== */
const renderSkills = () => {
  const dl = document.getElementById('skillDl');
  dl.innerHTML = coreSkills
    .map(
      ({ name, level }) => `
      <div>
        <dt><span>${name}</span><span>${level}%</span></dt>
        <dd><span style="width:${level}%"></span></dd>
      </div>`
    )
    .join('');

  const toolsList = document.getElementById('skillTools');
  toolsList.innerHTML = toolSkills.map((tool) => `<li>${tool}</li>`).join('');
};

/* ===========================================================
   RENDER: project cards (data-driven, per B1)
   =========================================================== */
const renderProjects = (list = projects) => {
  const grid = document.getElementById('projectGrid');

  grid.innerHTML = list
    .map(({ title, description, tech, thumbColor, demoUrl, codeUrl }) => `
      <article class="project-card">
        <div class="project-body">
          <h3>${title}</h3>
          <p>${description}</p>
          <div class="tag-row">
            ${tech.map((t) => `<span>${t}</span>`).join('')}
          </div>
          <div class="project-links">
            
            <a href="${codeUrl}" target="_blank" rel="noopener">Source code ↗</a>
          </div>
        </div>
      </article>`)
    .join('');
};

/* ===========================================================
   RENDER + WIRE: project filter buttons (event handling #1)
   =========================================================== */
const renderFilters = () => {
  const uniqueTech = [...new Set(projects.flatMap((p) => p.tech))];
  const filters = ['All', ...uniqueTech];
  const filterBar = document.getElementById('projectFilters');

  filterBar.innerHTML = filters
    .map((tech, i) => `<button class="filter-btn${i === 0 ? ' active' : ''}" data-filter="${tech}">${tech}</button>`)
    .join('');

  filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    filterBar.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const { filter } = btn.dataset;
    const filtered = filter === 'All' ? projects : projects.filter((p) => p.tech.includes(filter));
    renderProjects(filtered);
  });
};

/* ===========================================================
   EVENT HANDLING #2: mobile nav toggle (hamburger)
   =========================================================== */
const initNavToggle = () => {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('siteNav');

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // close menu after tapping a link (mobile UX)
  nav.querySelectorAll('a').forEach((link) =>
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );
};

/* ===========================================================
   EVENT HANDLING #3 + STORAGE (B4): theme switch, persisted
   =========================================================== */
const initThemeToggle = () => {
  const toggleBtn = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  const root = document.documentElement;

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    icon.textContent = theme === 'dark' ? '◑' : '◐';
    localStorage.setItem('mb-theme', theme);
  };

  // restore saved preference, or fall back to system preference
  const saved = localStorage.getItem('mb-theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (systemPrefersDark ? 'dark' : 'light'));

  toggleBtn.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
};

/* ===========================================================
   EVENT HANDLING #4: scroll-to-top button
   =========================================================== */
const initScrollTop = () => {
  const btn = document.getElementById('scrollTop');
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
};

/* ===========================================================
   B3: Contact form validation with regex, inline messages,
   no page reload.
   =========================================================== */
const validators = {
  name: {
    regex: /^[A-Za-z][A-Za-z\s'-]{1,49}$/,
    message: 'Enter a name using letters only (2–50 characters).',
  },
  email: {
    regex: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
    message: 'Enter a valid email address, like you@example.com.',
  },
  message: {
    regex: /^.{10,500}$/s,
    message: 'Message should be between 10 and 500 characters.',
  },
};

const validateField = (fieldName, value) => {
  const { regex, message } = validators[fieldName];
  const trimmed = value.trim();
  const valid = regex.test(trimmed);

  const input = document.getElementById(fieldName);
  const errorEl = document.getElementById(`${fieldName}Error`);

  input.closest('.form-row').classList.toggle('invalid', !valid);
  errorEl.textContent = valid ? '' : message;

  return valid;
};

const initContactForm = () => {
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');
  const fieldNames = ['name', 'email', 'message'];

  // live validation as the user types
  fieldNames.forEach((field) => {
    const input = document.getElementById(field);
    input.addEventListener('input', ({ target: { value } }) => {
      if (value.trim().length > 0) validateField(field, value);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // no page reload

    const values = fieldNames.reduce((acc, field) => {
      acc[field] = document.getElementById(field).value;
      return acc;
    }, {});

    const results = fieldNames.map((field) => validateField(field, values[field]));
    const allValid = results.every(Boolean);

    if (!allValid) {
      successMsg.textContent = '';
      return;
    }

    // Simulated send — no backend in this vanilla assignment build.
    const { name } = values;
    successMsg.textContent = `Thanks, ${name}! Your message has been noted — I'll reply by email soon.`;
    form.reset();
    fieldNames.forEach((field) => document.getElementById(field).closest('.form-row').classList.remove('invalid'));
  });
};

/* ===========================================================
   MISC: footer year
   =========================================================== */
const setFooterYear = () => {
  document.getElementById('year').textContent = new Date().getFullYear();
};

/* ===========================================================
   INIT
   =========================================================== */
document.addEventListener('DOMContentLoaded', () => {
  renderSkills();
  renderFilters();
  renderProjects();
  initNavToggle();
  initThemeToggle();
  initScrollTop();
  initContactForm();
  setFooterYear();
});
