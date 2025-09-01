// Campus gallery lightbox
document.addEventListener('DOMContentLoaded', () => {
  const imgs = Array.from(document.querySelectorAll('.campus-gallery .mosaic img'));
  const lightbox = document.getElementById('campusLightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCaption = document.getElementById('lbCaption');
  const closeBtn = lightbox.querySelector('.lb-close');
  const nextBtn = lightbox.querySelector('.lb-next');
  const prevBtn = lightbox.querySelector('.lb-prev');
  let idx = 0;

  function openAt(i) {
    const img = imgs[i];
    lbImg.src = img.src;
    lbImg.alt = img.alt || '';
    lbCaption.textContent = img.alt || '';
    lightbox.setAttribute('aria-hidden', 'false');
    idx = i;
    document.body.style.overflow = 'hidden';
  }
  function close() {
    lightbox.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }
  function next() { openAt((idx + 1) % imgs.length); }
  function prev() { openAt((idx - 1 + imgs.length) % imgs.length); }

  imgs.forEach((img,i) => {
    img.addEventListener('click', () => openAt(i));
  });

  closeBtn.addEventListener('click', close);
  nextBtn.addEventListener('click', next);
  prevBtn.addEventListener('click', prev);

  // keyboard nav
  document.addEventListener('keydown', (e) => {
    if (lightbox.getAttribute('aria-hidden') === 'false') {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    }
  });

  // close clicking outside image
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });
});
