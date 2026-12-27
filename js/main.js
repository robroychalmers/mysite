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
  initRandomHeroImage();
  initMobileMenu();
  initLightbox();
});

/* ---- Homepage Hero Image ---- */
function initRandomHeroImage() {
  const image = document.querySelector('[data-random-hero]');
  if (!image) return;

  const heroImages = [
    { src: 'images/action/artfairnyc.jpg', alt: 'RobRoy Chalmers SuperFine Art fair NYC' },
    { src: 'images/action/fogueshow.jpg', alt: 'RobRoy Chalmers at Fogue Opening' },
    { src: 'images/action/hands2.jpeg', alt: 'RobRoy Chalmers hands at work' },
    { src: 'images/action/sfafnyc_lesleyjesse.jpeg', alt: 'RobRoy, Lesley, and Jesse SF Art Fair' },
    { src: 'images/action/swarmelement.JPG', alt: 'RobRoy Chalmers detail from Mithun install' },
    { src: 'images/action/artswest.jpeg', alt: 'RobRoy Chalmers discussing work at ArtsWest' },
    { src: 'images/action/shrinetreasure.jpeg', alt: 'Detail of piece of The Sporozoan Shrine' },
    { src: 'images/action/sfafnyc_jesse.jpg', alt: 'RobRoy Chalmers and Jesse Roberts at the SuperFine Artfair' },
    { src: 'images/action/sfaf_collectors.jpeg', alt: 'RobRoy Chalmers with collectors at the SF Artfair' },
    { src: 'images/action/printing.jpg', alt: 'RobRoy Chalmers printing a Sporozoan Cavities print with Sheila Coppala ' },
    { src: 'images/action/sporebox1.jpeg', alt: 'RobRoy Chalmers with Sporebox' },
    { src: 'images/action/sporebox.jpeg', alt: 'Sporebox F train' }
  ];

  const selectedImage = heroImages[Math.floor(Math.random() * heroImages.length)];
  image.src = selectedImage.src;
  image.alt = selectedImage.alt;
}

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
      const thumbnail = item.querySelector('.artwork img');
      const configuredSrc = item.getAttribute('data-lightbox');
      const imgSrc = configuredSrc && configuredSrc !== 'placeholder'
        ? configuredSrc
        : thumbnail?.getAttribute('src');
      const title = item.querySelector('.info h3')?.textContent.trim();
      const imgAlt = item.getAttribute('data-alt') || title || 'Artwork by RobRoy Chalmers';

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
