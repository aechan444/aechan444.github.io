const GH = 'https://github.com/aechan444/';

const ICONS = {
  external: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
  github: '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
  presentation: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/></svg>',
  volume: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
};

const CATEGORY_LABEL = { fullstack: 'Full-Stack', frontend: 'Frontend', backend: 'Backend' };

// Edit this list to add, remove or reorder projects.
// `image` is a screenshot in assets/projects/; projects without one get an illustrated cover (`icon` + `hue`).
const projects = [
  {
    title: 'User Management System',
    desc: 'Full-stack account management app with sign-in and registration, role-based access and an admin dashboard for managing users.',
    tags: ['TypeScript', 'Node.js', 'REST API', 'MySQL'],
    category: 'fullstack',
    repo: 'User-Management-FullStack',
    demo: 'https://user-management-full-stack-8kpn.vercel.app',
    image: 'assets/projects/user-management.jpg',
  },
  {
    title: 'BlueWave Cebu',
    desc: 'Volunteer platform for a coastal cleanup movement in Cebu, with impact stats, events, team and testimonial pages, plus login and registration.',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'Tailwind'],
    category: 'fullstack',
    repo: 'bluewave',
    demo: 'https://bluewave-nine.vercel.app',
    image: 'assets/projects/bluewave.jpg',
  },
  {
    title: 'Leuterio Coaching',
    desc: 'Conversion-focused landing page for a real-estate coaching program: bold storytelling sections, booking calls to action and a Supabase backend.',
    tags: ['Next.js', 'Supabase', 'CSS'],
    category: 'fullstack',
    repo: 'leuterio_portfolio',
    demo: 'https://leuterio-portfolio.vercel.app',
    icon: 'presentation',
    hue: 345,
  },
  {
    title: 'Math Teaching Portfolio',
    desc: 'Interactive group portfolio for a math-education course, presenting a concept map, a redesigned lesson, a classroom role play and a field study.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    category: 'frontend',
    repo: 'tmtl-portfolio',
    demo: 'https://tmtl-portfolio.vercel.app',
    image: 'assets/projects/tmtl.jpg',
  },
  {
    title: 'Standalone Email Marketing',
    desc: 'Self-hosted email campaign platform: compose HTML emails, manage SMTP senders, import contacts from CSV and track sent and failed deliveries.',
    tags: ['PHP', 'SQLite', 'SMTP', 'REST API'],
    category: 'backend',
    repo: 'stand-alone-email-marketing',
    icon: 'mail',
    hue: 250,
  },
  {
    title: 'Text-to-Speech App',
    desc: 'Type or paste text and hear it read aloud, with voice controls and audio playback, in a clean UI built with shadcn/ui components.',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind'],
    category: 'frontend',
    repo: 'TextToSpeech',
    icon: 'volume',
    hue: 175,
  },
];

const grid = document.getElementById('projectGrid');

function media(p) {
  const live = p.demo ? '<span class="badge-live">Live</span>' : '';
  if (p.image) {
    return `
      <img src="${p.image}" alt="Screenshot of ${p.title}" width="960" height="600" loading="lazy" decoding="async" />
      ${live}`;
  }
  return `
    <div class="cover" style="--h:${p.hue}">
      <span class="cover-icon">${ICONS[p.icon]}</span>
      <span class="cover-name">${p.repo}</span>
    </div>
    ${live}`;
}

function card(p) {
  return `
    <article class="card reveal">
      <div class="card-media">${media(p)}</div>
      <div class="card-body">
        <p class="card-cat">${CATEGORY_LABEL[p.category]}</p>
        <h3>${p.title}</h3>
        <p class="card-desc">${p.desc}</p>
        <ul class="tags" aria-label="Technologies">${p.tags.map(t => `<li>${t}</li>`).join('')}</ul>
        <div class="card-links">
          ${p.demo ? `<a class="btn-sm btn-sm--primary" href="${p.demo}" target="_blank" rel="noopener">Live demo ${ICONS.external}<span class="sr-only"> for ${p.title} (opens in a new tab)</span></a>` : ''}
          <a class="btn-sm" href="${GH + p.repo}" target="_blank" rel="noopener">${ICONS.github} Source<span class="sr-only"> code for ${p.title} (opens in a new tab)</span></a>
        </div>
      </div>
    </article>`;
}

function render(filter) {
  const list = projects.filter(p => filter === 'all' || p.category === filter);
  grid.innerHTML = list.map(card).join('');
  grid.querySelectorAll('.reveal').forEach(el => revealer.observe(el));
}

// Scroll reveal (skipped entirely when the user prefers reduced motion)
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealer = 'IntersectionObserver' in window && !reduceMotion
  ? new IntersectionObserver((entries, obs) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
  : { observe: el => el.classList.add('in') };

document.querySelectorAll('.reveal').forEach(el => revealer.observe(el));

// Filters
document.getElementById('filters').addEventListener('click', e => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  document.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', String(c === btn)));
  render(btn.dataset.filter);
});
render('all');

// Theme toggle
const themeBtn = document.getElementById('themeToggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');
function syncTheme() {
  const t = document.documentElement.dataset.theme;
  themeBtn.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  themeMeta.setAttribute('content', t === 'dark' ? '#0a0e17' : '#f8fafc');
}
themeBtn.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
  syncTheme();
});
syncTheme();

// Mobile menu
const navLinks = document.getElementById('navLinks');
const menuBtn = document.getElementById('menuToggle');
function setMenu(open) {
  navLinks.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Nav border on scroll
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Highlight the nav link for the section in view
const links = [...navLinks.querySelectorAll('a')];
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + e.target.id));
      links.forEach(a => { if (a.hasAttribute('aria-current')) a.setAttribute('aria-current', 'true'); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));
}

// Stats
document.getElementById('statProjects').textContent = projects.length;
document.getElementById('statLive').textContent = projects.filter(p => p.demo).length;
document.getElementById('statTech').textContent = document.querySelectorAll('.tech').length;
fetch('https://api.github.com/users/aechan444')
  .then(r => (r.ok ? r.json() : null))
  .then(u => { if (u && u.public_repos) document.getElementById('statRepos').textContent = u.public_repos; })
  .catch(() => {});

document.getElementById('year').textContent = new Date().getFullYear();
