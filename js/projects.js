/**
 * PROJECTS.JS
 * Renderizado de tarjetas de proyectos con mockups visuales integrados,
 * filtrado por categoría y tecnología, búsqueda instantánea y modal de detalles.
 * Centro de Recuperación de Datos — Xavier Estefano Vásquez Yataco
 */

(function () {
  'use strict';

  // Respaldo íntegro con los 8 proyectos catalogados
  const FALLBACK_PROJECTS = [
  {
    "id": "sistema-gestion-escolar",
    "name": "sistema-gestion-escolar",
    "sectorId": "LBA-0x5C19",
    "title": "Sistema de Gestión Escolar - Colegio Andino",
    "category": "Desarrollo web",
    "categorySlug": "web",
    "technologies": ["Java", "JavaScript", "MySQL", "HTML/CSS"],
    "status": "Finalizado",
    "statusBadge": "FINALIZADO",
    "techAnimText": "Integridad verificada",
    "mockupId": "mockup-escolar",
    "mockupNote": "Mockup ilustrativo",
    "githubUrl": "https://github.com/XavierEstefanoVasquezYataco/sistema-gestion-escolar",
    "liveUrl": null,
    "isPrivate": false,
    "shortDescription": "Plataforma administrativa integral para control de matrículas, actas de notas y tesorería escolar.",
    "description": "Sistema web multi-rol orientado a la gestión académica y administrativa escolar. Centraliza matrículas, control de pagos por tesorería, registro de evaluaciones por docentes y generación de libretas de calificaciones con trazabilidad garantizada.",
    "problem": "Pérdida de trazabilidad en actas de notas en papel, inconsistencias en el seguimiento de pagos de pensiones y demoras críticas al consolidar reportes pedagógicos trimestrales.",
    "solution": "Arquitectura web con autenticación multi-rol (Administrador, Docente, Tutor), validaciones de rango en servidor y persistencia estructurada para emisión rápida de certificados.",
    "keyFeatures": [
      "Dashboard administrativo con KPIs de matrículas y recaudación en tiempo real",
      "Gestión de calificaciones por periodo con validación estricta de notas oficiales",
      "Módulo de tesorería para control de pagos pendientes, vencidos y conciliación",
      "Reportes consolidados y exportación de actas académicas"
    ],
    "personalRole": "Diseño de la arquitectura del sistema, modelado de la base de datos relacional, implementación del backend y frontend de los paneles administrativos.",
    "metrics": {
      "arquitectura": "MVC Web / Multi-rol",
      "persistencia": "Relacional MySQL",
      "auditoria": "Trazabilidad Académica"
    }
  },
  {
    "id": "MinimarketInventario",
    "name": "MinimarketInventario",
    "sectorId": "LBA-0x2E8D",
    "title": "Sistema de Inventario para Minimarket La Esquina",
    "category": "Java",
    "categorySlug": "java",
    "technologies": ["Java", "MySQL"],
    "status": "Finalizado",
    "statusBadge": "FINALIZADO",
    "techAnimText": "Integridad verificada",
    "mockupId": "mockup-minimarket",
    "mockupNote": "Mockup ilustrativo",
    "githubUrl": "https://github.com/XavierEstefanoVasquezYataco/MinimarketInventario",
    "liveUrl": null,
    "isPrivate": false,
    "shortDescription": "Software de escritorio en Java SE con arquitectura MVC y base relacional MySQL para control de stock.",
    "description": "Aplicación de escritorio desarrollada bajo el patrón de arquitectura Modelo-Vista-Controlador (MVC) en Java SE. Permite el control estricto de existencias, cálculo automático de valorización de inventario y alertas tempranas de reposición.",
    "problem": "Discrepancias frecuentes entre el inventario físico y las ventas registradas, con riesgo de quiebre de stock en productos de alta rotación.",
    "solution": "Desarrollo de una solución Java conectada a MySQL mediante JDBC con transacciones ACID, validación de entradas numéricas contra manipulación indebida y filtros de kardex.",
    "keyFeatures": [
      "CRUD completo de productos con asignación de códigos y categorías",
      "Alertas automatizadas ante umbral de stock bajo o agotado",
      "Cálculo en tiempo real del valor total del inventario y márgenes comerciales",
      "Filtros de búsqueda reactiva por código de producto o nombre"
    ],
    "personalRole": "Desarrollo integral de la aplicación: arquitectura MVC, conexión transaccional JDBC a MySQL, interfaz gráfica Swing y algoritmos de validación de existencias.",
    "metrics": {
      "patron": "MVC (Modelo-Vista-Controlador)",
      "conexion": "JDBC Transaccional MySQL",
      "interfaz": "Java Desktop (Swing)"
    }
  },
  {
    "id": "Proyecto-PowerBI",
    "name": "Proyecto-PowerBI",
    "sectorId": "LBA-0x1D0F",
    "title": "Dashboard de Análisis de Ventas & Business Intelligence",
    "category": "Análisis de datos",
    "categorySlug": "datos",
    "technologies": ["Power BI", "Python"],
    "status": "Finalizado",
    "statusBadge": "FINALIZADO",
    "techAnimText": "Integridad verificada",
    "mockupId": "mockup-powerbi",
    "mockupNote": "Mockup ilustrativo",
    "githubUrl": "https://github.com/XavierEstefanoVasquezYataco/Proyecto-PowerBI",
    "liveUrl": null,
    "isPrivate": false,
    "shortDescription": "Solución analítica comercial: pipeline ETL con Power Query, modelo estrella y formulación DAX de KPIs.",
    "description": "Proyecto de Business Intelligence enfocado en el sector minorista comercial. Integra la extracción y limpieza de datos desestructurados con Power Query, diseño de un modelo dimensional en estrella y formulación de métricas avanzadas en DAX.",
    "problem": "Incapacidad para identificar clientes recurrentes, evolución del ticket promedio y rentabilidad por categorías a partir de hojas de cálculo dispersas.",
    "solution": "Construcción de un modelo dimensional robusto (tabla de hechos de ventas y dimensiones de cliente, producto y fecha) con medidas dinámicas e inteligencia de tiempo.",
    "keyFeatures": [
      "Cálculo de ventas totales, transacciones y ticket promedio en DAX",
      "Análisis de estacionalidad mensual y comparativas interanuales (YoY)",
      "Distribución de ventas por categorías y tasa de retención de clientes",
      "Filtros dinámicos interactivos por año, canal y segmento comercial"
    ],
    "personalRole": "Limpieza y transformación de datos en Power Query, diseño del esquema relacional en estrella, codificación de medidas DAX complejas y visualización analítica.",
    "metrics": {
      "modelo": "Esquema Estrella",
      "etl": "Power Query",
      "kpis": "DAX (Ventas, Ticket Prom., Transacciones)"
    }
  },
  {
    "id": "MinijuegoRPG",
    "name": "MinijuegoRPG",
    "sectorId": "LBA-0x4A1E",
    "title": "Minijuego RPG en C++ (Rama mejora-v2)",
    "category": "Videojuegos",
    "categorySlug": "juegos",
    "technologies": ["C++"],
    "status": "En desarrollo",
    "statusBadge": "EN DESARROLLO",
    "techAnimText": "Recuperando datos",
    "mockupId": "mockup-rpg",
    "mockupNote": "Mockup ilustrativo",
    "githubUrl": "https://github.com/XavierEstefanoVasquezYataco/MinijuegoRPG",
    "branch": "mejora-v2",
    "liveUrl": null,
    "isPrivate": false,
    "shortDescription": "Motor de combate por turnos en C++ aplicando programación orientada a objetos y gestión estricta de memoria.",
    "description": "Videojuego de rol por turnos estructurado con programación orientada a objetos en C++. En la rama de desarrollo 'mejora-v2' se implementa una refactorización de clases base para héroes y enemigos con cálculo dinámico de estadísticas y control de memoria sin fugas.",
    "problem": "Acoplamiento excesivo entre lógica de inventario, entidades de combate y ciclo de juego, provocando inestabilidad al agregar nuevos enemigos.",
    "solution": "Arquitectura desacoplada basada en polimorfismo con clases abstractas puras, punteros inteligentes para evitar memory leaks y cálculo de probabilidad de acierto.",
    "keyFeatures": [
      "Jerarquía polimórfica (Clase base Personaje, Guerrero, Goblin)",
      "Mecánicas de combate: ataque normal, golpe pesado con precisión y pociones",
      "Gestión de recursos y cálculo determinista de estadísticas de daño",
      "Bucle de juego con registro secuencial de acciones por turnos"
    ],
    "personalRole": "Arquitectura y desarrollo de la lógica de combate en C++, diseño de clases polimórficas, optimización de uso de memoria y refactorización en rama 'mejora-v2'.",
    "metrics": {
      "paradigma": "POO (Herencia y Polimorfismo)",
      "memoria": "Gestión Estricta STL",
      "branch": "mejora-v2 (Git)"
    }
  },
  {
    "id": "sumaq-gym",
    "name": "sumaq-gym",
    "sectorId": "LBA-0x7F2A",
    "title": "Sumaq Gym - Sistema de Gestión Fitness",
    "category": "Desarrollo web",
    "categorySlug": "web",
    "technologies": ["TypeScript", "JavaScript", "HTML/CSS"],
    "status": "En desarrollo",
    "statusBadge": "EN DESARROLLO",
    "techAnimText": "Recuperando datos",
    "mockupId": "mockup-sumaq",
    "mockupNote": "Mockup ilustrativo",
    "githubUrl": "https://github.com/XavierEstefanoVasquezYataco/sumaq-gym",
    "liveUrl": null,
    "isPrivate": false,
    "shortDescription": "Plataforma web con tipado estricto en TypeScript para control de socios, membresías y agendamiento fitness.",
    "description": "Aplicación web moderna diseñada para la gestión operativa de gimnasios y centros de acondicionamiento físico. Aprovecha el sistema de tipos de TypeScript para garantizar contratos de datos estrictos en socios, suscripciones y agenda de entrenamientos.",
    "problem": "Errores recurrentes de tipo y validación al procesar inscripciones, vencimientos de planes y reservas de turnos en sistemas web sin tipado robusto.",
    "solution": "Desarrollo en TypeScript estructurando interfaces de dominio para miembros, planes (Black Pass, Smart, Estudiante) y turnos, garantizando validación en tiempo de compilación.",
    "keyFeatures": [
      "Control de membresías activas, suspendidas y próximas a vencer",
      "Registro interactivo de asistencias diarias y aforo de salas",
      "Selector de planes con cotización automática de tarifas",
      "Interfaces estrictas en TypeScript sin dependencias innecesarias"
    ],
    "personalRole": "Definición del modelo de datos tipado en TypeScript, desarrollo de módulos de membresías y maquetación de la interfaz de usuario responsiva.",
    "metrics": {
      "lenguaje": "TypeScript Strict",
      "arquitectura": "Modular Frontend",
      "branch": "main (GitHub)"
    }
  },
  {
    "id": "optica-renzo-lens",
    "name": "optica-renzo-lens",
    "sectorId": "LBA-0x9B01",
    "title": "Óptica Renzo Lens - Catálogo y Cotizador Oftálmico",
    "category": "Desarrollo web",
    "categorySlug": "web",
    "technologies": ["JavaScript", "HTML/CSS"],
    "status": "Finalizado",
    "statusBadge": "FINALIZADO",
    "techAnimText": "Integridad verificada",
    "mockupId": "mockup-optica",
    "mockupNote": "Mockup ilustrativo",
    "githubUrl": null,
    "liveUrl": null,
    "isPrivate": true,
    "shortDescription": "Plataforma comercial para óptica: catálogo visual de monturas, lunas antirreflejo y cotización oftálmica.",
    "description": "Plataforma comercial para atención óptica desarrollada en JavaScript nativo modular. Permite a los asesores y clientes explorar monturas, configurar tratamientos de lunas graduadas (Antirreflejo, Blue Defense, Fotocromático) y calcular presupuestos en segundos.",
    "problem": "Demora en el proceso presencial de cotización de monturas y cálculo manual de costos de fórmulas ópticas complejas.",
    "solution": "Aplicación interactiva con catálogo visual categorizado, calculadora reactiva de lunas oftálmicas y validación de prescripciones refractivas.",
    "keyFeatures": [
      "Catálogo visual de monturas con especificaciones técnicas (Titanio, Acetato)",
      "Calculador dinámico de presupuestos según graduación y tratamiento de lunas",
      "Formulario de captura y validación de recetas oftálmicas",
      "Diseño adaptable optimizado para tablets y dispositivos en tienda"
    ],
    "personalRole": "Desarrollo de la lógica del cotizador oftálmico en JavaScript, maquetación responsiva CSS y optimización del flujo de atención comercial.",
    "metrics": {
      "custodia": "Sector Comercial Privado",
      "interfaz": "JavaScript Nativo",
      "enfoque": "Catálogo y Cotizador Oftálmico"
    }
  },
  {
    "id": "Musikeros",
    "name": "Musikeros",
    "sectorId": "LBA-0x83B4",
    "title": "Sitio Web Oficial 'Los Musikeros' (Producción Netlify)",
    "category": "Desarrollo web",
    "categorySlug": "web",
    "technologies": ["HTML/CSS", "JavaScript"],
    "status": "Finalizado",
    "statusBadge": "FINALIZADO",
    "techAnimText": "Integridad verificada",
    "mockupId": "mockup-musikeros",
    "mockupNote": "Mockup ilustrativo",
    "githubUrl": "https://github.com/XavierEstefanoVasquezYataco/Musikeros",
    "liveUrl": "https://musikeros.netlify.app",
    "isPrivate": false,
    "shortDescription": "Sitio web de alto rendimiento para agrupación musical con reproductor de repertorio y despliegue CI/CD en Netlify.",
    "description": "Plataforma web oficial desplegada en producción en Netlify Edge. Diseñada con un enfoque de rendimiento extremo, optimización de recursos y diseño responsivo para promocionar eventos musicales y capturar reservas de fechas.",
    "problem": "Carencia de un canal digital optimizado y accesible para contrataciones directas y difusión del repertorio musical en alta velocidad.",
    "solution": "Sitio web con HTML5 semántico, CSS3 sin frameworks pesados, pipeline automatizado en Netlify con HTTPS y optimización de carga en móviles.",
    "keyFeatures": [
      "Reproductor visual de repertorio musical con barras de audio",
      "Agenda interactiva de presentaciones y conciertos en vivo",
      "Formulario directo para solicitud de presupuestos y contrataciones",
      "Despliegue automatizado en Netlify Edge con HTTPS"
    ],
    "personalRole": "Diseño UI/UX, maquetación frontend completa en HTML5/CSS3 nativo, configuración del pipeline de integración y despliegue en Netlify.",
    "metrics": {
      "despliegue": "Producción Netlify Edge",
      "dominio": "musikeros.netlify.app",
      "stack": "HTML5 Semántico / CSS3 / JS"
    }
  },
  {
    "id": "xavier-job-agent",
    "name": "xavier-job-agent",
    "sectorId": "LBA-0x6E02",
    "title": "xavier-job-agent - Agente de IA para Postulaciones Laborales",
    "category": "IA y Herramientas",
    "categorySlug": "ia-tools",
    "technologies": ["Python"],
    "status": "Prototipo",
    "statusBadge": "PROTOTIPO",
    "techAnimText": "Analizando prototipo",
    "mockupId": "mockup-jobagent",
    "mockupNote": "Mockup ilustrativo",
    "githubUrl": null,
    "liveUrl": null,
    "isPrivate": true,
    "shortDescription": "Herramienta de automatización basada en Python para análisis de vacantes técnicas y compatibilidad con CV.",
    "description": "Prototipo experimental desarrollado en Python para la optimización de postulaciones laborales técnicas. Emplea técnicas de procesamiento de lenguaje natural (NLP) para extraer tecnologías y requisitos de ofertas de empleo y comparar la concordancia con el perfil del candidato.",
    "problem": "Invertir horas en revisar manualmente ofertas laborales dispersas y adaptar cartas de presentación sin saber el porcentaje de adecuación técnica.",
    "solution": "Construcción de un pipeline en Python que procesa vacantes técnicas, extrae los stacks solicitados y compara la concordancia con las competencias del postulante.",
    "keyFeatures": [
      "Extracción automatizada de tecnologías y requisitos de vacantes",
      "Prototipo algorítmico de concordancia semántica de perfil",
      "Generación contextualizada de argumentos técnicos y cartas adaptadas",
      "Salida estructurada en consola con trazabilidad de requisitos"
    ],
    "personalRole": "Diseño de la lógica de análisis en Python, prototipado de matching semántico y pruebas locales con ofertas técnicas.",
    "metrics": {
      "entorno": "Python 3.x",
      "enfoque": "Prototipo de Matching NLP",
      "estado": "En desarrollo local"
    }
  }
];

  let allProjects = [];
  let currentCategory = 'todos';
  let currentTech = 'todas';
  let currentSearch = '';

  // Elementos del DOM
  const gridContainer = document.getElementById('projectsGrid');
  const searchInput = document.getElementById('projectSearchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const categoryButtons = document.querySelectorAll('.category-filter-btn');
  const techButtons = document.querySelectorAll('.tech-filter-btn');
  const counterElement = document.getElementById('projectsCount');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');

  // Elementos del Modal de Detalles
  const modalOverlay = document.getElementById('caseStudyModal');
  const modalCloseBtn = document.getElementById('closeModalBtn');
  let lastFocusedElement = null;

  // Carga inicial de datos
  async function init() {
    try {
      const response = await fetch('data/projects.json');
      if (!response.ok) throw new Error('Respuesta inválida');
      const data = await response.json();
      allProjects = Array.isArray(data) && data.length > 0 ? data : FALLBACK_PROJECTS;
    } catch (e) {
      allProjects = FALLBACK_PROJECTS;
    }

    setupEventListeners();
    applyFilters();
  }

  // Filtrado compuesto (Categoría + Tecnología + Búsqueda instantánea)
  function applyFilters() {
    const q = currentSearch.toLowerCase().trim();

    const filtered = allProjects.filter(project => {
      // Filtro de Categoría
      let matchCategory = true;
      if (currentCategory !== 'todos') {
        if (currentCategory === 'web') {
          matchCategory = project.categorySlug === 'web';
        } else if (currentCategory === 'java') {
          matchCategory = project.categorySlug === 'java' || project.technologies.includes('Java');
        } else if (currentCategory === 'datos') {
          matchCategory = project.categorySlug === 'datos';
        } else if (currentCategory === 'juegos') {
          matchCategory = project.categorySlug === 'juegos';
        } else if (currentCategory === 'ia-tools') {
          matchCategory = project.categorySlug === 'ia-tools';
        }
      }

      // Filtro de Tecnología
      let matchTech = true;
      if (currentTech !== 'todas') {
        matchTech = (project.technologies || []).some(t => t.toLowerCase() === currentTech.toLowerCase());
      }

      // Búsqueda instantánea
      let matchSearch = true;
      if (q.length > 0) {
        const titleMatch = project.title.toLowerCase().includes(q);
        const descMatch = (project.shortDescription || project.description || '').toLowerCase().includes(q);
        const techMatch = (project.technologies || []).some(t => t.toLowerCase().includes(q));
        const catMatch = project.category.toLowerCase().includes(q);
        matchSearch = titleMatch || descMatch || techMatch || catMatch;
      }

      return matchCategory && matchTech && matchSearch;
    });

    renderProjects(filtered);
    updateCounter(filtered.length, allProjects.length);
  }

  // Actualiza el contador accesible
  function updateCounter(filteredCount, totalCount) {
    if (counterElement) {
      counterElement.innerHTML = `Mostrando <strong>${filteredCount}</strong> de <strong>${totalCount}</strong> sectores LBA recuperados`;
    }

    if (resetFiltersBtn) {
      const hasActiveFilters = currentCategory !== 'todos' || currentTech !== 'todas' || currentSearch.length > 0;
      resetFiltersBtn.style.display = hasActiveFilters ? 'inline-block' : 'none';
    }
  }

  // Renderizado dinámico de tarjetas con vista previa de mockup y escaneo
  function renderProjects(projects) {
    if (!gridContainer) return;
    gridContainer.innerHTML = '';

    if (projects.length === 0) {
      gridContainer.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3.5rem 1rem; color: var(--text-muted); font-family: var(--font-mono); background: rgba(12,17,26,0.6); border: 1px dashed var(--border-dim); border-radius: var(--radius-sm);">
          <div style="font-size: 1.5rem; margin-bottom: 8px; color: #ffb703;">⚠ [SECTOR LBA VACÍO]</div>
          <p style="font-size: 0.9rem; color: var(--text-secondary);">No se encontraron proyectos para los filtros seleccionados.</p>
          <button type="button" id="btnEmptyReset" class="btn btn-outline btn-sm" style="margin-top: 14px; border-color: #00ffa3; color: #00ffa3;">
            Restablecer todos los filtros
          </button>
        </div>
      `;
      document.getElementById('btnEmptyReset')?.addEventListener('click', resetAllFilters);
      return;
    }

    projects.forEach(project => {
      const card = document.createElement('article');
      card.className = 'project-card';
      card.setAttribute('data-id', project.id);

      // Determinación de clases LED de estado
      let ledClass = '';
      if (project.status === 'En desarrollo') ledClass = 'en-desarrollo';
      else if (project.status === 'Prototipo') ledClass = 'prototipo';

      // Vista previa compacta del mockup
      const previewSnippet = window.MockupManager?.getPreviewHtml(project.mockupId) || `
        <div style="padding:12px; font-family:var(--font-mono); font-size:0.75rem; color:var(--mk-cyan);">
          [LBA SECTOR]: ${project.sectorId}
        </div>
      `;

      // Etiquetas de tecnologías
      const tagsHtml = (project.technologies || [])
        .map(tag => `<span class="tag">${tag}</span>`)
        .join('');

      // Enlace a GitHub / Repositorio Privado
      let githubAction = '';
      if (project.githubUrl) {
        githubAction = `
          <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" aria-label="Ver código de ${project.title} en GitHub">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            Ver código
          </a>
        `;
      } else if (project.isPrivate) {
        githubAction = `
          <span class="badge-private-lock" title="${project.statusBadge === 'PROTOTIPO' ? 'Prototipo en desarrollo local' : 'Sector comercial protegido bajo custodia privada'}">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
            ${project.statusBadge === 'PROTOTIPO' ? 'Prototipo Local' : 'Privado'}
          </span>
        `;
      }

      // Enlace en vivo si existe
      let liveAction = '';
      if (project.liveUrl) {
        liveAction = `
          <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" aria-label="Abrir demo en vivo de ${project.title}">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            En Vivo
          </a>
        `;
      }

      card.innerHTML = `
        <!-- 1. Mockup correspondiente como vista previa con escaneo verde neón -->
        <div class="card-mockup-wrapper">
          <div class="card-mockup-scan-line" aria-hidden="true"></div>
          <div class="card-mockup-topbar">
            <span class="card-sector-code">[${project.sectorId}]</span>
            <span class="card-mockup-tag">${project.mockupNote || 'Mockup ilustrativo'}</span>
          </div>
          <div class="card-mockup-preview-inner mockup-scope">
            ${previewSnippet}
          </div>
        </div>

        <!-- 2. Barra de estado técnico y ticker animado -->
        <div class="card-status-bar">
          <div class="card-status-indicator">
            <span class="status-led ${ledClass}" aria-hidden="true"></span>
            <span class="card-status-text">${project.status.toUpperCase()}</span>
          </div>
          <div class="card-tech-ticker">
            <span>// ${project.techAnimText}</span>
          </div>
        </div>

        <!-- 3. Categoría, Título, Descripción y Tecnologías -->
        <div class="card-body">
          <span class="card-category-label font-mono">${project.category.toUpperCase()}</span>
          <h3 class="card-title">${project.title}</h3>
          <p class="card-desc">${project.shortDescription || project.description}</p>
          
          <div class="card-tags">
            ${tagsHtml}
          </div>
        </div>

        <!-- 4. Acciones y Enlaces requeridos -->
        <div class="card-footer">
          <div class="card-actions-left">
            <button type="button" class="btn btn-details btn-sm view-details-btn" data-project="${project.id}" aria-label="Ver detalles de ${project.title}">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              Ver detalles
            </button>
          </div>
          <div class="card-actions-right">
            ${githubAction}
            ${liveAction}
          </div>
        </div>
      `;

      gridContainer.appendChild(card);
    });

    // Delegación de apertura de detalles
    gridContainer.querySelectorAll('.view-details-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-project');
        lastFocusedElement = e.currentTarget;
        openProjectDetails(id);
      });
    });

    // Observer de aparición progresiva al hacer scroll
    observeCards();
  }

  // IntersectionObserver para la animación suave al entrar en viewport
  function observeCards() {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });

      gridContainer.querySelectorAll('.project-card:not(.is-visible)').forEach(card => {
        observer.observe(card);
      });
    } else {
      // Fallback
      gridContainer.querySelectorAll('.project-card').forEach(card => {
        card.classList.add('is-visible');
      });
    }
  }

  // Modal de Detalles completo
  function openProjectDetails(projectId) {
    const project = allProjects.find(p => p.id === projectId);
    if (!project || !modalOverlay) return;

    const modalTitle = document.getElementById('modalTitle');
    const caseTabs = document.getElementById('caseStudyTabs');
    const bodyFicha = document.getElementById('caseStudyBodyFicha');
    const bodyMockup = document.getElementById('caseStudyBodyMockup');

    if (caseTabs) caseTabs.style.display = 'none';

    if (modalTitle) {
      modalTitle.innerHTML = `<span style="color:#00ffa3;">[${project.sectorId}]</span> ${project.title}`;
    }

    // Obtener plantilla ampliada de mockup
    const fullMockup = window.MockupManager?.getFullTemplate(project.mockupId);
    const mockupHtml = fullMockup ? fullMockup.html : `
      <div style="padding:20px; font-family:var(--font-mono); color:var(--mk-cyan); text-align:center;">
        [SECTOR PROTEGIDO]: Mockup conceptual archivado bajo protocolo LBA.
      </div>
    `;

    // Renderizar funcionalidades principales
    const featuresList = (project.keyFeatures || [])
      .map(f => `<li>${f}</li>`)
      .join('');

    // Tecnologías en chips
    const techChips = (project.technologies || [])
      .map(t => `<span class="tag" style="border-color:rgba(0,255,163,0.3); color:#00ffa3;">${t}</span>`)
      .join('');

    // Renderizar parámetros técnicos verificados
    let metricsHtml = '';
    if (project.metrics) {
      metricsHtml = Object.entries(project.metrics).map(([k, v]) => `
        <div style="background:rgba(12,17,26,0.7); border:1px solid var(--border-dim); border-radius:6px; padding:8px 12px; font-family:var(--font-mono); font-size:0.75rem;">
          <span style="color:var(--text-muted); text-transform:uppercase; font-size:0.65rem; display:block; letter-spacing:0.5px;">${k}</span>
          <span style="color:#00ffa3; font-weight:600; display:block; margin-top:2px;">${v}</span>
        </div>
      `).join('');
    }

    // Botones de acción
    let actionsHtml = '';
    if (project.githubUrl) {
      actionsHtml += `
        <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" aria-label="Ver código de ${project.title} en GitHub">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
          Ver código en GitHub
        </a>
      `;
    } else if (project.isPrivate) {
      actionsHtml += `
        <span class="badge-private-lock" style="padding: 6px 12px; font-size: 0.8rem; border: 1px dashed var(--border-dim); border-radius: 4px; display: inline-flex; align-items: center; gap: 6px; color: var(--text-muted); font-family: var(--font-mono);">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
          ${project.statusBadge === 'PROTOTIPO' ? 'Prototipo en Desarrollo Local' : 'Repositorio Privado / Cliente'}
        </span>
      `;
    }
    if (project.liveUrl) {
      actionsHtml += `
        <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" aria-label="Ver demo en vivo de ${project.title}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
          Demo en vivo
        </a>
      `;
    }

    if (bodyFicha) {
      bodyFicha.style.display = 'block';
      bodyFicha.innerHTML = `
        <!-- 1. Mockup ampliado con interactividad -->
        <div class="modal-mockup-wrapper mockup-scope" id="modalMockupContainer">
          ${mockupHtml}
        </div>

        <div class="modal-details-grid">
          <!-- 2. Descripción del proyecto -->
          <div class="case-block modal-details-full">
            <span class="case-block-label" style="color:#00ffa3;">01. Descripción del Proyecto</span>
            <p class="case-block-content">${project.description || project.shortDescription}</p>
          </div>

          <!-- 3. Problema que resuelve -->
          <div class="case-block">
            <span class="case-block-label" style="color:#00f0ff;">02. Problema que Resuelve</span>
            <p class="case-block-content">${project.problem}</p>
          </div>

          <!-- 4. Solución técnica de ingeniería -->
          <div class="case-block">
            <span class="case-block-label" style="color:#00f0ff;">03. Solución de Ingeniería</span>
            <p class="case-block-content">${project.solution}</p>
          </div>

          <!-- 5. Tecnologías utilizadas -->
          <div class="case-block modal-details-full">
            <span class="case-block-label" style="color:#00ffa3;">04. Tecnologías Utilizadas</span>
            <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:4px;">
              ${techChips}
            </div>
          </div>

          <!-- 6. Funcionalidades principales -->
          <div class="case-block">
            <span class="case-block-label" style="color:#00ffa3;">05. Funcionalidades Principales</span>
            <ul class="modal-features-list">
              ${featuresList}
            </ul>
          </div>

          <!-- 7. Rol o aporte personal -->
          <div class="case-block">
            <span class="case-block-label" style="color:#00ffa3;">06. Rol y Aporte Personal</span>
            <p class="case-block-content">${project.personalRole}</p>
            
            <div style="margin-top:10px; font-family:var(--font-mono); font-size:0.75rem; color:var(--text-muted);">
              <strong>Categoría:</strong> ${project.category} · <strong>Estado:</strong> ${project.status}
            </div>
          </div>

          <!-- 8. Parámetros técnicos verificados -->
          ${metricsHtml ? `
          <div class="case-block modal-details-full">
            <span class="case-block-label" style="color:#00f0ff;">07. Parámetros Técnicos Verificados</span>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:8px; margin-top:6px;">
              ${metricsHtml}
            </div>
          </div>
          ` : ''}
        </div>

        <!-- Barra inferior de acciones -->
        <div class="modal-footer-actions">
          <div style="display:flex; gap:8px;">
            ${actionsHtml}
          </div>
          <button type="button" id="btnModalCloseAction" class="btn btn-secondary btn-sm">
            Cerrar [ESC]
          </button>
        </div>
      `;

      // Inicializar la interactividad dentro del mockup ampliado
      const mockupContainer = bodyFicha.querySelector('#modalMockupContainer');
      if (mockupContainer && window.MockupManager) {
        window.MockupManager.initMockupInteractivity(project.mockupId, mockupContainer);
      }

      bodyFicha.querySelector('#btnModalCloseAction')?.addEventListener('click', closeDetailsModal);
    }

    if (bodyMockup) bodyMockup.style.display = 'none';

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    modalCloseBtn?.focus();
  }

  function closeDetailsModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
    lastFocusedElement?.focus();
  }

  function resetAllFilters() {
    currentCategory = 'todos';
    currentTech = 'todas';
    currentSearch = '';

    if (searchInput) searchInput.value = '';
    if (clearSearchBtn) clearSearchBtn.style.display = 'none';

    categoryButtons.forEach(b => {
      const isDefault = b.getAttribute('data-category') === 'todos';
      b.classList.toggle('active', isDefault);
      b.setAttribute('aria-selected', isDefault ? 'true' : 'false');
    });

    techButtons.forEach(b => {
      const isDefault = b.getAttribute('data-tech') === 'todas';
      b.classList.toggle('active', isDefault);
      b.setAttribute('aria-selected', isDefault ? 'true' : 'false');
    });

    applyFilters();
  }

  // Configuración de listeners interactivos
  function setupEventListeners() {
    // 1. Filtros por Categoría
    categoryButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        categoryButtons.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        currentCategory = btn.getAttribute('data-category') || 'todos';
        applyFilters();
      });
    });

    // 2. Filtros por Tecnología
    techButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        techButtons.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        currentTech = btn.getAttribute('data-tech') || 'todas';
        applyFilters();
      });
    });

    // 3. Búsqueda instantánea
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        currentSearch = searchInput.value;
        if (clearSearchBtn) {
          clearSearchBtn.style.display = currentSearch.length > 0 ? 'block' : 'none';
        }
        applyFilters();
      });
    }

    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        currentSearch = '';
        clearSearchBtn.style.display = 'none';
        applyFilters();
        searchInput?.focus();
      });
    }

    resetFiltersBtn?.addEventListener('click', resetAllFilters);

    // 4. Modal listeners
    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeDetailsModal);
    }

    if (modalOverlay) {
      modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeDetailsModal();
      });
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
        closeDetailsModal();
      }
    });
  }

  // Inicializar al cargar script
  init();
})();
