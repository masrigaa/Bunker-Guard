/**
 * animations.js — Scroll-based reveal animations
 * Uses IntersectionObserver to add `.visible` class
 * when elements scroll into view.
 */

const ANIMATION_THRESHOLD = 0.12;
const ANIMATION_ROOT_MARGIN = '0px 0px -40px 0px';

function initAnimations() {
  const elements = document.querySelectorAll('[data-animate]');
  
  if (!elements.length) return;

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    elements.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: ANIMATION_THRESHOLD,
      rootMargin: ANIMATION_ROOT_MARGIN,
    }
  );

  elements.forEach((el) => observer.observe(el));
}

/**
 * Navbar scroll effect — add .scrolled class when scrolled past threshold
 */
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const SCROLL_THRESHOLD = 50;

  const handleScroll = () => {
    if (window.scrollY > SCROLL_THRESHOLD) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial check
}

/**
 * Smooth scroll for anchor links
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Close mobile menu if open
        const mobileMenu = document.querySelector('.navbar__mobile-menu');
        const hamburger = document.querySelector('.navbar__hamburger');
        if (mobileMenu?.classList.contains('open')) {
          mobileMenu.classList.remove('open');
          hamburger?.classList.remove('open');
          document.body.style.overflow = '';
        }
      }
    });
  });
}

/**
 * Create floating particles in hero section
 */
function initParticles() {
  const container = document.querySelector('.hero__particles');
  if (!container) return;

  const PARTICLE_COUNT = 20;

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const particle = document.createElement('div');
    particle.className = 'hero__particle';
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDelay = `${Math.random() * 6}s`;
    particle.style.animationDuration = `${4 + Math.random() * 4}s`;
    particle.style.width = `${2 + Math.random() * 3}px`;
    particle.style.height = particle.style.width;
    container.appendChild(particle);
  }
}

/**
 * Back-to-top button — show when scrolled past threshold, click to scroll up
 */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  const SHOW_THRESHOLD = 400;

  const handleScroll = () => {
    if (window.scrollY > SHOW_THRESHOLD) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial check

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Export for main.js
window.Animations = {
  init: initAnimations,
  initNavbar: initNavbarScroll,
  initSmooth: initSmoothScroll,
  initParticles,
  initBackToTop,
};
