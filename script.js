/* ==========================================================================
   Gurubaksh Yadav | Portfolio: script.js
   1. Project data   2. Rendering   3. Filters   4. Mobile menu
   5. Theme toggle (dark / light, saved in localStorage)
   6. Live GitHub repos (fetch + language filter + error handling)
   7. Init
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

/* ---------- 5. Theme toggle (dark / light) ----------
   The saved theme is applied by a tiny inline script at the top of <body> so there is
   no flash on load. This code keeps the button in sync and handles clicks. */

const THEME_KEY = 'theme';

function getTheme() {
  return document.body.classList.contains('light') ? 'light' : 'dark';
}

function applyTheme(theme) {
  const next = theme === 'light' ? 'light' : 'dark';
  document.body.classList.remove('dark', 'light');
  document.body.classList.add(next);

  /* Button label describes what the click will do */
  const button = document.getElementById('theme-toggle');
  if (button) {
    const label = next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    button.setAttribute('aria-label', label);
    button.setAttribute('title', label);
  }

  /* Keep the browser UI colour (mobile address bar) in step with the theme */
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', next === 'dark' ? '#24080C' : '#FAF4EC');
}

function initTheme() {
  const button = document.getElementById('theme-toggle');
  applyTheme(getTheme());                       // sync the button with the class already on <body>
  if (!button) return;

  button.addEventListener('click', function () {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);    // remember the choice
    } catch (error) {
      /* Storage can be blocked (private mode); the theme still works for this visit */
    }
  });
}

/* ---------- 6. Live GitHub repos ----------
   Shows a hand-picked set of 11 repositories (6 featured + 5 behind "Explore more").
   The list is fetched from the GitHub API and cached in sessionStorage for 10 minutes,
   so refreshing the page does not use up GitHub's request limit. */

const GITHUB_USER = 'GURUBAKSHYADAV-71218';
const REPOS_URL = 'https://api.github.com/users/' + GITHUB_USER + '/repos?per_page=100&sort=updated';

const REPO_CACHE_KEY = 'repos-cache-v1';
const REPO_CACHE_MS = 10 * 60 * 1000;     // 10 minutes

/* The repositories to show, in this order.
   FEATURED_REPOS appear straight away; MORE_REPOS stay hidden behind "Explore more".
   Names are matched to the GitHub API results (ignoring upper/lower case). */
const FEATURED_REPOS = ['Pragya', 'Remission', 'HackJudge', 'Tathya', 'optiflip', 'voiceops-2026'];
const MORE_REPOS = ['paylense', 'connect-X', 'IBM_Db2_TechX_Project_Submission', 'Nullpoint', 'OrbitHold-Customer-Churn-Platform'];

let allRepos = [];          // the curated repos (each has a .group of 'featured' or 'more')
let repoLanguage = 'all';   // current language filter
let repoSort = 'featured';  // current sort order
let moreOpen = false;       // is "Explore more" expanded?
let repoFetchedAt = 0;      // when the data was fetched (ms)
let repoFromCache = false;  // true when the list came from sessionStorage

/* ----- sessionStorage cache (every call is wrapped: storage can be blocked) ----- */

/* Keep only the fields the cards use, so the cached copy stays small */
function slimRepo(repo) {
  return {
    name: repo.name,
    html_url: repo.html_url,
    homepage: repo.homepage,
    description: repo.description,
    language: repo.language,
    stargazers_count: repo.stargazers_count,
    forks_count: repo.forks_count,
    fork: repo.fork,
    pushed_at: repo.pushed_at,
    updated_at: repo.updated_at
  };
}

function readRepoCache() {
  try {
    const raw = sessionStorage.getItem(REPO_CACHE_KEY);
    if (!raw) return null;
    const cached = JSON.parse(raw);
    const fresh = cached && Array.isArray(cached.data) && (Date.now() - cached.time) < REPO_CACHE_MS;
    return fresh ? cached : null;
  } catch (error) {
    return null;
  }
}

function writeRepoCache(data) {
  try {
    sessionStorage.setItem(REPO_CACHE_KEY, JSON.stringify({ time: Date.now(), data: data.map(slimRepo) }));
  } catch (error) { /* storage full or blocked: the page works without a cache */ }
}

function clearRepoCache() {
  try { sessionStorage.removeItem(REPO_CACHE_KEY); } catch (error) { /* ignore */ }
}

/* ----- page states ----- */

/* Show only one of: loading message, error box, or the repo list */
function setRepoState(state) {
  const status = document.getElementById('repo-status');
  const error = document.getElementById('repo-error');
  const controls = document.getElementById('repo-controls');
  const grid = document.getElementById('repo-grid');

  if (status) {
    status.hidden = state !== 'loading';
    status.classList.toggle('loading', state === 'loading');
    if (state === 'loading') status.textContent = 'Loading repositories...';
  }
  if (error) error.hidden = state !== 'error';
  if (controls) controls.hidden = state !== 'ready';

  /* Clear both grids and hide the "Explore more" area whenever the list is not ready */
  if (state !== 'ready') {
    if (grid) grid.innerHTML = '';
    const moreGrid = document.getElementById('repo-grid-more');
    const moreRow = document.getElementById('repo-more-row');
    if (moreGrid) { moreGrid.innerHTML = ''; moreGrid.hidden = true; }
    if (moreRow) moreRow.hidden = true;
  }
}

function showRepoError(message) {
  const text = document.getElementById('repo-error-text');
  if (text) text.textContent = message;
  setRepoState('error');
}

/* Turn a failed request into a friendly, specific message */
function describeRepoError(error) {
  if (error && error.name === 'AbortError') {
    return 'GitHub took too long to respond. Please check your connection and try again.';
  }
  if (error && error.status === 403) {
    return 'GitHub is limiting requests from this network right now. Please try again in a little while.';
  }
  if (error && error.status === 404) {
    return 'I couldn’t find that GitHub profile.';
  }
  if (error && error.status) {
    return 'GitHub returned an unexpected response (' + error.status + '). Please try again.';
  }
  return 'I couldn’t reach GitHub right now. Please check your connection and try again.';
}

/* Pick the curated repositories out of everything GitHub returned.
   Exact name first; if a name is not found, accept a repo whose name starts with it
   (for example "paylense" also matches "paylense-analytics"). */
function curateRepos(data) {
  function find(name) {
    const key = name.toLowerCase();
    return data.find(function (repo) { return repo.name.toLowerCase() === key; }) ||
           data.find(function (repo) { return repo.name.toLowerCase().startsWith(key); });
  }

  const missing = [];
  function pick(names, group) {
    return names.map(function (name) {
      const repo = find(name);
      if (!repo) missing.push(name);
      return repo ? Object.assign({}, repo, { group: group }) : null;
    }).filter(Boolean);
  }

  const curated = pick(FEATURED_REPOS, 'featured').concat(pick(MORE_REPOS, 'more'));
  if (missing.length > 0) console.warn('Repos not found on GitHub (check the names):', missing.join(', '));

  if (curated.length > 0) return curated;

  /* Safety net: if none of the names matched, show the 11 most recently updated repos instead */
  return data.slice(0, 11).map(function (repo, index) {
    return Object.assign({}, repo, { group: index < 6 ? 'featured' : 'more' });
  });
}

/* Use a list of repos (fresh from GitHub or from the cache) and draw the section */
function showRepos(data, fetchedAt, fromCache) {
  allRepos = curateRepos(data);

  if (allRepos.length === 0) {
    showRepoError('No public repositories were found on this GitHub profile yet. Please try again in a moment.');
    return;
  }

  repoFetchedAt = fetchedAt;
  repoFromCache = fromCache;
  populateLanguageOptions();
  setRepoState('ready');
  renderRepos();
}

/* Load the repos. Uses the 10-minute cache unless refresh is true (Refresh and Try again buttons). */
async function loadRepos(refresh) {
  setRepoState('loading');

  if (refresh) {
    clearRepoCache();
  } else {
    const cached = readRepoCache();
    if (cached) {
      showRepos(cached.data, cached.time, true);
      return;
    }
  }

  const controller = new AbortController();
  const timer = setTimeout(function () { controller.abort(); }, 10000);   // give up after 10 seconds

  try {
    const response = await fetch(REPOS_URL, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal
    });

    if (!response.ok) {
      const failure = new Error('GitHub request failed');
      failure.status = response.status;
      throw failure;
    }

    const data = await response.json();
    const list = Array.isArray(data) ? data : [];

    if (list.length > 0) writeRepoCache(list);    // never cache an empty answer
    showRepos(list, Date.now(), false);

    /* The buttons that triggered a reload were hidden while loading: return keyboard focus */
    if (refresh) {
      const refreshButton = document.getElementById('repo-refresh');
      if (refreshButton && !refreshButton.closest('[hidden]')) refreshButton.focus({ preventScroll: true });
    }
  } catch (error) {
    console.warn('GitHub repos could not be loaded:', error.message || error);
    allRepos = [];
    showRepoError(describeRepoError(error));
  } finally {
    clearTimeout(timer);
  }
}

/* ----- language filter, cards, rendering ----- */

/* Repos without a language count as "Other" */
function repoLang(repo) {
  return repo.language || 'Other';
}

/* Fill the language <select> from the unique languages in the curated repos */
function populateLanguageOptions() {
  const select = document.getElementById('repo-language');
  if (!select) return;

  const languages = Array.from(new Set(allRepos.map(repoLang))).sort(function (a, b) {
    if (a === 'Other') return 1;                  // keep "Other" last
    if (b === 'Other') return -1;
    return a.localeCompare(b);
  });

  select.innerHTML = '';
  const all = createEl('option', '', 'All Languages');
  all.value = 'all';
  select.appendChild(all);

  languages.forEach(function (language) {
    const option = createEl('option', '', language);
    option.value = language;
    select.appendChild(option);
  });

  /* If the previous language no longer exists after a reload, fall back to All */
  if (!languages.includes(repoLanguage)) repoLanguage = 'all';
  select.value = repoLanguage;
}

function formatRepoDate(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

/* GitHub "homepage" values are free text: only accept something that is a real web address */
function safeHomepage(value) {
  if (!value || typeof value !== 'string') return '';
  const text = value.trim();
  const candidate = /^https?:\/\//i.test(text) ? text : 'https://' + text;
  try {
    const url = new URL(candidate);
    return (url.protocol === 'https:' || url.protocol === 'http:') && url.hostname.includes('.') ? url.href : '';
  } catch (error) {
    return '';
  }
}

function buildRepoCard(repo) {
  const item = createEl('li', 'reveal');
  const card = createEl('article', 'card repo');

  const heading = createEl('h3');
  /* A zero-width space after each underscore lets very long names wrap at the underscores */
  const nameLink = createEl('a', '', repo.name.replace(/_/g, '_\u200b'));
  nameLink.href = repo.html_url;
  nameLink.target = '_blank';
  nameLink.rel = 'noopener noreferrer';
  heading.appendChild(nameLink);
  card.appendChild(heading);

  /* Null descriptions get a friendly fallback */
  card.appendChild(createEl('p', '', repo.description || 'No description yet'));

  const meta = createEl('ul', 'repo-meta');
  meta.appendChild(createEl('li', 'lang', repoLang(repo)));
  meta.appendChild(createEl('li', '', '★ ' + (repo.stargazers_count || 0)));
  const forks = repo.forks_count || 0;
  meta.appendChild(createEl('li', '', forks + (forks === 1 ? ' fork' : ' forks')));
  const updated = formatRepoDate(repo.pushed_at || repo.updated_at);
  if (updated) meta.appendChild(createEl('li', '', 'Updated ' + updated));
  card.appendChild(meta);

  const links = createEl('p', 'repo-links');
  const repoLink = createEl('a', '', 'View on GitHub →');
  repoLink.href = repo.html_url;
  repoLink.target = '_blank';
  repoLink.rel = 'noopener noreferrer';
  links.appendChild(repoLink);

  const homepage = safeHomepage(repo.homepage);          // only shown when the repo has one
  if (homepage) {
    const siteLink = createEl('a', '', 'Live site →');
    siteLink.href = homepage;
    siteLink.target = '_blank';
    siteLink.rel = 'noopener noreferrer';
    links.appendChild(siteLink);
  }
  card.appendChild(links);

  item.appendChild(card);
  return item;
}

/* Sort a list. "featured" keeps the order I chose above. */
function sortRepos(list) {
  const copy = list.slice();
  if (repoSort === 'featured') return copy;
  return copy.sort(function (a, b) {
    if (repoSort === 'stars' && (b.stargazers_count || 0) !== (a.stargazers_count || 0)) {
      return (b.stargazers_count || 0) - (a.stargazers_count || 0);
    }
    return new Date(b.pushed_at || b.updated_at) - new Date(a.pushed_at || a.updated_at);
  });
}

/* Filter by language, sort, then render both groups.
   Clears each grid first so cards never duplicate. */
function renderRepos() {
  const grid = document.getElementById('repo-grid');
  const moreGrid = document.getElementById('repo-grid-more');
  const moreRow = document.getElementById('repo-more-row');
  const moreButton = document.getElementById('repo-more-toggle');
  const status = document.getElementById('repo-status');
  if (!grid || !moreGrid) return;

  const matching = allRepos.filter(function (repo) {
    return repoLanguage === 'all' || repoLang(repo) === repoLanguage;
  });
  const featured = sortRepos(matching.filter(function (repo) { return repo.group === 'featured'; }));
  const more = sortRepos(matching.filter(function (repo) { return repo.group === 'more'; }));

  /* If the chosen language only exists in the hidden group, show that group straight away */
  const showMore = more.length > 0 && (moreOpen || featured.length === 0);

  grid.innerHTML = '';
  featured.forEach(function (repo) { grid.appendChild(buildRepoCard(repo)); });

  moreGrid.innerHTML = '';
  if (showMore) more.forEach(function (repo) { moreGrid.appendChild(buildRepoCard(repo)); });
  moreGrid.hidden = !showMore;

  if (moreRow && moreButton) {
    moreRow.hidden = more.length === 0 || featured.length === 0;
    moreButton.setAttribute('aria-expanded', String(showMore));
    moreButton.textContent = showMore
      ? 'Show fewer repositories'
      : 'Explore ' + more.length + ' more ' + (more.length === 1 ? 'repository' : 'repositories');
  }

  if (status) {
    const shown = featured.length + (showMore ? more.length : 0);
    let text = matching.length === 0
      ? 'No repositories match this language.'
      : 'Showing ' + shown + ' of ' + allRepos.length + ' repositories';

    /* Be open about cached data */
    if (repoFromCache) {
      const minutes = Math.floor((Date.now() - repoFetchedAt) / 60000);
      text += minutes < 1 ? ' · saved copy from just now' : ' · saved copy from ' + minutes + ' min ago';
    }

    status.hidden = false;
    status.classList.remove('loading');
    status.textContent = text;
  }
}

function initRepos() {
  const languageSelect = document.getElementById('repo-language');
  const sortSelect = document.getElementById('repo-sort');
  const refresh = document.getElementById('repo-refresh');
  const retry = document.getElementById('repo-retry');
  const moreButton = document.getElementById('repo-more-toggle');
  if (!document.getElementById('repo-grid')) return;

  if (languageSelect) {
    languageSelect.addEventListener('change', function () {
      repoLanguage = languageSelect.value;
      renderRepos();
    });
  }
  if (sortSelect) {
    sortSelect.addEventListener('change', function () {
      repoSort = sortSelect.value;
      renderRepos();
    });
  }
  if (moreButton) {
    moreButton.addEventListener('click', function () {
      moreOpen = !moreOpen;
      renderRepos();
    });
  }
  if (refresh) refresh.addEventListener('click', function () { loadRepos(true); });   // skip the cache
  if (retry) retry.addEventListener('click', function () { loadRepos(true); });

  loadRepos(false);
}

/* ---------- 7. Init ---------- */
renderFilters();
renderProjects();
initMenu();
initTheme();
initRepos();

console.log('script.js loaded: portfolio is ready.');
