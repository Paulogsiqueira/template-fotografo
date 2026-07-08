// Menu mobile
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
toggle?.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
links?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => links.classList.remove('open')));
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Filtro da galeria
const filters = document.getElementById('filters');
const shots = Array.from(document.querySelectorAll('.shot'));
filters?.querySelectorAll('.filter').forEach((btn) =>
  btn.addEventListener('click', () => {
    filters.querySelectorAll('.filter').forEach((b) => b.classList.toggle('active', b === btn));
    const cat = btn.dataset.cat;
    shots.forEach((s) => s.classList.toggle('hide', cat !== 'todos' && s.dataset.cat !== cat));
  })
);
