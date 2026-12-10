const root = document.documentElement;
const theme = document.querySelector('#theme');
const menu = document.querySelector('#menu');
const links = document.querySelector('#links');
function setTheme(value) {
  root.dataset.theme = value;
  theme.textContent = value === 'dark' ? '☀' : '☾';
}
try { setTheme(localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark'); } catch { setTheme('dark'); }
theme.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try { localStorage.setItem('portfolio-theme', next); } catch { }
});
function closeMenu() { links.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
menu.addEventListener('click', () => { menu.setAttribute('aria-expanded', String(links.classList.toggle('open'))); });
links.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
document.querySelector('#year').textContent = new Date().getFullYear();
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('reveal'); observer.unobserve(entry.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll('section:not(.hero)').forEach(section => observer.observe(section));
}

const btn = document.querySelector("#scrollTop");

window.addEventListener("scroll", () => {
  scrollTop.classList.remove("active")
  if (window.scrollY > 400) {
    scrollTop.classList.add("active");
    window.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    })
  }
});

// 1. Отследи прокрутку страницы.

// 2. Проверь, больше ли scrollY 400.

// 3. Добавь или удали класс active.

// 4. Отследи нажатие на кнопку.

// 5. Плавно прокрути страницу наверх.
