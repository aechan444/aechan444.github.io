const GH = 'https://github.com/aechan444/';

// Edit this list to add, remove or reorder projects.
const projects = [
  {
    title: 'User Management System',
    desc: 'Full-stack user management app with authentication, role-based access and an admin dashboard for creating, editing and deactivating accounts.',
    tags: ['TypeScript', 'Node.js', 'REST API', 'MySQL'],
    category: 'fullstack',
    repo: 'User-Management-FullStack',
    demo: 'https://user-management-full-stack-8kpn.vercel.app',
    emoji: '👥',
  },
  {
    title: 'Standalone Email Marketing',
    desc: 'Self-hosted email campaign platform: compose HTML emails, manage SMTP senders, import contacts from CSV, and track sent/failed delivery logs.',
    tags: ['PHP', 'SQLite', 'SMTP', 'REST API'],
    category: 'backend',
    repo: 'stand-alone-email-marketing',
    emoji: '✉️',
  },
  {
    title: 'Bluewave',
    desc: 'Modern web application built with the Next.js App Router, Prisma ORM for the data layer and Tailwind CSS for styling.',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'Tailwind'],
    category: 'fullstack',
    repo: 'bluewave',
    demo: 'https://bluewave-nine.vercel.app',
    emoji: '🌊',
  },
  {
    title: 'Smart Shoe Organizer',
    desc: 'Next.js web app backed by Supabase, with an admin area for managing inventory and a clean, responsive storefront.',
    tags: ['Next.js', 'Supabase', 'CSS'],
    category: 'fullstack',
    repo: 'leuterio_portfolio',
    demo: 'https://leuterio-portfolio.vercel.app',
    emoji: '👟',
  },
  {
    title: 'Math Teaching Portfolio',
    desc: 'Group portfolio for Technology for Teaching and Learning in Mathematics: lessons, activities and digital teaching tools.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    category: 'frontend',
    repo: 'tmtl-portfolio',
    demo: 'https://tmtl-portfolio.vercel.app',
    emoji: '📐',
  },
  {
    title: 'Text-to-Speech App',
    desc: 'Type or paste text and hear it read aloud, with voice controls and audio playback, in a clean UI built with shadcn/ui components.',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind'],
    category: 'frontend',
    repo: 'TextToSpeech',
    emoji: '🔊',
  },
];

const grid = document.getElementById('projectGrid');

function render(filter) {
  grid.innerHTML = '';
  projects
    .filter(p => filter === 'all' || p.category === filter)
    .forEach(p => {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `
        <div class="card-top"><span class="card-emoji">${p.emoji}</span><span class="card-cat mono">${p.category}</span></div>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <ul class="tags">${p.tags.map(t => `<li>${t}</li>`).join('')}</ul>
        <div class="card-links">
          ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener" class="link-primary">Live demo ↗</a>` : ''}
          <a href="${GH + p.repo}" target="_blank" rel="noopener">Code ↗</a>
        </div>`;
      grid.appendChild(card);
    });
}

document.getElementById('filters').addEventListener('click', e => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  document.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c === btn));
  render(btn.dataset.filter);
});

render('all');

// Theme toggle
document.getElementById('themeToggle').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
});

// Mobile menu
const navLinks = document.getElementById('navLinks');
document.getElementById('menuToggle').addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.addEventListener('click', e => { if (e.target.tagName === 'A') navLinks.classList.remove('open'); });

// Live public repo count
fetch('https://api.github.com/users/aechan444')
  .then(r => (r.ok ? r.json() : null))
  .then(u => { if (u && u.public_repos) document.getElementById('repoCount').textContent = u.public_repos; })
  .catch(() => {});

document.getElementById('year').textContent = new Date().getFullYear();
