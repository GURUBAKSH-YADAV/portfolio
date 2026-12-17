/* ==========================================================================
   Gurubaksh Yadav | Portfolio: script.js
   1. Project data   2. Rendering   3. Filters   4. Mobile menu   5. Init
   ========================================================================== */
'use strict';

/* ---------- 1. Project data ----------
   Add a new object to this array and a new card appears automatically.
   Required:  title, description, tags, link
   Optional:  tagline, subtitle, kind, note, capabilities (array), linkLabel
   Tags: "all" (always include), "web" = Web & Tools, "sec" = Security & Data */
const projects = [
  {
    title: 'PRAGYA',
    tagline: 'A space for self-awareness and thoughtful reflection.',
    description: 'A self-awareness and mind-training web application built on the idea that understanding our thoughts and responses helps us make more intentional choices. Users can explore as guests; account features are available when Supabase is configured. The name draws on Prajñā (प्रज्ञा), a Sanskrit word for wisdom and insight.',
    tags: ['all', 'web'],
    link: 'https://pragya-within.vercel.app/',
    linkLabel: 'Live Demo of PRAGYA →'
  },
  {
    title: 'TATHYA',
    subtitle: 'Secure Case, Evidence & Legal Document Management System',
    tagline: 'Secure Evidence. Verifiable Integrity. Accountable Access.',
    kind: 'Team project · SIH 2026',
    description: 'A case-centric platform concept for managing sensitive legal and investigation documents securely, combining secure storage, case-based access control, immutable versioning, cryptographic integrity checks, blockchain hash anchoring, audit trails, OCR search and a permission-aware AI assistant.',
    note: 'Smart India Hackathon 2026 prototype (problem statement SIH26190, NCRB / Ministry of Home Affairs, blockchain and cybersecurity). Hackathon prototype; not deployed or endorsed by any agency.',
    capabilities: [
      'Private object storage (MinIO)',
      'Case-based, membership access',
      'RBAC with five prototype roles',
      'Immutable document versions',
      'SHA-256 integrity fingerprints',
      'Blockchain hash anchoring on a local Ethereum node (documents are never stored on-chain)',
      'Append-only audit trail',
      'OCR and full-text search',
      'Permission-aware RAG assistant with source citations'
    ],
    tags: ['all', 'sec'],
    link: 'https://github.com/AYUSHDUBEY24/TATHYA--sih26-',
    linkLabel: 'GitHub Repository →'
  },
  {
    title: 'GitPulse',
    tagline: 'Engineering Health, At a Glance.',
    kind: 'Solo project',
    description: 'Analyzes software projects and public GitHub repositories to assess dependency health, security, maintenance activity, contributor concentration, testing and documentation. Produces an explainable Engineering Health Score alongside prioritized recommendations that help developers see what needs attention.',
    tags: ['all', 'web', 'sec'],
    link: 'https://gitpulse-live.vercel.app/',
    linkLabel: 'Live Demo of GitPulse →'
  },
  {
    title: 'OptiFlip',
    tagline: 'Same World. Different Colors.',
    description: 'A browser-based color vision simulator using a webcam and canvas. Offers Normal, Protanopia, Deuteranopia, Tritanopia and Achromatopsia modes, an intensity slider, original-versus-simulated viewing, snapshots, camera controls and fullscreen. Educational simulation, not a medical diagnostic tool.',
    tags: ['all', 'web'],
    link: 'https://optiflip.vercel.app/',
    linkLabel: 'Live Demo of OptiFlip →'
  },
  {
    title: 'FriendForDoc',
    tagline: 'Before you apply, know what you need.',
    description: 'Helps users find application requirements, check their readiness, prepare documents and explore relevant opportunities across engineering, medical, law, management, government jobs and scholarships.',
    tags: ['all', 'web'],
    link: 'https://friendfordoc.vercel.app/',
    linkLabel: 'Live Demo of FriendForDoc →'
  },
  {
    title: 'Panopter V2',
    tagline: 'Bring multiple documents together and provide one organised investigative view.',
    description: 'A document-based forensic investigation and evidence analysis platform designed to help users organise, examine, and review information collected from multiple investigation-related documents (invoices, purchase orders, receipts, reports, statements). Provides a structured workspace to manage investigations, upload documents, process content, organise findings, examine relationships, review chronological events, and generate reports.',
    tags: ['all', 'sec', 'web'],
    link: 'https://panopter-v2.vercel.app',
    linkLabel: 'Live Demo of Panopter V2 →'
  }
];

/* Filter buttons: key must match a tag used in `projects` */
const filters = [
  { key: 'all', label: 'All' },
  { key: 'web', label: 'Web & Tools' },
  { key: 'sec', label: 'Security & Data' }
];

let activeFilter = 'all';

/* ---------- 2. Rendering ---------- */

/* Small helper: create an element with optional class and text.
   Using textContent (not innerHTML) keeps the page safe and handles "&" correctly. */
function createEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

/* Build one project card (returns an <li> containing an <article>) */
function buildProjectCard(project) {
  const item = createEl('li', 'reveal');
  const card = createEl('article', 'card project');

  if (project.kind) card.appendChild(createEl('p', 'tag', project.kind));
  card.appendChild(createEl('h3', '', project.title));
  if (project.subtitle) card.appendChild(createEl('p', 'subtitle', project.subtitle));
  if (project.tagline) card.appendChild(createEl('p', 'tagline', project.tagline));
  card.appendChild(createEl('p', '', project.description));
  if (project.note) card.appendChild(createEl('p', 'note', project.note));

  if (Array.isArray(project.capabilities) && project.capabilities.length > 0) {
    const details = createEl('details');
    details.appendChild(createEl('summary', '', 'Architecture & capabilities'));
    const list = createEl('ul');
    project.capabilities.forEach(function (capability) {
      list.appendChild(createEl('li', '', capability));
    });
    details.appendChild(list);
    card.appendChild(details);
  }

  const link = createEl('a', 'link', project.linkLabel || 'View project →');
  link.href = project.link;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  card.appendChild(link);

  item.appendChild(card);
  return item;
}

/* Clears the container, then renders the cards that match the active filter */
function renderProjects() {
  const container = document.getElementById('project-grid');
  const status = document.getElementById('project-status');
  if (!container) return;

  container.innerHTML = '';                                   // clear first, so cards never duplicate

  const visible = projects.filter(function (project) {        // array.filter() does the filtering
    return project.tags.includes(activeFilter);
  });

  visible.forEach(function (project) {
    container.appendChild(buildProjectCard(project));
  });

  if (status) {
    status.textContent = visible.length === 0
      ? 'No projects in this category yet.'
      : 'Showing ' + visible.length + ' of ' + projects.length + ' projects';
  }
}

/* ---------- 3. Filter buttons ---------- */

function renderFilters() {
  const bar = document.getElementById('project-filters');
  if (!bar) return;

  bar.innerHTML = '';
  filters.forEach(function (filter) {
    const item = document.createElement('li');
    const button = createEl('button', 'filter-btn', filter.label);
    button.type = 'button';
    button.dataset.filter = filter.key;
    button.setAttribute('aria-pressed', String(filter.key === activeFilter));
    if (filter.key === activeFilter) button.classList.add('active');
    item.appendChild(button);
    bar.appendChild(item);
  });

  bar.addEventListener('click', function (event) {
    const button = event.target.closest('.filter-btn');
    if (!button) return;

    activeFilter = button.dataset.filter;
    bar.querySelectorAll('.filter-btn').forEach(function (other) {
      const isActive = other === button;
      other.classList.toggle('active', isActive);             // highlight the active filter
      other.setAttribute('aria-pressed', String(isActive));
    });
    renderProjects();
  });
}

/* ---------- 4. Mobile menu (hamburger) ---------- */

function initMenu() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('primary-nav');
  if (!toggle || !nav) return;

  function setMenu(open) {
    nav.classList.toggle('open', open);
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }

  toggle.addEventListener('click', function () {
    setMenu(!nav.classList.contains('open'));
  });

  /* Close automatically when any nav link is clicked */
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setMenu(false);
  });

  /* Close with Escape, and when clicking outside the menu */
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', function (event) {
    if (nav.classList.contains('open') && !nav.contains(event.target) && !toggle.contains(event.target)) {
      setMenu(false);
    }
  });

  /* Reset if the window grows to desktop size */
  window.matchMedia('(min-width: 48rem)').addEventListener('change', function (event) {
    if (event.matches) setMenu(false);
  });
}

/* ---------- 5. Init ---------- */
renderFilters();
renderProjects();
initMenu();

console.log('script.js loaded: portfolio is ready.');