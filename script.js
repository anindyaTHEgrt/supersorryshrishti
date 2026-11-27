(() => {
  // Smooth scroll for the hero CTA
  const openNoteBtn = document.getElementById('open-note-btn');
  const apologySection = document.getElementById('apology-note');

  if (openNoteBtn && apologySection) {
    openNoteBtn.addEventListener('click', (event) => {
      event.preventDefault();
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      apologySection.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    });
  }

  // Gallery: Lightbox & error fallback
  const slots = document.querySelectorAll('.gallery-slot');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  let lastFocusedElement = null;

  function openLightbox(src, alt, caption) {
    if (!lightbox || !lightboxImg) return;
    lastFocusedElement = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    if (lightboxCaption) {
      lightboxCaption.textContent = caption || '';
    }
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
    document.body.style.overflow = 'hidden';
    if (lightboxClose) {
      lightboxClose.focus();
    }
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    document.body.style.overflow = '';
    if (lightboxImg) {
      lightboxImg.src = '';
    }
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  slots.forEach((slot) => {
    const img = slot.querySelector('.gallery-img');
    const placeholder = slot.querySelector('.gallery-placeholder');
    const trigger = slot.querySelector('.gallery-trigger');

    if (!img || !placeholder || !trigger) return;

    // If image fails to load (e.g. file missing), fallback to placeholder
    img.addEventListener('error', () => {
      img.classList.add('hidden');
      placeholder.classList.remove('hidden');
      trigger.classList.add('hidden');
    });

    trigger.addEventListener('click', () => {
      openLightbox(img.currentSrc || img.src, img.alt, trigger.dataset.caption || '');
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox && !lightbox.classList.contains('hidden')) {
      closeLightbox();
    }
  });
})();
