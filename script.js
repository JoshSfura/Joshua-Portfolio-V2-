// Scroll reveal (staggered for siblings)
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      const sibs = [...e.target.parentElement.querySelectorAll(':scope > .reveal')];
      e.target.style.transitionDelay = `${Math.min(sibs.indexOf(e.target), 4) * 90}ms`;
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Nav state, progress bar, parallax
const nav = document.getElementById('nav');
const bar = document.getElementById('progress');
const parallax = [...document.querySelectorAll('[data-parallax]')];
let ticking = false;

function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - innerHeight;
  if (nav) nav.classList.toggle('scrolled', y > 40);
  if (bar) bar.style.width = `${(y / max) * 100}%`;
  parallax.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.bottom < -200 || r.top > innerHeight + 200) return;
    const speed = parseFloat(el.dataset.parallax);
    el.style.transform = `translate3d(0,${(r.top + r.height / 2 - innerHeight / 2) * -speed}px,0)`;
  });
  ticking = false;
}
addEventListener('scroll', () => {
  if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
}, { passive: true });
onScroll();

// Subtle 3D tilt on project cards (desktop only)
if (matchMedia('(hover:hover)').matches) {
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(1200px) rotateY(${x * 2.5}deg) rotateX(${-y * 2.5}deg)`;
    });
    card.addEventListener('mouseleave', () => (card.style.transform = ''));
  });
}

const yr = document.getElementById('year');
if (yr) yr.textContent = new Date().getFullYear();
