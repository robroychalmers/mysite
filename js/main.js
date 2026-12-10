/* ========================================
   RobRoy Chalmers — Site JS
   Lightbox, mobile menu, interactions
   ======================================== */

// Ensure the section navigation overrides are loaded after the main stylesheet.
const sectionNavigationStyles = document.createElement('link');
sectionNavigationStyles.rel = 'stylesheet';
sectionNavigationStyles.href = 'css/section-navigation.css';
document.head.appendChild(sectionNavigationStyles);

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initLightbox();
});

/* ---- Mobile Menu ---- */
function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.textContent = isOpen ? '✕' : '☰';
    toggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu when a nav link is clicked
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.textContent = '☰';
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

/* ---- Lightbox ---- */
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const container = lightbox.querySelector('.lightbox-content');
  const closeBtn = lightbox.querySelector('.lightbox-close');

  // Open lightbox on gallery item click
  document.querySelectorAll('.gallery-item[data-lightbox]').forEach(item => {
    item.addEventListener('click', () => {
      const configuredSrc = item.getAttribute('data-lightbox');
      const thumbnail = item.querySelector('.artwork img');
      // Older gallery markup uses "placeholder" for every item. In that case,
      // use the actual thumbnail source so the clicked artwork still opens.
      const imgSrc = configuredSrc && configuredSrc !== 'placeholder'
        ? configuredSrc
        : thumbnail?.getAttribute('src');
      const imgAlt = item.getAttribute('data-alt') || thumbnail?.getAttribute('alt') || 'Artwork by RobRoy Chalmers';

      container.innerHTML = '';

      if (imgSrc) {
        const img = document.createElement('img');
        img.src = imgSrc;
        img.alt = imgAlt;
        container.appendChild(img);
      } else {
        const placeholder = document.createElement('div');
        placeholder.className = 'lightbox-placeholder';
        placeholder.textContent = 'Artwork';
        container.appendChild(placeholder);
      }

      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close lightbox
  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
}
