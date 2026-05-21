let currentLang = 'hu';

// Nyelvváltás logikája
function setLang(lang) {
  currentLang = lang;
  document.querySelectorAll('[data-' + lang + ']').forEach(el => {
    el.innerHTML = el.getAttribute('data-' + lang);
  });
  
  // Minden (desktop és mobil) nyelvi gomb frissítése
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.classList.toggle('active', b.textContent.trim() === lang.toUpperCase());
  });
  document.documentElement.lang = lang;
}

// Header görgetés animáció
window.addEventListener('scroll', () => {
  document.getElementById('header').classList.toggle('scrolled', window.scrollY > 80);
});

// Hamburger mobilmenü kezelés
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
  document.getElementById('hamburger').classList.toggle('open');
}

function closeMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}

// Menü fülek (tabs) váltása
function showTab(btn, id) {
  // Összes panel elrejtése
  document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));
  // Összes fül gomb inaktiválása
  document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
  
  // Kiválasztott panel és gomb aktiválása
  document.getElementById('tab-' + id).classList.add('active');
  btn.classList.add('active');
}

// Galéria Lightbox (Képnagyítás)
function openLightbox(el) {
  const clickedImgSrc = el.querySelector('img').src;
  document.getElementById('lightboxImg').src = clickedImgSrc;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

// Lightbox bezárása ESC gombra
document.addEventListener('keydown', e => { 
  if (e.key === 'Escape') closeLightbox(); 
});

// Görgetési animációk (Scroll Reveal)
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { 
    if (e.isIntersecting) e.target.classList.add('visible'); 
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));