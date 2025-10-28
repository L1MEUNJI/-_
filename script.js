/* Eunji portfolio — script.js
   - page navigation (history stack for back)
   - hero -> resume smooth transition (no inner hero scroll)
   - scroll-centred fade for content inside scroll areas
   - gallery lightbox
*/

document.addEventListener('DOMContentLoaded', () => {
  // Page elements
  const pages = {
    hero: document.getElementById('hero'),
    resume: document.getElementById('resume'),
    gallery: document.getElementById('gallery'),
    additional: document.getElementById('additional'),
    contact: document.getElementById('contact')
  };

  const navButtons = [...document.querySelectorAll('.top-nav .nav-btn')];
  const btnViewWork = document.getElementById('btnViewWork');
  const btnBackFromResume = document.getElementById('btnBackFromResume');
  const btnBackFromContact = document.getElementById('btnBackFromContact');
  const scrollAreas = [...document.querySelectorAll('.scroll-area')];

  // history stack for back behavior
  const historyStack = ['hero']; // initial

  function setActivePage(id, pushHistory = true) {
    // hide all
    Object.values(pages).forEach(p => p.classList.remove('active'));
    // show target
    const target = pages[id];
    if (!target) return;
    target.classList.add('active');

    // push to history
    if (pushHistory) {
      const last = historyStack[historyStack.length - 1];
      if (last !== id) historyStack.push(id);
    }

    // update nav active
    navButtons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.target === id);
    });

    // when entering a page with scroll area, ensure scrolled to top
    const inner = target.querySelector('.scroll-area');
    if (inner) inner.scrollTop = 0;
  }

  // initialize
  setActivePage('hero', false);

  // nav buttons
  navButtons.forEach(btn => {
    btn.addEventListener('click', () => setActivePage(btn.dataset.target));
  });

  // hero CTA
  btnViewWork && btnViewWork.addEventListener('click', () => {
    setActivePage('resume');
  });

  // back buttons
  function goBack() {
    if (historyStack.length <= 1) {
      setActivePage('hero', false);
      historyStack.length = 1;
      return;
    }
    historyStack.pop();
    const prev = historyStack[historyStack.length - 1] || 'hero';
    setActivePage(prev, false);
  }
  btnBackFromResume && btnBackFromResume.addEventListener('click', goBack);
  btnBackFromContact && btnBackFromContact.addEventListener('click', goBack);

  // Scroll-centered fade effect for elements inside scroll areas
  function applyCenterFadeOnContainer(container) {
    const fadeTargets = container.querySelectorAll('.block-title, .block-lead, .career-item, .gallery-item, .contact-card');
    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      fadeTargets.forEach(el => {
        const eRect = el.getBoundingClientRect();
        const elCenter = eRect.top + eRect.height / 2;
        const dist = Math.abs(centerY - elCenter);
        const max = rect.height / 2;
        const t = Math.max(0, 1 - dist / max); // 0..1
        el.style.opacity = (0.3 + 0.7 * t).toString();
        el.style.transform = `translateY(${(1 - t) * 8}px)`;
      });
    };
    container.addEventListener('scroll', onScroll);
    // trigger once
    onScroll();
  }

  scrollAreas.forEach(applyCenterFadeOnContainer);

  // Lightbox functionality
  const galleryGrid = document.getElementById('galleryGrid');
  const lightbox = document.getElementById('lightbox');
  const lbImg = lightbox.querySelector('.lb-img');
  const lbClose = lightbox.querySelector('.lb-close');
  const lbPrev = lightbox.querySelector('.lb-prev');
  const lbNext = lightbox.querySelector('.lb-next');

  let gallerySrcs = [];
  if (galleryGrid) {
    gallerySrcs = Array.from(galleryGrid.querySelectorAll('img')).map(img => img.src);
    galleryGrid.addEventListener('click', (e) => {
      const img = e.target.closest('img');
      if (!img) return;
      openLightbox(parseInt(img.dataset.index || gallerySrcs.indexOf(img.src)));
    });
  }

  let currentIndex = 0;
  function openLightbox(idx) {
    if (!gallerySrcs.length) return;
    currentIndex = idx;
    lbImg.src = gallerySrcs[currentIndex];
    lightbox.classList.add('visible');
    lightbox.setAttribute('aria-hidden', 'false');
  }
  function closeLightbox() {
    lightbox.classList.remove('visible');
    lightbox.setAttribute('aria-hidden', 'true');
  }
  function prevLightbox() {
    currentIndex = (currentIndex - 1 + gallerySrcs.length) % gallerySrcs.length;
    lbImg.src = gallerySrcs[currentIndex];
  }
  function nextLightbox() {
    currentIndex = (currentIndex + 1) % gallerySrcs.length;
    lbImg.src = gallerySrcs[currentIndex];
  }

  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', prevLightbox);
  lbNext.addEventListener('click', nextLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevLightbox();
    if (e.key === 'ArrowRight') nextLightbox();
  });

  // Contact form (simple mailto)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const from = document.getElementById('fromEmail').value || '';
      const msg = document.getElementById('message').value || '';
      const mailto = `mailto:ej981009@naver.com?subject=Portfolio%20Contact&body=From:%20${encodeURIComponent(from)}%0A%0A${encodeURIComponent(msg)}`;
      window.location.href = mailto;
    });
  }

  // optional: animate background blur slightly when switching pages
  function setBgBlur(level) {
    const bg = document.querySelectorAll('.bg-image');
    bg.forEach(b => b.style.filter = `blur(${level}px) brightness(0.8)`);
  }

  // adjust bg blur based on page
  const originalSetActive = setActivePage;
  // replace setActivePage with wrapper to change bg blur: (we just adjust via history usage above)
});
