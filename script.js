/* ===== THEME TOGGLE ===== */
const html = document.documentElement;
const themeBtn = document.getElementById('themeToggle');
function setTheme(t) {
  html.setAttribute('data-theme', t);
  localStorage.setItem('theme', t);
  if (themeBtn) themeBtn.innerHTML = t === 'dark' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
}
setTheme(localStorage.getItem('theme') || 'dark');
if (themeBtn) themeBtn.addEventListener('click', () => setTheme(html.dataset.theme === 'dark' ? 'light' : 'dark'));

/* ===== MOBILE NAV ===== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.addEventListener('click', e => { if (e.target.tagName === 'A') navLinks.classList.remove('open'); });
}

/* ===== ACTIVE NAV ON SCROLL ===== */
const sections = document.querySelectorAll('section[id]');
const navAs = document.querySelectorAll('.nav-links a');
function updateActiveNav() {
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
  navAs.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}
window.addEventListener('scroll', updateActiveNav, { passive: true });

/* ===== SCROLL TOP ===== */
const scrollTopBtn = document.getElementById('scrollTop');
if (scrollTopBtn) {
  window.addEventListener('scroll', () => scrollTopBtn.classList.toggle('show', window.scrollY > 400), { passive: true });
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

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
    p.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*100}%;animation-duration:${Math.random()*14+8}s;animation-delay:${Math.random()*10}s;`;
    container.appendChild(p);
  }
}

/* ===== PROFILE PHOTO UPLOAD ===== */
const photoUpload = document.getElementById('photoUpload');
if (photoUpload) {
  photoUpload.addEventListener('change', function () {
    const file = this.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      const wrapper = document.querySelector('.hero-photo-wrapper');
      if (!wrapper) return;
      let img = wrapper.querySelector('.hero-photo, .hero-photo-placeholder');
      if (!img || img.tagName !== 'IMG') {
        const newImg = document.createElement('img');
        newImg.className = 'hero-photo';
        newImg.alt = 'Praveenkumar M';
        if (img) wrapper.replaceChild(newImg, img);
        else wrapper.prepend(newImg);
        img = newImg;
      }
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

/* ===== HERO PHOTO FALLBACK ===== */
window.addEventListener('load', () => {
  const img = document.getElementById('heroPhoto');
  if (!img) return;
  const showPlaceholder = () => {
    const wrapper = img.parentElement;
    if (!wrapper) return;
    const placeholder = document.createElement('div');
    placeholder.className = 'hero-photo-placeholder';
    placeholder.innerHTML = '<i class="fas fa-user"></i>';
    wrapper.replaceChild(placeholder, img);
  };
  img.addEventListener('error', showPlaceholder);
  if (img.complete && img.naturalWidth === 0) showPlaceholder();
});

/* ===== CERTIFICATE LIGHTBOX ===== */
const lightbox     = document.getElementById('lightbox');
const lightboxImg  = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxOrg  = document.getElementById('lightboxOrg');
const lightboxDate = document.getElementById('lightboxDate');

function openLightbox(card) {
  if (!lightbox) return;
  const imgSrc = card.dataset.img;
  if (lightboxImg) { lightboxImg.src = imgSrc || ''; lightboxImg.style.display = imgSrc ? 'block' : 'none'; }
  if (lightboxTitle) lightboxTitle.textContent = card.dataset.title || '';
  if (lightboxOrg)   lightboxOrg.textContent   = card.dataset.org  || '';
  if (lightboxDate)  lightboxDate.textContent  = card.dataset.date || '';
  lightbox.classList.remove('hidden');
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
document.querySelectorAll('.cert-card').forEach(card => card.addEventListener('click', () => openLightbox(card)));

/* ===== RESUME UPLOAD & DOWNLOAD ===== */
const resumeUpload     = document.getElementById('resumeUpload');
const resumeDownload   = document.getElementById('resumeDownload');
const resumePreviewBox = document.getElementById('resumePreviewBox');
const resumeFrame      = document.getElementById('resumeFrame');
const resumeNameEl     = document.getElementById('resumeName');
const resumeHint       = document.getElementById('resumeHint');

if (resumeUpload) {
  resumeUpload.addEventListener('change', function () {
    const file = this.files[0];
    if (!file || file.type !== 'application/pdf') { alert('Please select a valid PDF file.'); return; }
    const url = URL.createObjectURL(file);
    if (resumeFrame)      resumeFrame.src = url;
    if (resumePreviewBox) resumePreviewBox.classList.remove('hidden');
    if (resumeNameEl)     resumeNameEl.textContent = file.name.replace('.pdf', '');
    if (resumeHint)       resumeHint.classList.add('hidden');
    if (resumeDownload) {
      resumeDownload.removeAttribute('disabled');
      resumeDownload.onclick = e => {
        e.preventDefault();
        const a = document.createElement('a');
        a.href = url; a.download = file.name; a.click();
      };
    }
    if (resumePreviewBox) resumePreviewBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
    this.value = '';
  });
}

/* ===== CONTACT FORM ===== */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name  = document.getElementById('contactName')?.value.trim();
    const email = document.getElementById('contactEmail')?.value.trim();
    const msg   = document.getElementById('contactMsg')?.value.trim();
    const status = document.getElementById('formStatus');
    if (!name || !email || !msg) {
      if (status) { status.textContent = 'Please fill in all fields.'; status.className = 'form-status error'; }
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (status) { status.textContent = 'Please enter a valid email address.'; status.className = 'form-status error'; }
      return;
    }
    const btn = this.querySelector('button[type="submit"]');
    if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...'; }
    setTimeout(() => {
      if (status) { status.textContent = '✓ Message sent! I\'ll get back to you soon.'; status.className = 'form-status success'; }
      this.reset();
      if (btn) { btn.disabled = false; btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>'; }
      setTimeout(() => { if (status) { status.textContent = ''; status.className = 'form-status'; } }, 5000);
    }, 1500);
  });
}

/* ===== TYPEWRITER ===== */
const typedTextSpan = document.getElementById('typedText');
const cursorSpan    = document.querySelector('.cursor');
const textArray = ['Full-Stack Developer', 'Java Programmer', 'AI Enthusiast', 'Problem Solver', 'Software Engineer'];
let textIndex = 0, charIndex = 0;

function type() {
  if (!typedTextSpan) return;
  if (charIndex < textArray[textIndex].length) {
    if (cursorSpan) cursorSpan.classList.add('typing');
    typedTextSpan.textContent += textArray[textIndex].charAt(charIndex++);
    setTimeout(type, 100);
  } else {
    if (cursorSpan) cursorSpan.classList.remove('typing');
    setTimeout(erase, 2000);
  }
}
function erase() {
  if (!typedTextSpan) return;
  if (charIndex > 0) {
    if (cursorSpan) cursorSpan.classList.add('typing');
    typedTextSpan.textContent = textArray[textIndex].substring(0, --charIndex);
    setTimeout(erase, 50);
  } else {
    if (cursorSpan) cursorSpan.classList.remove('typing');
    textIndex = (textIndex + 1) % textArray.length;
    setTimeout(type, 600);
  }
}
window.addEventListener('load', () => setTimeout(type, 1000));
