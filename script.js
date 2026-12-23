/* Плавный скролл по якорям */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length > 1 && document.querySelector(id)) {
      e.preventDefault();
      document.querySelector(id).scrollIntoView({behavior:'smooth'});
    }
  });
});

/* Появление секций */
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, {threshold:.12});

document.querySelectorAll('.section, .hero').forEach(el => {
  el.classList.add('reveal');
  io.observe(el);
});

/* Лайтбокс для сертификатов — делегирование */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.lightbox__close');

function openLightbox(src){
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = src;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox(){
  if (!lightbox || !lightboxImg) return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImg.src = '';
  document.body.style.overflow = '';
}

document.addEventListener('click', e => {
  const btn = e.target.closest('.sert');
  if (btn) {
    const src = btn.getAttribute('data-img') || btn.querySelector('img')?.src;
    if (src) openLightbox(src);
  }
});

if (lightbox) {
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });
}
if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

/* МОДАЛЬНОЕ ОКНО: СЕРТИФИКАЦИЯ */
const certModal = document.getElementById('certModal');
const openCertBtn = document.getElementById('openCertModal');
const certCloseBtn = certModal ? certModal.querySelector('.modal__close') : null;
const certBackdrop = certModal ? certModal.querySelector('.modal__backdrop') : null;

function openCert(){
  if (!certModal) return;
  certModal.classList.add('open');
  certModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeCert(){
  if (!certModal) return;
  certModal.classList.remove('open');
  certModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

if (openCertBtn) openCertBtn.addEventListener('click', openCert);
if (certCloseBtn) certCloseBtn.addEventListener('click', closeCert);
if (certBackdrop) certBackdrop.addEventListener('click', closeCert);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeCert();
});