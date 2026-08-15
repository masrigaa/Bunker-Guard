/**
 * main.js — Entry point
 * Initializes all modules after DOM is ready.
 * Also handles hamburger menu toggle.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all modules
  if (window.I18n) window.I18n.init();
  if (window.Animations) {
    window.Animations.init();
    window.Animations.initNavbar();
    window.Animations.initSmooth();
    window.Animations.initParticles();
    window.Animations.initBackToTop();
  }
  if (window.Gallery) window.Gallery.init();
  if (window.FAQ) window.FAQ.init();

  // Hamburger menu toggle
  initHamburger();

  // Active nav link tracking
  initActiveNav();
});

/**
 * Mobile hamburger menu toggle
 */
function initHamburger() {
  const hamburger = document.querySelector('.navbar__hamburger');
  const mobileMenu = document.querySelector('.navbar__mobile-menu');
  
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('open');
    
    hamburger.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(!isOpen));
    
    if (isOpen) {
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    } else {
      // Set display first, then add .open in the next frame so the
      // CSS transition (opacity / transform) actually animates.
      mobileMenu.style.display = 'flex';
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          mobileMenu.classList.add('open');
        });
      });
      document.body.style.overflow = 'hidden';
    }
  });
}

/**
 * Track active section and highlight corresponding nav link
 */
function initActiveNav() {
  const sections = document.querySelectorAll('.section[id]');
  const heroSection = document.getElementById('hero');
  const navLinks = document.querySelectorAll('.navbar__link[href^="#"]');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;

          // If hero is in view, clear all active links (no matching nav item)
          if (id === 'hero') {
            navLinks.forEach((link) => link.classList.remove('active'));
            return;
          }

          navLinks.forEach((link) => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === `#${id}`
            );
          });
        }
      });
    },
    {
      threshold: 0.3,
      rootMargin: '-64px 0px -40% 0px',
    }
  );

  // Observe all content sections + the hero
  sections.forEach((section) => observer.observe(section));
  if (heroSection) observer.observe(heroSection);
}
