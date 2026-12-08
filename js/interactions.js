/**
 * INTERACTIONS.JS
 * 1. Router de 3 vistas (Resumen, Proyectos, Certificaciones) + salto automático a Contacto
 * 2. Animación fluida de 1.5s en botones de descarga de CV (Descargando... -> CV descargado)
 * 3. Hero interactivo: píldoras conectadas al bloque de Stack Técnico + subtítulo dinámico
 * 4. Contadores KPI (incluyendo decimales 17.94) + efecto 3D Tilt con brillo diagonal a 60fps
 * 5. Acordeón accesible de Experiencia Laboral + botón Expandir/Contraer todo
 * 6. Reloj en tiempo real de Lima (America/Lima) + Copiar Email con Toast
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

  if (!prefersReducedMotion) {
    document.documentElement.classList.add('js-enabled');
  }

  let currentView = 'resumen';
  let scrollSpyLockUntil = 0;

  const THEME_STORAGE_KEY = 'xvy_theme_v1';
  const SIDEBAR_STORAGE_KEY = 'xvy_sidebar_collapsed_v1';

  /* ========================================
     0. SELECTOR DE TEMA (CLARO SLATE / OSCURO PÚRPURA NOCHE)
     ======================================== */
  function initThemeSwitcher() {
    const segButtons = Array.from(document.querySelectorAll('[data-theme-set]'));
    const toggleButtons = Array.from(document.querySelectorAll('[data-theme-toggle]'));
    const metaThemeColor = document.getElementById('metaThemeColor');
    let transitionTimer = null;

    function getCurrentTheme() {
      return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    }

    function syncThemeUI(theme) {
      segButtons.forEach((btn) => {
        const isActive = btn.dataset.themeSet === theme;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });

      const nextLabel = theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
      toggleButtons.forEach((btn) => {
        btn.setAttribute('aria-label', nextLabel);
        btn.setAttribute('title', nextLabel);
      });

      if (metaThemeColor) {
        metaThemeColor.setAttribute('content', theme === 'dark' ? '#120F1D' : '#DCE2EA');
      }
    }

    function applyTheme(nextTheme, options = {}) {
      const { persist = true, animate = true } = options;
      const target = nextTheme === 'dark' ? 'dark' : 'light';

      if (animate && !prefersReducedMotion) {
        document.documentElement.classList.add('theme-transitioning');
        window.clearTimeout(transitionTimer);
        transitionTimer = window.setTimeout(() => {
          document.documentElement.classList.remove('theme-transitioning');
        }, 320);
      }

      document.documentElement.setAttribute('data-theme', target);
      if (persist) {
        try {
          localStorage.setItem(THEME_STORAGE_KEY, target);
        } catch (_) {}
      }

      syncThemeUI(target);
      window.dispatchEvent(new CustomEvent('xvy:theme-change', { detail: { theme: target } }));
    }

    segButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.themeSet;
        if (target && target !== getCurrentTheme()) {
          applyTheme(target, { persist: true, animate: true });
        }
      });
    });

    toggleButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = getCurrentTheme() === 'dark' ? 'light' : 'dark';
        applyTheme(next, { persist: true, animate: true });
      });
    });

    syncThemeUI(getCurrentTheme());

    window.PortfolioTheme = {
      get: getCurrentTheme,
      set: (t) => applyTheme(t, { persist: true, animate: true }),
      toggle: () => applyTheme(getCurrentTheme() === 'dark' ? 'light' : 'dark', { persist: true, animate: true })
    };
  }

  /* ========================================
     0B. SIDEBAR COLAPSABLE (EXPANDIDO <-> MINI-RAIL ~68px)
     ======================================== */
  function initSidebarCollapse() {
    const collapseBtn = document.getElementById('sidebarCollapseBtn');
    if (!collapseBtn) return;

    function isCollapsed() {
      return document.documentElement.classList.contains('sidebar-collapsed');
    }

    function syncCollapseUI() {
      const collapsed = isCollapsed();
      collapseBtn.setAttribute('aria-expanded', String(!collapsed));
      const label = collapsed
        ? 'Expandir barra lateral'
        : 'Colapsar barra lateral a modo Mini-Rail';
      collapseBtn.setAttribute('aria-label', label);
      collapseBtn.setAttribute('title', collapsed ? 'Expandir barra lateral' : 'Colapsar barra lateral');
    }

    function setCollapsed(nextCollapsed, persist = true) {
      document.documentElement.classList.toggle('sidebar-collapsed', Boolean(nextCollapsed));
      if (persist) {
        try {
          localStorage.setItem(SIDEBAR_STORAGE_KEY, nextCollapsed ? '1' : '0');
        } catch (_) {}
      }
      syncCollapseUI();
      window.dispatchEvent(
        new CustomEvent('xvy:sidebar-collapse', { detail: { collapsed: Boolean(nextCollapsed) } })
      );
    }

    collapseBtn.addEventListener('click', () => {
      setCollapsed(!isCollapsed(), true);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth < 1024 && isCollapsed()) {
        document.documentElement.classList.remove('sidebar-collapsed');
        syncCollapseUI();
      } else if (window.innerWidth >= 1024) {
        try {
          const saved = localStorage.getItem(SIDEBAR_STORAGE_KEY) === '1';
          document.documentElement.classList.toggle('sidebar-collapsed', saved);
        } catch (_) {}
        syncCollapseUI();
      }
    });

    syncCollapseUI();
  }

  /* ========================================
     1. ROUTER DE 3 VISTAS + SALTO A CONTACTO
     ======================================== */
  function initViewRouter() {
    const viewPanels = Array.from(document.querySelectorAll('.view-panel[data-view]'));
    const navTriggers = Array.from(document.querySelectorAll('[data-nav]'));
    const sidebarNavButtons = Array.from(document.querySelectorAll('.sidebar-nav-btn[data-nav]'));
    const sidebar = document.getElementById('sidebarNav');
    const menuToggle = document.getElementById('mobileMenuToggle');
    const contactSection = document.getElementById('contact');
    const viewAnnouncer = document.getElementById('viewAnnouncer');
    const VIEW_TITLES = {
      resumen: 'Vista Resumen y Perfil',
      proyectos: 'Vista Proyectos Estrella',
      certificaciones: 'Vista Certificaciones y Reconocimientos'
    };

    function announceView(label) {
      if (!viewAnnouncer || !label) return;
      viewAnnouncer.textContent = '';
      requestAnimationFrame(() => {
        viewAnnouncer.textContent = label;
      });
    }

    function setMobileMenu(open) {
      if (!sidebar || !menuToggle) return;
      sidebar.classList.toggle('is-open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    function setActiveSidebarItem(navKey) {
      sidebarNavButtons.forEach((btn) => {
        const isActive = btn.dataset.nav === navKey;
        btn.classList.toggle('is-active', isActive);
        if (isActive) {
          btn.setAttribute('aria-current', 'page');
        } else {
          btn.removeAttribute('aria-current');
        }
      });
    }

    function revealViewCards(panel) {
      if (!panel) return;
      panel.querySelectorAll('.reveal-card').forEach((card) => {
        card.classList.add('is-visible');
      });
    }

    function activateView(viewName, options = {}) {
      const { scrollToTop = true, updateHash = true } = options;
      const targetPanel = viewPanels.find((p) => p.dataset.view === viewName);
      if (!targetPanel) return;

      currentView = viewName;

      viewPanels.forEach((panel) => {
        const isTarget = panel.dataset.view === viewName;
        panel.hidden = !isTarget;
        panel.classList.toggle('is-active', isTarget);
      });

      setActiveSidebarItem(viewName);

      if (scrollToTop) {
        window.scrollTo(0, 0);
      }

      if (updateHash && window.history && typeof window.history.replaceState === 'function') {
        window.history.replaceState(null, '', `#${viewName}`);
      }

      announceView(VIEW_TITLES[viewName]);
      window.dispatchEvent(new CustomEvent('xvy:view-change', { detail: { view: viewName } }));
    }

    function navigateToContact() {
      const wasInAnotherView = currentView !== 'resumen';
      scrollSpyLockUntil = Date.now() + 900;

      if (wasInAnotherView) {
        activateView('resumen', { scrollToTop: false, updateHash: false });
      }

      const resumenPanel = document.getElementById('view-resumen');
      revealViewCards(resumenPanel);
      setActiveSidebarItem('contacto');

      if (window.history && typeof window.history.replaceState === 'function') {
        window.history.replaceState(null, '', '#contacto');
      }

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          contactSection?.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start'
          });
        });
      });
    }

    navTriggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const target = trigger.dataset.nav;
        if (window.innerWidth < 1024) {
          setMobileMenu(false);
        }

        if (target === 'contacto') {
          navigateToContact();
          return;
        }

        if (target === 'resumen' || target === 'proyectos' || target === 'certificaciones') {
          scrollSpyLockUntil = Date.now() + 350;
          activateView(target, { scrollToTop: true, updateHash: true });
        }
      });
    });

    menuToggle?.addEventListener('click', () => {
      const isOpen = sidebar?.classList.contains('is-open');
      setMobileMenu(!isOpen);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && sidebar?.classList.contains('is-open')) {
        setMobileMenu(false);
        menuToggle?.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024 && sidebar?.classList.contains('is-open')) {
        setMobileMenu(false);
      }
    });

    // Scroll-spy ligero en Vista 1 entre Resumen y Contacto
    let scrollTicking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (currentView !== 'resumen' || Date.now() < scrollSpyLockUntil || !contactSection) return;
        if (scrollTicking) return;
        scrollTicking = true;

        requestAnimationFrame(() => {
          scrollTicking = false;
          const rect = contactSection.getBoundingClientRect();
          const nearBottom =
            window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 70;
          const contactInFocus = rect.top <= window.innerHeight * 0.52 || nearBottom;
          setActiveSidebarItem(contactInFocus ? 'contacto' : 'resumen');
        });
      },
      { passive: true }
    );

    window.PortfolioRouter = {
      activateView,
      navigateToContact,
      getCurrentView: () => currentView
    };

    const initialHash = (window.location.hash || '').replace('#', '').toLowerCase();
    if (initialHash === 'proyectos' || initialHash === 'certificaciones') {
      activateView(initialHash, { scrollToTop: true, updateHash: false });
    } else if (initialHash === 'contacto' || initialHash === 'contact') {
      navigateToContact();
    } else {
      activateView('resumen', { scrollToTop: false, updateHash: false });
    }
  }

  /* ========================================
     2. BOTÓN DESCARGAR CV: TRANSICIÓN FLUIDA 1.5s
     ======================================== */
  function initCvDownloadFeedback() {
    const cvButtons = Array.from(document.querySelectorAll('[data-cv-download]'));
    if (!cvButtons.length) return;

    const checkIconSvg = `<svg class="cv-check-pop" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

    cvButtons.forEach((btn) => {
      const iconHost = btn.querySelector('.cv-btn-icon');
      const labelHost = btn.querySelector('.cv-btn-label');
      if (!iconHost || !labelHost) return;

      const originalIconHtml = iconHost.innerHTML;
      const originalLabel = btn.dataset.cvIdle || labelHost.textContent.trim();
      const isCompact = originalLabel.length <= 8;

      btn.addEventListener('click', () => {
        if (btn.dataset.cvBusy === '1') return;
        btn.dataset.cvBusy = '1';

        btn.classList.remove('is-downloaded');
        btn.classList.add('is-downloading');
        iconHost.innerHTML = `<span class="cv-spinner" aria-hidden="true"></span>`;
        labelHost.textContent = isCompact ? 'Bajando...' : 'Descargando...';

        window.setTimeout(() => {
          btn.classList.remove('is-downloading');
          btn.classList.add('is-downloaded');
          iconHost.innerHTML = checkIconSvg;
          labelHost.textContent = isCompact ? 'Listo' : 'CV descargado';
          showToast('CV descargado en PDF');
        }, 620);

        window.setTimeout(() => {
          btn.classList.remove('is-downloaded', 'is-downloading');
          iconHost.innerHTML = originalIconHtml;
          labelHost.textContent = originalLabel;
          btn.dataset.cvBusy = '0';
        }, 1500);
      });
    });
  }

  /* ========================================
     3. SCROLL REVEAL LIGERO
     ======================================== */
  function initScrollReveal() {
    const cards = Array.from(document.querySelectorAll('.reveal-card'));
    if (!cards.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      cards.forEach((card) => card.classList.add('is-visible'));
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
      { threshold: 0.01, rootMargin: '0px 0px 60px 0px' }
    );

    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      if (index === 0 || (rect.height > 0 && rect.top < window.innerHeight * 0.96)) {
        card.classList.add('is-visible');
      } else {
        observer.observe(card);
      }
    });
  }

  /* ========================================
     4. CONTADORES KPI (ENTEROS Y DECIMALES 17.94)
     ======================================== */
  function initKpiCounters() {
    const kpiNodes = Array.from(document.querySelectorAll('[data-kpi-target]'));
    if (!kpiNodes.length) return;

    function formatValue(val, decimals) {
      return decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
    }

    function renderFinal(el) {
      const prefix = el.dataset.kpiPrefix || '';
      const suffix = el.dataset.kpiSuffix || '';
      const target = Number(el.dataset.kpiTarget) || 0;
      const decimals = Number(el.dataset.kpiDecimals) || 0;
      el.textContent = `${prefix}${formatValue(target, decimals)}${suffix}`;
    }

    if (prefersReducedMotion) {
      kpiNodes.forEach(renderFinal);
      return;
    }

    function animateCounter(el) {
      const target = Number(el.dataset.kpiTarget) || 0;
      const prefix = el.dataset.kpiPrefix || '';
      const suffix = el.dataset.kpiSuffix || '';
      const decimals = Number(el.dataset.kpiDecimals) || 0;
      const duration = Number(el.dataset.kpiDuration) || 700;
      const startTime = performance.now();

      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = eased * target;
        el.textContent = `${prefix}${formatValue(current, decimals)}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = `${prefix}${formatValue(target, decimals)}${suffix}`;
        }
      }

      requestAnimationFrame(tick);
    }

    let hasAnimated = false;
    function triggerAllCounters() {
      if (hasAnimated) return;
      hasAnimated = true;
      kpiNodes.forEach(animateCounter);
    }

    function watchAndRun() {
      const kpiRow = document.querySelector('.kpi-row');
      if (!kpiRow || !('IntersectionObserver' in window)) {
        triggerAllCounters();
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              triggerAllCounters();
              observer.disconnect();
            }
          });
        },
        { threshold: 0.2 }
      );

      observer.observe(kpiRow);
    }

    // Si el estudio 3D está cubriendo la pantalla inicialmente, esperar a que el usuario entre
    if (document.documentElement.classList.contains('studio3d-dismissed')) {
      watchAndRun();
    } else if ('MutationObserver' in window) {
      const htmlObserver = new MutationObserver(() => {
        if (document.documentElement.classList.contains('studio3d-dismissed')) {
          htmlObserver.disconnect();
          watchAndRun();
        }
      });
      htmlObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class']
      });
    } else {
      watchAndRun();
    }
  }

  /* ========================================
     5. 3D TILT SUAVE + BRILLO DIAGONAL EN KPIs (60fps RAF)
     ======================================== */
  function initKpiTilt() {
    if (prefersReducedMotion || !hasFinePointer) return;

    const tiles = Array.from(document.querySelectorAll('[data-tilt-kpi]'));
    if (!tiles.length) return;

    tiles.forEach((tile) => {
      let rafId = null;
      let latestX = 0;
      let latestY = 0;

      function updateTilt() {
        rafId = null;
        const rect = tile.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const px = Math.min(Math.max((latestX - rect.left) / rect.width, 0), 1);
        const py = Math.min(Math.max((latestY - rect.top) / rect.height, 0), 1);

        const rotY = (px - 0.5) * 10; // ±5deg suave
        const rotX = (0.5 - py) * 9;  // ±4.5deg suave

        tile.style.transform = `perspective(720px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-2px)`;
        tile.style.setProperty('--tilt-gx', `${(px * 100).toFixed(1)}%`);
        tile.style.setProperty('--tilt-gy', `${(py * 100).toFixed(1)}%`);
        tile.style.setProperty('--glare-opacity', '1');
      }

      tile.addEventListener(
        'pointerenter',
        () => {
          tile.classList.add('is-tilting');
        },
        { passive: true }
      );

      tile.addEventListener(
        'pointermove',
        (event) => {
          latestX = event.clientX;
          latestY = event.clientY;
          if (!rafId) {
            rafId = requestAnimationFrame(updateTilt);
          }
        },
        { passive: true }
      );

      tile.addEventListener(
        'pointerleave',
        () => {
          if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
          }
          tile.classList.remove('is-tilting');
          tile.style.transform = '';
          tile.style.setProperty('--glare-opacity', '0');
        },
        { passive: true }
      );
    });
  }

  /* ========================================
     6. HERO PÍLDORAS INTERACTIVAS <-> STACK SPOTLIGHT
     ======================================== */
  function initHeroPillarsAndSubtitle() {
    const textEl = document.getElementById('heroRevealText');
    const pillarChips = Array.from(document.querySelectorAll('.pillar-chip[data-pillar]'));
    const clearBtn = document.getElementById('clearPillarFilterBtn');
    if (!textEl && !pillarChips.length) return;

    const phrasesByKey = {
      software: 'Ingeniería de Software · Java (MVC), C++, TypeScript y Web',
      datos: 'Análisis de Datos (BI) · Power BI, DAX, Power Query, Python y SQL',
      forense: 'Soporte TI Forense · PC-3000 (~7 casos/día), UFS Explorer y Diskpart'
    };

    const rotation = [
      { key: 'software', text: 'Ingeniería de Software · Análisis de Datos (BI) · Soporte TI Forense' },
      { key: 'datos', text: phrasesByKey.datos },
      { key: 'forense', text: phrasesByKey.forense }
    ];

    let selectedPillar = null;
    let rotationIndex = 0;

    function setSubtitleText(nextText) {
      if (!textEl) return;
      if (prefersReducedMotion) {
        textEl.textContent = nextText;
        return;
      }
      textEl.classList.add('is-swapping');
      window.setTimeout(() => {
        textEl.textContent = nextText;
        textEl.classList.remove('is-swapping');
      }, 220);
    }

    function syncPillarUI(pillar, emitEvent = true) {
      selectedPillar = pillar || null;

      pillarChips.forEach((chip) => {
        const isSel = selectedPillar === chip.dataset.pillar;
        chip.classList.toggle('is-selected', isSel);
        chip.classList.remove('is-highlighted');
        chip.setAttribute('aria-pressed', String(isSel));
      });

      if (clearBtn) {
        clearBtn.hidden = !selectedPillar;
      }

      if (selectedPillar && phrasesByKey[selectedPillar]) {
        setSubtitleText(phrasesByKey[selectedPillar]);
      } else if (textEl) {
        setSubtitleText(rotation[0].text);
      }

      if (emitEvent) {
        window.dispatchEvent(
          new CustomEvent('xvy:pillar-spotlight', {
            detail: { pillar: selectedPillar }
          })
        );
      }
    }

    pillarChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const targetPillar = chip.dataset.pillar;
        if (!targetPillar) return;
        const nextPillar = selectedPillar === targetPillar ? null : targetPillar;
        syncPillarUI(nextPillar, true);
      });
    });

    clearBtn?.addEventListener('click', () => {
      syncPillarUI(null, true);
    });

    // Escuchar reset iniciado desde la sección de Stack Técnico
    window.addEventListener('xvy:pillar-clear', () => {
      syncPillarUI(null, false);
    });

    // Rotación suave automática del subtítulo solo cuando no hay especialidad bloqueada
    if (!prefersReducedMotion && textEl) {
      window.setInterval(() => {
        if (document.hidden || selectedPillar) return;
        rotationIndex = (rotationIndex + 1) % rotation.length;
        setSubtitleText(rotation[rotationIndex].text);
      }, 4600);
    }
  }

  /* ========================================
     7. ACORDEÓN DE EXPERIENCIA LABORAL
     ======================================== */
  function initExperienceAccordion() {
    const accordion = document.getElementById('experienceAccordion');
    const toggleAllBtn = document.getElementById('toggleAllExpBtn');
    if (!accordion) return;

    const items = Array.from(accordion.querySelectorAll('[data-exp-item]'));
    if (!items.length) return;

    function setItemState(item, open) {
      const btn = item.querySelector('.exp-trigger');
      item.classList.toggle('is-open', open);
      btn?.setAttribute('aria-expanded', String(open));
    }

    function syncToggleAllLabel() {
      if (!toggleAllBtn) return;
      const allOpen = items.every((it) => it.classList.contains('is-open'));
      toggleAllBtn.textContent = allOpen ? 'Contraer todo' : 'Expandir todo';
    }

    items.forEach((item) => {
      const trigger = item.querySelector('.exp-trigger');
      trigger?.addEventListener('click', () => {
        const nextOpen = !item.classList.contains('is-open');
        setItemState(item, nextOpen);
        syncToggleAllLabel();
      });
    });

    toggleAllBtn?.addEventListener('click', () => {
      const allOpen = items.every((it) => it.classList.contains('is-open'));
      const targetState = !allOpen;
      items.forEach((item) => setItemState(item, targetState));
      syncToggleAllLabel();
    });

    syncToggleAllLabel();
  }

  /* ========================================
     8. RELOJ EN TIEMPO REAL DE LIMA (America/Lima)
     ======================================== */
  function initLimaClock() {
    const clockEl = document.getElementById('limaClock');
    if (!clockEl) return;

    let formatter = null;
    try {
      formatter = new Intl.DateTimeFormat('es-PE', {
        timeZone: 'America/Lima',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
    } catch (_) {
      formatter = null;
    }

    function updateClock() {
      const now = new Date();
      let formatted = '';
      if (formatter) {
        formatted = formatter.format(now);
      } else {
        const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
        const lima = new Date(utcMs - 5 * 3600000);
        formatted =
          String(lima.getHours()).padStart(2, '0') + ':' + String(lima.getMinutes()).padStart(2, '0');
      }
      clockEl.textContent = formatted;
      clockEl.setAttribute('datetime', now.toISOString());
    }

    updateClock();
    window.setInterval(updateClock, 15000);
  }

  /* ========================================
     9. COPIAR EMAIL CON FEEDBACK + TOAST
     ======================================== */
  let toastTimeout = null;

  function showToast(message) {
    const toast = document.getElementById('toastFeedback');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2200);
  }

  async function copyTextSafe(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {}
    }
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(helper);
    return ok;
  }

  function initCopyEmail() {
    const copyButtons = document.querySelectorAll('[data-copy-email]');
    const email = 'xavier.vasquez.y@hotmail.com';

    copyButtons.forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          await copyTextSafe(email);
          const labelSpan = btn.querySelector('.js-copy-label') || btn;
          const original = labelSpan.textContent;
          labelSpan.textContent = '¡Copiado!';
          btn.classList.add('btn-copied');
          showToast('Email copiado: xavier.vasquez.y@hotmail.com');

          setTimeout(() => {
            labelSpan.textContent = original;
            btn.classList.remove('btn-copied');
          }, 2000);
        } catch (_) {
          window.location.href = `mailto:${email}`;
        }
      });
    });
  }

  function initScrollToTop() {
    const topBtn = document.getElementById('scrollToTopBtn');
    if (!topBtn) return;
    topBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  function initAll() {
    initThemeSwitcher();
    initSidebarCollapse();
    initViewRouter();
    initCvDownloadFeedback();
    initScrollReveal();
    initKpiCounters();
    initKpiTilt();
    initHeroPillarsAndSubtitle();
    initExperienceAccordion();
    initLimaClock();
    initCopyEmail();
    initScrollToTop();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
