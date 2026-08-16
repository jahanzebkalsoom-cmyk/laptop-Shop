const themeToggles = document.querySelectorAll('.theme-toggle');
const currentYear = new Date().getFullYear();
const yearTargets = [
  document.getElementById('current-year'),
  document.getElementById('current-year-about'),
  document.getElementById('current-year-projects'),
  document.getElementById('current-year-contact'),
  document.getElementById('current-year-resume'),
].filter(Boolean);

yearTargets.forEach((target) => {
  target.textContent = currentYear;
});

const storedTheme = localStorage.getItem('portfolio-theme');
const root = document.documentElement;

if (storedTheme) {
  root.setAttribute('data-theme', storedTheme);
  themeToggles.forEach((toggle) => {
    toggle.textContent = storedTheme === 'light' ? 'Dark' : 'Light';
  });
}

function toggleTheme() {
  const current = root.getAttribute('data-theme');
  const next = current === 'light' ? 'dark' : 'light';
  root.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
  themeToggles.forEach((toggle) => {
    toggle.textContent = next === 'light' ? 'Dark' : 'Light';
  });
}

themeToggles.forEach((button) => {
  button.addEventListener('click', toggleTheme);
});

const menuToggleButtons = document.querySelectorAll('.menu-toggle');
menuToggleButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const nav = button.closest('.header').querySelector('.nav');
    if (!nav) return;
    nav.classList.toggle('nav--open');
  });
});

const styleSheet = document.createElement('style');
styleSheet.textContent = `
.nav {
  transition: max-height 0.25s ease, opacity 0.25s ease;
}
.nav--open {
  max-height: 240px;
  opacity: 1;
}
@media (max-width: 900px) {
  .nav {
    width: 100%;
    max-height: 0;
    overflow: hidden;
    opacity: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .nav a {
    padding: 0.75rem 0;
    width: 100%;
    text-align: center;
  }
}
`;
document.head.appendChild(styleSheet);
