const progress = document.getElementById('progress');
const nav = document.getElementById('nav');
const menuToggle = document.getElementById('menuToggle');

window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + '%';
}, { passive: true });

menuToggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
  menuToggle.textContent = opened ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));

const people = {
  edward: ['THE CAPTAIN', 'ادوارد کنوی، دریانوردی جسور که جاه‌طلبی‌اش او را وارد نبردی بزرگ‌تر از دزدی دریایی می‌کند.'],
  blackbeard: ['THE LEGEND', 'ادوارد تیچ، مشهور به بلک‌برد؛ نامی که حضورش لرزه بر اندام کشتی‌های رقیب می‌اندازد.'],
  ade: ['THE QUARTERMASTER', 'اَدِواله، همراهی قابل‌اعتماد که از دل ماجراجویی‌های دریایی به یکی از چهره‌های مهم داستان تبدیل می‌شود.'],
  mary: ['THE MYSTERY', 'مری رید، زنی باهوش و جسور که با هویتی پنهان در دنیای مردانه‌ی دزدان دریایی راه خودش را باز می‌کند.']
};
document.querySelectorAll('.crew-item').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.crew-item').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const [label, description] = people[button.dataset.person];
    document.querySelector('#crewDetail').innerHTML = `<span>${label}</span><p>${description}</p>`;
  });
});

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    lightboxImage.src = item.dataset.full;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
});
document.getElementById('closeLightbox').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLightbox(); });

// Reveal elements as they enter the viewport.
const revealTargets = document.querySelectorAll('.section-kicker, .section-heading, .world-card, .feature-card, .crew-photo, .gallery-item, .facts-grid div');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => { el.classList.add('reveal'); observer.observe(el); });
}
