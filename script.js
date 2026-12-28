/* ==========================================================================
   Ad Therapist — portfolio interactions
   No dependencies. Works from a static server or directly from disk.
   ========================================================================== */
(() => {
  'use strict';

  const WORKS = {
    'peak-milk': {
      order: 1,
      title: 'If I voiced Peak Milk',
      kicker: 'Spec voiceover',
      categories: ['Voiceovers', 'Advertising'],
      views: 427,
      video: 'assets/video/work-8.mp4',
      poster: 'assets/img/work-8.jpg',
      tiktok: 'https://www.tiktok.com/@adtherapist/video/7718763557759896838',
      desc: 'A self-initiated voiceover imagining the voice behind a Peak Milk advertisement — a spec piece made for the love of the craft.'
    },
    'ninnis': {
      order: 2,
      title: "Ninni's Touch Cakes",
      kicker: 'Client voiceover',
      categories: ['Voiceovers', 'Advertising'],
      views: 135,
      video: 'assets/video/work-7.mp4',
      poster: 'assets/img/work-7.jpg',
      tiktok: 'https://www.tiktok.com/@adtherapist/video/7719857658307562773',
      desc: "A festive voiceover for Ninni's Touch Cakes, delivered with a warning: this package may cause extreme happiness."
    },
    'manifesto': {
      order: 3,
      title: 'A voice worth stopping for',
      kicker: 'Brand manifesto',
      categories: ['Voiceovers', 'Storytelling'],
      views: 206,
      video: 'assets/video/work-0.mp4',
      poster: 'assets/img/work-0.jpg',
      tiktok: 'https://www.tiktok.com/@adtherapist/video/7718358916798696725',
      desc: "In a world where everyone is scrolling, your brand needs a voice worth stopping for — one that doesn't just speak, but makes people listen."
    },
    'voice-reel': {
      order: 4,
      title: 'The voice reel',
      kicker: 'Voice reel',
      categories: ['Voiceovers'],
      views: 624,
      video: 'assets/video/work-10.mp4',
      poster: 'assets/img/work-10.jpg',
      tiktok: 'https://www.tiktok.com/@adtherapist/video/7718383934983261460',
      desc: 'No caption needed here. Just press play and hear the range — a quick voice reel from the Ad Therapist feed.'
    },
    'more-than-nice-voice': {
      order: 5,
      title: 'More than a nice voice',
      kicker: 'Voiceover insight',
      categories: ['Voiceovers', 'Advertising'],
      views: 208,
      video: 'assets/video/work-2.mp4',
      poster: 'assets/img/work-2.jpg',
      tiktok: 'https://www.tiktok.com/@adtherapist/video/7722451943137889557',
      desc: "There's a whole lot more to commercial voiceovers than just having a nice voice — a quick reminder that delivery, intention and knowing your audience all matter."
    },
    'tab-glossify': {
      order: 6,
      title: 'Tab Glossify lip oil',
      kicker: 'Brand content',
      categories: ['Advertising'],
      views: 247,
      video: 'assets/video/work-4.mp4',
      poster: 'assets/img/work-4.jpg',
      tiktok: 'https://www.tiktok.com/@adtherapist/video/7720973452798119188',
      desc: 'An honest, unfiltered review of the Christmas Edition Lip Oil from Tab Glossify — brand content with a personal point of view.'
    },
    'know-audience': {
      order: 7,
      title: 'Know your audience',
      kicker: 'Ad insight',
      categories: ['Advertising'],
      views: 212,
      video: 'assets/video/work-6.mp4',
      poster: 'assets/img/work-6.jpg',
      tiktok: 'https://www.tiktok.com/@adtherapist/video/7720576215286811905',
      desc: "The right advert doesn't just sell a product; it speaks to the people who need it. Know your audience, speak their language and make it personal."
    },
    'voices': {
      order: 8,
      title: 'Can you put a face to these voices?',
      kicker: 'Character voices',
      categories: ['Voiceovers', 'Storytelling'],
      views: 354,
      video: 'assets/video/work-9.mp4',
      poster: 'assets/img/work-9.jpg',
      tiktok: 'https://www.tiktok.com/@adtherapist/video/7718753559348825365',
      desc: "A playful voice-acting challenge: can you actually put a face to these voices? A little cringe, a lot of fun."
    }
  };

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* Header state ---------------------------------------------------------- */
  const header = $('.site-header');
  const updateHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* Mobile menu ----------------------------------------------------------- */
  const menuToggle = $('.menu-toggle');
  const mobileMenu = $('#mobile-menu');
  const pageRegions = $$('main, .site-footer');
  let menuOpen = false;

  function setMenu(open) {
    if (open === menuOpen) return;
    menuOpen = open;
    menuToggle.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    header.classList.toggle('is-menu-open', open);
    document.body.classList.toggle('menu-open', open);
    pageRegions.forEach((region) => { region.inert = open; });

    if (open) {
      mobileMenu.hidden = false;
      requestAnimationFrame(() => mobileMenu.classList.add('is-open'));
      const firstLink = $('a', mobileMenu);
      if (firstLink) firstLink.focus({ preventScroll: true });
    } else {
      mobileMenu.classList.remove('is-open');
      mobileMenu.hidden = true;
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => setMenu(!menuOpen));
    $$('a', mobileMenu).forEach((link) => link.addEventListener('click', () => {
      setMenu(false);
      menuToggle.focus({ preventScroll: true });
    }));
    const brandHome = $('.brand');
    if (brandHome) brandHome.addEventListener('click', () => { if (menuOpen) setMenu(false); });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenu(false);
        menuToggle.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 980 && menuOpen) setMenu(false);
    });
  }

  /* Scroll reveal --------------------------------------------------------- */
  const revealItems = $$('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* Active nav link -------------------------------------------------------- */
  const navLinks = $$('.site-nav a[href^="#"]');
  const navSections = ['work', 'services', 'process', 'about', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && navSections.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: '-38% 0px -55% 0px', threshold: 0 });
    navSections.forEach((section) => navObserver.observe(section));
  }

  /* Work filters ----------------------------------------------------------- */
  const filterButtons = $$('.filter');
  const cards = $$('.work-card');
  const workCount = $('#work-count');
  const workGrid = $('#work-grid');
  const allWorkIds = cards.map((card) => card.dataset.work);
  let activeFilter = 'all';
  const previewTimers = new Map();
  let activePreview = null;

  function clearPreviewTimer(card) {
    const timer = previewTimers.get(card);
    if (timer) {
      window.clearTimeout(timer);
      previewTimers.delete(card);
    }
  }

  function stopPreview(card, video) {
    clearPreviewTimer(card);
    if (!video) return;
    card.classList.remove('is-previewing');
    video.pause();
    try { video.currentTime = 0; } catch (error) { /* metadata not loaded yet */ }
    if (activePreview === video) activePreview = null;
  }

  function stopAllPreviews() {
    cards.forEach((card) => {
      clearPreviewTimer(card);
      const video = $('.work-card__preview', card);
      if (video) stopPreview(card, video);
    });
    activePreview = null;
  }

  function applyFilter(filter, animate = true) {
    activeFilter = filter;
    stopAllPreviews();
    let shown = 0;

    cards.forEach((card) => {
      const categories = card.dataset.category.split(' ');
      const matches = filter === 'all' || categories.includes(filter);
      card.hidden = !matches;
      card.classList.remove('is-entering');
      if (matches) {
        card.style.setProperty('--i', String(Math.min(shown, 9)));
        shown += 1;
      }
    });

    filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === filter;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });
    if (workCount) workCount.textContent = String(shown).padStart(2, '0');

    if (animate && !prefersReducedMotion) {
      void workGrid.offsetWidth;
      cards.forEach((card) => {
        if (!card.hidden) card.classList.add('is-entering');
      });
      window.setTimeout(() => {
        cards.forEach((card) => card.classList.remove('is-entering'));
      }, 900);
    }
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const nextFilter = button.dataset.filter;
      if (nextFilter === activeFilter) return;
      applyFilter(nextFilter, !prefersReducedMotion);
    });
  });
  applyFilter('all', false);

  /* Hover-to-preview clips (desktop pointers only) ------------------------- */
  if (canHover && !prefersReducedMotion) {
    cards.forEach((card) => {
      const video = $('.work-card__preview', card);
      if (!video) return;

      card.addEventListener('mouseenter', () => {
        if (card.hidden) return;
        clearPreviewTimer(card);
        const timer = window.setTimeout(() => {
          previewTimers.delete(card);
          if (card.hidden) return;
          if (activePreview && activePreview !== video) {
            const previousCard = activePreview.closest('.work-card');
            if (previousCard) stopPreview(previousCard, activePreview);
          }
          if (!video.getAttribute('src')) video.src = video.dataset.src;
          video.muted = true;
          try { video.currentTime = 0; } catch (error) { /* not ready */ }
          const playAttempt = video.play();
          if (playAttempt && typeof playAttempt.then === 'function') {
            playAttempt
              .then(() => {
                if (card.hidden || !card.matches(':hover')) { stopPreview(card, video); return; }
                card.classList.add('is-previewing');
                activePreview = video;
              })
              .catch(() => card.classList.remove('is-previewing'));
          }
        }, 260);
        previewTimers.set(card, timer);
      });

      card.addEventListener('mouseleave', () => stopPreview(card, video));
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopAllPreviews();
    });
  }

  /* Lightbox --------------------------------------------------------------- */
  const lightbox = $('#lightbox');
  const lightboxVideo = $('#lightbox-video');
  const lightboxFallback = $('#lightbox-fallback');
  const lightboxClose = $('#lightbox-close');
  const lightboxKicker = $('#lightbox-kicker');
  const lightboxTitle = $('#lightbox-title');
  const lightboxChips = $('#lightbox-chips');
  const lightboxDesc = $('#lightbox-desc');
  const lightboxTiktok = $('#lightbox-tiktok');
  const lightboxPrev = $('#lightbox-prev');
  const lightboxNext = $('#lightbox-next');
  const lightboxCounter = $('#lightbox-counter');
  const lightboxInfo = $('.lightbox__info', lightbox);
  const fallbackLink = lightboxFallback ? $('a', lightboxFallback) : null;

  let currentWorkId = null;
  let visibleWorkIds = allWorkIds.slice();
  let lastTrigger = null;

  function renderLightboxWork(workId, autoplay) {
    const work = WORKS[workId];
    if (!work) return;
    currentWorkId = workId;
    lightbox.dataset.work = workId;
    lightboxKicker.textContent = work.kicker;
    lightboxTitle.textContent = work.title;
    lightboxDesc.textContent = work.desc;
    lightboxTiktok.href = work.tiktok;
    if (fallbackLink) fallbackLink.href = work.tiktok;

    lightboxChips.textContent = '';
    work.categories.forEach((category) => {
      const chip = document.createElement('span');
      chip.className = 'lightbox__chip';
      chip.textContent = category;
      lightboxChips.appendChild(chip);
    });
    const viewsChip = document.createElement('span');
    viewsChip.className = 'lightbox__chip lightbox__chip--views';
    viewsChip.textContent = `${work.views} TikTok views`;
    lightboxChips.appendChild(viewsChip);

    const position = Math.max(0, visibleWorkIds.indexOf(workId));
    const total = Math.max(1, visibleWorkIds.length);
    lightboxCounter.textContent = `${String(position + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    const multiple = visibleWorkIds.length > 1;
    lightboxPrev.disabled = !multiple;
    lightboxNext.disabled = !multiple;

    lightboxFallback.hidden = true;
    lightboxVideo.poster = work.poster;
    lightboxVideo.src = work.video;
    lightboxVideo.load();

    if (autoplay) {
      const attempt = lightboxVideo.play();
      if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {});
    }
  }

  function openLightbox(workId, trigger) {
    if (!WORKS[workId]) return;
    stopAllPreviews();

    const currentlyVisible = cards.filter((card) => !card.hidden).map((card) => card.dataset.work);
    visibleWorkIds = currentlyVisible.includes(workId) ? currentlyVisible : allWorkIds.slice();
    lastTrigger = trigger || document.activeElement;

    renderLightboxWork(workId, false);
    if (typeof lightbox.showModal === 'function') {
      if (!lightbox.open) lightbox.showModal();
    } else {
      lightbox.setAttribute('open', '');
    }
    document.body.classList.add('modal-open');
    if (lightboxInfo) lightboxInfo.scrollTop = 0;

    const attempt = lightboxVideo.play();
    if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {});
  }

  function cleanupLightbox() {
    document.body.classList.remove('modal-open');
    lightboxVideo.pause();
    lightboxVideo.removeAttribute('src');
    lightboxVideo.removeAttribute('poster');
    lightboxVideo.load();
    lightboxFallback.hidden = true;
    currentWorkId = null;
    if (lastTrigger && document.contains(lastTrigger)) {
      lastTrigger.focus({ preventScroll: true });
    }
    lastTrigger = null;
  }

  function closeLightbox() {
    if (typeof lightbox.close === 'function' && lightbox.open) {
      lightbox.close();
    } else {
      lightbox.removeAttribute('open');
      cleanupLightbox();
    }
  }

  function stepLightbox(direction) {
    if (!currentWorkId || visibleWorkIds.length < 2) return;
    const index = visibleWorkIds.indexOf(currentWorkId);
    if (index === -1) return;
    const nextIndex = (index + direction + visibleWorkIds.length) % visibleWorkIds.length;
    renderLightboxWork(visibleWorkIds[nextIndex], true);
    if (lightboxInfo) lightboxInfo.scrollTop = 0;
  }

  $$('[data-work-trigger], [data-open-work]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const workId = trigger.dataset.openWork || trigger.dataset.workTrigger;
      openLightbox(workId, trigger);
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  lightboxNext.addEventListener('click', () => stepLightbox(1));
  lightbox.addEventListener('close', cleanupLightbox);
  lightbox.addEventListener('cancel', () => {
    /* Native dialog handles Esc; cleanup runs on the close event. */
  });
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  lightbox.addEventListener('keydown', (event) => {
    if (event.target === lightboxVideo) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepLightbox(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepLightbox(-1);
    }
  });
  lightboxVideo.addEventListener('error', () => {
    if (!lightbox.open || !lightboxVideo.getAttribute('src')) return;
    lightboxFallback.hidden = false;
  });
  lightboxVideo.addEventListener('loadeddata', () => {
    lightboxFallback.hidden = true;
  });

  /* Copy email ------------------------------------------------------------- */
  const copyButton = $('.copy-email');
  const copyStatus = $('#copy-status');
  let copyTimer = 0;

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) { /* fall through to legacy copy */ }

    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.top = '-1000px';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch (error) { copied = false; }
    helper.remove();
    return copied;
  }

  if (copyButton && copyStatus) {
    copyButton.addEventListener('click', async () => {
      const email = copyButton.dataset.copy || 'youradtherapist@gmail.com';
      const copied = await copyText(email);
      copyStatus.textContent = copied
        ? 'Copied! The email address is on your clipboard.'
        : `Couldn't copy automatically — the address is ${email}`;
      window.clearTimeout(copyTimer);
      copyTimer = window.setTimeout(() => { copyStatus.textContent = ''; }, 3600);
    });
  }

})();
