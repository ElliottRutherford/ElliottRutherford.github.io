// Scroll reveal — siblings in the same container stagger in slightly
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealEls = document.querySelectorAll('.reveal');

revealEls.forEach(el => {
  if (reduceMotion || !el.parentElement) return;
  const siblings = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
  const i = siblings.indexOf(el);
  if (i > 0) el.style.transitionDelay = `${Math.min(i, 5) * 70}ms`;
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    }),
    { threshold: 0.12 }
  );
  revealEls.forEach(el => observer.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('visible'));
}

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

function setNav(open) {
  navToggle.classList.toggle('open', open);
  navLinks.classList.toggle('open', open);
  document.body.classList.toggle('nav-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
}

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => setNav(!navLinks.classList.contains('open')));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setNav(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      setNav(false);
      navToggle.focus();
    }
  });
  // Close if the viewport grows past the mobile breakpoint while open
  window.matchMedia('(min-width: 769px)').addEventListener('change', e => { if (e.matches) setNav(false); });
}

// Highlight active nav link based on current page
const pagePath = p => p.replace(/index\.html$/, '');
const currentPage = pagePath(location.pathname);
document.querySelectorAll('.nav-links a').forEach(a => {
  if (pagePath(a.pathname) === currentPage) {
    a.classList.add('active');
    a.setAttribute('aria-current', 'page');
  }
});

// Latest-release badge on project cards with data-release-repo; stays hidden if GitHub can't be reached
document.querySelectorAll('[data-release-repo]').forEach(async card => {
  const repo = card.dataset.releaseRepo;
  const key = `release:${repo}`;
  try {
    let rel = JSON.parse(sessionStorage.getItem(key) || 'null');
    if (!rel) {
      const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`);
      if (!res.ok) return;
      const data = await res.json();
      rel = { tag: data.tag_name, url: data.html_url, date: data.published_at };
      sessionStorage.setItem(key, JSON.stringify(rel));
    }
    const date = new Date(rel.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const badge = document.createElement('a');
    badge.className = 'release-badge';
    badge.href = rel.url;
    badge.target = '_blank';
    badge.rel = 'noopener';
    badge.textContent = `Latest release ${rel.tag} · ${date}`;
    card.prepend(badge);
  } catch { /* offline or rate-limited: no badge */ }
});

// Copy-to-clipboard buttons ([data-copy]); shown only where the Clipboard API is available
document.querySelectorAll('[data-copy]').forEach(btn => {
  if (!navigator.clipboard) return;
  btn.hidden = false;
  const status = btn.parentElement.querySelector('.copy-status');
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = 'Copied ✓';
      if (status) status.textContent = 'Email address copied to clipboard';
    } catch {
      btn.textContent = 'Copy failed';
    }
    setTimeout(() => { btn.textContent = 'Copy'; if (status) status.textContent = ''; }, 2000);
  });
});
