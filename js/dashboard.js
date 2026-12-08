/**
 * DASHBOARD.JS
 * 1. Stack Técnico Agrupado (Opción C, 4 especialidades) + Switch Por grupos / Cinta
 *    + Spotlight interactivo desde Hero + Tooltip oscuro flotante con contexto real.
 * 2. Vista 2 (Proyectos Estrella): Tarjetas con Marco de Ventana + Filtros sin recarga
 *    + Panel Lateral Deslizable "ARQUITECTURA TÉCNICA" (diagrama vertical paso a paso).
 * 3. Vista 3 (Certificaciones & Reconocimientos): Tarjetas con Volteo 3D (180°),
 *    brillo holográfico reactivo al cursor, filtros por área y Lightbox frente/reverso.
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

  const FALLBACK_PROJECTS = [
    {
      id: 'proyecto-powerbi',
      title: 'Dashboard de Análisis de Ventas | Power BI',
      category: 'datos',
      categoryLabel: 'Análisis de Datos (BI)',
      badge: 'POWER BI · DAX',
      badgeTone: 'datos',
      windowTitle: 'powerbi://ventas-dashboard.pbix',
      previewType: 'powerbi',
      shortDescription:
        'Dashboard ejecutivo interactivo construido desde un dataset transaccional con pipeline ETL en Power Query, modelo dimensional en estrella y medidas DAX para KPIs comerciales.',
      stack: ['Power BI', 'Power Query (ETL)', 'DAX', 'Modelo Estrella'],
      githubUrl: 'https://github.com/XavierEstefanoVasquezYataco/Proyecto-PowerBI',
      githubLabel: 'Ver en GitHub',
      demoUrl: null,
      architectureFlow: [
        {
          step: '01',
          title: 'Dataset Ventas',
          detail: 'Origen de ventas y transacciones comerciales en crudo.',
          icon: 'database'
        },
        {
          step: '02',
          title: 'Power Query',
          detail: 'ETL: limpieza, normalización, tipado y transformación automatizada.',
          icon: 'filter'
        },
        {
          step: '03',
          title: 'Modelo Estrella',
          detail: 'Tabla de Hechos + Dimensiones: Cliente, Producto y Fecha.',
          icon: 'layers'
        },
        {
          step: '04',
          title: 'Medidas DAX',
          detail: 'KPIs ejecutivos: Ventas Totales, Ticket Promedio y Transacciones.',
          icon: 'chart'
        }
      ],
      caseStudy: {
        problem:
          'Hojas de cálculo dispersas sin estructura analítica que impedían medir la evolución de ventas, el ticket promedio y el comportamiento de clientes.',
        highlights: [
          'Limpieza, normalización y tipado automatizado con Power Query (ETL).',
          'Esquema en estrella optimizado para filtros cruzados e inteligencia de tiempo.',
          'Formulación de medidas DAX para ventas totales, ticket promedio y número de transacciones.'
        ],
        result:
          'Dashboard ejecutivo interactivo enfocado en decisiones comerciales rápidas con trazabilidad completa del dato.'
      }
    },
    {
      id: 'sistema-gestion-barberia',
      title: 'Sistema de Gestión para Barbería | Java & MySQL',
      category: 'software',
      categoryLabel: 'Software & Web',
      badge: 'JAVA MVC · MYSQL',
      badgeTone: 'software',
      windowTitle: 'java://barberia-mvc.desktop',
      previewType: 'barberia',
      shortDescription:
        'Aplicación de escritorio bajo arquitectura Modelo-Vista-Controlador (MVC) con operaciones CRUD completas sobre MySQL para gestionar citas, servicios y clientes.',
      stack: ['Java (MVC)', 'MySQL', 'JDBC', 'CRUD'],
      githubUrl: 'https://github.com/XavierEstefanoVasquezYataco/',
      githubLabel: 'Ver en GitHub',
      demoUrl: null,
      architectureFlow: [
        {
          step: '01',
          title: 'Interfaz de Escritorio',
          detail: 'Vista orientada al operador para agenda y atención diaria.',
          icon: 'window'
        },
        {
          step: '02',
          title: 'Controlador',
          detail: 'Patrón de diseño MVC con separación estricta de responsabilidades.',
          icon: 'cpu'
        },
        {
          step: '03',
          title: 'Modelo de Negocio',
          detail: 'Gestión estructurada de citas, servicios, horarios y clientes.',
          icon: 'layers'
        },
        {
          step: '04',
          title: 'MySQL Relacional',
          detail: 'Operaciones CRUD completas con integridad referencial vía JDBC.',
          icon: 'database'
        }
      ],
      caseStudy: {
        problem:
          'Control manual de reservas y fichas de clientes que generaba cruces de horarios, pérdida de historial y demoras en atención.',
        highlights: [
          'Separación clara de responsabilidades en capas Modelo, Vista y Controlador.',
          'Operaciones CRUD completas (creación, lectura, actualización y eliminación) sobre citas y clientes.',
          'Integración relacional con MySQL y validaciones para proteger la integridad de los registros.'
        ],
        result:
          'Sistema escalable, mantenible y confiable para la operación diaria y trazabilidad de atención comercial.'
      }
    },
    {
      id: 'los-musikeros',
      title: 'Sitio Web "Los Musikeros" | Frontend & Deployment',
      category: 'software',
      categoryLabel: 'Software & Web',
      badge: 'PRODUCCIÓN · NETLIFY',
      badgeTone: 'software',
      windowTitle: 'https://musikeros.netlify.app',
      previewType: 'musikeros',
      shortDescription:
        'Plataforma web responsiva con navegación estructurada, secciones dinámicas optimizadas para experiencia de usuario (UX), captura de leads y despliegue productivo en Netlify.',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Netlify'],
      githubUrl: 'https://github.com/XavierEstefanoVasquezYataco/Musikeros',
      githubLabel: 'Ver en GitHub',
      demoUrl: 'https://musikeros.netlify.app',
      architectureFlow: [
        {
          step: '01',
          title: 'Estructura UX/UI',
          detail: 'Navegación intuitiva y secciones dinámicas orientadas a conversión.',
          icon: 'layout'
        },
        {
          step: '02',
          title: 'Frontend Responsivo',
          detail: 'Maquetación nativa en HTML5, CSS3 y JavaScript sin dependencias pesadas.',
          icon: 'code'
        },
        {
          step: '03',
          title: 'Interactividad & Leads',
          detail: 'Formularios de contacto directo y reservas para captación de clientes.',
          icon: 'send'
        },
        {
          step: '04',
          title: 'Despliegue Productivo',
          detail: 'Publicación continua en Netlify con HTTPS y alta disponibilidad.',
          icon: 'globe'
        }
      ],
      caseStudy: {
        problem:
          'Ausencia de un canal digital rápido y estructurado para difundir el repertorio musical y captar solicitudes directas de contratación.',
        highlights: [
          'Navegación clara y secciones dinámicas enfocadas en conversión y lectura ágil.',
          'Formularios de contacto directo orientados a captura de leads y reservas.',
          'Flujo de despliegue productivo en Netlify garantizando alta disponibilidad, HTTPS y rendimiento.'
        ],
        result:
          'Sitio web publicado en producción con tiempos de carga veloces y experiencia móvil fluida.'
      }
    },
    {
      id: 'recuperacion-forense-ti',
      title: 'Recuperación Forense & Auditoría TI | PC-3000',
      category: 'forense',
      categoryLabel: 'Soporte TI & Forense',
      badge: 'DNP CORP · ~7 CASOS/DÍA',
      badgeTone: 'forense',
      windowTitle: 'pc3000://forensic-lab.diagnostic',
      previewType: 'forense',
      shortDescription:
        'Gestión de ~7 casos diarios de recuperación crítica de datos en DNP CORP con hardware PC-3000, UFS Explorer y R-Studio, clonación masiva y auditorías CMD/Diskpart.',
      stack: ['PC-3000 Forense', 'UFS Explorer', 'R-Studio', 'CMD / Diskpart'],
      githubUrl: null,
      demoUrl: null,
      isConfidential: true,
      architectureFlow: [
        {
          step: '01',
          title: 'Diagnóstico de Medios',
          detail: 'Evaluación de fallas físicas/lógicas (~7 casos/día en DNP CORP).',
          icon: 'shield'
        },
        {
          step: '02',
          title: 'Clonación PC-3000',
          detail: 'Extracción controlada sector por sector preservando el medio original.',
          icon: 'harddrive'
        },
        {
          step: '03',
          title: 'Reconstrucción Lógica',
          detail: 'Recuperación con UFS Explorer y R-Studio asegurando integridad.',
          icon: 'layers'
        },
        {
          step: '04',
          title: 'Auditoría & Inventario',
          detail: 'Validación mediante CMD / Diskpart y registro trazable de activos TI.',
          icon: 'check'
        }
      ],
      caseStudy: {
        problem:
          'Medios de almacenamiento con fallas críticas físicas o lógicas que comprometían información sensible e impedían la continuidad operativa.',
        highlights: [
          'Recuperación forense de ~7 casos diarios preservando integridad técnica y confidencialidad.',
          'Clonación de discos e imágenes de sistema para respaldos masivos seguros.',
          'Auditoría de hardware, validación de unidades y registro trazable de activos TI.'
        ],
        result:
          'Integridad garantizada en casos críticos y trazabilidad verificable en inventario tecnológico (DNP CORP).'
      }
    }
  ];

  const PROJECT_FILTER_LABELS = {
    all: 'Todos los proyectos',
    datos: 'Análisis de Datos (BI)',
    software: 'Software & Web',
    forense: 'Soporte TI & Forense'
  };

  function getCategoryAccent(category) {
    const styles = window.getComputedStyle(document.documentElement);
    const map = {
      datos: '--spec-datos',
      software: '--spec-software',
      forense: '--spec-forense',
      cloud: '--spec-cloud'
    };
    const prop = map[category] || '--accent';
    return styles.getPropertyValue(prop).trim() || '#FF4F17';
  }

  const PILLAR_TITLES = {
    datos: 'Datos & BI',
    software: 'Software & Web',
    forense: 'Forense & TI',
    cloud: 'Cloud & Redes'
  };

  let allProjects = [];
  let activeStackMode = 'groups';
  let activeSpotlightPillar = null;
  let lastDrawerTrigger = null;
  let lastCertTrigger = null;
  let activeCertState = null;

  // Referencias Stack
  const stackSection = document.getElementById('stack');
  const stackGroupsGrid = document.getElementById('stackGroupsGrid');
  const stackMarquee = document.getElementById('stackMarquee');
  const stackCounter = document.getElementById('stackCounter');
  const stackSubtitle = document.getElementById('stackSubtitle');
  const stackSwitchBtns = Array.from(document.querySelectorAll('.stack-switch-btn[data-stack-mode]'));
  const stackSpotlightReset = document.getElementById('stackSpotlightReset');
  const stackSpotlightLabel = document.getElementById('stackSpotlightLabel');
  const stackTooltip = document.getElementById('stackTooltip');

  // Referencias Proyectos + Drawer Arquitectura
  const projectsList = document.getElementById('projectsList');
  const projectFilterButtons = Array.from(document.querySelectorAll('.filter-btn[data-project-filter]'));
  const activeFilterLabel = document.getElementById('activeFilterLabel');
  const projectsCounter = document.getElementById('projectsCounter');

  const archDrawerOverlay = document.getElementById('archDrawerOverlay');
  const archDrawer = document.getElementById('archDrawer');
  const closeArchDrawerBtn = document.getElementById('closeArchDrawerBtn');
  const archDrawerTitle = document.getElementById('archDrawerTitle');
  const archDrawerSubtitle = document.getElementById('archDrawerSubtitle');
  const archFlowDiagram = document.getElementById('archFlowDiagram');
  const archHighlightsSection = document.getElementById('archHighlightsSection');
  const archHighlightsList = document.getElementById('archHighlightsList');
  const archProblem = document.getElementById('archProblem');
  const archResult = document.getElementById('archResult');
  const archStackTags = document.getElementById('archStackTags');
  const archDrawerFooter = document.getElementById('archDrawerFooter');

  function getFocusableElements(container) {
    if (!container) return [];
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.hidden && el.offsetParent !== null);
  }

  function trapFocus(event, container) {
    if (event.key !== 'Tab' || !container) return;
    const focusables = getFocusableElements(container);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  // Referencias Certificaciones + Lightbox
  const certFilterButtons = Array.from(document.querySelectorAll('.filter-btn[data-cert-filter]'));
  const certFlipCards = Array.from(document.querySelectorAll('.cert-flip-card[data-cert-area]'));
  const certCounter = document.getElementById('certCounter');

  const certModalOverlay = document.getElementById('certLightboxModal');
  const certModalCloseBtn = document.getElementById('closeCertModalBtn');
  const certModalMeta = document.getElementById('certModalMeta');
  const certModalTitle = document.getElementById('certModalTitle');
  const certLightboxImg = document.getElementById('certLightboxImg');
  const certLightboxFallback = document.getElementById('certLightboxFallback');
  const certSheetInst = document.getElementById('certSheetInst');
  const certSheetTitle = document.getElementById('certSheetTitle');
  const certSheetDesc = document.getElementById('certSheetDesc');
  const certSheetDate = document.getElementById('certSheetDate');
  const certSheetPath = document.getElementById('certSheetPath');
  const certLightboxSkills = document.getElementById('certLightboxSkills');
  const certFlipBtn = document.getElementById('certFlipBtn');
  const certFlipBtnLabel = document.getElementById('certFlipBtnLabel');

  function escapeAttr(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  /* ========================================
     1. STACK AGRUPADO (OPCIÓN C) + SWITCH CINTA + TOOLTIP
     ======================================== */
  function renderStackGroupedAndMarquee() {
    if (!Array.isArray(window.PORTFOLIO_STACK)) return;

    const groups = window.PORTFOLIO_STACK;
    const flatItems = [];

    if (stackGroupsGrid) {
      stackGroupsGrid.innerHTML = groups
        .map((group) => {
          const chipsHtml = group.items
            .map((item) => {
              flatItems.push({
                ...item,
                groupId: group.id,
                groupAccent: group.accent,
                groupSoft: group.softBg
              });
              return `
                <div class="stack-chip"
                     tabindex="0"
                     data-group-id="${escapeAttr(group.id)}"
                     data-tooltip-title="${escapeAttr(item.name)}"
                     data-tooltip="${escapeAttr(item.tooltip || group.title)}">
                  <span class="stack-chip-icon">${item.svg}</span>
                  <span>${item.name}</span>
                </div>`;
            })
            .join('');

          return `
            <article class="stack-group-card"
                     data-group-id="${escapeAttr(group.id)}">
              <div class="stack-group-head">
                <div class="stack-group-title-wrap">
                  <h3 class="stack-group-title">
                    <span class="stack-group-dot" aria-hidden="true"></span>
                    ${group.title}
                  </h3>
                  <span class="stack-group-kicker">${group.kicker}</span>
                </div>
                <span class="stack-group-count">${group.items.length}</span>
              </div>
              <div class="stack-chip-list">
                ${chipsHtml}
              </div>
            </article>`;
        })
        .join('');
    }

    if (stackCounter) {
      stackCounter.textContent = `${flatItems.length} tecnologías`;
    }

    if (stackMarquee) {
      const midpoint = Math.ceil(flatItems.length / 2);
      const row1 = flatItems.slice(0, midpoint);
      const row2 = flatItems.slice(midpoint);

      const buildPill = (item, isClone) => `
        <div class="stack-pill"
             ${isClone ? 'aria-hidden="true"' : 'tabindex="0"'}
             data-group-id="${escapeAttr(item.groupId)}"
             data-tooltip-title="${escapeAttr(item.name)}"
             data-tooltip="${escapeAttr(item.tooltip || '')}"
             style="--brand-color:${item.brandColor};--cat-color:var(--spec-${item.groupId});--cat-soft:var(--spec-${item.groupId}-soft);">
          <span class="stack-icon-wrap">${item.svg}</span>
          <span class="stack-pill-label">${item.name}</span>
        </div>`;

      const buildRow = (items, reverse) => `
        <div class="marquee-row ${reverse ? 'marquee-row--reverse' : ''}">
          <div class="marquee-group">${items.map((it) => buildPill(it, false)).join('')}</div>
          <div class="marquee-group marquee-clone" aria-hidden="true">${items.map((it) => buildPill(it, true)).join('')}</div>
        </div>`;

      stackMarquee.innerHTML = buildRow(row1, false) + buildRow(row2, true);
    }
  }

  function setStackMode(mode) {
    activeStackMode = mode === 'marquee' ? 'marquee' : 'groups';

    if (stackGroupsGrid) stackGroupsGrid.hidden = activeStackMode !== 'groups';
    if (stackMarquee) stackMarquee.hidden = activeStackMode !== 'marquee';

    stackSwitchBtns.forEach((btn) => {
      const active = btn.dataset.stackMode === activeStackMode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (stackSubtitle) {
      stackSubtitle.textContent =
        activeStackMode === 'groups'
          ? '4 especialidades verificadas · Pasa el cursor por cada chip para ver su aplicación real'
          : 'Cinta cinética continua · Pasa el cursor para pausar y consultar su contexto real';
    }

    hideStackTooltip();
  }

  function applyStackSpotlight(pillar) {
    activeSpotlightPillar = pillar || null;
    const cards = stackGroupsGrid
      ? Array.from(stackGroupsGrid.querySelectorAll('.stack-group-card'))
      : [];

    if (activeSpotlightPillar && activeStackMode !== 'groups') {
      setStackMode('groups');
    }

    cards.forEach((card) => {
      const isMatch = card.dataset.groupId === activeSpotlightPillar;
      card.classList.toggle('is-spotlight', Boolean(activeSpotlightPillar && isMatch));
      card.classList.toggle('is-dimmed', Boolean(activeSpotlightPillar && !isMatch));
    });

    if (stackSpotlightReset) {
      stackSpotlightReset.hidden = !activeSpotlightPillar;
    }
    if (stackSpotlightLabel && activeSpotlightPillar) {
      stackSpotlightLabel.textContent = `Resaltado: ${PILLAR_TITLES[activeSpotlightPillar] || activeSpotlightPillar}`;
    }

    // Desplazar suavemente si el bloque de Stack no está visible en el viewport
    if (activeSpotlightPillar && stackSection) {
      const rect = stackSection.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.85 || rect.bottom < 80) {
        stackSection.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'nearest'
        });
      }
    }
  }

  function showStackTooltipFor(el) {
    if (!stackTooltip || !el) return;
    const title = el.dataset.tooltipTitle || '';
    const detail = el.dataset.tooltip || '';
    if (!detail) return;

    const accent = getCategoryAccent(el.dataset.groupId || 'datos');
    stackTooltip.style.setProperty('--tooltip-accent', accent);
    stackTooltip.innerHTML = `<span class="stack-tooltip-head"><span class="stack-tooltip-dot" aria-hidden="true"></span>${escapeAttr(title)}</span><div>${escapeAttr(detail)}</div>`;
    stackTooltip.setAttribute('aria-hidden', 'false');
    stackTooltip.classList.add('is-visible');

    const rect = el.getBoundingClientRect();
    const tipRect = stackTooltip.getBoundingClientRect();
    const margin = 12;

    let left = rect.left + rect.width / 2 - tipRect.width / 2;
    left = Math.max(margin, Math.min(left, window.innerWidth - tipRect.width - margin));

    let top = rect.top - tipRect.height - 9;
    if (top < margin) {
      top = rect.bottom + 9;
    }

    stackTooltip.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`;
  }

  function hideStackTooltip() {
    if (!stackTooltip) return;
    stackTooltip.classList.remove('is-visible');
    stackTooltip.setAttribute('aria-hidden', 'true');
    stackTooltip.style.transform = 'translate3d(-9999px, -9999px, 0)';
  }

  function initStackInteractions() {
    stackSwitchBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setStackMode(btn.dataset.stackMode || 'groups');
      });
    });

    stackSpotlightReset?.addEventListener('click', () => {
      applyStackSpotlight(null);
      window.dispatchEvent(new CustomEvent('xvy:pillar-clear'));
    });

    window.addEventListener('xvy:pillar-spotlight', (event) => {
      applyStackSpotlight(event.detail?.pillar || null);
    });

    // Tooltip flotante delegado (hover + teclado, cero recortes)
    const bindTooltipHost = (container) => {
      if (!container) return;

      container.addEventListener('pointerover', (event) => {
        const chip = event.target.closest('[data-tooltip]');
        if (chip) showStackTooltipFor(chip);
      });

      container.addEventListener('pointerout', (event) => {
        const chip = event.target.closest('[data-tooltip]');
        if (!chip) return;
        const related = event.relatedTarget;
        if (!related || !chip.contains(related)) {
          hideStackTooltip();
        }
      });

      container.addEventListener('focusin', (event) => {
        const chip = event.target.closest('[data-tooltip]');
        if (chip) showStackTooltipFor(chip);
      });

      container.addEventListener('focusout', (event) => {
        const chip = event.target.closest('[data-tooltip]');
        if (chip) hideStackTooltip();
      });
    };

    bindTooltipHost(stackGroupsGrid);
    bindTooltipHost(stackMarquee);
    window.addEventListener('scroll', hideStackTooltip, { passive: true });
    window.addEventListener('resize', hideStackTooltip, { passive: true });
  }

  /* ========================================
     2. VISTA 2: TARJETAS CON MARCO DE VENTANA + DRAWER ARQUITECTURA
     ======================================== */
  function buildWindowPreview(type) {
    switch (type) {
      case 'powerbi':
        return `
          <div class="preview-canvas">
            <div class="mini-kpi-strip">
              <div class="mini-kpi"><span>Ventas</span><strong class="accent">DAX KPI</strong></div>
              <div class="mini-kpi"><span>Ticket Prom.</span><strong>Estrella</strong></div>
              <div class="mini-kpi"><span>Pipeline</span><strong>ETL OK</strong></div>
            </div>
            <div class="mini-chart-bars" aria-hidden="true">
              <span style="height:44%"></span>
              <span style="height:68%"></span>
              <span style="height:54%"></span>
              <span class="accent" style="height:84%"></span>
              <span style="height:70%"></span>
              <span class="accent" style="height:96%"></span>
              <span style="height:62%"></span>
              <span style="height:88%"></span>
              <span class="accent" style="height:78%"></span>
            </div>
          </div>`;

      case 'barberia':
        return `
          <div class="preview-canvas">
            <div class="mini-kpi-strip">
              <div class="mini-kpi"><span>Patrón</span><strong class="accent">Java MVC</strong></div>
              <div class="mini-kpi"><span>Motor BD</span><strong>MySQL</strong></div>
              <div class="mini-kpi"><span>Módulo</span><strong>CRUD</strong></div>
            </div>
            <div class="mini-table" aria-hidden="true">
              <div class="mini-table-row"><span>#C-104 · Corte Clásico + Barba</span><strong class="accent">CONFIRMADA</strong></div>
              <div class="mini-table-row"><span>#C-105 · Registro de Cliente</span><strong>JDBC SYNC</strong></div>
              <div class="mini-table-row"><span>#C-106 · Agenda Operador</span><strong>MYSQL OK</strong></div>
            </div>
          </div>`;

      case 'musikeros':
        return `
          <div class="preview-canvas">
            <div class="mini-kpi-strip">
              <div class="mini-kpi"><span>Hosting</span><strong class="accent">Netlify</strong></div>
              <div class="mini-kpi"><span>Diseño</span><strong>UX Móvil</strong></div>
              <div class="mini-kpi"><span>Objetivo</span><strong>Leads</strong></div>
            </div>
            <div class="mini-web-mock" aria-hidden="true">
              <div class="mini-web-hero">
                <span class="mini-web-title">Los Musikeros · En Vivo</span>
                <span class="mini-web-line"></span>
                <span class="mini-web-line" style="width:60%"></span>
                <span class="mini-web-cta">Reservar Evento</span>
              </div>
              <div class="mini-web-side">
                <div class="mini-web-pill">HTTPS <strong>99.9%</strong></div>
                <div class="mini-web-pill">Leads <strong>Activo</strong></div>
              </div>
            </div>
          </div>`;

      case 'forense':
      default:
        return `
          <div class="preview-canvas">
            <div class="mini-kpi-strip">
              <div class="mini-kpi"><span>Hardware</span><strong class="accent">PC-3000</strong></div>
              <div class="mini-kpi"><span>Promedio</span><strong>~7/día</strong></div>
              <div class="mini-kpi"><span>Auditoría</span><strong>Diskpart</strong></div>
            </div>
            <div class="mini-sector-grid" aria-hidden="true">
              ${Array.from({ length: 28 }, (_, i) => {
                const cls = i === 6 || i === 13 || i === 22 ? 'accent' : i % 3 !== 0 ? 'ok' : '';
                return `<span class="mini-sector-cell ${cls}"></span>`;
              }).join('')}
            </div>
          </div>`;
    }
  }

  function getFlowStepIcon(iconName) {
    const attrs = 'width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
    switch (iconName) {
      case 'database':
        return `<svg ${attrs}><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>`;
      case 'filter':
        return `<svg ${attrs}><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>`;
      case 'layers':
        return `<svg ${attrs}><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>`;
      case 'chart':
        return `<svg ${attrs}><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>`;
      case 'window':
        return `<svg ${attrs}><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>`;
      case 'cpu':
        return `<svg ${attrs}><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line></svg>`;
      case 'layout':
        return `<svg ${attrs}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>`;
      case 'code':
        return `<svg ${attrs}><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`;
      case 'send':
        return `<svg ${attrs}><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>`;
      case 'globe':
        return `<svg ${attrs}><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`;
      case 'shield':
        return `<svg ${attrs}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`;
      case 'harddrive':
        return `<svg ${attrs}><line x1="22" y1="12" x2="2" y2="12"></line><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path><line x1="6" y1="16" x2="6.01" y2="16"></line><line x1="10" y1="16" x2="10.01" y2="16"></line></svg>`;
      case 'check':
      default:
        return `<svg ${attrs}><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    }
  }

  function renderProjectsWindowList(list) {
    if (!projectsList) return;

    if (!list.length) {
      projectsList.innerHTML = `
        <div class="projects-empty-state" role="status">
          <p class="project-desc">No hay proyectos visibles para esta categoría.</p>
          <button type="button" class="btn btn-editorial btn-sm" data-reset-projects-filter>
            Mostrar todos los proyectos
          </button>
        </div>`;
      return;
    }

    const githubIcon = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`;
    const externalIcon = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`;
    const archIcon = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>`;

    projectsList.innerHTML = list
      .map((project) => {
        const tagsHtml = project.stack
          .map((tag) => `<span class="tech-tag">${tag}</span>`)
          .join('');

        const demoLink = project.demoUrl
          ? `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-accent btn-sm js-direct-link">
               ${externalIcon} Demo en Vivo
             </a>`
          : '';

        const githubLink = project.githubUrl
          ? `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-editorial btn-sm js-direct-link">
               ${githubIcon} ${project.githubLabel || 'GitHub'}
             </a>`
          : `<span class="tech-tag tech-tag--corp">Entorno Corporativo</span>`;

        return `
          <article class="project-window-card"
                   data-category="${project.category}"
                   data-project-id="${project.id}">
            <div class="project-card-info">
              <div class="project-badges-row">
                <span class="project-category-pill"><span class="project-category-dot" aria-hidden="true"></span>${project.categoryLabel}</span>
                <span class="project-tech-badge">${project.badge}</span>
              </div>
              <h2 class="project-title">${project.title}</h2>
              <p class="project-desc">${project.shortDescription}</p>
              <div class="project-tags">${tagsHtml}</div>
              <div class="project-actions">
                <button type="button" class="btn btn-arch-trigger btn-sm js-open-arch" data-project-id="${project.id}">
                  Ver arquitectura ${archIcon}
                </button>
                ${demoLink}
                ${githubLink}
              </div>
            </div>

            <div class="project-window-stage" aria-hidden="true">
              <div class="app-window-frame">
                <div class="window-chrome">
                  <div class="window-dots"><span></span><span></span><span></span></div>
                  <span class="window-url-pill">${project.windowTitle || project.badge}</span>
                  <span class="window-status-dot"></span>
                </div>
                <div class="window-viewport">
                  ${buildWindowPreview(project.previewType)}
                </div>
              </div>
            </div>
          </article>`;
      })
      .join('');
  }

  function applyProjectFilter(filter) {
    projectFilterButtons.forEach((btn) => {
      const isActive = btn.dataset.projectFilter === filter;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    if (activeFilterLabel) {
      activeFilterLabel.textContent = PROJECT_FILTER_LABELS[filter] || 'Todos los proyectos';
    }

    const filtered =
      filter === 'all' ? allProjects : allProjects.filter((p) => p.category === filter);

    renderProjectsWindowList(filtered);

    if (projectsCounter) {
      projectsCounter.textContent = `${filtered.length} / ${allProjects.length} visibles`;
    }
  }

  function openArchDrawer(projectId, triggerEl) {
    const project = allProjects.find((p) => p.id === projectId);
    if (!project || !archDrawerOverlay || !archDrawer) return;

    lastDrawerTrigger = triggerEl || document.activeElement;
    const accent = getCategoryAccent(project.category);
    archDrawer.style.setProperty('--drawer-accent', accent);

    if (archDrawerTitle) archDrawerTitle.textContent = project.title;
    if (archDrawerSubtitle) {
      archDrawerSubtitle.textContent = `${project.categoryLabel} · ${project.badge}`;
    }

    const flowSteps = Array.isArray(project.architectureFlow) ? project.architectureFlow : [];
    const arrowSvg = `<svg width="16" height="20" viewBox="0 0 16 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="8" y1="2" x2="8" y2="16"></line><polyline points="4 12 8 16 12 12"></polyline></svg>`;

    if (archFlowDiagram) {
      archFlowDiagram.innerHTML = flowSteps
        .map((node, idx) => {
          const isLast = idx === flowSteps.length - 1;
          return `
            <li class="arch-flow-step">
              <div class="arch-flow-node">
                <span class="arch-flow-icon">${getFlowStepIcon(node.icon)}</span>
                <div class="arch-flow-content">
                  <div class="arch-flow-head">
                    <span class="arch-flow-num">${node.step}</span>
                    <h4 class="arch-flow-title">${node.title}</h4>
                  </div>
                  <p class="arch-flow-detail">${node.detail}</p>
                </div>
              </div>
              ${isLast ? '' : `<div class="arch-flow-arrow" aria-hidden="true">${arrowSvg}</div>`}
            </li>`;
        })
        .join('');
    }

    if (archHighlightsSection && archHighlightsList) {
      const highlights = Array.isArray(project.caseStudy?.highlights)
        ? project.caseStudy.highlights
        : [];
      archHighlightsSection.hidden = !highlights.length;
      archHighlightsList.innerHTML = highlights.map((item) => `<li>${item}</li>`).join('');
    }

    if (archProblem) archProblem.textContent = project.caseStudy?.problem || '';
    if (archResult) archResult.textContent = project.caseStudy?.result || '';

    if (archStackTags) {
      archStackTags.innerHTML = project.stack
        .map((tag) => `<span class="tech-tag">${tag}</span>`)
        .join('');
    }

    if (archDrawerFooter) {
      const buttons = [];
      if (project.demoUrl) {
        buttons.push(`
          <a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-accent">
            Ver Demo Interactiva
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </a>`);
      }
      if (project.githubUrl) {
        buttons.push(`
          <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ink">
            Ver en GitHub
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
          </a>`);
      }
      if (project.isConfidential) {
        buttons.push(`
          <span class="tech-tag tech-tag--corp">Experiencia Corporativa Verificada · DNP CORP (~7 casos/día)</span>`);
      }
      archDrawerFooter.innerHTML = buttons.join('');
    }

    archDrawerOverlay.classList.add('is-open');
    archDrawerOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeArchDrawerBtn?.focus();
  }

  function closeArchDrawer() {
    if (!archDrawerOverlay || !archDrawerOverlay.classList.contains('is-open')) return;
    archDrawerOverlay.classList.remove('is-open');
    archDrawerOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastDrawerTrigger && typeof lastDrawerTrigger.focus === 'function') {
      lastDrawerTrigger.focus();
    }
  }

  /* ========================================
     3. VISTA 3: CERTIFICACIONES 3D FLIP (180°) + HOLO SHEEN + LIGHTBOX
     ======================================== */
  function applyCertFilter(area) {
    certFilterButtons.forEach((btn) => {
      const isActive = btn.dataset.certFilter === area;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    let visibleCount = 0;
    certFlipCards.forEach((card) => {
      const matches = area === 'all' || card.dataset.certArea === area;
      card.classList.toggle('is-hidden', !matches);
      if (!matches && card.classList.contains('is-flipped')) {
        setCertCardFlipped(card, false);
      }
      if (matches) visibleCount += 1;
    });

    if (certCounter) {
      certCounter.textContent = `${visibleCount} ${visibleCount === 1 ? 'credencial' : 'credenciales'}`;
    }
  }

  function setCertCardFlipped(card, flipped) {
    if (!card) return;
    card.classList.toggle('is-flipped', flipped);

    const frontFace = card.querySelector('.cert-face--front');
    const backFace = card.querySelector('.cert-face--back');

    if (frontFace) {
      frontFace.setAttribute('aria-hidden', String(flipped));
      frontFace.querySelectorAll('button, a').forEach((el) => {
        el.tabIndex = flipped ? -1 : 0;
      });
    }

    if (backFace) {
      backFace.setAttribute('aria-hidden', String(!flipped));
      backFace.querySelectorAll('button, a').forEach((el) => {
        el.tabIndex = flipped ? 0 : -1;
      });
    }
  }

  function initCertHoloSheen() {
    if (prefersReducedMotion || !hasFinePointer) return;

    certFlipCards.forEach((card) => {
      let rafId = null;
      let pointerX = 0;
      let pointerY = 0;

      function applySheen() {
        rafId = null;
        if (card.classList.contains('is-flipped')) {
          card.style.setProperty('--holo-opacity', '0');
          return;
        }
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = Math.min(Math.max((pointerX - rect.left) / rect.width, 0), 1);
        const py = Math.min(Math.max((pointerY - rect.top) / rect.height, 0), 1);
        card.style.setProperty('--holo-x', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--holo-y', `${(py * 100).toFixed(1)}%`);
        card.style.setProperty('--holo-opacity', '1');
      }

      card.addEventListener(
        'pointermove',
        (event) => {
          pointerX = event.clientX;
          pointerY = event.clientY;
          if (!rafId) {
            rafId = requestAnimationFrame(applySheen);
          }
        },
        { passive: true }
      );

      card.addEventListener(
        'pointerleave',
        () => {
          if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
          }
          card.style.setProperty('--holo-opacity', '0');
        },
        { passive: true }
      );
    });
  }

  function syncCertLightboxSide() {
    if (!activeCertState) return;
    const { title, institution, date, frontSrc, backSrc, showingBack } = activeCertState;
    const activeSrc = showingBack && backSrc ? backSrc : frontSrc;
    const sideLabel = backSrc ? (showingBack ? 'Reverso · Temario' : 'Frente') : null;

    if (certModalMeta) {
      certModalMeta.textContent = sideLabel
        ? `${institution} · ${date} · ${sideLabel}`
        : `${institution} · ${date}`;
    }

    if (certFlipBtn) {
      certFlipBtn.hidden = !backSrc;
      certFlipBtn.classList.toggle('is-back', Boolean(showingBack));
      certFlipBtn.setAttribute('aria-pressed', String(Boolean(showingBack)));
    }

    if (certFlipBtnLabel) {
      certFlipBtnLabel.textContent = showingBack ? 'Ver frente' : 'Ver reverso / temario';
    }

    if (certLightboxImg && certLightboxFallback) {
      if (activeSrc) {
        let triedPngFallback = false;
        certLightboxImg.onerror = () => {
          if (!triedPngFallback && activeSrc.endsWith('.webp')) {
            triedPngFallback = true;
            certLightboxImg.src = activeSrc.replace(/\.webp$/i, '.png');
            return;
          }
          certLightboxImg.hidden = true;
          certLightboxFallback.hidden = false;
        };
        certLightboxImg.src = activeSrc;
        certLightboxImg.alt = `${title}${sideLabel ? ` (${sideLabel})` : ''}`;
        certLightboxImg.hidden = false;
        certLightboxFallback.hidden = true;
      } else {
        certLightboxImg.hidden = true;
        certLightboxImg.removeAttribute('src');
        certLightboxFallback.hidden = false;
      }
    }
  }

  function openCertModal(cardEl, triggerEl) {
    if (!cardEl || !certModalOverlay) return;
    lastCertTrigger = triggerEl || document.activeElement;

    const title = cardEl.dataset.certTitle || 'Certificación';
    const institution = cardEl.dataset.certInstitution || '';
    const date = cardEl.dataset.certDate || 'Verificado';
    const skills = cardEl.dataset.certSkills || '';
    const desc = cardEl.dataset.certDesc || '';
    const frontSrc = cardEl.dataset.certSrc || '';
    const backSrc = cardEl.dataset.certBackSrc || '';

    activeCertState = {
      title,
      institution,
      date,
      frontSrc,
      backSrc,
      showingBack: false
    };

    if (certModalTitle) certModalTitle.textContent = title;
    if (certLightboxSkills) certLightboxSkills.textContent = skills;
    if (certSheetInst) certSheetInst.textContent = institution;
    if (certSheetTitle) certSheetTitle.textContent = title;
    if (certSheetDesc) certSheetDesc.textContent = desc;
    if (certSheetDate) certSheetDate.textContent = date;
    if (certSheetPath) certSheetPath.textContent = frontSrc || 'Credencial verificada';

    syncCertLightboxSide();

    certModalOverlay.classList.add('is-open');
    certModalOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    certModalCloseBtn?.focus();
  }

  function closeCertModal() {
    if (!certModalOverlay || !certModalOverlay.classList.contains('is-open')) return;
    certModalOverlay.classList.remove('is-open');
    certModalOverlay.setAttribute('aria-hidden', 'true');
    if (certLightboxImg) {
      certLightboxImg.hidden = true;
      certLightboxImg.removeAttribute('src');
    }
    document.body.style.overflow = '';
    activeCertState = null;
    if (lastCertTrigger && typeof lastCertTrigger.focus === 'function') {
      lastCertTrigger.focus();
    }
  }

  /* ========================================
     4. INICIALIZACIÓN INTEGRAL
     ======================================== */
  async function initDashboard() {
    renderStackGroupedAndMarquee();
    setStackMode('groups');
    initStackInteractions();

    try {
      const response = await fetch('data/projects.json', { cache: 'no-cache' });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const parsed = await response.json();
      allProjects = Array.isArray(parsed) && parsed.length ? parsed : FALLBACK_PROJECTS;
    } catch (_) {
      allProjects = FALLBACK_PROJECTS;
    }

    applyProjectFilter('all');
    applyCertFilter('all');
    initCertHoloSheen();

    // Delegación en lista de proyectos (clic en tarjeta, botón Ver arquitectura o reset vacío)
    projectsList?.addEventListener('click', (event) => {
      if (event.target.closest('[data-reset-projects-filter]')) {
        applyProjectFilter('all');
        return;
      }
      if (event.target.closest('.js-direct-link')) return;

      const archTrigger = event.target.closest('.js-open-arch');
      if (archTrigger) {
        openArchDrawer(archTrigger.dataset.projectId, archTrigger);
        return;
      }

      const card = event.target.closest('.project-window-card[data-project-id]');
      if (card) {
        openArchDrawer(card.dataset.projectId, card);
      }
    });

    closeArchDrawerBtn?.addEventListener('click', closeArchDrawer);
    archDrawerOverlay?.addEventListener('click', (event) => {
      if (event.target === archDrawerOverlay) closeArchDrawer();
    });

    projectFilterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyProjectFilter(btn.dataset.projectFilter || 'all');
      });
    });

    // Delegación en Vista 3: Volteo 3D + Lightbox ampliado
    document.getElementById('view-certificaciones')?.addEventListener('click', (event) => {
      const flipTrigger = event.target.closest('.js-flip-cert');
      if (flipTrigger) {
        const card = flipTrigger.closest('.cert-flip-card');
        if (card) {
          const nextFlipped = !card.classList.contains('is-flipped');
          setCertCardFlipped(card, nextFlipped);
          if (nextFlipped) {
            card.style.setProperty('--holo-opacity', '0');
          }
        }
        return;
      }

      const openTrigger = event.target.closest('.js-open-cert');
      if (openTrigger) {
        const card = openTrigger.closest('[data-cert-title]');
        if (card) {
          openCertModal(card, openTrigger);
        }
      }
    });

    certFilterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyCertFilter(btn.dataset.certFilter || 'all');
      });
    });

    certFlipBtn?.addEventListener('click', () => {
      if (!activeCertState || !activeCertState.backSrc) return;
      activeCertState.showingBack = !activeCertState.showingBack;
      syncCertLightboxSide();
    });

    certModalCloseBtn?.addEventListener('click', closeCertModal);
    certModalOverlay?.addEventListener('click', (event) => {
      if (event.target === certModalOverlay) closeCertModal();
    });

    // Tecla ESC cierra Drawer, Lightbox y oculta tooltip flotante; Tab atrapado dentro de diálogos abiertos
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        hideStackTooltip();
        closeArchDrawer();
        closeCertModal();
        return;
      }

      if (event.key === 'Tab') {
        if (certModalOverlay?.classList.contains('is-open')) {
          trapFocus(event, certModalOverlay.querySelector('.modal-panel'));
        } else if (archDrawerOverlay?.classList.contains('is-open')) {
          trapFocus(event, archDrawer);
        }
      }
    });

    window.PortfolioArchDrawer = {
      open: openArchDrawer,
      close: closeArchDrawer
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDashboard);
  } else {
    initDashboard();
  }
})();
