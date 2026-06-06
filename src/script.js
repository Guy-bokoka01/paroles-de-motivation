/* =====================================================
   PAROLES DE MOTIVATION — Main JavaScript
   Features:
   - Page loader (2.5s fade-out)
   - Hamburger mobile menu
   - Navbar scroll effect (white/blur)
   - IntersectionObserver scroll animations
   - Animated counters
   - Gallery lightbox (grid view + single image nav)
   - Book cover modal (mobile)
   - Smooth scroll
   - Active nav link on scroll
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── 1. Page Loader ──────────────────────────────── */
  const loader    = document.getElementById('page-loader');
  const percentEl = document.getElementById('loader-percent');
  const sloganEl  = document.getElementById('loader-slogan');
  if (loader) {
    let pct = 0;
    // Update percentage every 50ms (50ms × 50 steps = 2500ms total)
    const interval = setInterval(() => {
      pct = Math.min(pct + 2, 100);
      if (percentEl) percentEl.textContent = pct + '%';

      // Dynamic slogan — fade out, update text, fade in
      if (pct === 50 && sloganEl) {
        sloganEl.style.opacity = '0';
        setTimeout(() => {
          sloganEl.textContent = 'Combats fort';
          sloganEl.style.opacity = '1';
        }, 350);
      }
      if (pct === 76 && sloganEl) {
        sloganEl.style.opacity = '0';
        setTimeout(() => {
          sloganEl.textContent = 'Rêve grand, combats fort.';
          sloganEl.style.opacity = '1';
        }, 350);
      }

      if (pct >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          loader.classList.add('fade-out');
          setTimeout(() => { loader.style.display = 'none'; }, 650);
        }, 300);
      }
    }, 50);
  }

  /* ─── 2. Navbar scroll effect ─────────────────────── */
  const navbar = document.getElementById('navbar');

  const handleNavScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* ─── 3. Hamburger menu ───────────────────────────── */
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileMenu   = document.getElementById('mobile-menu');

  if (hamburgerBtn && mobileMenu) {
    hamburgerBtn.addEventListener('click', () => {
      hamburgerBtn.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
  }

  // Close mobile menu on link click
  document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
      hamburgerBtn.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  /* ─── 4. Smooth scroll for anchor links ──────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ─── 5. Active nav link on scroll ───────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');

  const activateNavLink = () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top    = section.offsetTop;
      const height = section.offsetHeight;
      const id     = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.dataset.section === id) link.classList.add('active');
        });
      }
    });
  };

  window.addEventListener('scroll', activateNavLink, { passive: true });

  /* ─── 6. Scroll reveal (IntersectionObserver) ─────── */
  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        scrollObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    scrollObserver.observe(el);
  });

  /* ─── 7. Animated counters ────────────────────────── */
  const counters = document.querySelectorAll('[data-counter]');

  const animateCounter = (el) => {
    const target   = parseInt(el.dataset.counter, 10);
    const prefix   = el.dataset.prefix || '';
    const suffix   = el.dataset.suffix || '';
    const duration = 2000;
    const start    = performance.now();

    const step = (timestamp) => {
      const elapsed  = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      const current  = Math.round(eased * target);
      el.textContent = prefix + current.toLocaleString('fr-FR') + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => counterObserver.observe(el));

  /* ─── 8. Gallery Lightbox ─────────────────────────── */
  const galleries = {
    'to-solola-3': {
      title: 'TO SOLOLA 3',
      images: Array.from({ length: 22 }, (_, i) =>
        `assets/galleries/to-solola-3/img-${String(i + 1).padStart(2, '0')}.jpg`
      )
    },
    'conferences-equipement': {
      title: 'Conférences d\'équipement',
      images: Array.from({ length: 14 }, (_, i) =>
        `assets/galleries/conferences-equipement/img-${String(i + 1).padStart(2, '0')}.jpg`
      )
    },
    'symposium-eveil': {
      title: 'Symposium d\'éveil',
      images: Array.from({ length: 5 }, (_, i) =>
        `assets/galleries/symposium-eveil/img-${String(i + 1).padStart(2, '0')}.jpg`
      )
    },
    'conference-vernissage': {
      title: 'Conférence et vernissage',
      images: Array.from({ length: 28 }, (_, i) =>
        `assets/galleries/conference-vernissage/img-${String(i + 1).padStart(2, '0')}.jpg`
      )
    }
  };

  const lightbox        = document.getElementById('lightbox');
  const lightboxTitle   = document.getElementById('lightbox-title');
  const lightboxGrid    = document.getElementById('lightbox-grid');
  const lightboxClose   = document.getElementById('lightbox-close');
  const lightboxOverlay = document.getElementById('lightbox-overlay');
  const lightboxViewer  = document.getElementById('lightbox-viewer');
  const lightboxImg     = document.getElementById('lightbox-img');
  const lightboxPrev    = document.getElementById('lightbox-prev');
  const lightboxNext    = document.getElementById('lightbox-next');
  const lightboxBack    = document.getElementById('lightbox-back');
  const lightboxCounter = document.getElementById('lightbox-counter');

  let currentGallery = null;
  let currentIndex   = 0;

  // Open gallery grid
  document.querySelectorAll('[data-gallery]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key     = btn.dataset.gallery;
      const gallery = galleries[key];
      if (!gallery) return;

      currentGallery = gallery;
      lightboxTitle.textContent = gallery.title;

      // Build thumbnail grid with watermark
      lightboxGrid.innerHTML = '';
      gallery.images.forEach((src, idx) => {
        const wrap = document.createElement('div');
        wrap.className = 'gallery-thumb-wrap';

        const img = document.createElement('img');
        img.src = src;
        img.alt = `Photo ${idx + 1} — ${gallery.title}`;
        img.className = 'lightbox-thumb';
        img.loading = 'lazy';
        img.addEventListener('click', () => openImage(idx));

        const wm = document.createElement('div');
        wm.className = 'gallery-watermark';
        wm.innerHTML = `<img src="assets/logo.png" alt="PM" /><span>Rêve grand, combats fort.</span>`;

        wrap.appendChild(img);
        wrap.appendChild(wm);
        wrap.addEventListener('click', () => openImage(idx));
        lightboxGrid.appendChild(wrap);
      });

      lightboxGrid.style.display = 'grid';
      lightboxViewer.style.display = 'none';
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  // Open single image
  const openImage = (index) => {
    currentIndex = index;
    lightboxImg.src = currentGallery.images[index];
    lightboxImg.alt = `Photo ${index + 1} — ${currentGallery.title}`;
    lightboxCounter.textContent = `${index + 1} / ${currentGallery.images.length}`;
    lightboxGrid.style.display = 'none';
    lightboxViewer.style.display = 'flex';

    document.querySelectorAll('.lightbox-thumb').forEach((th, i) => {
      th.classList.toggle('active', i === index);
    });
  };

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + currentGallery.images.length) % currentGallery.images.length;
      openImage(currentIndex);
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % currentGallery.images.length;
      openImage(currentIndex);
    });
  }

  if (lightboxBack) {
    lightboxBack.addEventListener('click', () => {
      lightboxGrid.style.display = 'grid';
      lightboxViewer.style.display = 'none';
    });
  }

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    lightboxGrid.innerHTML = '';
    currentGallery = null;
  };

  if (lightboxClose)   lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxOverlay) lightboxOverlay.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight' && lightboxViewer.style.display !== 'none') {
      currentIndex = (currentIndex + 1) % currentGallery.images.length;
      openImage(currentIndex);
    }
    if (e.key === 'ArrowLeft' && lightboxViewer.style.display !== 'none') {
      currentIndex = (currentIndex - 1 + currentGallery.images.length) % currentGallery.images.length;
      openImage(currentIndex);
    }
  });

  /* ─── 9. Book cover modal (mobile) ───────────────── */
  const bookModal      = document.getElementById('book-cover-modal');
  const bookModalImg   = document.getElementById('book-modal-img');
  const bookModalClose = document.getElementById('book-modal-close');

  document.querySelectorAll('[data-book-cover]').forEach(btn => {
    btn.addEventListener('click', () => {
      const src = btn.dataset.bookCover;
      if (!bookModal || !bookModalImg) return;
      bookModalImg.src = src;
      bookModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeBookModal = () => {
    if (!bookModal) return;
    bookModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (bookModalClose) bookModalClose.addEventListener('click', closeBookModal);
  if (bookModal) {
    bookModal.addEventListener('click', (e) => {
      if (e.target === bookModal) closeBookModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && bookModal && bookModal.classList.contains('active')) {
      closeBookModal();
    }
  });

  /* ─── 10. Contact form — static ──────────────────── */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('[type="submit"]');
      const original = btn.textContent;
      btn.textContent = 'Contactez-nous sur WhatsApp pour une réponse rapide';
      btn.disabled = true;
      btn.style.opacity = '0.7';
      setTimeout(() => {
        btn.textContent = original;
        btn.disabled = false;
        btn.style.opacity = '1';
        contactForm.reset();
      }, 4000);
    });
  }

  /* ─── 11. Footer year ─────────────────────────────── */
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
