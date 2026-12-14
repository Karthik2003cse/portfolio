const menuButton = document.querySelector('.menu, #menuIcon');
const nav = document.querySelector('.links, #navLinks');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const menuClass = nav.classList.contains('links') ? 'open' : 'show';
    const opened = nav.classList.toggle(menuClass);
    menuButton.setAttribute('aria-expanded', String(opened));
    const icon = menuButton.querySelector('i');
    if (icon) icon.className = opened ? 'fas fa-xmark' : 'fas fa-bars';
    else menuButton.textContent = opened ? '✕' : '☰';
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open','show');
    menuButton.setAttribute('aria-expanded','false');
    const icon = menuButton.querySelector('i');
    if (icon) icon.className = 'fas fa-bars';
    else menuButton.textContent = '☰';
  }));
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (canHover && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.tilt, .card, .image-card').forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1000px) rotateX(${-y * 7}deg) rotateY(${x * 9}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
}

const form = document.getElementById('contactForm');
form?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent(data.get('subject'));
  const body = encodeURIComponent(`Hi, I'm ${data.get('name')} (${data.get('email')}).\\n\\n${data.get('message')}`);
  const note = document.getElementById('formNote');
  if (note) note.textContent = 'Opening your email application...';
  window.location.href = `mailto:you@example.com?subject=${subject}&body=${body}`;
});
