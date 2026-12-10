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
  // Ensure the lightbox is available on every page, including pages that do not
  // include the lightbox markup themselves.
  let lightbox = document.getElementById('lightbox');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.className = 'lightbox';
    lightbox.innerHTML = '<button class="lightbox-close" aria-label="Close">✕</button><div class="lightbox-content"></div>';
    document.body.appendChild(lightbox);
  }

  const container = lightbox.querySelector('.lightbox-content');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  if (!container || !closeBtn) return;

  // Delegate from the document so all gallery items work, including galleries
  // without data-lightbox attributes and items added after page initialization.
  document.addEventListener('click', (event) => {
    const item = event.target.closest('.gallery-item');
    if (!item || event.target.closest('a, button')) return;

    const thumbnail = item.querySelector('.artwork img');
    const configuredSrc = item.getAttribute('data-lightbox');
    const imgSrc = configuredSrc && configuredSrc !== 'placeholder'
      ? configuredSrc
      : thumbnail?.currentSrc || thumbnail?.getAttribute('src');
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

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
}
