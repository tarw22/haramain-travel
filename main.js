/**
 * HaramainTravel — Shared UI Interactions, Navigation, FAQ, Guide Checklist & Gallery Lightbox
 * Academic UI/UX & UAT Prototype
 */

(function () {
  'use strict';

  const DEMO_WHATSAPP_NUMBER = '6285773887136';
  const DEMO_WHATSAPP_DISPLAY = '0857-7388-7136 (+62 857-7388-7136)';

  function initLucideIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
      return;
    }

    // Minimal offline fallback for critical UI icons if CDN is unreachable
    const fallbackSvgs = {
      menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>',
      x: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
      'chevron-down': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>',
      'arrow-left': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
      'arrow-right': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>'
    };

    document.querySelectorAll('i[data-lucide]').forEach((el) => {
      const name = el.getAttribute('data-lucide');
      if (fallbackSvgs[name] && !el.innerHTML.trim()) {
        el.innerHTML = fallbackSvgs[name];
      }
    });
  }

  function initStickyHeader() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initMobileNav() {
    const toggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (!toggle || !navLinks) return;

    const closeMenu = () => {
      navLinks.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navLinks.classList.contains('is-open')) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  function initFaqAccordion() {
    const triggers = document.querySelectorAll('.faq-trigger');
    if (!triggers.length) return;

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.faq-item');
        if (!item) return;

        const isOpen = item.classList.contains('is-open');

        // Close siblings inside the same faq-list for clean focus
        const list = item.closest('.faq-list');
        if (list) {
          list.querySelectorAll('.faq-item.is-open').forEach((openItem) => {
            if (openItem !== item) {
              openItem.classList.remove('is-open');
              const openBtn = openItem.querySelector('.faq-trigger');
              if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
            }
          });
        }

        item.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  }

  function getCurrentLang() {
    return window.HaramainI18n && typeof window.HaramainI18n.getLang === 'function'
      ? window.HaramainI18n.getLang()
      : 'en';
  }

  function initDemoWhatsAppButtons() {
    const buttons = document.querySelectorAll('[data-wa-demo]');
    if (!buttons.length) return;

    buttons.forEach((btn) => {
      if (btn.getAttribute('data-wa-bound') === 'true') return;
      btn.setAttribute('data-wa-bound', 'true');

      btn.addEventListener('click', (event) => {
        event.preventDefault();
        const lang = getCurrentLang();
        const pkgName = btn.getAttribute('data-package') || 'HaramainTravel Sample Package';
        const greeting = lang === 'id'
          ? `Assalamu'alaikum HaramainTravel (Demo UAT), saya ingin informasi sampel mengenai: ${pkgName}`
          : `Assalamu'alaikum HaramainTravel (UAT Demo), I would like sample information about: ${pkgName}`;
        const demoUrl = `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(greeting)}`;

        showWhatsAppDemoModal(pkgName, demoUrl, lang);
      });
    });
  }

  function showWhatsAppDemoModal(packageName, demoUrl, lang) {
    const isId = lang === 'id';
    let modal = document.getElementById('wa-demo-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'wa-demo-modal';
      modal.className = 'lightbox';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'wa-modal-title');
      document.body.appendChild(modal);

      modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.closest('[data-wa-close]')) {
          modal.classList.remove('is-open');
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) {
          modal.classList.remove('is-open');
        }
      });
    }

    modal.innerHTML = `
      <div class="lightbox-dialog" style="max-width: 520px; padding: 1.75rem;">
        <button type="button" class="lightbox-close" aria-label="${isId ? 'Tutup pratinjau konsultasi' : 'Close consultation preview'}" data-wa-close>
          <span aria-hidden="true">&times;</span>
        </button>
        <span class="badge badge--gold" style="margin-bottom: 0.75rem;">${isId ? 'Konsultasi WhatsApp' : 'WhatsApp Consultation'}</span>
        <h3 id="wa-modal-title" style="font-size: 1.6rem; margin-bottom: 0.6rem;">${isId ? 'Konsultasi WhatsApp' : 'WhatsApp Consultation'}</h3>
        <p style="font-size: 0.94rem; margin-bottom: 1rem;">
          ${isId ? 'Nomor kontak:' : 'Contact number:'} <strong>${DEMO_WHATSAPP_DISPLAY}</strong>.
          ${isId
            ? 'Anda dapat membuka WhatsApp dengan pesan draf di bawah ini, atau menggunakan formulir pada halaman Kontak.'
            : 'You can open WhatsApp with the draft message below, or use the inquiry form on the Contact page.'}
        </p>
        <div style="background: var(--bg-cream); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: 0.9rem; font-size: 0.88rem; margin-bottom: 1.25rem;">
          <strong>${isId ? 'Topik Draf Pertanyaan:' : 'Draft Inquiry Topic:'}</strong><br />
          <span id="wa-modal-topic"></span>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
          <a id="wa-modal-link" href="#" target="_blank" rel="noopener noreferrer" class="btn btn--primary">
            ${isId ? 'Chat di WhatsApp' : 'Chat on WhatsApp'}
          </a>
          <a href="contact.html" class="btn btn--outline">${isId ? 'Gunakan Formulir Kontak' : 'Use Contact Form Instead'}</a>
        </div>
      </div>
    `;

    const topicEl = modal.querySelector('#wa-modal-topic');
    const linkEl = modal.querySelector('#wa-modal-link');
    if (topicEl) topicEl.textContent = packageName;
    if (linkEl) linkEl.setAttribute('href', demoUrl);

    modal.classList.add('is-open');
  }

  function initTravelChecklist() {
    const container = document.getElementById('travel-checklist');
    if (!container) return;

    const STORAGE_KEY = 'haramain_travel_checklist_v1';
    const checkboxes = container.querySelectorAll('input[type="checkbox"]');
    const progressFill = document.getElementById('checklist-progress-fill');
    const progressText = document.getElementById('checklist-progress-text');
    const resetBtn = document.getElementById('checklist-reset-btn');

    let savedState = {};
    try {
      savedState = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch {
      savedState = {};
    }

    const updateProgress = () => {
      const total = checkboxes.length;
      let checked = 0;
      const stateToSave = {};

      checkboxes.forEach((box) => {
        const label = box.closest('.checklist-item');
        if (box.checked) {
          checked += 1;
          if (label) label.classList.add('is-checked');
        } else if (label) {
          label.classList.remove('is-checked');
        }
        stateToSave[box.id] = box.checked;
      });

      const pct = total ? Math.round((checked / total) * 100) : 0;
      if (progressFill) progressFill.style.width = `${pct}%`;
      if (progressText) {
        progressText.textContent = getCurrentLang() === 'id'
          ? `${checked} dari ${total} perlengkapan siap (${pct}%)`
          : `${checked} of ${total} items prepared (${pct}%)`;
      }

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
      } catch {
        // Ignore storage quota errors in restricted browsers
      }
    };

    checkboxes.forEach((box) => {
      if (Object.prototype.hasOwnProperty.call(savedState, box.id)) {
        box.checked = Boolean(savedState[box.id]);
      }
      box.addEventListener('change', updateProgress);
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        checkboxes.forEach((box) => {
          box.checked = false;
        });
        updateProgress();
      });
    }

    window.addEventListener('haramain:langchange', updateProgress);
    updateProgress();
  }

  function initGuideTabs() {
    const tabButtons = document.querySelectorAll('[data-guide-tab]');
    const sections = document.querySelectorAll('[data-guide-panel]');
    if (!tabButtons.length || !sections.length) return;

    tabButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-guide-tab');

        tabButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });

        sections.forEach((sec) => {
          const match = target === 'all' || sec.getAttribute('data-guide-panel') === target;
          sec.style.display = match ? '' : 'none';
        });
      });
    });
  }

  function initGallery() {
    const filterButtons = document.querySelectorAll('[data-gallery-filter]');
    const cards = Array.from(document.querySelectorAll('.gallery-card'));
    const lightbox = document.getElementById('gallery-lightbox');
    if (!cards.length) return;

    if (filterButtons.length) {
      filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const category = btn.getAttribute('data-gallery-filter');
          filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));

          cards.forEach((card) => {
            const cardCat = card.getAttribute('data-category');
            const show = category === 'all' || cardCat === category;
            card.style.display = show ? '' : 'none';
          });
        });
      });
    }

    if (!lightbox) return;

    const imgEl = lightbox.querySelector('#lightbox-img');
    const titleEl = lightbox.querySelector('#lightbox-title');
    const locEl = lightbox.querySelector('#lightbox-location');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('#lightbox-prev');
    const nextBtn = lightbox.querySelector('#lightbox-next');

    let currentIndex = 0;

    const getVisibleCards = () => cards.filter((c) => c.style.display !== 'none');

    const openAt = (card) => {
      const visible = getVisibleCards();
      currentIndex = Math.max(0, visible.indexOf(card));
      renderLightbox(visible[currentIndex]);
      lightbox.classList.add('is-open');
      if (closeBtn) closeBtn.focus();
    };

    const renderLightbox = (card) => {
      if (!card) return;
      const src = card.getAttribute('data-src');
      const alt = card.getAttribute('data-alt') || '';
      const capTitle = card.querySelector('.gallery-caption h3');
      const capLoc = card.querySelector('.gallery-caption p');
      const title = capTitle ? capTitle.textContent : (card.getAttribute('data-title') || '');
      const location = capLoc ? capLoc.textContent : (card.getAttribute('data-location') || '');

      if (imgEl) {
        imgEl.src = src;
        imgEl.alt = alt;
      }
      if (titleEl) titleEl.textContent = title;
      if (locEl) locEl.textContent = location;
    };

    const step = (delta) => {
      const visible = getVisibleCards();
      if (!visible.length) return;
      currentIndex = (currentIndex + delta + visible.length) % visible.length;
      renderLightbox(visible[currentIndex]);
    };

    cards.forEach((card) => {
      card.addEventListener('click', () => openAt(card));
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => lightbox.classList.remove('is-open'));
    }
    if (prevBtn) prevBtn.addEventListener('click', () => step(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => step(1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.classList.remove('is-open');
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') lightbox.classList.remove('is-open');
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
  }

  function initTestimonialFilters() {
    const buttons = document.querySelectorAll('[data-testimonial-filter]');
    const cards = document.querySelectorAll('[data-testimonial-type]');
    if (!buttons.length || !cards.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const type = btn.getAttribute('data-testimonial-filter');
        buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
        cards.forEach((card) => {
          const match = type === 'all' || card.getAttribute('data-testimonial-type') === type;
          card.style.display = match ? '' : 'none';
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initStickyHeader();
    initMobileNav();
    initFaqAccordion();
    initDemoWhatsAppButtons();
    initTravelChecklist();
    initGuideTabs();
    initGallery();
    initTestimonialFilters();
    initLucideIcons();
  });

  window.HaramainUI = {
    refreshIcons: initLucideIcons,
    bindWhatsAppButtons: initDemoWhatsAppButtons
  };
})();
