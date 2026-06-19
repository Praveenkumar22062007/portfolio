/* ===== THEME TOGGLE ===== */
const html = document.documentElement;
const themeBtn = document.getElementById('themeToggle');

function setTheme(t) {
  html.setAttribute('data-theme', t);
  localStorage.setItem('theme', t);
  themeBtn.innerHTML = t === 'dark' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
}
setTheme(localStorage.getItem('theme') || 'dark');
themeBtn.addEventListener('click', () => setTheme(html.dataset.theme === 'dark' ? 'light' : 'dark'));

/* ===== MOBILE NAV ===== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.addEventListener('click', e => { if (e.target.tagName === 'A') navLinks.classList.remove('open'); });

/* ===== ACTIVE NAV LINK ON SCROLL ===== */
const sections = document.querySelectorAll('section[id]');
const navAs = document.querySelectorAll('.nav-links a');
function updateActiveNav() {
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
  navAs.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}
window.addEventListener('scroll', updateActiveNav, { passive: true });

/* ===== SCROLL TOP BUTTON ===== */
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('show', window.scrollY > 400);
}, { passive: true });
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ===== FADE IN ON SCROLL ===== */
const observer = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

/* ===== PARTICLES ===== */
const container = document.getElementById('particles');
if (container) {
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 10 + 4;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      animation-duration:${Math.random() * 14 + 8}s;
      animation-delay:${Math.random() * 10}s;
    `;
    container.appendChild(p);
  }
}

/* ===== HERO PHOTO FALLBACK ===== */
window.addEventListener('load', () => {
  const img = document.getElementById('heroPhoto');
  if (!img) return;
  img.addEventListener('error', () => {
    const wrapper = img.parentElement;
    const placeholder = document.createElement('div');
    placeholder.className = 'hero-photo-placeholder';
    placeholder.innerHTML = '<i class="fas fa-user"></i>';
    wrapper.replaceChild(placeholder, img);
  });
  // Trigger error check if already broken
  if (img.complete && img.naturalWidth === 0) img.dispatchEvent(new Event('error'));
});

/* ===== LIGHTBOX ===== */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxOrg = document.getElementById('lightboxOrg');
const lightboxDate = document.getElementById('lightboxDate');

function openLightbox(card) {
  const img = card.dataset.img;
  if (lightboxImg) {
    lightboxImg.src = img || '';
    lightboxImg.style.display = img ? 'block' : 'none';
  }
  if (lightboxTitle) lightboxTitle.textContent = card.dataset.title;
  if (lightboxOrg) lightboxOrg.textContent = card.dataset.org;
  if (lightboxDate) lightboxDate.textContent = card.dataset.date;
  if (lightbox) lightbox.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (lightbox) lightbox.classList.add('hidden');
  document.body.style.overflow = '';
}

const lightboxCloseBtn = document.getElementById('lightboxClose');
if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
if (lightbox) lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

function bindCertCard(card) {
  card.addEventListener('click', () => openLightbox(card));
}
document.querySelectorAll('.cert-card').forEach(bindCertCard);

/* ===== TYPEWRITER EFFECT ===== */
const typedTextSpan = document.getElementById("typedText");
const cursorSpan = document.querySelector(".cursor");

const textArray = ["Full-Stack Developer", "Software Engineer", "AI Enthusiast", "IT Student"];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000;
let textArrayIndex = 0;
let charIndex = 0;

function type() {
  if (charIndex < textArray[textArrayIndex].length) {
    if (cursorSpan && !cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
    if (typedTextSpan) typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, typingDelay);
  } else {
    if (cursorSpan) cursorSpan.classList.remove("typing");
    setTimeout(erase, newTextDelay);
  }
}

function erase() {
  if (charIndex > 0) {
    if (cursorSpan && !cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
    if (typedTextSpan) typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, erasingDelay);
  } else {
    if (cursorSpan) cursorSpan.classList.remove("typing");
    textArrayIndex++;
    if (textArrayIndex >= textArray.length) textArrayIndex = 0;
    setTimeout(type, typingDelay + 1100);
  }
}

window.addEventListener('load', () => {
  if (textArray.length) setTimeout(type, newTextDelay + 250);
});
