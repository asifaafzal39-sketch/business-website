/* =========================================================
   Spice Garden — Shared JavaScript
   Vanilla JS only. Safely runs on every page without errors.
   ========================================================= */

/**
 * Central placeholder configuration — update dummy values here.
 */
const CONFIG = {
  restaurantName: 'Spice Garden',
  whatsappNumber: '923000000000', // Dummy international format without "+" or spaces
  whatsappGreeting: 'Hello Spice Garden! I would like to ask about a table reservation.',
  lunchPhoneDisplay: '0300-0000001 (Lunch)',
  lunchPhoneNumber: '+923000000001',
  dinnerPhoneDisplay: '0300-0000002 (Dinner)',
  dinnerPhoneNumber: '+923000000002',
  bookNowPhoneNumber: '+923000000001',
  email: 'hello@spicegarden-sample.example',
  address: '12 Sample Garden Road, Gulberg, Lahore, Pakistan',
  social: {
    facebook: 'https://facebook.com/spicegarden-sample',
    instagram: 'https://instagram.com/spicegarden-sample',
    youtube: 'https://youtube.com/@spicegarden-sample'
  },
  mapEmbedUrl: 'https://maps.google.com/maps?q=Lahore,Pakistan&t=&z=13&ie=UTF8&iwloc=&output=embed',
  // 0 = Sunday ... 6 = Saturday (24-hour HH:MM format)
  openingHours: {
    0: { day: 'Sunday', open: '08:00', close: '23:30', label: '8:00 AM – 11:30 PM' },
    1: { day: 'Monday', open: '08:00', close: '23:00', label: '8:00 AM – 11:00 PM' },
    2: { day: 'Tuesday', open: '08:00', close: '23:00', label: '8:00 AM – 11:00 PM' },
    3: { day: 'Wednesday', open: '08:00', close: '23:00', label: '8:00 AM – 11:00 PM' },
    4: { day: 'Thursday', open: '08:00', close: '23:00', label: '8:00 AM – 11:00 PM' },
    5: { day: 'Friday', open: '08:00', close: '23:30', label: '8:00 AM – 11:30 PM' },
    6: { day: 'Saturday', open: '08:00', close: '23:30', label: '8:00 AM – 11:30 PM' }
  }
};

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js-ready');

function buildWhatsAppUrl(message) {
  const cleanNumber = String(CONFIG.whatsappNumber).replace(/[^\d]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/* ---------- 1. Populate placeholder data from CONFIG ---------- */
function applyConfig() {
  const waGreetingUrl = buildWhatsAppUrl(CONFIG.whatsappGreeting);

  document.querySelectorAll('[data-config-text]').forEach((el) => {
    const key = el.dataset.configText;
    if (key === 'address') el.textContent = CONFIG.address;
    if (key === 'email') el.textContent = CONFIG.email;
    if (key === 'lunchPhone') el.textContent = CONFIG.lunchPhoneDisplay;
    if (key === 'dinnerPhone') el.textContent = CONFIG.dinnerPhoneDisplay;
  });

  document.querySelectorAll('[data-config-href]').forEach((el) => {
    const key = el.dataset.configHref;
    if (key === 'whatsapp') el.href = waGreetingUrl;
    if (key === 'bookNow') el.href = `tel:${CONFIG.bookNowPhoneNumber}`;
    if (key === 'lunchPhone') el.href = `tel:${CONFIG.lunchPhoneNumber}`;
    if (key === 'dinnerPhone') el.href = `tel:${CONFIG.dinnerPhoneNumber}`;
    if (key === 'email') el.href = `mailto:${CONFIG.email}`;
    if (key === 'facebook') el.href = CONFIG.social.facebook;
    if (key === 'instagram') el.href = CONFIG.social.instagram;
    if (key === 'youtube') el.href = CONFIG.social.youtube;
  });

  const mapFrame = document.querySelector('[data-config-map]');
  if (mapFrame && CONFIG.mapEmbedUrl) {
    mapFrame.src = CONFIG.mapEmbedUrl;
  }

  // Highlight today's row in the 7-day opening hours table if present
  const todayIndex = new Date().getDay();
  const todayRow = document.querySelector(`[data-day-index="${todayIndex}"]`);
  if (todayRow) {
    todayRow.classList.add('is-today');
  }
}

/* ---------- 2. Navigation, Mobile Menu & Halls Dropdown ---------- */
function initNavigation() {
  const menuButton = document.querySelector('.menu-toggle');
  const navPanel = document.querySelector('.nav-panel');
  const dropdown = document.querySelector('.nav-dropdown');
  const dropdownToggle = document.querySelector('.dropdown-toggle');
  const dropdownMenu = document.querySelector('.dropdown-menu');
  const desktopQuery = window.matchMedia('(min-width: 1024px)');

  function setMenuOpen(open) {
    if (!menuButton || !navPanel) return;
    navPanel.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    if (!open) setDropdownOpen(false);
  }

  function setDropdownOpen(open) {
    if (!dropdown || !dropdownToggle) return;
    dropdown.classList.toggle('open', open);
    dropdownToggle.setAttribute('aria-expanded', String(open));
  }

  if (menuButton && navPanel) {
    menuButton.addEventListener('click', () => {
      const isOpen = navPanel.classList.contains('open');
      setMenuOpen(!isOpen);
    });

    navPanel.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        setMenuOpen(false);
        setDropdownOpen(false);
      });
    });
  }

  if (dropdown && dropdownToggle && dropdownMenu) {
    const dropdownItems = () => Array.from(dropdownMenu.querySelectorAll('a'));

    // Click / tap works on mouse, touch, and keyboard Enter/Space
    dropdownToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = dropdown.classList.contains('open');
      setDropdownOpen(!isOpen);
    });

    // Keyboard navigation on trigger button
    dropdownToggle.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setDropdownOpen(true);
        const first = dropdownItems()[0];
        if (first) first.focus();
      } else if (event.key === 'Escape') {
        setDropdownOpen(false);
        dropdownToggle.focus();
      }
    });

    // Keyboard navigation inside dropdown menu
    dropdownMenu.addEventListener('keydown', (event) => {
      const items = dropdownItems();
      const currentIndex = items.indexOf(document.activeElement);

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        const next = items[(currentIndex + 1) % items.length];
        if (next) next.focus();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        const prev = items[(currentIndex - 1 + items.length) % items.length];
        if (prev) prev.focus();
      } else if (event.key === 'Escape') {
        event.preventDefault();
        setDropdownOpen(false);
        dropdownToggle.focus();
      }
    });

    // Hover support for desktop mouse pointers
    dropdown.addEventListener('mouseenter', () => {
      if (desktopQuery.matches && window.matchMedia('(hover: hover)').matches) {
        setDropdownOpen(true);
      }
    });

    dropdown.addEventListener('mouseleave', () => {
      if (desktopQuery.matches && window.matchMedia('(hover: hover)').matches) {
        setDropdownOpen(false);
      }
    });
  }

  // Close menus on outside click
  document.addEventListener('click', (event) => {
    if (dropdown && dropdown.classList.contains('open') && !dropdown.contains(event.target)) {
      setDropdownOpen(false);
    }
    if (
      navPanel &&
      navPanel.classList.contains('open') &&
      !navPanel.contains(event.target) &&
      menuButton &&
      !menuButton.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  // Close menus on Escape key
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (dropdown && dropdown.classList.contains('open')) {
      setDropdownOpen(false);
      if (dropdownToggle) dropdownToggle.focus();
    }
    if (navPanel && navPanel.classList.contains('open')) {
      setMenuOpen(false);
      if (menuButton) menuButton.focus();
    }
  });
}

/* ---------- 3. Hero Slider ---------- */
function initHeroSlider() {
  const slider = document.querySelector('.hero-slider');
  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll('.slide'));
  const dots = Array.from(slider.querySelectorAll('.slider-dot'));
  const prevBtn = slider.querySelector('.slider-prev');
  const nextBtn = slider.querySelector('.slider-next');
  const pauseBtn = slider.querySelector('.slider-pause');
  const statusEl = slider.querySelector('.slider-status');

  if (slides.length <= 1) return;

  let current = 0;
  let isPaused = prefersReducedMotion;
  let timer = null;
  const intervalMs = 5000;

  function updatePauseButton() {
    if (!pauseBtn) return;
    pauseBtn.setAttribute('aria-pressed', String(isPaused));
    pauseBtn.setAttribute('aria-label', isPaused ? 'Play slideshow' : 'Pause slideshow');
    const icon = pauseBtn.querySelector('.pause-icon');
    const text = pauseBtn.querySelector('.pause-text');
    if (icon) icon.textContent = isPaused ? '▶' : '❚❚';
    if (text) text.textContent = isPaused ? 'Play' : 'Pause';
  }

  function goToSlide(index, announce = false) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
      slide.querySelectorAll('a, button').forEach((el) => {
        el.tabIndex = active ? 0 : -1;
      });
    });
    dots.forEach((dot, i) => {
      const active = i === current;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });
    if (announce && statusEl) {
      statusEl.textContent = `Slide ${current + 1} of ${slides.length}`;
    }
  }

  function stopAuto() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  function startAuto() {
    stopAuto();
    if (isPaused || prefersReducedMotion) return;
    timer = window.setInterval(() => goToSlide(current + 1, false), intervalMs);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(current - 1, true);
      startAuto();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(current + 1, true);
      startAuto();
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goToSlide(i, true);
      startAuto();
    });
  });

  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      isPaused = !isPaused;
      updatePauseButton();
      if (isPaused) {
        stopAuto();
      } else {
        // Respect user explicitly clicking play even if reduced motion was set
        stopAuto();
        timer = window.setInterval(() => goToSlide(current + 1, false), intervalMs);
      }
    });
  }

  slider.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      goToSlide(current - 1, true);
      startAuto();
    } else if (event.key === 'ArrowRight') {
      goToSlide(current + 1, true);
      startAuto();
    }
  });

  slider.addEventListener('mouseenter', stopAuto);
  slider.addEventListener('mouseleave', () => {
    if (!isPaused && !prefersReducedMotion) startAuto();
  });

  goToSlide(0, false);
  updatePauseButton();
  startAuto();
}

/* ---------- 4. Gallery Lightbox ---------- */
function initLightbox() {
  const lightbox = document.querySelector('#lightbox');
  const triggers = Array.from(document.querySelectorAll('.gallery-item'));
  if (!lightbox || triggers.length === 0) return;

  const imgEl = lightbox.querySelector('.lightbox-image');
  const captionEl = lightbox.querySelector('.lightbox-caption');
  const counterEl = lightbox.querySelector('.lightbox-counter');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');

  let activeIndex = 0;
  let lastTrigger = null;

  function renderSlide(index) {
    activeIndex = (index + triggers.length) % triggers.length;
    const item = triggers[activeIndex];
    const thumb = item.querySelector('img');
    const src = item.dataset.full || (thumb ? thumb.getAttribute('src') : '');
    const alt = thumb ? thumb.getAttribute('alt') : '';
    const caption = item.dataset.caption || alt;

    if (imgEl) {
      imgEl.src = src;
      imgEl.alt = alt;
    }
    if (captionEl) captionEl.textContent = caption;
    if (counterEl) counterEl.textContent = `${activeIndex + 1} / ${triggers.length}`;
  }

  function openLightbox(index, trigger) {
    lastTrigger = trigger;
    renderSlide(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
  }

  triggers.forEach((trigger, index) => {
    trigger.addEventListener('click', () => openLightbox(index, trigger));
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', () => renderSlide(activeIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderSlide(activeIndex + 1));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') {
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      renderSlide(activeIndex - 1);
    } else if (event.key === 'ArrowRight') {
      renderSlide(activeIndex + 1);
    } else if (event.key === 'Tab') {
      // Keep keyboard focus trapped inside the lightbox controls
      const focusable = [closeBtn, prevBtn, nextBtn].filter(Boolean);
      const idx = focusable.indexOf(document.activeElement);
      if (event.shiftKey && idx <= 0) {
        event.preventDefault();
        focusable[focusable.length - 1].focus();
      } else if (!event.shiftKey && idx === focusable.length - 1) {
        event.preventDefault();
        focusable[0].focus();
      }
    }
  });
}

/* ---------- 5. Client Reviews Carousel ---------- */
function initReviewsCarousel() {
  const carousel = document.querySelector('.reviews-carousel');
  if (!carousel) return;

  const track = carousel.querySelector('.reviews-track');
  const slides = Array.from(carousel.querySelectorAll('.review-slide'));
  const prevBtn = carousel.querySelector('.carousel-prev');
  const nextBtn = carousel.querySelector('.carousel-next');
  const dotsWrap = carousel.querySelector('.carousel-dots');

  if (!track || slides.length === 0) return;

  let currentPage = 0;

  function itemsPerView() {
    if (window.matchMedia('(min-width: 1024px)').matches) return 3;
    if (window.matchMedia('(min-width: 640px)').matches) return 2;
    return 1;
  }

  function maxIndex() {
    return Math.max(0, slides.length - itemsPerView());
  }

  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    const count = maxIndex() + 1;
    for (let i = 0; i < count; i += 1) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot';
      dot.setAttribute('aria-label', `Go to review group ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    }
  }

  function update() {
    const perView = itemsPerView();
    const max = maxIndex();
    if (currentPage > max) currentPage = max;
    const stepPct = 100 / perView;
    track.style.transform = `translateX(-${currentPage * stepPct}%)`;

    if (prevBtn) prevBtn.disabled = currentPage <= 0;
    if (nextBtn) nextBtn.disabled = currentPage >= max;

    if (dotsWrap) {
      dotsWrap.querySelectorAll('.carousel-dot').forEach((dot, i) => {
        const active = i === currentPage;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-current', active ? 'true' : 'false');
      });
    }
  }

  function goTo(index) {
    currentPage = Math.min(maxIndex(), Math.max(0, index));
    update();
  }

  if (prevBtn) prevBtn.addEventListener('click', () => goTo(currentPage - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goTo(currentPage + 1));

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      buildDots();
      update();
    }, 120);
  });

  buildDots();
  update();
}

/* ---------- 6. Menus Page Tabs & Hash Links ---------- */
function initMenuTabs() {
  const tablist = document.querySelector('[role="tablist"].menu-tabs');
  if (!tablist) return;

  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"].menu-panel'));

  function activateTab(slug, { updateHash = false, scroll = false } = {}) {
    const targetTab = tabs.find((tab) => tab.dataset.tab === slug);
    if (!targetTab) return false;

    tabs.forEach((tab) => {
      const active = tab === targetTab;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });

    panels.forEach((panel) => {
      panel.hidden = panel.id !== slug;
    });

    if (updateHash && window.location.hash !== `#${slug}`) {
      history.replaceState(null, '', `#${slug}`);
    }

    if (scroll) {
      tablist.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
    return true;
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      activateTab(tab.dataset.tab, { updateHash: true });
    });

    tab.addEventListener('keydown', (event) => {
      let nextIndex = null;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;
      if (nextIndex !== null) {
        event.preventDefault();
        tabs[nextIndex].focus();
        activateTab(tabs[nextIndex].dataset.tab, { updateHash: true });
      }
    });
  });

  function syncFromHash(shouldScroll = false) {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    if (hash && activateTab(hash, { scroll: shouldScroll })) {
      return;
    }
    activateTab(tabs[0].dataset.tab);
  }

  syncFromHash(Boolean(window.location.hash));
  window.addEventListener('hashchange', () => syncFromHash(true));
}

/* ---------- 6b. Menu Search & Dietary Filters ---------- */
function initMenuFilters() {
  const toolbar = document.querySelector('.menu-toolbar');
  if (!toolbar) return;

  const searchInput = toolbar.querySelector('#menu-search');
  const filterButtons = Array.from(toolbar.querySelectorAll('.filter-chip'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"].menu-panel'));
  const tabs = Array.from(document.querySelectorAll('[role="tab"].menu-tab'));
  const countEl = document.querySelector('#menu-result-count');
  const emptyEl = document.querySelector('#menu-empty');

  let activeFilter = 'all';

  function applyFilters() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const isFiltering = Boolean(query) || activeFilter !== 'all';
    let visibleCount = 0;

    panels.forEach((panel) => {
      const items = Array.from(panel.querySelectorAll('.menu-item'));
      let panelMatches = 0;

      items.forEach((item) => {
        const text = item.textContent.toLowerCase();
        const tags = (item.dataset.tags || '').toLowerCase().split(/\s+/).filter(Boolean);
        const matchesQuery = !query || text.includes(query);
        const matchesFilter = activeFilter === 'all' || tags.includes(activeFilter);
        const show = matchesQuery && matchesFilter;
        item.hidden = !show;
        if (show) {
          panelMatches += 1;
          visibleCount += 1;
        }
      });

      if (isFiltering) {
        panel.hidden = panelMatches === 0;
      } else {
        const matchingTab = tabs.find((t) => t.dataset.tab === panel.id);
        panel.hidden = !(matchingTab && matchingTab.getAttribute('aria-selected') === 'true');
      }
    });

    if (countEl) {
      countEl.textContent = isFiltering
        ? `Showing ${visibleCount} matching ${visibleCount === 1 ? 'dish' : 'dishes'}`
        : `Showing ${document.querySelectorAll('.menu-item').length} dishes across ${panels.length} categories`;
    }

    if (emptyEl) {
      emptyEl.hidden = visibleCount > 0;
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      applyFilters();
    });
  });

  // Reset search/filter when clicking a category tab so users see the full tab
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      if ((searchInput && searchInput.value) || activeFilter !== 'all') {
        if (searchInput) searchInput.value = '';
        activeFilter = 'all';
        filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === 'all')));
        applyFilters();
      }
    });
  });

  applyFilters();
}

/* ---------- 7. Reservation Form (Validation + WhatsApp) ---------- */
function toMinutes(hhmm) {
  const [h, m] = String(hhmm).split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  return h * 60 + m;
}

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function initReservationForm() {
  const form = document.querySelector('#reservation-form');
  if (!form) return;

  const fields = {
    name: form.querySelector('#res-name'),
    email: form.querySelector('#res-email'),
    phone: form.querySelector('#res-phone'),
    date: form.querySelector('#res-date'),
    time: form.querySelector('#res-time'),
    persons: form.querySelector('#res-persons'),
    hall: form.querySelector('#res-hall'),
    message: form.querySelector('#res-message')
  };
  const statusEl = form.querySelector('#form-status');

  // Set min date to today so browser picker blocks past dates
  if (fields.date) {
    fields.date.min = getTodayIso();
  }

  // Preselect hall from URL query param e.g. ?hall=Family+Hall#reserve
  const params = new URLSearchParams(window.location.search);
  const hallParam = params.get('hall');
  if (hallParam && fields.hall) {
    const match = Array.from(fields.hall.options).find(
      (opt) => opt.value.toLowerCase() === hallParam.toLowerCase()
    );
    if (match) fields.hall.value = match.value;
  }

  function showError(field, message) {
    if (!field) return;
    const errorEl = form.querySelector(`#${field.id}-error`);
    if (errorEl) errorEl.textContent = message;
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  function getDaySchedule(dateString) {
    if (!dateString) return CONFIG.openingHours[1];
    const [year, month, day] = dateString.split('-').map(Number);
    const localDate = new Date(year, month - 1, day);
    return CONFIG.openingHours[localDate.getDay()] || CONFIG.openingHours[1];
  }

  function validateField(key) {
    const field = fields[key];
    if (!field) return '';
    const value = field.value.trim();

    if (key === 'name') {
      return value.length >= 3 ? '' : 'Please enter your name (at least 3 characters).';
    }
    if (key === 'email') {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Please enter a valid email address.';
    }
    if (key === 'phone') {
      return /^03\d{9}$/.test(value) ? '' : 'Enter an 11-digit Pakistani mobile number starting with 03 (e.g. 03001234567).';
    }
    if (key === 'date') {
      if (!value) return 'Please choose a reservation date.';
      if (value < getTodayIso()) return 'Past dates cannot be selected. Please pick today or a future date.';
      return '';
    }
    if (key === 'time') {
      if (!value) return 'Please choose a preferred time.';
      const minutes = toMinutes(value);
      const schedule = getDaySchedule(fields.date ? fields.date.value : '');
      const openMin = toMinutes(schedule.open);
      const closeMin = toMinutes(schedule.close);
      if (minutes === null || minutes < openMin || minutes > closeMin) {
        return `Please choose a time within opening hours for ${schedule.day} (${schedule.label}).`;
      }
      return '';
    }
    if (key === 'persons') {
      const num = Number(value);
      if (!value || !Number.isInteger(num) || num < 1 || num > 50) {
        return 'Please enter a whole number of guests from 1 to 50.';
      }
      return '';
    }
    return '';
  }

  // Re-check a field live once it has been marked invalid
  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    if (!field) return;
    const handler = () => {
      if (field.getAttribute('aria-invalid') === 'true') {
        showError(field, validateField(key));
      }
      if (key === 'date' && fields.time && fields.time.value && fields.time.getAttribute('aria-invalid') === 'true') {
        showError(fields.time, validateField('time'));
      }
    };
    field.addEventListener('input', handler);
    field.addEventListener('change', handler);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (statusEl) {
      statusEl.hidden = true;
      statusEl.textContent = '';
    }

    const keysToValidate = ['name', 'email', 'phone', 'date', 'time', 'persons'];
    const errors = {};
    keysToValidate.forEach((key) => {
      errors[key] = validateField(key);
      showError(fields[key], errors[key]);
    });

    const firstInvalid = keysToValidate.find((key) => errors[key]);
    if (firstInvalid && fields[firstInvalid]) {
      fields[firstInvalid].focus();
      return;
    }

    const hallValue = fields.hall && fields.hall.value ? fields.hall.value : 'No preference';
    const messageValue = fields.message && fields.message.value.trim() ? fields.message.value.trim() : 'None';

    const whatsappSummary = [
      `Hello ${CONFIG.restaurantName}! I would like to request a table reservation (sample website):`,
      `Name: ${fields.name.value.trim()}`,
      `Email: ${fields.email.value.trim()}`,
      `Phone: ${fields.phone.value.trim()}`,
      `Date: ${fields.date.value}`,
      `Time: ${fields.time.value}`,
      `Persons: ${fields.persons.value.trim()}`,
      `Hall: ${hallValue}`,
      `Message: ${messageValue}`
    ].join('\n');

    const waUrl = buildWhatsAppUrl(whatsappSummary);
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    if (statusEl) {
      statusEl.innerHTML = '';
      const msg = document.createTextNode(
        'WhatsApp is opening with your reservation details pre-filled. Please press Send in WhatsApp to complete your request. If it did not open automatically, '
      );
      const link = document.createElement('a');
      link.href = waUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'click here to open WhatsApp';
      const dot = document.createTextNode('.');
      statusEl.append(msg, link, dot);
      statusEl.hidden = false;
    }
  });
}

/* ---------- 8. Back-to-top Button ---------- */
function initBackToTop() {
  const topBtn = document.querySelector('.fab-top');
  if (!topBtn) return;

  function toggleVisibility() {
    topBtn.classList.toggle('is-visible', window.scrollY > 320);
  }

  topBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  });

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  toggleVisibility();
}

/* ---------- 9. Subtle Scroll Reveal ---------- */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (items.length === 0) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

/* ---------- Boot ---------- */
applyConfig();
initNavigation();
initHeroSlider();
initLightbox();
initReviewsCarousel();
initMenuTabs();
initMenuFilters();
initReservationForm();
initBackToTop();
initScrollReveal();
