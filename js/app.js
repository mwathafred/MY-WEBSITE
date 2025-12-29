// Basic interactivity: menu toggle, theme toggle, smooth scrolling, set year
(() => {
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  const themeToggle = document.getElementById('themeToggle');
  const yearEl = document.getElementById('year');

  // Menu toggle for small screens
  menuToggle && menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    if (nav.classList.contains('open')) {
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.gap = '0.5rem';
      menuToggle.textContent = '✕';
    } else {
      nav.style.display = '';
      menuToggle.textContent = '☰';
    }
  });

  // Theme toggle (light / dark)
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') root.classList.add('dark');

  themeToggle && themeToggle.addEventListener('click', () => {
    const isDark = root.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
  });

  // Smooth scrolling for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 56, behavior: 'smooth' });
      }
    });
  });

  // Current year
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();