/* ========================================
   RobRoy Chalmers — Site JS
   Lightbox, mobile menu, interactions
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initLightbox();
  initSizeNavigation();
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

/* ---- Swarm size navigation ---- */
function initSizeNavigation() {
  const headings = [...document.querySelectorAll('.size-heading')];
  if (!headings.length) return;

  const pageHeader = document.querySelector('.page-header');
  if (pageHeader && !pageHeader.id) pageHeader.id = 'top';

  const destinations = headings.map(heading => ({
    id: heading.id,
    label: heading.id.charAt(0).toUpperCase() + heading.id.slice(1)
  }));

  const styles = document.createElement('style');
  styles.textContent = `
    .size-heading { font-size: 0.7rem !important; }
    .size-section-nav {
      grid-column: 1 / -1;
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: -1.25rem;
      margin-bottom: 0.5rem;
    }
    .size-section-nav a {
      display: inline-block;
      padding: 0.4rem 0.7rem;
      border: 1px solid var(--color-divider);
      font-size: 0.65rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }
    .size-section-nav a:hover { opacity: 0.6; }
    @media (max-width: 768px) {
      .size-heading { font-size: 0.77rem !important; }
    }
  `;
  document.head.appendChild(styles);

  headings.forEach(heading => {
    const sectionNav = document.createElement('nav');
    sectionNav.className = 'size-section-nav';
    sectionNav.setAttribute('aria-label', `Navigate from ${heading.id} containers`);

    const links = [{ id: 'top', label: 'Back to top' },
      ...destinations.filter(destination => destination.id !== heading.id)];

    links.forEach(destination => {
      const link = document.createElement('a');
      link.href = `#${destination.id}`;
      link.textContent = destination.label;
      sectionNav.appendChild(link);
    });

    heading.after(sectionNav);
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
      const imgSrc = item.getAttribute('data-lightbox');
      const imgAlt = item.getAttribute('data-alt') || 'Artwork by RobRoy Chalmers';

      container.innerHTML = '';

      if (imgSrc && imgSrc !== 'placeholder') {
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
