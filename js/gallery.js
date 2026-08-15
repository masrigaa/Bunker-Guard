/**
 * gallery.js — Screenshot carousel + lightbox module
 *
 * - Drag / swipe the track to scroll (without opening the lightbox).
 * - Click / tap a screenshot to open the lightbox.
 * - Prev / Next arrows + dot indicators are wired up and scroll the track.
 */

let lightboxEl = null;
let lightboxImg = null;
let currentIndex = 0;
let images = [];

/** Open lightbox with specific image index */
function openLightbox(index) {
  if (!lightboxEl || !images.length) return;

  currentIndex = index;
  lightboxImg.src = images[currentIndex].src;
  lightboxImg.alt = images[currentIndex].alt || 'Screenshot';

  // Reset any inline styles left over from navigate()
  lightboxImg.style.opacity = '';
  lightboxImg.style.transform = '';

  lightboxEl.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Focus trap
  lightboxEl.focus();
}

/** Close lightbox */
function closeLightbox() {
  if (!lightboxEl) return;
  lightboxEl.classList.remove('open');
  document.body.style.overflow = '';
}

/** Navigate to next/prev image inside the lightbox */
function navigate(direction) {
  if (!images.length) return;
  currentIndex = (currentIndex + direction + images.length) % images.length;

  lightboxImg.style.opacity = '0';
  lightboxImg.style.transform = 'scale(0.95)';

  setTimeout(() => {
    lightboxImg.src = images[currentIndex].src;
    lightboxImg.alt = images[currentIndex].alt || 'Screenshot';
    lightboxImg.style.opacity = '1';
    lightboxImg.style.transform = 'scale(1)';
  }, 150);
}

/**
 * Carousel helpers (prev/next arrows + dots)
 * Scroll the track one item at a time and keep the active dot in sync.
 */
function getTrack() {
  return document.getElementById('screenshots-track');
}

function getItems() {
  return Array.from(document.querySelectorAll('.screenshots__item'));
}

function scrollToItem(index, smooth = true) {
  const track = getTrack();
  const items = getItems();
  if (!track || !items.length) return;
  // Clamp to valid range (no infinite wrap on dot/arrow scroll; wrap only
  // matters inside the lightbox, handled separately).
  index = Math.max(0, Math.min(index, items.length - 1));
  const item = items[index];
  const left = item.offsetLeft - track.offsetLeft;
  track.scrollTo({ left, behavior: smooth ? 'smooth' : 'auto' });
  updateActiveDot(index);
}

/** Index of the item nearest the horizontal center of the track */
function currentCenterIndex(track, items) {
  const center = track.scrollLeft + track.clientWidth / 2;
  let nearest = 0;
  let minDist = Infinity;
  items.forEach((it, i) => {
    const mid = it.offsetLeft - track.offsetLeft + it.offsetWidth / 2;
    const dist = Math.abs(mid - center);
    if (dist < minDist) { minDist = dist; nearest = i; }
  });
  return nearest;
}

function updateActiveDot(index) {
  const dots = document.querySelectorAll('.screenshots__dot');
  dots.forEach((d, i) => d.classList.toggle('active', i === index));
}

/** Initialize gallery module */
function initGallery() {
  lightboxEl = document.getElementById('lightbox');
  lightboxImg = document.getElementById('lightbox-img');

  if (!lightboxEl || !lightboxImg) return;

  // Collect all screenshot images
  const screenshotItems = document.querySelectorAll('.screenshots__item');
  images = Array.from(screenshotItems).map((item) => {
    const img = item.querySelector('img');
    return {
      src: img?.src || '',
      alt: img?.alt || '',
    };
  });

  // ---- Drag-to-scroll (suppress click→lightbox if a drag happened) ----
  const track = getTrack();
  screenshotItems.forEach((item, index) => {
    let isDown = false;
    let startX = 0;
    let startY = 0;
    let dragged = false;

    item.addEventListener('pointerdown', (e) => {
      isDown = true;
      dragged = false;
      startX = e.clientX;
      startY = e.clientY;
    });

    item.addEventListener('pointermove', (e) => {
      if (!isDown) return;
      const dx = Math.abs(e.clientX - startX);
      const dy = Math.abs(e.clientY - startY);
      if (dx > 6 || dy > 6) {
        dragged = true;
        if (track) track.classList.add('is-dragging');
      }
    });

    const endDrag = () => {
      if (isDown && track) track.classList.remove('is-dragging');
      isDown = false;
    };
    item.addEventListener('pointerup', endDrag);
    item.addEventListener('pointerleave', endDrag);
    item.addEventListener('pointercancel', endDrag);

    // Open lightbox only on a real click (not after a drag)
    item.addEventListener('click', (e) => {
      if (dragged) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      openLightbox(index);
    });

    // Keyboard / a11y activation
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(index);
      }
    });
  });

  // ---- Carousel: build dot indicators ----
  const dotsWrap = document.getElementById('screenshots-dots');
  if (track && dotsWrap && screenshotItems.length) {
    dotsWrap.innerHTML = '';
    screenshotItems.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'screenshots__dot' + (i === 0 ? ' active' : '');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Go to screenshot ${i + 1}`);
      dot.addEventListener('click', () => scrollToItem(i));
      dotsWrap.appendChild(dot);
    });

    // Keep active dot synced to scroll position
    let scrollRAF = null;
    track.addEventListener('scroll', () => {
      if (scrollRAF) return;
      scrollRAF = requestAnimationFrame(() => {
        scrollRAF = null;
        updateActiveDot(currentCenterIndex(track, getItems()));
      });
    }, { passive: true });
  }

  // ---- Carousel: prev / next arrows (loop both directions) ----
  const prevBtn = document.querySelector('.screenshots__nav--prev');
  const nextBtn = document.querySelector('.screenshots__nav--next');
  const itemCount = getItems().length;
  if (prevBtn) prevBtn.addEventListener('click', () => {
    const cur = currentCenterIndex(track, getItems());
    // Loop: at first item → jump to last
    scrollToItem(cur <= 0 ? itemCount - 1 : cur - 1);
  });
  if (nextBtn) nextBtn.addEventListener('click', () => {
    const cur = currentCenterIndex(track, getItems());
    // Loop: at last item → jump back to first
    scrollToItem(cur >= itemCount - 1 ? 0 : cur + 1);
  });

  // ---- Infinite loop on drag release ----
  // If the user drags slightly past the first/last item and lets go, snap to
  // the opposite end so the strip feels endless (prev at start → last, etc).
  let dragEndRAF = null;
  track.addEventListener('pointerup', () => {
    if (dragEndRAF) return;
    dragEndRAF = requestAnimationFrame(() => {
      dragEndRAF = null;
      if (!track) return;
      const items = getItems();
      if (!items.length) return;
      const maxScroll = track.scrollWidth - track.clientWidth;
      const atStart = track.scrollLeft <= 2;
      const atEnd = track.scrollLeft >= maxScroll - 2;
      if (atEnd) {
        scrollToItem(0, true);
      } else if (atStart) {
        scrollToItem(items.length - 1, true);
      }
    });
  }, { passive: true });

  // ---- Lightbox controls ----
  const closeBtn = lightboxEl.querySelector('.lightbox__close');
  closeBtn?.addEventListener('click', closeLightbox);

  const lPrev = lightboxEl.querySelector('.lightbox__nav--prev');
  const lNext = lightboxEl.querySelector('.lightbox__nav--next');
  lPrev?.addEventListener('click', () => navigate(-1));
  lNext?.addEventListener('click', () => navigate(1));

  // Close on overlay click
  lightboxEl.addEventListener('click', (e) => {
    if (e.target === lightboxEl) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightboxEl.classList.contains('open')) return;

    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigate(-1);
    if (e.key === 'ArrowRight') navigate(1);
  });
}

// Export for main.js
window.Gallery = { init: initGallery };
