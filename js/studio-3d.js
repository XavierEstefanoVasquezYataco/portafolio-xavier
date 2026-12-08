/**
 * STUDIO-3D.JS
 * Entrada Espacial Interactiva en Three.js 100% Procedural (Enfoque A Híbrido)
 * Maqueta minimalista de estudio sobre Papel Hueso (#F4F3EF) con personaje low-poly
 * articulado, silla ergonómica giratoria, pizarra de formación académica (UTP) y stack
 * en CanvasTexture HD, foco inicial en el Altavoz J.A.R.V.I.S., coreografía guiada de
 * cámara en 4 fases (un único giro orbital de 360° en Fase 1) y entrada automática a
 * Vista 1 (Resumen) al finalizar la Fase 4.
 *
 * Rendimiento y respaldo obligatorio:
 * - Usa sessionStorage ('xvy_3d_seen_v2') para no bloquear recargas; botón "Introducción" en el sidebar.
 * - Al entrar a cualquier vista del portafolio PAUSA POR COMPLETO requestAnimationFrame y detiene el audio 3D.
 * - En móviles (< 768px) o navegadores sin WebGL omite la escena 3D y muestra directo el portafolio.
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'xvy_3d_seen_v2';
  const THREE_LOCAL_SRC = 'js/vendor/three.min.js';

  const INTERACTIVE_META = {
    monitor: {
      id: 'monitor',
      label: 'Abrir Proyectos',
      hint: 'Vista 02',
      targetView: 'proyectos',
      zoomCam: [0.0, 1.66, 1.05],
      zoomLook: [0.0, 1.54, -0.52]
    },
    pc3000: {
      id: 'pc3000',
      label: 'Resumen, Stack y Experiencia',
      hint: 'Vista 01',
      targetView: 'resumen',
      zoomCam: [-1.08, 1.56, 1.12],
      zoomLook: [-1.42, 0.9, -0.06]
    },
    laptop: {
      id: 'laptop',
      label: 'Certificaciones',
      hint: 'Vista 03',
      targetView: 'certificaciones',
      zoomCam: [0.95, 1.44, 1.35],
      zoomLook: [1.38, 1.1, 0.04]
    },
    speaker: {
      id: 'speaker',
      label: 'Activar J.A.R.V.I.S.',
      hint: 'Recorrido guiado',
      action: 'jarvis'
    }
  };

  let cachedWebGLSupport = typeof window.__xvyHasWebGL === 'boolean' ? window.__xvyHasWebGL : null;

  function hasWebGLSupport() {
    if (cachedWebGLSupport !== null) return cachedWebGLSupport;
    try {
      const c = document.createElement('canvas');
      const gl =
        window.WebGLRenderingContext &&
        (c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl'));
      cachedWebGLSupport = !!gl;
      if (gl) {
        const lose = gl.getExtension && gl.getExtension('WEBGL_lose_context');
        if (lose) lose.loseContext();
      }
    } catch (_) {
      cachedWebGLSupport = false;
    }
    return cachedWebGLSupport;
  }

  function isDesktopEligible() {
    return window.innerWidth >= 768 && hasWebGLSupport();
  }

  function markSeen() {
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch (_) {}
  }

  function hasBeenSeen() {
    try {
      return sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch (_) {
      return false;
    }
  }

  let threeLoadPromise = null;
  function loadThreeLibrary() {
    if (window.THREE) return Promise.resolve(window.THREE);
    if (threeLoadPromise) return threeLoadPromise;
    threeLoadPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = THREE_LOCAL_SRC;
      script.async = true;
      script.onload = () => {
        if (window.THREE) resolve(window.THREE);
        else reject(new Error('THREE no disponible tras la carga'));
      };
      script.onerror = () => reject(new Error('No se pudo cargar Three.js'));
      document.head.appendChild(script);
    });
    return threeLoadPromise;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function easeInOutSine(t) {
    return -(Math.cos(Math.PI * Math.max(0, Math.min(1, t))) - 1) / 2;
  }

  /* ========================================
     DIBUJO DINÁMICO DE PANTALLAS (CanvasTexture)
     ======================================== */

  /**
   * Monitor Principal:
   * - 'idle': Canvas oscuro 3D Liquid con Proyectos Estrella
   * - 'phase1': Encendido progresivo del laboratorio digital
   * - 'phase2': Cabecera de perfil + secuencia animada de Java, C++, TypeScript, JavaScript, Python y SQL
   */
  function drawMonitorPhase1Boot(ctx, w, h, liquidRenderer, dt, elapsed) {
    const power = Math.min(1, elapsed / 2.2);
    if (liquidRenderer) {
      liquidRenderer.setWatermarkVisible(false);
      liquidRenderer.renderFrame(dt);
      liquidRenderer.setWatermarkVisible(true);
    } else {
      ctx.fillStyle = '#141413';
      ctx.fillRect(0, 0, w, h);
    }

    // Velo oscuro que se abre progresivamente al encender las pantallas
    if (power < 1) {
      ctx.fillStyle = `rgba(20, 20, 19, ${(1 - power * 0.85).toFixed(3)})`;
      ctx.fillRect(0, 0, w, h);
    }

    // Línea de calibración horizontal naranja #FF4F17 durante el encendido
    const scanY = ((elapsed * 140) % (h + 40)) - 20;
    const grad = ctx.createLinearGradient(0, scanY - 14, 0, scanY + 14);
    grad.addColorStop(0, 'rgba(255, 79, 23, 0)');
    grad.addColorStop(0.5, 'rgba(255, 79, 23, 0.45)');
    grad.addColorStop(1, 'rgba(255, 79, 23, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, scanY - 14, w, 28);

    // Identidad minimalista de arranque
    ctx.save();
    ctx.globalAlpha = Math.min(1, elapsed / 1.1);
    roundRectPath(ctx, 28, 26, 238, 30, 6);
    ctx.fillStyle = 'rgba(20, 20, 19, 0.84)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 79, 23, 0.6)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = '#FF4F17';
    ctx.beginPath();
    ctx.arc(44, 41, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#F4F3EF';
    ctx.font = '600 12px "JetBrains Mono", monospace';
    ctx.fillText('SISTEMAS EN LÍNEA // XVY', 58, 45);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 30px "Space Grotesk", sans-serif';
    ctx.fillText('Laboratorio Digital XVY', 28, h - 56);

    ctx.fillStyle = '#B6B3A9';
    ctx.font = '500 13px "JetBrains Mono", monospace';
    ctx.fillText('FASE 01 · RECORRIDO GUIADO EN CURSO', 28, h - 30);
    ctx.restore();
  }

  function drawMonitorPhase2Profile(ctx, w, h, elapsed) {
    // Fondo Papel Hueso editorial dentro del monitor
    ctx.fillStyle = '#F4F3EF';
    ctx.fillRect(0, 0, w, h);

    // Micro-cuadrícula sutil
    ctx.fillStyle = 'rgba(20, 20, 19, 0.08)';
    for (let x = 18; x < w; x += 22) {
      for (let y = 52; y < h; y += 22) {
        ctx.fillRect(x, y, 1.2, 1.2);
      }
    }

    // Barra superior negra tinta
    ctx.fillStyle = '#141413';
    ctx.fillRect(0, 0, w, 38);
    ctx.fillStyle = '#FF4F17';
    ctx.beginPath();
    ctx.arc(22, 19, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#F4F3EF';
    ctx.font = '600 12px "JetBrains Mono", monospace';
    ctx.fillText('FASE 02 · PERFIL & LENGUAJES', 36, 23);
    ctx.fillStyle = '#B6B3A9';
    ctx.fillText('UTP · DÉCIMO SUPERIOR', w - 182, 23);

    // Tarjeta cabecera del perfil
    roundRectPath(ctx, 24, 52, w - 48, 86, 10);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E2E0D8';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#141413';
    ctx.font = '700 25px "Space Grotesk", sans-serif';
    ctx.fillText('Xavier Estefano Vásquez Yataco', 42, 88);

    ctx.fillStyle = '#C93809';
    ctx.font = '600 13px "JetBrains Mono", monospace';
    ctx.fillText('Ingeniería de Software  ·  Décimo Superior UTP', 42, 118);

    // Secuencia animada de los 6 lenguajes mencionados por J.A.R.V.I.S.
    const langs = [
      { name: 'Java', tag: 'MVC · POO', color: '#EA2D2E', appearAt: 1.4 },
      { name: 'C++', tag: 'Estructuras', color: '#00599C', appearAt: 2.6 },
      { name: 'TypeScript', tag: 'Tipado Seguro', color: '#3178C6', appearAt: 3.7 },
      { name: 'JavaScript', tag: 'Web & Three.js', color: '#D6B60B', appearAt: 4.9 },
      { name: 'Python', tag: 'Datos & ETL', color: '#3776AB', appearAt: 6.0 },
      { name: 'SQL', tag: 'MySQL · Relacional', color: '#4479A1', appearAt: 7.0 }
    ];

    const startX = 24;
    const startY = 154;
    const gap = 14;
    const cardW = (w - 48 - gap * 2) / 3;
    const cardH = 82;

    langs.forEach((lang, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const x = startX + col * (cardW + gap);
      const y = startY + row * (cardH + gap);

      const localT = Math.max(0, Math.min(1, (elapsed - lang.appearAt) / 0.55));
      const isHighlighted = elapsed >= lang.appearAt && elapsed < lang.appearAt + 1.45;
      const slideY = (1 - easeInOutSine(localT)) * 12;
      const alpha = 0.25 + easeInOutSine(localT) * 0.75;

      ctx.save();
      ctx.globalAlpha = alpha;

      roundRectPath(ctx, x, y + slideY, cardW, cardH, 10);
      ctx.fillStyle = isHighlighted ? '#141413' : '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = isHighlighted ? '#FF4F17' : '#E2E0D8';
      ctx.lineWidth = isHighlighted ? 2.2 : 1.4;
      ctx.stroke();

      // Barra lateral de color de marca
      roundRectPath(ctx, x + 12, y + slideY + 14, 5, cardH - 28, 3);
      ctx.fillStyle = isHighlighted ? '#FF4F17' : lang.color;
      ctx.fill();

      ctx.fillStyle = isHighlighted ? '#FFFFFF' : '#141413';
      ctx.font = '700 19px "Space Grotesk", sans-serif';
      ctx.fillText(lang.name, x + 28, y + slideY + 39);

      ctx.fillStyle = isHighlighted ? '#FFB299' : '#57554F';
      ctx.font = '500 11px "JetBrains Mono", monospace';
      ctx.fillText(lang.tag, x + 28, y + slideY + 61);

      ctx.restore();
    });
  }

  /**
   * Panel Holográfico de la Unidad PC-3000 / Resumen & Stack (Fase 3):
   * Muestra el Stack Técnico y tarjetas animadas de PC-3000, UFS Explorer, R-Studio, Dashboard Power BI y Pandas.
   */
  function drawPc3000HoloPanel(ctx, w, h, elapsed) {
    ctx.clearRect(0, 0, w, h);

    // Marco oscuro translúcido estilo consola editorial de laboratorio
    roundRectPath(ctx, 6, 6, w - 12, h - 12, 16);
    ctx.fillStyle = 'rgba(20, 20, 19, 0.94)';
    ctx.fill();
    ctx.strokeStyle = '#FF4F17';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Cabecera superior
    ctx.fillStyle = '#FF4F17';
    ctx.beginPath();
    ctx.arc(30, 34, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#F4F3EF';
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.fillText('MÓDULO PC-3000 · RESUMEN & STACK TÉCNICO', 44, 38);

    ctx.fillStyle = '#B6B3A9';
    ctx.font = '500 12px "JetBrains Mono", monospace';
    ctx.fillText('FASE 03', w - 84, 38);

    ctx.strokeStyle = 'rgba(244, 243, 239, 0.14)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(22, 54);
    ctx.lineTo(w - 22, 54);
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 22px "Space Grotesk", sans-serif';
    ctx.fillText('Recuperación Forense & Analítica BI', 24, 86);

    const modules = [
      { title: 'PC-3000', sub: 'Hardware Forense · DNP CORP', badge: 'FORENSE', appearAt: 1.1 },
      { title: 'UFS Explorer', sub: 'Extracción Sector a Sector', badge: 'FORENSE', appearAt: 2.3 },
      { title: 'R-Studio', sub: 'Diagnóstico & Integridad', badge: 'AUDITORÍA', appearAt: 3.4 },
      { title: 'Dashboard Power BI', sub: 'Modelo Estrella · ETL · DAX', badge: 'BI', appearAt: 5.1 },
      { title: 'Pandas', sub: 'Python EDA & Automatización', badge: 'DATOS', appearAt: 6.4 }
    ];

    // 3 tarjetas arriba + 2 tarjetas amplias abajo
    modules.forEach((mod, idx) => {
      const isBottom = idx >= 3;
      const gap = 12;
      const innerW = w - 48;
      const cardW = isBottom ? (innerW - gap) / 2 : (innerW - gap * 2) / 3;
      const cardH = 104;
      const x = isBottom ? 24 + (idx - 3) * (cardW + gap) : 24 + idx * (cardW + gap);
      const y = isBottom ? 222 : 104;

      const localT = Math.max(0, Math.min(1, (elapsed - mod.appearAt) / 0.5));
      const isLit = elapsed >= mod.appearAt && elapsed < mod.appearAt + 1.65;
      const alpha = 0.28 + easeInOutSine(localT) * 0.72;

      ctx.save();
      ctx.globalAlpha = alpha;
      roundRectPath(ctx, x, y, cardW, cardH, 10);
      ctx.fillStyle = isLit ? 'rgba(255, 79, 23, 0.2)' : 'rgba(244, 243, 239, 0.06)';
      ctx.fill();
      ctx.strokeStyle = isLit ? '#FF4F17' : 'rgba(244, 243, 239, 0.16)';
      ctx.lineWidth = isLit ? 2 : 1.2;
      ctx.stroke();

      // Micro-pill
      ctx.fillStyle = isLit ? '#FF4F17' : '#FFB299';
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillText(mod.badge, x + 14, y + 26);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 17px "Space Grotesk", sans-serif';
      ctx.fillText(mod.title, x + 14, y + 56);

      ctx.fillStyle = '#C9C6BC';
      ctx.font = '500 11px "Inter", sans-serif';
      ctx.fillText(mod.sub, x + 14, y + 82);
      ctx.restore();
    });

    // Barra inferior de estado
    roundRectPath(ctx, 24, h - 52, w - 48, 30, 6);
    ctx.fillStyle = 'rgba(244, 243, 239, 0.08)';
    ctx.fill();
    ctx.fillStyle = '#F4F3EF';
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.fillText('STACK: PC-3000 · UFS · R-STUDIO · POWER BI · PANDAS · CMD/DISKPART', 36, h - 33);
  }

  /**
   * Laptop:
   * - 'idle': Resumen limpio de credenciales
   * - 'phase1': Encendido progresivo
   * - 'phase4': Despliegue animado de las 6 certificaciones reales + frase de cierre
   */
  function drawLaptopScreen(ctx, w, h, mode, elapsed) {
    ctx.fillStyle = '#F4F3EF';
    ctx.fillRect(0, 0, w, h);

    // Barra superior editorial
    ctx.fillStyle = '#141413';
    ctx.fillRect(0, 0, w, 38);
    ctx.fillStyle = '#FF4F17';
    ctx.beginPath();
    ctx.arc(22, 19, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#F4F3EF';
    ctx.font = '600 12px "JetBrains Mono", monospace';
    ctx.fillText(
      mode === 'phase4' ? 'FASE 04 · CERTIFICACIONES VERIFICADAS' : 'CERTIFICACIONES VERIFICADAS · 03',
      36,
      23
    );

    if (mode === 'phase1') {
      const power = Math.min(1, elapsed / 2.4);
      ctx.fillStyle = '#141413';
      ctx.fillRect(0, 38, w, h - 38);
      ctx.fillStyle = `rgba(244, 243, 239, ${(0.25 + power * 0.75).toFixed(3)})`;
      ctx.font = '700 22px "Space Grotesk", sans-serif';
      ctx.fillText('Módulo Certificaciones', 28, 128);
      ctx.fillStyle = '#FF4F17';
      ctx.fillRect(28, 150, (w - 56) * power, 4);
      ctx.fillStyle = '#B6B3A9';
      ctx.font = '500 12px "JetBrains Mono", monospace';
      ctx.fillText('Sincronizando credenciales...', 28, 182);
      return;
    }

    ctx.fillStyle = '#141413';
    ctx.font = '700 22px "Space Grotesk", sans-serif';
    ctx.fillText('Formación & Credenciales', 24, 72);

    const certs = [
      { tag: 'MICROSOFT · LINKEDIN', title: 'Análisis de Datos', sub: 'Fundamentos BI', appearAt: 0.4 },
      { tag: 'MICROSOFT', title: 'Azure AI Essentials', sub: 'Cloud & IA', appearAt: 1.2 },
      { tag: 'AMAZON WEB SERVICES', title: 'AWS Servicios', sub: 'Infraestructura Cloud', appearAt: 2.0 },
      { tag: 'CISCO NETWORKING', title: 'Cisco CCNA', sub: 'Fundamentos de Redes', appearAt: 2.8 },
      { tag: '150H · DATA SCIENCE', title: 'Python & Power BI', sub: 'Intermedio – Avanzado', appearAt: 3.6 },
      { tag: '24H · COLEGIO ABOGADOS', title: 'Prueba Digital', sub: 'Ciberdelitos y Custodia', appearAt: 4.2 }
    ];

    const gap = 12;
    const cols = 3;
    const cardW = (w - 48 - gap * (cols - 1)) / cols;
    const cardH = 112;

    certs.forEach((item, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = 24 + col * (cardW + gap);
      const y = 88 + row * (cardH + gap);

      const isPhase4 = mode === 'phase4';
      const localT = isPhase4 ? Math.max(0, Math.min(1, (elapsed - item.appearAt) / 0.45)) : 1;
      const isLit = isPhase4 && elapsed >= item.appearAt && elapsed < item.appearAt + 1.35;
      const alpha = isPhase4 ? 0.2 + easeInOutSine(localT) * 0.8 : 1;

      ctx.save();
      ctx.globalAlpha = alpha;
      roundRectPath(ctx, x, y, cardW, cardH, 9);
      ctx.fillStyle = isLit ? '#141413' : '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = isLit ? '#FF4F17' : '#E2E0D8';
      ctx.lineWidth = isLit ? 2 : 1.4;
      ctx.stroke();

      ctx.fillStyle = isLit ? '#FF4F17' : '#C93809';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.fillText(item.tag, x + 12, y + 24);

      ctx.fillStyle = isLit ? '#FFFFFF' : '#141413';
      ctx.font = '700 15.5px "Space Grotesk", sans-serif';
      ctx.fillText(item.title, x + 12, y + 58);

      ctx.fillStyle = isLit ? '#C9C6BC' : '#57554F';
      ctx.font = '500 11px "Inter", sans-serif';
      ctx.fillText(item.sub, x + 12, y + 84);
      ctx.restore();
    });

    // Banda de cierre sincronizada con "Porque si lo puedes imaginar, se puede construir."
    if (mode === 'phase4' && elapsed >= 4.8) {
      const finT = Math.min(1, (elapsed - 4.8) / 0.55);
      ctx.save();
      ctx.globalAlpha = easeInOutSine(finT);
      roundRectPath(ctx, 24, h - 54, w - 48, 38, 8);
      ctx.fillStyle = '#141413';
      ctx.fill();
      ctx.strokeStyle = '#FF4F17';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.fillStyle = '#FF4F17';
      ctx.beginPath();
      ctx.arc(42, h - 35, 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 14.5px "Space Grotesk", sans-serif';
      ctx.fillText('SI LO PUEDES IMAGINAR, SE PUEDE CONSTRUIR.', 56, h - 30);
      ctx.restore();
    }
  }

  function createSpeakerGrilleTexture(THREE) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#181817';
    ctx.fillRect(0, 0, 256, 256);

    for (let y = 26; y <= 230; y += 16) {
      for (let x = 26; x <= 230; x += 16) {
        if (Math.hypot(x - 128, y - 128) <= 92) {
          ctx.fillStyle = '#090908';
          ctx.beginPath();
          ctx.arc(x, y, 4.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  function createPlatterTexture(THREE) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');

    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 128);
    grad.addColorStop(0, '#E8E6DF');
    grad.addColorStop(0.35, '#C9C7BF');
    grad.addColorStop(0.65, '#ECEAE4');
    grad.addColorStop(0.9, '#B6B4AC');
    grad.addColorStop(1, '#DCDAD2');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = 'rgba(20, 20, 19, 0.14)';
    ctx.lineWidth = 1;
    for (let r = 24; r < 120; r += 8) {
      ctx.beginPath();
      ctx.arc(128, 128, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(255, 79, 23, 0.55)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(128, 128, 84, -0.45, 0.55);
    ctx.stroke();

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  /* ========================================
     PIZARRA MINIMALISTA DE FONDO (CanvasTexture HD)
     Formación UTP + 12 Frameworks & Tecnologías
     ======================================== */
  function drawWhiteboardTechIcon(ctx, key, x, y, size, color) {
    ctx.save();
    roundRectPath(ctx, x, y, size, size, 12);
    ctx.fillStyle = '#1C2332';
    ctx.fill();
    ctx.strokeStyle = 'rgba(244, 243, 239, 0.16)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    const cx = x + size / 2;
    const cy = y + size / 2;

    switch (key) {
      case 'java': {
        ctx.strokeStyle = '#FF5A52';
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.strokeRect(cx - 12, cy - 3, 20, 15);
        ctx.beginPath();
        ctx.arc(cx + 9, cy + 4, 5, -Math.PI / 2, Math.PI / 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - 6, cy - 12);
        ctx.quadraticCurveTo(cx - 2, cy - 16, cx - 6, cy - 20);
        ctx.moveTo(cx + 2, cy - 12);
        ctx.quadraticCurveTo(cx + 6, cy - 16, cx + 2, cy - 20);
        ctx.stroke();
        break;
      }
      case 'cpp': {
        ctx.fillStyle = '#60A5FA';
        ctx.font = '700 20px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('C++', cx, cy + 1);
        break;
      }
      case 'ts': {
        roundRectPath(ctx, cx - 18, cy - 18, 36, 36, 7);
        ctx.fillStyle = '#3178C6';
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 18px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TS', cx + 2, cy + 3);
        break;
      }
      case 'js': {
        roundRectPath(ctx, cx - 18, cy - 18, 36, 36, 7);
        ctx.fillStyle = '#F7DF1E';
        ctx.fill();
        ctx.fillStyle = '#141413';
        ctx.font = '700 18px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('JS', cx + 3, cy + 3);
        break;
      }
      case 'python': {
        roundRectPath(ctx, cx - 14, cy - 15, 22, 14, 6);
        ctx.fillStyle = '#4B8BBE';
        ctx.fill();
        roundRectPath(ctx, cx - 8, cy + 1, 22, 14, 6);
        ctx.fillStyle = '#FFD43B';
        ctx.fill();
        ctx.fillStyle = '#141413';
        ctx.beginPath();
        ctx.arc(cx - 7, cy - 8, 2.3, 0, Math.PI * 2);
        ctx.arc(cx + 7, cy + 8, 2.3, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case 'sql': {
        ctx.strokeStyle = '#67B8DE';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(cx, cy - 11, 14, 5.5, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - 14, cy - 11);
        ctx.lineTo(cx - 14, cy + 11);
        ctx.ellipse(cx, cy + 11, 14, 5.5, 0, Math.PI, 0, true);
        ctx.lineTo(cx + 14, cy - 11);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(cx, cy, 14, 4.5, 0, 0, Math.PI);
        ctx.stroke();
        break;
      }
      case 'powerbi': {
        ctx.fillStyle = '#F2C811';
        roundRectPath(ctx, cx - 14, cy + 2, 7, 14, 2);
        ctx.fill();
        roundRectPath(ctx, cx - 3.5, cy - 6, 7, 22, 2);
        ctx.fill();
        roundRectPath(ctx, cx + 7, cy - 15, 7, 31, 2);
        ctx.fill();
        break;
      }
      case 'pandas': {
        ctx.fillStyle = '#E2E8F0';
        ctx.fillRect(cx - 11, cy - 16, 6, 15);
        ctx.fillRect(cx - 11, cy + 4, 6, 12);
        ctx.fillStyle = '#FF4F17';
        ctx.fillRect(cx - 11, cy - 0.5, 6, 3.5);
        ctx.fillStyle = '#E2E8F0';
        ctx.fillRect(cx + 4, cy - 16, 6, 10);
        ctx.fillRect(cx + 4, cy - 1, 6, 17);
        ctx.fillStyle = '#FFD43B';
        ctx.fillRect(cx + 4, cy - 5, 6, 3.5);
        break;
      }
      case 'aws': {
        ctx.fillStyle = '#F4F3EF';
        ctx.font = '700 16px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AWS', cx, cy - 4);
        ctx.strokeStyle = '#FF9900';
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - 15, cy + 8);
        ctx.quadraticCurveTo(cx, cy + 16, cx + 15, cy + 7);
        ctx.stroke();
        break;
      }
      case 'azure': {
        ctx.fillStyle = '#38BDF8';
        ctx.beginPath();
        ctx.moveTo(cx - 2, cy - 16);
        ctx.lineTo(cx - 17, cy + 14);
        ctx.lineTo(cx - 5, cy + 14);
        ctx.lineTo(cx + 3, cy - 4);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#E2E8F0';
        ctx.beginPath();
        ctx.moveTo(cx + 2, cy - 10);
        ctx.lineTo(cx + 17, cy + 14);
        ctx.lineTo(cx - 3, cy + 14);
        ctx.lineTo(cx + 6, cy + 7);
        ctx.closePath();
        ctx.fill();
        break;
      }
      case 'cisco': {
        ctx.fillStyle = '#38BDF8';
        const heights = [10, 18, 28, 18, 10];
        heights.forEach((bh, i) => {
          const bx = cx - 16 + i * 7.5;
          roundRectPath(ctx, bx, cy - bh / 2, 4, bh, 2);
          ctx.fill();
        });
        break;
      }
      case 'pc3000': {
        ctx.strokeStyle = '#F4F3EF';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(cx, cy, 15, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FF4F17';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.arc(cx, cy, 9.5, -0.5, 1.65);
        ctx.stroke();
        ctx.fillStyle = '#FF4F17';
        ctx.beginPath();
        ctx.arc(cx, cy, 3.8, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      default:
        break;
    }

    ctx.restore();
  }

  function drawWhiteboardCanvas(ctx, w, h) {
    ctx.save();
    // Superficie oscura luminosa de sala de operaciones (alto contraste sobre #0B0D12)
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, '#131824');
    bgGrad.addColorStop(1, '#0F131C');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Micro-cuadrícula táctica sutil
    ctx.fillStyle = 'rgba(244, 243, 239, 0.06)';
    for (let gx = 28; gx < w - 20; gx += 28) {
      for (let gy = 28; gy < h - 20; gy += 28) {
        ctx.fillRect(gx, gy, 2, 2);
      }
    }

    // Resplandor ambiental suave superior en Naranja Internacional
    const topGlow = ctx.createRadialGradient(w * 0.22, 24, 12, w * 0.22, 24, 520);
    topGlow.addColorStop(0, 'rgba(255, 79, 23, 0.14)');
    topGlow.addColorStop(1, 'rgba(255, 79, 23, 0)');
    ctx.fillStyle = topGlow;
    ctx.fillRect(0, 0, w, 240);

    // Franja superior luminosa en Naranja Internacional #FF4F17
    ctx.fillStyle = '#FF4F17';
    ctx.fillRect(0, 0, w, 10);

    // =====================================================
    // ZONA 1 (SUPERIOR): FORMACIÓN ACADÉMICA — UTP
    // =====================================================
    const padX = 56;

    // Logo / Insignia UTP en alto contraste
    roundRectPath(ctx, padX, 34, 162, 118, 16);
    ctx.fillStyle = '#1C2230';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 79, 23, 0.65)';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    roundRectPath(ctx, padX + 12, 48, 9, 90, 4);
    ctx.fillStyle = '#FF4F17';
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 54px "Space Grotesk", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText('UTP', padX + 34, 102);

    ctx.fillStyle = '#B8C0D0';
    ctx.font = '600 13px "JetBrains Mono", monospace';
    ctx.fillText('PERÚ · PREGRADO', padX + 34, 130);

    // Textos de Formación Académica
    const titleX = padX + 190;
    ctx.fillStyle = '#FF7A4D';
    ctx.font = '700 17px "JetBrains Mono", monospace';
    ctx.fillText('FORMACIÓN ACADÉMICA · UNIVERSIDAD TECNOLÓGICA DEL PERÚ', titleX, 62);

    ctx.fillStyle = '#F4F3EF';
    ctx.font = '700 42px "Space Grotesk", sans-serif';
    ctx.fillText('Ingeniería de Software · Décimo Superior', titleX, 112);

    ctx.fillStyle = '#B4BCCB';
    ctx.font = '500 21px "Inter", sans-serif';
    ctx.fillText('7º Ciclo en curso · Enfoque en Software, Analítica BI & Recuperación Forense', titleX, 146);

    // Insignia derecha: Décimo Superior
    const badgeW = 362;
    const badgeX = w - padX - badgeW;
    roundRectPath(ctx, badgeX, 42, badgeW, 56, 12);
    ctx.fillStyle = 'rgba(255, 79, 23, 0.14)';
    ctx.fill();
    ctx.strokeStyle = '#FF4F17';
    ctx.lineWidth = 2.6;
    ctx.stroke();

    ctx.fillStyle = '#FF4F17';
    ctx.font = '700 22px "Space Grotesk", sans-serif';
    ctx.fillText('★', badgeX + 22, 78);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 21px "Space Grotesk", sans-serif';
    ctx.fillText('DÉCIMO SUPERIOR · TOP 10%', badgeX + 52, 78);

    ctx.fillStyle = '#9BA4B8';
    ctx.font = '600 16px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('XAVIER E. VÁSQUEZ YATACO', w - padX, 134);
    ctx.textAlign = 'left';

    // Separador luminoso limpio
    ctx.fillStyle = 'rgba(244, 243, 239, 0.14)';
    ctx.fillRect(padX, 174, w - padX * 2, 2);
    ctx.fillStyle = '#FF4F17';
    ctx.fillRect(padX, 173, 150, 4);

    // =====================================================
    // ZONA 2 (MEDIA): 12 FRAMEWORKS Y TECNOLOGÍAS CLAVE
    // =====================================================
    ctx.fillStyle = '#9BA4B8';
    ctx.font = '700 17px "JetBrains Mono", monospace';
    ctx.fillText('FRAMEWORKS, LENGUAJES & STACK TÉCNICO', padX, 208);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#FF7A4D';
    ctx.fillText('12 TECNOLOGÍAS VERIFICADAS', w - padX, 208);
    ctx.textAlign = 'left';

    const techs = [
      { key: 'java', name: 'Java', tag: 'MVC · POO', color: '#FF5A52' },
      { key: 'cpp', name: 'C++', tag: 'Algoritmos', color: '#60A5FA' },
      { key: 'ts', name: 'TypeScript', tag: 'Tipado Seguro', color: '#3B82F6' },
      { key: 'js', name: 'JavaScript', tag: 'Web · Three.js', color: '#F7DF1E' },
      { key: 'python', name: 'Python', tag: 'Datos · ETL', color: '#5DA3DF' },
      { key: 'sql', name: 'SQL', tag: 'MySQL · Query', color: '#67B8DE' },
      { key: 'powerbi', name: 'Power BI', tag: 'DAX · Modelo ★', color: '#F2C811' },
      { key: 'pandas', name: 'Pandas', tag: 'EDA · Scripts', color: '#A78BFA' },
      { key: 'aws', name: 'AWS', tag: 'Cloud Infra', color: '#FF9900' },
      { key: 'azure', name: 'Azure', tag: 'Cloud & AI', color: '#38BDF8' },
      { key: 'cisco', name: 'Cisco CCNA', tag: 'Redes · TCP/IP', color: '#22D3EE' },
      { key: 'pc3000', name: 'PC-3000', tag: 'Lab Forense', color: '#FF4F17' }
    ];

    const cols = 6;
    const gapX = 20;
    const gapY = 20;
    const cardW = (w - padX * 2 - gapX * (cols - 1)) / cols;
    const cardH = 114;
    const gridStartY = 228;

    techs.forEach((tech, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const cx = padX + col * (cardW + gapX);
      const cy = gridStartY + row * (cardH + gapY);

      roundRectPath(ctx, cx, cy, cardW, cardH, 14);
      ctx.fillStyle = 'rgba(24, 30, 44, 0.92)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(244, 243, 239, 0.16)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Barra de acento superior
      roundRectPath(ctx, cx + 16, cy + 10, 38, 4.5, 2);
      ctx.fillStyle = tech.color;
      ctx.fill();

      drawWhiteboardTechIcon(ctx, tech.key, cx + 16, cy + 28, 60, tech.color);

      ctx.fillStyle = '#F4F3EF';
      ctx.font = '700 26px "Space Grotesk", sans-serif';
      ctx.fillText(tech.name, cx + 90, cy + 58);

      ctx.fillStyle = '#A4AEC2';
      ctx.font = '600 15.5px "JetBrains Mono", monospace';
      ctx.fillText(tech.tag, cx + 90, cy + 87);
    });

    // =====================================================
    // ZONA 3 (INFERIOR): MARGEN ARQUITECTÓNICO SOBRIO
    // =====================================================
    ctx.fillStyle = 'rgba(244, 243, 239, 0.12)';
    ctx.fillRect(padX, 504, w - padX * 2, 2);

    ctx.fillStyle = '#F4F3EF';
    ctx.font = '700 19px "JetBrains Mono", monospace';
    ctx.fillText('XVY // SALA DE OPERACIONES', padX, 566);

    ctx.fillStyle = '#8F98AC';
    ctx.font = '500 16px "JetBrains Mono", monospace';
    ctx.fillText('LIMA, PERÚ · INTEGRIDAD & TRAZABILIDAD', padX, 598);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#F4F3EF';
    ctx.font = '700 19px "JetBrains Mono", monospace';
    ctx.fillText('SOFTWARE · BI · SOPORTE FORENSE', w - padX, 566);

    ctx.fillStyle = '#FF7A4D';
    ctx.font = '600 16px "JetBrains Mono", monospace';
    ctx.fillText('UTP · DÉCIMO SUPERIOR · 2026', w - padX, 598);
    ctx.textAlign = 'left';

    ctx.restore();
  }

  /* ========================================
     SILLA ERGONÓMICA MINIMALISTA PROCEDURAL
     ======================================== */
  function buildDeskChair(THREE, mats) {
    const root = new THREE.Group();

    const matSeatCushion = new THREE.MeshStandardMaterial({
      color: 0xd8d4c8,
      roughness: 0.84,
      metalness: 0.04
    });
    const matChairInk = new THREE.MeshStandardMaterial({
      color: 0x2b3140,
      roughness: 0.48,
      metalness: 0.34
    });
    const matWheel = new THREE.MeshStandardMaterial({
      color: 0x181c26,
      roughness: 0.72,
      metalness: 0.18
    });

    // Base estrella de 5 patas + ruedas tocando y = 0
    const baseHub = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.062, 0.06, 16), matChairInk);
    baseHub.position.y = 0.085;
    baseHub.castShadow = true;
    root.add(baseHub);

    for (let i = 0; i < 5; i += 1) {
      const ang = (i / 5) * Math.PI * 2 + 0.3;
      const spokeGroup = new THREE.Group();
      spokeGroup.rotation.y = ang;

      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.026, 0.29), matChairInk);
      spoke.position.set(0, 0.068, 0.145);
      spoke.rotation.x = 0.07;
      spoke.castShadow = true;
      spokeGroup.add(spoke);

      const casterPin = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.03, 10), mats.alum);
      casterPin.position.set(0, 0.044, 0.275);
      spokeGroup.add(casterPin);

      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.024, 14), matWheel);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(0, 0.026, 0.275);
      wheel.castShadow = true;
      spokeGroup.add(wheel);

      root.add(spokeGroup);
    }

    // Columna neumática central
    const pistonLower = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.038, 0.2, 16), matChairInk);
    pistonLower.position.y = 0.2;
    pistonLower.castShadow = true;
    root.add(pistonLower);

    const pistonUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.15, 16), mats.alum);
    pistonUpper.position.y = 0.35;
    root.add(pistonUpper);

    // Conjunto giratorio superior (asiento, apoyabrazos, respaldo)
    const upperPivot = new THREE.Group();
    upperPivot.position.y = 0.42;
    root.add(upperPivot);

    const underPan = new THREE.Mesh(new THREE.BoxGeometry(0.49, 0.034, 0.47), matChairInk);
    underPan.position.set(0, 0.012, 0);
    underPan.castShadow = true;
    underPan.receiveShadow = true;
    upperPivot.add(underPan);

    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.056, 0.46), matSeatCushion);
    cushion.position.set(0, 0.052, 0.005);
    cushion.castShadow = true;
    cushion.receiveShadow = true;
    upperPivot.add(cushion);

    // Detalle naranja minimalista en el borde posterior del asiento
    const seatAccent = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.014, 0.014), mats.orange);
    seatAccent.position.set(0, 0.04, 0.236);
    upperPivot.add(seatAccent);

    // Apoyabrazos minimalistas (perfil fino para no obstruir al personaje)
    [-0.265, 0.265].forEach((ax) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.19, 0.042), matChairInk);
      post.position.set(ax, 0.115, 0.02);
      post.castShadow = true;
      upperPivot.add(post);

      const pad = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.024, 0.26), matChairInk);
      pad.position.set(ax, 0.215, -0.02);
      pad.castShadow = true;
      upperPivot.add(pad);
    });

    // Espina dorsal y respaldo de altura media (no bloquea el monitor)
    const spineBar = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.34, 0.032), matChairInk);
    spineBar.position.set(0, 0.18, 0.245);
    spineBar.rotation.x = 0.14;
    spineBar.castShadow = true;
    upperPivot.add(spineBar);

    const backrestGroup = new THREE.Group();
    backrestGroup.position.set(0, 0.44, 0.255);
    backrestGroup.rotation.x = 0.09;
    upperPivot.add(backrestGroup);

    const backShell = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.38, 0.034), matChairInk);
    backShell.castShadow = true;
    backShell.receiveShadow = true;
    backrestGroup.add(backShell);

    const backPad = new THREE.Mesh(new THREE.BoxGeometry(0.41, 0.33, 0.022), matSeatCushion);
    backPad.position.set(0, 0, -0.022);
    backPad.receiveShadow = true;
    backrestGroup.add(backPad);

    const backAccentStripe = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.22, 0.01), mats.orange);
    backAccentStripe.position.set(0, 0, 0.021);
    backrestGroup.add(backAccentStripe);

    return { root, upperPivot };
  }

  /* ========================================
     PERSONAJE LOW-POLY ARTICULADO PROCEDURAL
     Frente local: +Z | Izquierda local: +X | Arriba: +Y
     Paleta: Papel Hueso, Tinta #141413 y Acento #FF4F17
     ======================================== */
  function buildMinimalCharacter(THREE, mats) {
    const root = new THREE.Group();

    const matJacket = new THREE.MeshStandardMaterial({
      color: 0x3b4457,
      roughness: 0.68,
      metalness: 0.12
    });
    const matShirt = new THREE.MeshStandardMaterial({
      color: 0xf4f3ef,
      roughness: 0.8,
      metalness: 0.02
    });
    const matPants = new THREE.MeshStandardMaterial({
      color: 0x525969,
      roughness: 0.78,
      metalness: 0.06
    });
    const matSkin = new THREE.MeshStandardMaterial({
      color: 0xe0ae8a,
      roughness: 0.74,
      metalness: 0.02
    });
    const matHair = new THREE.MeshStandardMaterial({
      color: 0x181b24,
      roughness: 0.55,
      metalness: 0.12
    });
    const matSneaker = new THREE.MeshStandardMaterial({
      color: 0xfaf9f6,
      roughness: 0.62,
      metalness: 0.04
    });

    // Pelvis (altura 0.77 de pie, 0.485 sentado)
    const pelvisPivot = new THREE.Group();
    pelvisPivot.position.set(0, 0.77, 0);
    root.add(pelvisPivot);

    const pelvisMesh = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.11, 0.18), matPants);
    pelvisMesh.position.y = 0.02;
    pelvisMesh.castShadow = true;
    pelvisMesh.receiveShadow = true;
    pelvisPivot.add(pelvisMesh);

    // Torso pivotante
    const torsoPivot = new THREE.Group();
    torsoPivot.position.set(0, 0.06, 0);
    pelvisPivot.add(torsoPivot);

    // Chaqueta / Overshirt geométrica limpia en Negro Tinta
    const chestMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.135, 0.43, 8), matJacket);
    chestMesh.scale.set(1.12, 1.0, 0.72);
    chestMesh.position.y = 0.22;
    chestMesh.castShadow = true;
    chestMesh.receiveShadow = true;
    torsoPivot.add(chestMesh);

    // Cuello interior Papel Hueso + pequeño detalle naranja #FF4F17 en pecho
    const collarMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.085, 0.065, 10), matShirt);
    collarMesh.position.y = 0.425;
    torsoPivot.add(collarMesh);

    const pocketPin = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.016, 0.012), mats.orange);
    pocketPin.position.set(0.075, 0.31, 0.112);
    torsoPivot.add(pocketPin);

    // Franja vertical minimalista trasera de la chaqueta
    const backZip = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.28, 0.008), mats.orange);
    backZip.position.set(0, 0.23, -0.112);
    torsoPivot.add(backZip);

    // Cuello y Cabeza estilizada low-poly
    const neckPivot = new THREE.Group();
    neckPivot.position.set(0, 0.45, 0);
    torsoPivot.add(neckPivot);

    const neckMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.048, 0.075, 10), matSkin);
    neckMesh.position.y = 0.03;
    neckMesh.castShadow = true;
    neckPivot.add(neckMesh);

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.175, 0.005);
    neckPivot.add(headGroup);

    const headMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(0.125, 1), matSkin);
    headMesh.scale.set(0.92, 1.06, 0.96);
    headMesh.castShadow = true;
    headMesh.receiveShadow = true;
    headGroup.add(headMesh);

    // Cabello esculpido low-poly redondeado en Negro Tinta (#141413)
    const hairCrown = new THREE.Mesh(new THREE.IcosahedronGeometry(0.128, 1), matHair);
    hairCrown.scale.set(0.96, 0.86, 1.02);
    hairCrown.position.set(0, 0.052, -0.018);
    hairCrown.castShadow = true;
    headGroup.add(hairCrown);

    const hairBack = new THREE.Mesh(new THREE.IcosahedronGeometry(0.114, 1), matHair);
    hairBack.scale.set(0.92, 0.94, 0.72);
    hairBack.position.set(0, 0.008, -0.068);
    hairBack.castShadow = true;
    headGroup.add(hairBack);

    const hairFringe = new THREE.Mesh(new THREE.IcosahedronGeometry(0.068, 1), matHair);
    hairFringe.scale.set(1.42, 0.54, 0.9);
    hairFringe.position.set(0.014, 0.104, 0.056);
    hairFringe.rotation.z = -0.16;
    hairFringe.castShadow = true;
    headGroup.add(hairFringe);

    // Lentes minimalistas editoriales en el rostro (+Z) para lectura inmediata al orbitar
    const glassesBridge = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.012, 0.012), matHair);
    glassesBridge.position.set(0, 0.018, 0.118);
    headGroup.add(glassesBridge);

    [-0.046, 0.046].forEach((gx) => {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.042, 0.012), matHair);
      frame.position.set(gx, 0.016, 0.116);
      headGroup.add(frame);

      const lens = new THREE.Mesh(
        new THREE.BoxGeometry(0.046, 0.028, 0.014),
        new THREE.MeshStandardMaterial({ color: 0xf4f3ef, roughness: 0.2, metalness: 0.35 })
      );
      lens.position.set(gx, 0.016, 0.117);
      headGroup.add(lens);
    });

    // Brazos articulados (Hombro -> Codo -> Mano)
    const upperArmLen = 0.31;
    const forearmLen = 0.29;
    const handTipLen = 0.07;

    function createArm(sideSign, withWatch) {
      const shoulderPivot = new THREE.Group();
      shoulderPivot.position.set(sideSign * 0.205, 0.38, 0);
      torsoPivot.add(shoulderPivot);

      const shoulderCap = new THREE.Mesh(new THREE.SphereGeometry(0.058, 10, 8), matJacket);
      shoulderCap.castShadow = true;
      shoulderPivot.add(shoulderCap);

      const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.042, upperArmLen, 8), matJacket);
      upperArm.position.y = -upperArmLen / 2;
      upperArm.castShadow = true;
      shoulderPivot.add(upperArm);

      const elbowPivot = new THREE.Group();
      elbowPivot.position.set(0, -upperArmLen, 0);
      shoulderPivot.add(elbowPivot);

      const elbowCap = new THREE.Mesh(new THREE.SphereGeometry(0.044, 8, 8), matJacket);
      elbowPivot.add(elbowCap);

      const forearmSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.041, 0.036, forearmLen * 0.72, 8), matJacket);
      forearmSleeve.position.y = -(forearmLen * 0.36);
      forearmSleeve.castShadow = true;
      elbowPivot.add(forearmSleeve);

      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.037, 0.035, 0.025, 8), matShirt);
      cuff.position.y = -(forearmLen * 0.74);
      elbowPivot.add(cuff);

      const wrist = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.03, forearmLen * 0.26, 8), matSkin);
      wrist.position.y = -(forearmLen * 0.87);
      elbowPivot.add(wrist);

      if (withWatch) {
        const watchBand = new THREE.Mesh(new THREE.CylinderGeometry(0.037, 0.037, 0.022, 10), mats.orange);
        watchBand.position.y = -(forearmLen * 0.84);
        elbowPivot.add(watchBand);
      }

      const hand = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.072, 0.042), matSkin);
      hand.position.y = -(forearmLen + 0.035);
      hand.castShadow = true;
      elbowPivot.add(hand);

      return { shoulderPivot, elbowPivot };
    }

    // +X = izquierda local del personaje (lado del Altavoz J.A.R.V.I.S. al sentarse mirando -Z)
    const leftArm = createArm(1, true);
    const rightArm = createArm(-1, false);

    // Piernas articuladas (Cadera -> Rodilla -> Zapatilla minimalista)
    const thighLen = 0.36;
    const shinLen = 0.35;

    function createLeg(sideSign) {
      const hipPivot = new THREE.Group();
      hipPivot.position.set(sideSign * 0.088, -0.02, 0);
      pelvisPivot.add(hipPivot);

      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.054, thighLen, 8), matPants);
      thigh.position.y = -thighLen / 2;
      thigh.castShadow = true;
      hipPivot.add(thigh);

      const kneePivot = new THREE.Group();
      kneePivot.position.set(0, -thighLen, 0);
      hipPivot.add(kneePivot);

      const kneeCap = new THREE.Mesh(new THREE.SphereGeometry(0.053, 8, 8), matPants);
      kneePivot.add(kneeCap);

      const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.051, 0.041, shinLen, 8), matPants);
      shin.position.y = -shinLen / 2;
      shin.castShadow = true;
      kneePivot.add(shin);

      // Zapatilla editorial (Papel Hueso + suela Tinta + talón #FF4F17)
      const shoeGroup = new THREE.Group();
      shoeGroup.position.set(0, -(shinLen + 0.02), 0.035);
      kneePivot.add(shoeGroup);

      const shoeBody = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.062, 0.185), matSneaker);
      shoeBody.position.y = 0.008;
      shoeBody.castShadow = true;
      shoeGroup.add(shoeBody);

      const shoeSole = new THREE.Mesh(new THREE.BoxGeometry(0.102, 0.02, 0.194), matHair);
      shoeSole.position.y = -0.028;
      shoeGroup.add(shoeSole);

      const heelAccent = new THREE.Mesh(new THREE.BoxGeometry(0.096, 0.026, 0.024), mats.orange);
      heelAccent.position.set(0, 0.015, -0.086);
      shoeGroup.add(heelAccent);

      return { hipPivot, kneePivot };
    }

    const leftLeg = createLeg(1);
    const rightLeg = createLeg(-1);

    return {
      root,
      pelvisPivot,
      torsoPivot,
      neckPivot,
      headGroup,
      leftShoulderPivot: leftArm.shoulderPivot,
      leftElbowPivot: leftArm.elbowPivot,
      rightShoulderPivot: rightArm.shoulderPivot,
      rightElbowPivot: rightArm.elbowPivot,
      leftHipPivot: leftLeg.hipPivot,
      leftKneePivot: leftLeg.kneePivot,
      rightHipPivot: rightLeg.hipPivot,
      rightKneePivot: rightLeg.kneePivot,
      upperArmLen,
      forearmLen: forearmLen + handTipLen
    };
  }

  /* ========================================
     CONTROLADOR PRINCIPAL DE LA ESCENA 3D
     ======================================== */
  function initStudio3D() {
    const overlay = document.getElementById('studio3DOverlay');
    const canvasHost = document.getElementById('studio3DCanvasHost');
    const enterBtn = document.getElementById('enterPortfolioBtn');
    const openSidebarBtn = document.getElementById('openStudio3DBtn');

    const tooltip = document.getElementById('studio3DTooltip');
    const tooltipLabel = document.getElementById('studio3DTooltipLabel');
    const tooltipHint = document.getElementById('studio3DTooltipHint');
    const jarvisCallout = document.getElementById('studio3DJarvisCallout');
    const jarvisCalloutMain = document.getElementById('studio3DJarvisCalloutMain');
    const dockButtons = Array.from(document.querySelectorAll('.studio3d-dock-btn[data-studio-object]'));

    // Controles de subtítulos J.A.R.V.I.S. dentro de la escena 3D
    const subCard = document.getElementById('studio3DSubtitleCard');
    const subPhase = document.getElementById('studio3DJarvisPhase');
    const subText = document.getElementById('studio3DJarvisSubtitle');
    const subEq = document.getElementById('studio3DJarvisEq');
    const subPauseBtn = document.getElementById('studio3DJarvisPause');
    const subMuteBtn = document.getElementById('studio3DJarvisMute');
    const subSkipBtn = document.getElementById('studio3DJarvisSkip');

    if (!overlay || !canvasHost) return;

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function syncSidebarButtonVisibility() {
      if (!openSidebarBtn) return;
      openSidebarBtn.hidden = !isDesktopEligible();
    }
    syncSidebarButtonVisibility();
    window.addEventListener('resize', syncSidebarButtonVisibility);

    // Estado interno
    let initialized = false;
    let isVisible = false;
    let isRendering = false;
    let rafId = null;
    let frameCount = 0;

    let THREE = null;
    let scene = null;
    let camera = null;
    let renderer = null;
    let raycaster = null;
    let pointerNdc = null;

    const interactiveGroups = {};
    const interactiveMeshes = [];
    let hoveredId = null;

    // Cámara y coreografía guiada
    const baseCamPos = { x: 0.0, y: 2.38, z: 5.75 };
    const baseCamLook = { x: 0.0, y: 1.26, z: -0.2 };
    let currentCamLook = null;
    let desiredCamPos = null;
    let desiredCamLook = null;

    let pointerClientX = 0;
    let pointerClientY = 0;
    let parallaxX = 0;
    let parallaxY = 0;

    let zoomAnim = null;
    let isTourRunning = false;
    let isTourPaused = false;
    let tourPhase = 0; // 0 = libre, 1..4 = fases coreografiadas
    let hasCompletedTour = false;
    let phase1MaxOrbitProgress = 0; // Garantiza estrictamente un solo giro 360° en Fase 1
    let clockLastMs = 0;
    let screenTexTick = 0;

    // Estado de silla, personaje procedural y secuencia de encendido J.A.R.V.I.S.
    let chairRig = null;
    let charRig = null;
    let charState = 'walking'; // 'walking' | 'sitting' | 'seated_idle' | 'pressing_jarvis'
    let charStateElapsed = 0;
    let isActivatingJarvis = false;
    let activationQueued = false;
    let activationPressFired = false;
    let speakerDialPressDepth = 0;
    let speakerIgnitionPulse = 0;

    // Pizarra minimalista y pared de fondo (cutaway suave al orbitar por detrás)
    let whiteboardGroup = null;
    let roomBackGroup = null;
    let whiteboardCanvas = null;
    let whiteboardCtx = null;
    let whiteboardTex = null;
    let whiteboardFadeMats = [];
    let whiteboardOpacity = 1;

    // Referencias de mallas y texturas dinámicas
    let hddPlatterMesh = null;
    let speakerRingMat = null;
    let speakerPulseRing = null;
    let speakerDialGroup = null;
    let speakerDialAnchor = null;
    let speakerIgnitionRing = null;
    let speakerIgnitionRing2 = null;
    let speakerIgnitionLight = null;
    let speakerTopAnchor = null;
    let guidedCursorMesh = null;

    // Monitor CanvasTexture
    let monitorCanvas = null;
    let monitorCtx = null;
    let monitorLiquid = null;
    let monitorCanvasTex = null;
    let monitorScreenMat = null;
    let monitorRunwayVideo = null;
    let monitorUsingVideo = false;
    let monitorLastMode = 'idle';

    // PC-3000 Holographic Panel CanvasTexture (Fase 3)
    let pcHoloGroup = null;
    let pcHoloMat = null;
    let pcHoloCanvas = null;
    let pcHoloCtx = null;
    let pcHoloTex = null;

    // Laptop CanvasTexture
    let laptopCanvas = null;
    let laptopCtx = null;
    let laptopTex = null;
    let laptopLastMode = 'idle';

    function addInteractiveGroup(id, group, ringMesh, emissiveMats) {
      group.userData.interactiveId = id;
      group.userData.baseY = group.position.y;
      group.userData.ringMesh = ringMesh;
      group.userData.emissiveMats = emissiveMats || [];
      group.traverse((child) => {
        if (child.isMesh) {
          child.userData.interactiveId = id;
          interactiveMeshes.push(child);
        }
      });
      interactiveGroups[id] = group;
      scene.add(group);
    }

    function buildScene() {
      scene = new THREE.Scene();
      scene.background = new THREE.Color(0x0b0d12);
      scene.fog = new THREE.FogExp2(0x0b0d12, 0.046);

      const rect = canvasHost.getBoundingClientRect();
      const w = Math.max(1, rect.width || window.innerWidth);
      const h = Math.max(1, rect.height || window.innerHeight);

      camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 45);
      camera.position.set(baseCamPos.x, baseCamPos.y, baseCamPos.z);
      currentCamLook = new THREE.Vector3(baseCamLook.x, baseCamLook.y, baseCamLook.z);
      desiredCamPos = new THREE.Vector3(baseCamPos.x, baseCamPos.y, baseCamPos.z);
      desiredCamLook = new THREE.Vector3(baseCamLook.x, baseCamLook.y, baseCamLook.z);
      camera.lookAt(currentCamLook);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.14;

      canvasHost.innerHTML = '';
      canvasHost.appendChild(renderer.domElement);

      raycaster = new THREE.Raycaster();
      pointerNdc = new THREE.Vector2(-10, -10);

      // Iluminación atmosférica de Sala de Operaciones (ambiental muy baja + SpotLight cenital + acentos)
      const hemi = new THREE.HemisphereLight(0x3a4862, 0x07080c, 0.28);
      hemi.position.set(0, 8, 0);
      scene.add(hemi);

      // Foco principal cenital suave iluminando el escritorio y al personaje desde arriba
      const mainSpot = new THREE.SpotLight(0xfff4e6, 3.65, 22, Math.PI / 4.0, 0.84, 1.25);
      mainSpot.position.set(0.3, 6.2, 2.45);
      mainSpot.target.position.set(0.0, 0.85, 0.22);
      mainSpot.castShadow = true;
      mainSpot.shadow.mapSize.width = 1024;
      mainSpot.shadow.mapSize.height = 1024;
      mainSpot.shadow.camera.near = 1.2;
      mainSpot.shadow.camera.far = 18;
      mainSpot.shadow.bias = -0.0004;
      scene.add(mainSpot);
      scene.add(mainSpot.target);

      // Luz de contorno fría arquitectónica para recortar silueta del personaje, silla y escritorio
      const rimLight = new THREE.DirectionalLight(0x7696c4, 0.54);
      rimLight.position.set(-4.6, 4.8, -2.4);
      scene.add(rimLight);

      // Relleno frontal contenido para mantener legible el rostro del personaje durante la órbita
      const frontFill = new THREE.DirectionalLight(0xdbe6f6, 0.22);
      frontFill.position.set(3.8, 2.9, 5.2);
      scene.add(frontFill);

      // Acentos luminosos provenientes de las pantallas (Monitor + Laptop) y lavado sobre pizarra
      const monitorGlow = new THREE.PointLight(0xdbe8ff, 0.68, 3.8);
      monitorGlow.position.set(0.0, 1.56, -0.05);
      scene.add(monitorGlow);

      const laptopGlow = new THREE.PointLight(0xeef4ff, 0.36, 2.4);
      laptopGlow.position.set(1.22, 1.26, 0.36);
      scene.add(laptopGlow);

      const boardAccentGlow = new THREE.PointLight(0xff6b38, 0.45, 5.8);
      boardAccentGlow.position.set(0.0, 3.35, -1.65);
      scene.add(boardAccentGlow);

      // Materiales arquitectónicos oscuros (Sala de Operaciones en grafito/obsidiana + aluminio + acento #FF4F17)
      const matTableTop = new THREE.MeshStandardMaterial({ color: 0x1e222c, roughness: 0.72, metalness: 0.18 });
      const matTableEdge = new THREE.MeshStandardMaterial({ color: 0x313847, roughness: 0.58, metalness: 0.3 });
      const matInk = new THREE.MeshStandardMaterial({ color: 0x161a24, roughness: 0.48, metalness: 0.36 });
      const matMatteDark = new THREE.MeshStandardMaterial({ color: 0x10131b, roughness: 0.92, metalness: 0.08 });
      const matAlum = new THREE.MeshStandardMaterial({ color: 0xc9ced8, roughness: 0.32, metalness: 0.72 });
      const matCeramic = new THREE.MeshStandardMaterial({ color: 0xebe9e2, roughness: 0.28, metalness: 0.05 });
      const matOrange = new THREE.MeshStandardMaterial({
        color: 0xff4f17,
        emissive: 0xff4f17,
        emissiveIntensity: 0.52,
        roughness: 0.34,
        metalness: 0.12
      });

      // Piso oscuro mate receptor de sombra + retícula táctica sutil
      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(30, 30),
        new THREE.MeshStandardMaterial({ color: 0x090b11, roughness: 0.9, metalness: 0.14 })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      scene.add(floor);

      const grid = new THREE.GridHelper(18, 36, 0x1f2738, 0x121620);
      grid.position.y = 0.003;
      scene.add(grid);

      // ========================================
      // ENTORNO CERRADO: PAREDES DE SALA DE OPERACIONES
      // ========================================
      whiteboardFadeMats = [];

      const matRoomWallBack = new THREE.MeshStandardMaterial({
        color: 0x0c0f17,
        roughness: 0.94,
        metalness: 0.08,
        transparent: true,
        opacity: 1
      });
      const matRoomRib = new THREE.MeshStandardMaterial({
        color: 0x151b28,
        roughness: 0.78,
        metalness: 0.24,
        transparent: true,
        opacity: 1
      });
      const matRoomGlowStrip = new THREE.MeshBasicMaterial({
        color: 0xff4f17,
        transparent: true,
        opacity: 0.9
      });
      whiteboardFadeMats.push(matRoomWallBack, matRoomRib, matRoomGlowStrip);

      roomBackGroup = new THREE.Group();
      const backWall = new THREE.Mesh(new THREE.PlaneGeometry(18, 6.8), matRoomWallBack);
      backWall.position.set(0, 3.4, -2.52);
      backWall.receiveShadow = true;
      roomBackGroup.add(backWall);

      const backBaseboard = new THREE.Mesh(new THREE.BoxGeometry(18, 0.14, 0.08), matRoomRib);
      backBaseboard.position.set(0, 0.07, -2.48);
      roomBackGroup.add(backBaseboard);

      // Nervaduras arquitectónicas verticales discretas en la pared trasera
      [-5.6, -3.25, 3.25, 5.6].forEach((rx) => {
        const rib = new THREE.Mesh(new THREE.BoxGeometry(0.12, 6.6, 0.09), matRoomRib);
        rib.position.set(rx, 3.3, -2.48);
        roomBackGroup.add(rib);
      });

      // Tira de acento luminoso arquitectónico sobre la pizarra
      const topAccentStrip = new THREE.Mesh(new THREE.BoxGeometry(4.68, 0.024, 0.03), matRoomGlowStrip);
      topAccentStrip.position.set(0, 3.22, -2.44);
      roomBackGroup.add(topAccentStrip);
      scene.add(roomBackGroup);

      // Paredes laterales cerrando la sala (fuera del radio orbital X = 5.55 para cero colisión)
      const matSideWall = new THREE.MeshStandardMaterial({
        color: 0x0a0d14,
        roughness: 0.94,
        metalness: 0.08
      });
      const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(16, 6.8), matSideWall);
      leftWall.position.set(-7.6, 3.4, 2.2);
      leftWall.rotation.y = Math.PI / 2;
      leftWall.receiveShadow = true;
      scene.add(leftWall);

      const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(16, 6.8), matSideWall);
      rightWall.position.set(7.6, 3.4, 2.2);
      rightWall.rotation.y = -Math.PI / 2;
      rightWall.receiveShadow = true;
      scene.add(rightWall);

      // ========================================
      // ESCRITORIO MINIMALISTA (ESTÁTICO)
      // ========================================
      const deskGroup = new THREE.Group();
      const deskY = 0.78;

      const tabletop = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.075, 2.05), [
        matTableEdge,
        matTableEdge,
        matTableTop,
        matTableEdge,
        matTableEdge,
        matTableEdge
      ]);
      tabletop.position.set(0, deskY, 0);
      tabletop.castShadow = true;
      tabletop.receiveShadow = true;
      deskGroup.add(tabletop);

      const legGeo = new THREE.BoxGeometry(0.065, deskY - 0.02, 0.065);
      [
        [-2.02, -0.82],
        [2.02, -0.82],
        [-2.02, 0.82],
        [2.02, 0.82]
      ].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(legGeo, matInk);
        leg.position.set(lx, (deskY - 0.02) / 2, lz);
        leg.castShadow = true;
        leg.receiveShadow = true;
        deskGroup.add(leg);
      });

      [-2.02, 2.02].forEach((lx) => {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 1.64), matInk);
        bar.position.set(lx, 0.22, 0);
        bar.castShadow = true;
        deskGroup.add(bar);
      });

      const deskMat = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.012, 1.05), matMatteDark);
      deskMat.position.set(0.02, deskY + 0.044, 0.3);
      deskMat.receiveShadow = true;
      deskGroup.add(deskMat);

      // Teclado mecánico minimalista con tecla ESC naranja #FF4F17
      const kbGroup = new THREE.Group();
      const kbBase = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.032, 0.31), matInk);
      kbBase.castShadow = true;
      kbBase.receiveShadow = true;
      kbGroup.add(kbBase);

      const keyCapMat = new THREE.MeshStandardMaterial({ color: 0xf4f3ef, roughness: 0.72 });
      for (let r = 0; r < 4; r += 1) {
        for (let c = 0; c < 11; c += 1) {
          const cap = new THREE.Mesh(
            new THREE.BoxGeometry(0.062, 0.016, 0.056),
            r === 0 && c === 0 ? matOrange : keyCapMat
          );
          cap.position.set(-0.38 + c * 0.076, 0.022, -0.105 + r * 0.07);
          cap.castShadow = true;
          kbGroup.add(cap);
        }
      }
      kbGroup.position.set(-0.04, deskY + 0.066, 0.48);
      deskGroup.add(kbGroup);

      const mouseMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.038, 0.23),
        new THREE.MeshStandardMaterial({ color: 0xfaf9f6, roughness: 0.42, metalness: 0.08 })
      );
      mouseMesh.position.set(0.62, deskY + 0.068, 0.5);
      mouseMesh.castShadow = true;
      mouseMesh.receiveShadow = true;
      deskGroup.add(mouseMesh);

      const mugGroup = new THREE.Group();
      const mugBody = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.078, 0.18, 24), matCeramic);
      mugBody.castShadow = true;
      mugBody.receiveShadow = true;
      mugGroup.add(mugBody);
      const coffeeTop = new THREE.Mesh(
        new THREE.CircleGeometry(0.072, 20),
        new THREE.MeshStandardMaterial({ color: 0x2b1d14, roughness: 0.25 })
      );
      coffeeTop.rotation.x = -Math.PI / 2;
      coffeeTop.position.y = 0.086;
      mugGroup.add(coffeeTop);
      mugGroup.position.set(1.78, deskY + 0.128, -0.62);
      deskGroup.add(mugGroup);

      scene.add(deskGroup);

      const surfaceY = deskY + 0.038;

      function createAccentHalo(radiusX, radiusZ) {
        const ringGeo = new THREE.RingGeometry(0.92, 1.0, 48);
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0xff4f17,
          transparent: true,
          opacity: 0,
          side: THREE.DoubleSide
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = -Math.PI / 2;
        ring.scale.set(radiusX, radiusZ, 1);
        ring.position.y = 0.015;
        return ring;
      }

      // Cursor guiado luminoso sobre el escritorio (Fase 3)
      const cursorGroup = new THREE.Group();
      const cursorDot = new THREE.Mesh(
        new THREE.CircleGeometry(0.035, 24),
        new THREE.MeshBasicMaterial({ color: 0xff4f17, transparent: true, opacity: 0.9 })
      );
      cursorDot.rotation.x = -Math.PI / 2;
      cursorGroup.add(cursorDot);
      const cursorRing = new THREE.Mesh(
        new THREE.RingGeometry(0.055, 0.072, 28),
        new THREE.MeshBasicMaterial({ color: 0xff4f17, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
      );
      cursorRing.rotation.x = -Math.PI / 2;
      cursorGroup.add(cursorRing);
      cursorGroup.position.set(0, surfaceY + 0.02, -0.2);
      cursorGroup.visible = false;
      guidedCursorMesh = cursorGroup;
      scene.add(guidedCursorMesh);

      // ========================================
      // OBJETO 1: MONITOR PRINCIPAL -> PROYECTOS (y Fase 2 Perfil/Lenguajes)
      // ========================================
      const monitorGroup = new THREE.Group();
      monitorGroup.position.set(0.0, surfaceY, -0.52);

      const monBase = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.022, 0.34), matAlum);
      monBase.position.set(0, 0.012, 0.02);
      monBase.castShadow = true;
      monBase.receiveShadow = true;
      monitorGroup.add(monBase);

      const monNeck = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.5, 0.048), matAlum);
      monNeck.position.set(0, 0.27, -0.05);
      monNeck.rotation.x = -0.08;
      monNeck.castShadow = true;
      monitorGroup.add(monNeck);

      const monBezelMat = new THREE.MeshStandardMaterial({
        color: 0x141413,
        roughness: 0.4,
        metalness: 0.32,
        emissive: 0xff4f17,
        emissiveIntensity: 0
      });
      const monChassis = new THREE.Mesh(new THREE.BoxGeometry(1.78, 1.02, 0.055), monBezelMat);
      monChassis.position.set(0, 0.78, 0.0);
      monChassis.castShadow = true;
      monChassis.receiveShadow = true;
      monitorGroup.add(monChassis);

      monitorCanvas = document.createElement('canvas');
      monitorCanvas.width = 640;
      monitorCanvas.height = 360;
      monitorCtx = monitorCanvas.getContext('2d');

      if (window.LiquidStudio) {
        monitorLiquid = window.LiquidStudio.createLiquidRenderer(monitorCanvas, {
          showHudWatermark: true,
          watermarkTitle: 'XVY // PROYECTOS',
          watermarkSub: 'POWER BI · JAVA MVC · NETLIFY · PC-3000',
          density: 20
        });
        monitorLiquid.resize(640, 360);
        monitorLiquid.renderFrame(0.04);
      }

      monitorCanvasTex = new THREE.CanvasTexture(monitorCanvas);
      monitorCanvasTex.encoding = THREE.sRGBEncoding;
      monitorCanvasTex.minFilter = THREE.LinearFilter;
      monitorCanvasTex.magFilter = THREE.LinearFilter;

      monitorScreenMat = new THREE.MeshBasicMaterial({ map: monitorCanvasTex });
      const monScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.68, 0.92), monitorScreenMat);
      monScreen.position.set(0, 0.785, 0.0295);
      monitorGroup.add(monScreen);

      const monLed = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.012, 0.01), matOrange);
      monLed.position.set(0, 0.295, 0.029);
      monitorGroup.add(monLed);

      const monHalo = createAccentHalo(0.55, 0.34);
      monitorGroup.add(monHalo);

      addInteractiveGroup('monitor', monitorGroup, monHalo, [monBezelMat]);

      // Preparar reproducción de intro-runway.mp4 en estado libre si está habilitado en media-config.json
      if (window.LiquidStudio) {
        window.LiquidStudio.loadMediaConfig().then((cfg) => {
          if (!cfg.runwayVideoEnabled) return;
          const vid = document.createElement('video');
          vid.src = cfg.runwayVideoSrc;
          vid.loop = true;
          vid.muted = true;
          vid.playsInline = true;
          vid.crossOrigin = 'anonymous';
          vid.addEventListener(
            'canplay',
            () => {
              monitorRunwayVideo = vid;
              monitorUsingVideo = true;
              const vTex = new THREE.VideoTexture(vid);
              vTex.encoding = THREE.sRGBEncoding;
              vTex.minFilter = THREE.LinearFilter;
              vTex.magFilter = THREE.LinearFilter;
              monitorScreenMat.userData.videoTex = vTex;
              if (!isTourRunning) {
                monitorScreenMat.map = vTex;
                monitorScreenMat.needsUpdate = true;
                if (isRendering) vid.play().catch(() => {});
              }
            },
            { once: true }
          );
          vid.load();
        });
      }

      // ========================================
      // OBJETO 2: UNIDAD PC-3000 / DISCO DURO ABIERTO -> RESUMEN (y Fase 3 Panel Holográfico)
      // ========================================
      const pcGroup = new THREE.Group();
      pcGroup.position.set(-1.42, surfaceY, -0.06);
      pcGroup.rotation.y = 0.28;

      const hddChassisMat = new THREE.MeshStandardMaterial({
        color: 0xd6d4cc,
        roughness: 0.36,
        metalness: 0.65,
        emissive: 0xff4f17,
        emissiveIntensity: 0
      });
      const hddCase = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.07, 0.72), hddChassisMat);
      hddCase.position.set(0, 0.036, 0);
      hddCase.castShadow = true;
      hddCase.receiveShadow = true;
      pcGroup.add(hddCase);

      const hddCavity = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.018, 0.63), matInk);
      hddCavity.position.set(0, 0.068, 0);
      pcGroup.add(hddCavity);

      const platterTex = createPlatterTexture(THREE);
      hddPlatterMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.185, 0.185, 0.012, 36),
        new THREE.MeshStandardMaterial({ map: platterTex, roughness: 0.16, metalness: 0.88 })
      );
      hddPlatterMesh.position.set(0, 0.086, -0.09);
      hddPlatterMesh.castShadow = true;
      pcGroup.add(hddPlatterMesh);

      const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.022, 24), matInk);
      spindle.position.set(0, 0.092, -0.09);
      pcGroup.add(spindle);

      const pivot = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.026, 20), matAlum);
      pivot.position.set(-0.12, 0.09, 0.19);
      pcGroup.add(pivot);

      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.01, 0.25), matAlum);
      arm.position.set(-0.045, 0.098, 0.09);
      arm.rotation.y = -0.54;
      pcGroup.add(arm);

      const pcBoxMat = new THREE.MeshStandardMaterial({
        color: 0x1a1a19,
        roughness: 0.48,
        metalness: 0.35,
        emissive: 0xff4f17,
        emissiveIntensity: 0
      });
      const pcBox = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.11, 0.44), pcBoxMat);
      pcBox.position.set(-0.46, 0.056, -0.06);
      pcBox.castShadow = true;
      pcBox.receiveShadow = true;
      pcGroup.add(pcBox);

      const led1 = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.012, 0.012), matOrange);
      led1.position.set(-0.52, 0.08, 0.162);
      pcGroup.add(led1);

      const led2 = new THREE.Mesh(
        new THREE.BoxGeometry(0.028, 0.012, 0.012),
        new THREE.MeshBasicMaterial({ color: 0xf4f3ef })
      );
      led2.position.set(-0.46, 0.08, 0.162);
      pcGroup.add(led2);

      const cable = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.008, 0.08), matOrange);
      cable.position.set(-0.31, 0.022, -0.05);
      pcGroup.add(cable);

      const pcHalo = createAccentHalo(0.68, 0.54);
      pcHalo.position.x = -0.18;
      pcGroup.add(pcHalo);

      addInteractiveGroup('pc3000', pcGroup, pcHalo, [hddChassisMat, pcBoxMat]);

      // Panel holográfico / flotante sobre PC-3000 (se despliega suavemente solo en Fase 3)
      pcHoloCanvas = document.createElement('canvas');
      pcHoloCanvas.width = 640;
      pcHoloCanvas.height = 400;
      pcHoloCtx = pcHoloCanvas.getContext('2d');
      drawPc3000HoloPanel(pcHoloCtx, 640, 400, 0);

      pcHoloTex = new THREE.CanvasTexture(pcHoloCanvas);
      pcHoloTex.encoding = THREE.sRGBEncoding;
      pcHoloTex.minFilter = THREE.LinearFilter;
      pcHoloTex.magFilter = THREE.LinearFilter;

      pcHoloGroup = new THREE.Group();
      pcHoloGroup.position.set(-1.44, surfaceY + 0.58, -0.2);
      pcHoloGroup.rotation.y = 0.28;

      pcHoloMat = new THREE.MeshBasicMaterial({
        map: pcHoloTex,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide
      });
      const holoPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 0.74), pcHoloMat);
      pcHoloGroup.add(holoPlane);

      // Dos líneas finas verticales de proyección desde el módulo PC-3000
      const beamMat = new THREE.MeshBasicMaterial({ color: 0xff4f17, transparent: true, opacity: 0.45 });
      [-0.36, 0.36].forEach((bx) => {
        const beam = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.22, 0.006), beamMat);
        beam.position.set(bx, -0.47, 0);
        pcHoloGroup.add(beam);
      });

      pcHoloGroup.scale.set(1, 0.02, 1);
      pcHoloGroup.visible = false;
      scene.add(pcHoloGroup);

      // ========================================
      // OBJETO 3: LAPTOP -> CERTIFICACIONES (y Fase 4 Despliegue)
      // ========================================
      const laptopGroup = new THREE.Group();
      laptopGroup.position.set(1.38, surfaceY, 0.18);
      laptopGroup.rotation.y = -0.38;

      const lapAlumMat = new THREE.MeshStandardMaterial({
        color: 0xdcdad2,
        roughness: 0.32,
        metalness: 0.65,
        emissive: 0xff4f17,
        emissiveIntensity: 0
      });

      const lapBase = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.032, 0.64), lapAlumMat);
      lapBase.position.set(0, 0.017, 0);
      lapBase.castShadow = true;
      lapBase.receiveShadow = true;
      laptopGroup.add(lapBase);

      const lapKbDeck = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.006, 0.28), matInk);
      lapKbDeck.position.set(0, 0.035, -0.06);
      laptopGroup.add(lapKbDeck);

      const lapTrackpad = new THREE.Mesh(
        new THREE.BoxGeometry(0.26, 0.004, 0.16),
        new THREE.MeshStandardMaterial({ color: 0xc9c6bc, roughness: 0.4, metalness: 0.5 })
      );
      lapTrackpad.position.set(0, 0.035, 0.19);
      laptopGroup.add(lapTrackpad);

      const lapLidPivot = new THREE.Group();
      lapLidPivot.position.set(0, 0.032, -0.31);
      lapLidPivot.rotation.x = -0.26;

      const lapLid = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.6, 0.022), lapAlumMat);
      lapLid.position.set(0, 0.3, 0);
      lapLid.castShadow = true;
      lapLidPivot.add(lapLid);

      const lapBezel = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.56, 0.004), matInk);
      lapBezel.position.set(0, 0.3, 0.012);
      lapLidPivot.add(lapBezel);

      laptopCanvas = document.createElement('canvas');
      laptopCanvas.width = 640;
      laptopCanvas.height = 400;
      laptopCtx = laptopCanvas.getContext('2d');
      drawLaptopScreen(laptopCtx, 640, 400, 'idle', 0);

      laptopTex = new THREE.CanvasTexture(laptopCanvas);
      laptopTex.encoding = THREE.sRGBEncoding;
      laptopTex.minFilter = THREE.LinearFilter;
      laptopTex.magFilter = THREE.LinearFilter;
      laptopTex.anisotropy = 4;

      const lapScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.82, 0.5),
        new THREE.MeshBasicMaterial({ map: laptopTex })
      );
      lapScreen.position.set(0, 0.305, 0.0155);
      lapLidPivot.add(lapScreen);

      laptopGroup.add(lapLidPivot);

      const lapHalo = createAccentHalo(0.66, 0.52);
      laptopGroup.add(lapHalo);

      addInteractiveGroup('laptop', laptopGroup, lapHalo, [lapAlumMat]);

      // ========================================
      // OBJETO 4: MÓDULO / ALTAVOZ -> J.A.R.V.I.S. (Foco Inicial + Alcance del Personaje)
      // ========================================
      const speakerGroup = new THREE.Group();
      speakerGroup.position.set(-0.8, surfaceY, 0.65);
      speakerGroup.rotation.y = 0.42;

      const spkBodyMat = new THREE.MeshStandardMaterial({
        color: 0x181817,
        roughness: 0.48,
        metalness: 0.3,
        emissive: 0xff4f17,
        emissiveIntensity: 0
      });
      const spkBody = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 0.28), spkBodyMat);
      spkBody.position.set(0, 0.17, 0);
      spkBody.castShadow = true;
      spkBody.receiveShadow = true;
      speakerGroup.add(spkBody);

      const spkGrille = new THREE.Mesh(
        new THREE.PlaneGeometry(0.26, 0.26),
        new THREE.MeshStandardMaterial({ map: createSpeakerGrilleTexture(THREE), roughness: 0.85, metalness: 0.1 })
      );
      spkGrille.position.set(0, 0.17, 0.141);
      speakerGroup.add(spkGrille);

      // Dial superior táctil (se hunde físicamente cuando el personaje lo presiona)
      speakerDialGroup = new THREE.Group();
      speakerDialGroup.position.set(0, 0.358, 0);
      speakerGroup.add(speakerDialGroup);

      const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.078, 0.036, 28), matAlum);
      dial.castShadow = true;
      speakerDialGroup.add(dial);

      const dialNotch = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.01, 0.048), matOrange);
      dialNotch.position.set(0, 0.021, 0.026);
      speakerDialGroup.add(dialNotch);

      speakerDialAnchor = new THREE.Object3D();
      speakerDialAnchor.position.set(0, 0.025, 0);
      speakerDialGroup.add(speakerDialAnchor);

      speakerRingMat = new THREE.MeshStandardMaterial({
        color: 0xff4f17,
        emissive: 0xff4f17,
        emissiveIntensity: 0.72,
        roughness: 0.28
      });
      const spkRing = new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.011, 12, 36), speakerRingMat);
      spkRing.rotation.x = Math.PI / 2;
      spkRing.position.set(0, 0.343, 0);
      speakerGroup.add(spkRing);

      const spkHalo = createAccentHalo(0.32, 0.3);
      speakerGroup.add(spkHalo);

      // Halo concéntrico sutil en naranja #FF4F17 para guiar el foco inicial
      speakerPulseRing = new THREE.Mesh(
        new THREE.RingGeometry(0.84, 1.0, 48),
        new THREE.MeshBasicMaterial({ color: 0xff4f17, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
      );
      speakerPulseRing.rotation.x = -Math.PI / 2;
      speakerPulseRing.position.y = 0.017;
      speakerPulseRing.scale.set(0.32, 0.3, 1);
      speakerGroup.add(speakerPulseRing);

      // Anillos de pulso visual de encendido en #FF4F17 al presionar el altavoz
      speakerIgnitionRing = new THREE.Mesh(
        new THREE.RingGeometry(0.105, 0.165, 48),
        new THREE.MeshBasicMaterial({ color: 0xff4f17, transparent: true, opacity: 0, side: THREE.DoubleSide })
      );
      speakerIgnitionRing.rotation.x = -Math.PI / 2;
      speakerIgnitionRing.position.y = 0.354;
      speakerGroup.add(speakerIgnitionRing);

      speakerIgnitionRing2 = new THREE.Mesh(
        new THREE.RingGeometry(0.09, 0.138, 48),
        new THREE.MeshBasicMaterial({ color: 0xff7b4d, transparent: true, opacity: 0, side: THREE.DoubleSide })
      );
      speakerIgnitionRing2.rotation.x = -Math.PI / 2;
      speakerIgnitionRing2.position.y = 0.356;
      speakerGroup.add(speakerIgnitionRing2);

      speakerIgnitionLight = new THREE.PointLight(0xff4f17, 0, 2.8);
      speakerIgnitionLight.position.set(0, 0.48, 0);
      speakerGroup.add(speakerIgnitionLight);

      speakerTopAnchor = new THREE.Object3D();
      speakerTopAnchor.position.set(0, 0.48, 0);
      speakerGroup.add(speakerTopAnchor);

      addInteractiveGroup('speaker', speakerGroup, spkHalo, [spkBodyMat]);

      // ========================================
      // PIZARRA MINIMALISTA DE FONDO (UTP + 12 FRAMEWORKS EN CanvasTexture HD)
      // ========================================
      whiteboardGroup = new THREE.Group();
      whiteboardGroup.position.set(0, 0, -2.1);

      const maxAniso =
        renderer.capabilities && typeof renderer.capabilities.getMaxAnisotropy === 'function'
          ? Math.min(8, renderer.capabilities.getMaxAnisotropy())
          : 4;

      whiteboardCanvas = document.createElement('canvas');
      whiteboardCanvas.width = 2048;
      whiteboardCanvas.height = 704;
      whiteboardCtx = whiteboardCanvas.getContext('2d');
      drawWhiteboardCanvas(whiteboardCtx, 2048, 704);

      whiteboardTex = new THREE.CanvasTexture(whiteboardCanvas);
      whiteboardTex.encoding = THREE.sRGBEncoding;
      whiteboardTex.minFilter = THREE.LinearMipmapLinearFilter;
      whiteboardTex.magFilter = THREE.LinearFilter;
      whiteboardTex.anisotropy = maxAniso;

      const wbFrameMat = new THREE.MeshStandardMaterial({
        color: 0x262e3e,
        roughness: 0.42,
        metalness: 0.42,
        transparent: true,
        opacity: 1
      });
      const wbSurfaceMat = new THREE.MeshBasicMaterial({
        map: whiteboardTex,
        transparent: true,
        opacity: 1
      });
      const wbBackMat = new THREE.MeshStandardMaterial({
        color: 0x141925,
        roughness: 0.85,
        metalness: 0.1,
        transparent: true,
        opacity: 1
      });
      const wbAccentMat = new THREE.MeshStandardMaterial({
        color: 0xff4f17,
        emissive: 0xff4f17,
        emissiveIntensity: 0.45,
        roughness: 0.35,
        metalness: 0.1,
        transparent: true,
        opacity: 1
      });
      whiteboardFadeMats.push(wbFrameMat, wbSurfaceMat, wbBackMat, wbAccentMat);

      // Soportes arquitectónicos de suelo en Negro Tinta
      [-2.18, 2.18].forEach((px) => {
        const upright = new THREE.Mesh(new THREE.BoxGeometry(0.05, 3.04, 0.05), wbFrameMat);
        upright.position.set(px, 1.52, 0);
        upright.castShadow = true;
        upright.receiveShadow = true;
        whiteboardGroup.add(upright);

        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.036, 0.64), wbFrameMat);
        foot.position.set(px, 0.018, 0.04);
        foot.castShadow = true;
        foot.receiveShadow = true;
        whiteboardGroup.add(foot);
      });

      // Marco de la pizarra (y: 1.46 .. 3.08 — libre bajo barra superior HUD y sobre monitor)
      const wbChassis = new THREE.Mesh(new THREE.BoxGeometry(4.64, 1.64, 0.052), wbFrameMat);
      wbChassis.position.set(0, 2.27, 0);
      wbChassis.castShadow = true;
      wbChassis.receiveShadow = true;
      whiteboardGroup.add(wbChassis);

      const wbFront = new THREE.Mesh(new THREE.PlaneGeometry(4.52, 1.54), wbSurfaceMat);
      wbFront.position.set(0, 2.27, 0.028);
      whiteboardGroup.add(wbFront);

      const wbBack = new THREE.Mesh(new THREE.PlaneGeometry(4.52, 1.54), wbBackMat);
      wbBack.rotation.y = Math.PI;
      wbBack.position.set(0, 2.27, -0.028);
      whiteboardGroup.add(wbBack);

      // Bandeja inferior sutil con dos marcadores minimalistas (Tinta y Naranja)
      const wbTray = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.024, 0.085), wbFrameMat);
      wbTray.position.set(0, 1.44, 0.068);
      whiteboardGroup.add(wbTray);

      const markerInk = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.16, 10), wbFrameMat);
      markerInk.rotation.z = Math.PI / 2;
      markerInk.position.set(-0.32, 1.462, 0.075);
      whiteboardGroup.add(markerInk);

      const markerOrange = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.16, 10), wbAccentMat);
      markerOrange.rotation.z = Math.PI / 2;
      markerOrange.position.set(-0.08, 1.462, 0.075);
      whiteboardGroup.add(markerOrange);

      scene.add(whiteboardGroup);

      // Redibujar la pizarra y laptop en cuanto las fuentes web terminen de cargar
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready
          .then(() => {
            if (whiteboardCtx && whiteboardTex) {
              drawWhiteboardCanvas(whiteboardCtx, 2048, 704);
              whiteboardTex.needsUpdate = true;
            }
            if (laptopCtx && laptopTex && !isTourRunning) {
              drawLaptopScreen(laptopCtx, 640, 400, 'idle', 0);
              laptopTex.needsUpdate = true;
            }
          })
          .catch(() => {});
      }

      // ========================================
      // SILLA ERGONÓMICA + PERSONAJE LOW-POLY ARTICULADO
      // ========================================
      const sharedMats = { ink: matInk, alum: matAlum, orange: matOrange };
      chairRig = buildDeskChair(THREE, sharedMats);
      scene.add(chairRig.root);

      charRig = buildMinimalCharacter(THREE, sharedMats);
      scene.add(charRig.root);

      resetCharacterAndChair();

      initialized = true;
    }

    /* ========================================
       ANIMACIÓN DEL PERSONAJE, SILLA Y IK DE BRAZO (J.A.R.V.I.S.)
       ======================================== */
    const CHAIR_X = -0.04;
    const CHAIR_Z_INIT = 1.38;
    const CHAIR_Z_SEATED = 1.24;
    const CHAIR_ROT_INIT = -0.52;

    const WALK_START_X = 1.44;
    const WALK_START_Z = 1.38;
    const WALK_END_X = 0.24;
    const WALK_END_Z = 1.32;
    const WALK_YAW = Math.atan2(WALK_END_X - WALK_START_X, WALK_END_Z - WALK_START_Z);
    const SEATED_YAW = -Math.PI; // Mira hacia -Z (monitor)

    const WALK_DURATION = 1.35;
    const SIT_DURATION = 0.85;
    const PRESS_DURATION = 1.02;

    function resetCharacterAndChair() {
      charState = 'walking';
      charStateElapsed = 0;
      isActivatingJarvis = false;
      activationQueued = false;
      activationPressFired = false;
      speakerDialPressDepth = 0;
      speakerIgnitionPulse = 0;

      if (chairRig) {
        chairRig.root.position.set(CHAIR_X, 0, CHAIR_Z_INIT);
        chairRig.upperPivot.rotation.set(0, CHAIR_ROT_INIT, 0);
      }
      if (charRig) {
        charRig.root.position.set(WALK_START_X, 0, WALK_START_Z);
        charRig.root.rotation.set(0, WALK_YAW, 0);
        charRig.pelvisPivot.position.set(0, 0.77, 0);
        charRig.pelvisPivot.rotation.set(0, 0, 0);
        charRig.torsoPivot.rotation.set(0, 0, 0);
        charRig.neckPivot.rotation.set(0, 0, 0);
        charRig.leftHipPivot.rotation.set(0, 0, 0);
        charRig.rightHipPivot.rotation.set(0, 0, 0);
        charRig.leftKneePivot.rotation.set(0, 0, 0);
        charRig.rightKneePivot.rotation.set(0, 0, 0);
        charRig.leftShoulderPivot.rotation.set(0, 0, 0);
        charRig.leftElbowPivot.rotation.set(0, 0, 0);
        charRig.rightShoulderPivot.rotation.set(0, 0, 0);
        charRig.rightElbowPivot.rotation.set(0, 0, 0);
      }
    }

    function solveLeftArmIKToWorld(targetWorld, blendWeight) {
      if (!charRig || !THREE || blendWeight <= 0.001) return;

      charRig.root.updateMatrixWorld(true);

      const shoulderLocal = charRig.leftShoulderPivot.position.clone();
      const targetLocal = charRig.torsoPivot.worldToLocal(targetWorld.clone());
      const vec = targetLocal.clone().sub(shoulderLocal);

      const L1 = charRig.upperArmLen;
      const L2 = charRig.forearmLen;
      const dist = Math.max(0.08, Math.min(L1 + L2 - 0.012, vec.length()));
      const dir = vec.clone().normalize();

      const cosA = Math.max(-1, Math.min(1, (L1 * L1 + dist * dist - L2 * L2) / (2 * L1 * dist)));
      const angleA = Math.acos(cosA);

      // Vector polo natural: el codo izquierdo apunta hacia fuera (+X), abajo (-Y) y ligeramente atrás (-Z)
      const pole = new THREE.Vector3(0.55, -0.78, -0.32).normalize();
      const outward = pole.clone().addScaledVector(dir, -pole.dot(dir));
      if (outward.lengthSq() < 1e-5) outward.set(1, 0, 0);
      else outward.normalize();

      const uDir = dir
        .clone()
        .multiplyScalar(Math.cos(angleA))
        .addScaledVector(outward, Math.sin(angleA))
        .normalize();

      const elbowPosLocal = shoulderLocal.clone().addScaledVector(uDir, L1);
      const fDir = targetLocal.clone().sub(elbowPosLocal).normalize();

      const downAxis = new THREE.Vector3(0, -1, 0);
      const qShoulderTarget = new THREE.Quaternion().setFromUnitVectors(downAxis, uDir);
      const fDirInUpper = fDir.clone().applyQuaternion(qShoulderTarget.clone().invert()).normalize();
      const qElbowTarget = new THREE.Quaternion().setFromUnitVectors(downAxis, fDirInUpper);

      const qShoulderIdle = charRig.leftShoulderPivot.quaternion.clone();
      const qElbowIdle = charRig.leftElbowPivot.quaternion.clone();

      charRig.leftShoulderPivot.quaternion.copy(qShoulderIdle).slerp(qShoulderTarget, blendWeight);
      charRig.leftElbowPivot.quaternion.copy(qElbowIdle).slerp(qElbowTarget, blendWeight);
    }

    function beginJarvisActivation() {
      if (isActivatingJarvis || isTourRunning) return;
      isActivatingJarvis = true;
      activationPressFired = false;
      setHoverState(null);

      if (charState === 'seated_idle') {
        charState = 'pressing_jarvis';
        charStateElapsed = 0;
        activationQueued = false;
      } else {
        // Si el usuario hace clic mientras el personaje aún está caminando/sentándose, acelera el asiento y luego presiona
        activationQueued = true;
      }
    }

    function updateCharacterAndChair(dt, nowMs) {
      if (!charRig || !chairRig) return;

      // Acelerar sutilmente si el usuario pidió activar J.A.R.V.I.S. antes de terminar de sentarse
      const stepDt = activationQueued && (charState === 'walking' || charState === 'sitting') ? dt * 3.0 : dt;
      charStateElapsed += stepDt;

      // Pose base sentada relajada sobre escritorio
      const seatedLeftShoulderEuler = new THREE.Euler(-0.62, 0.08, -0.06);
      const seatedLeftElbowEuler = new THREE.Euler(-0.96, 0, 0);
      const seatedRightShoulderEuler = new THREE.Euler(-0.66, -0.14, 0.08);
      const seatedRightElbowEuler = new THREE.Euler(-0.94, 0, 0);

      if (charState === 'walking') {
        const t = Math.min(1, charStateElapsed / WALK_DURATION);
        const eased = easeInOutSine(t);

        const cx = WALK_START_X + (WALK_END_X - WALK_START_X) * eased;
        const cz = WALK_START_Z + (WALK_END_Z - WALK_START_Z) * eased;
        const strideCycles = t * Math.PI * 5;
        const swing = Math.sin(strideCycles) * (1 - t * 0.18);
        const bob = Math.abs(Math.sin(strideCycles)) * 0.032;

        charRig.root.position.set(cx, 0, cz);
        charRig.root.rotation.set(0, WALK_YAW, 0);
        charRig.pelvisPivot.position.set(0, 0.77 + bob, 0);
        charRig.pelvisPivot.rotation.set(0, swing * 0.07, 0);
        charRig.torsoPivot.rotation.set(0.05, -swing * 0.08, 0);
        charRig.neckPivot.rotation.set(0.04, 0.28 * eased, 0);

        charRig.leftHipPivot.rotation.set(-swing * 0.48, 0, 0);
        charRig.rightHipPivot.rotation.set(swing * 0.48, 0, 0);
        charRig.leftKneePivot.rotation.set(Math.max(0, swing) * 0.52 + 0.06, 0, 0);
        charRig.rightKneePivot.rotation.set(Math.max(0, -swing) * 0.52 + 0.06, 0, 0);

        charRig.leftShoulderPivot.rotation.set(swing * 0.36, 0, 0.05);
        charRig.rightShoulderPivot.rotation.set(-swing * 0.36, 0, -0.05);
        charRig.leftElbowPivot.rotation.set(-0.26 - Math.max(0, -swing) * 0.25, 0, 0);
        charRig.rightElbowPivot.rotation.set(-0.26 - Math.max(0, swing) * 0.25, 0, 0);

        chairRig.root.position.set(CHAIR_X, 0, CHAIR_Z_INIT);
        chairRig.upperPivot.rotation.y = CHAIR_ROT_INIT;

        if (t >= 1) {
          charState = 'sitting';
          charStateElapsed = 0;
        }
        return;
      }

      if (charState === 'sitting') {
        const t = Math.min(1, charStateElapsed / SIT_DURATION);
        const eased = easeInOutSine(t);
        const tuckEased = easeInOutSine(Math.max(0, (t - 0.35) / 0.65));

        const x = WALK_END_X + (CHAIR_X - WALK_END_X) * eased;
        const z = WALK_END_Z + (CHAIR_Z_SEATED - 0.05 - WALK_END_Z) * eased;
        const yaw = WALK_YAW + (SEATED_YAW - WALK_YAW) * eased;

        charRig.root.position.set(x, 0, z);
        charRig.root.rotation.set(0, yaw, 0);
        charRig.pelvisPivot.position.set(0, 0.77 + (0.485 - 0.77) * eased, 0);
        charRig.pelvisPivot.rotation.set(0, 0, 0);
        charRig.torsoPivot.rotation.set(0.08 * (1 - eased) + 0.05 * eased, 0, 0);
        charRig.neckPivot.rotation.set(-0.04 * eased, 0, 0);

        // Flexión fluida de piernas al sentarse
        charRig.leftHipPivot.rotation.set(-1.5 * eased, 0.04 * eased, 0);
        charRig.rightHipPivot.rotation.set(-1.5 * eased, -0.04 * eased, 0);
        charRig.leftKneePivot.rotation.set(1.48 * eased, 0, 0);
        charRig.rightKneePivot.rotation.set(1.48 * eased, 0, 0);

        // Brazos acomodándose hacia el teclado y mouse
        charRig.leftShoulderPivot.rotation.set(
          seatedLeftShoulderEuler.x * eased,
          seatedLeftShoulderEuler.y * eased,
          seatedLeftShoulderEuler.z * eased
        );
        charRig.leftElbowPivot.rotation.set(seatedLeftElbowEuler.x * eased, 0, 0);
        charRig.rightShoulderPivot.rotation.set(
          seatedRightShoulderEuler.x * eased,
          seatedRightShoulderEuler.y * eased,
          seatedRightShoulderEuler.z * eased
        );
        charRig.rightElbowPivot.rotation.set(seatedRightElbowEuler.x * eased, 0, 0);

        // La silla gira suavemente al frente y se acerca al escritorio
        chairRig.root.position.set(CHAIR_X, 0, CHAIR_Z_INIT + (CHAIR_Z_SEATED - CHAIR_Z_INIT) * tuckEased);
        chairRig.upperPivot.rotation.y = CHAIR_ROT_INIT * (1 - tuckEased);

        if (t >= 1) {
          if (activationQueued) {
            activationQueued = false;
            charState = 'pressing_jarvis';
            charStateElapsed = 0;
          } else {
            charState = 'seated_idle';
            charStateElapsed = 0;
          }
        }
        return;
      }

      // Base común sentado en silla (seated_idle y pressing_jarvis)
      chairRig.root.position.set(CHAIR_X, 0, CHAIR_Z_SEATED);
      chairRig.upperPivot.rotation.y = 0;
      charRig.root.position.set(CHAIR_X, 0, CHAIR_Z_SEATED - 0.05);
      charRig.root.rotation.set(0, SEATED_YAW, 0);
      charRig.pelvisPivot.rotation.set(0, 0, 0);
      charRig.leftHipPivot.rotation.set(-1.5, 0.04, 0);
      charRig.rightHipPivot.rotation.set(-1.5, -0.04, 0);
      charRig.leftKneePivot.rotation.set(1.48, 0, 0);
      charRig.rightKneePivot.rotation.set(1.48, 0, 0);

      const breathe = Math.sin(nowMs * 0.0022) * 0.006;
      charRig.pelvisPivot.position.set(0, 0.485 + breathe * 0.4, 0);

      if (charState === 'pressing_jarvis') {
        const t = Math.min(1, charStateElapsed / PRESS_DURATION);

        // Curva: 0..0.40 extender brazo -> 0.40..0.60 presionar dial -> 0.60..1.0 volver a reposo
        let reachBlend = 0;
        let pressPush = 0;
        if (t < 0.4) {
          reachBlend = easeInOutSine(t / 0.4);
        } else if (t < 0.6) {
          reachBlend = 1;
          const pT = (t - 0.4) / 0.2;
          pressPush = Math.sin(pT * Math.PI); // Pulsa hacia abajo en el pico
          if (!activationPressFired && pT >= 0.35) {
            activationPressFired = true;
            speakerIgnitionPulse = 1.0; // Dispara pulso visual #FF4F17 en el altavoz
          }
        } else {
          reachBlend = 1 - easeInOutSine((t - 0.6) / 0.4);
        }

        speakerDialPressDepth = pressPush * 0.018;

        // Inclinación y giro natural del torso y cabeza hacia el altavoz izquierdo
        charRig.torsoPivot.rotation.set(0.05 + 0.26 * reachBlend, 0.34 * reachBlend, -0.06 * reachBlend);
        charRig.neckPivot.rotation.set(0.06 * reachBlend, 0.22 * reachBlend, 0);

        // Restablecer pose base de brazos antes de aplicar IK al brazo izquierdo
        charRig.leftShoulderPivot.rotation.copy(seatedLeftShoulderEuler);
        charRig.leftElbowPivot.rotation.copy(seatedLeftElbowEuler);
        charRig.rightShoulderPivot.rotation.copy(seatedRightShoulderEuler);
        charRig.rightElbowPivot.rotation.copy(seatedRightElbowEuler);

        if (speakerDialAnchor) {
          const dialWorld = new THREE.Vector3();
          speakerDialAnchor.getWorldPosition(dialWorld);
          dialWorld.y += 0.035 - pressPush * 0.028;
          solveLeftArmIKToWorld(dialWorld, reachBlend);
        }

        if (t >= 1) {
          speakerDialPressDepth = 0;
          charState = 'seated_idle';
          charStateElapsed = 0;
          isActivatingJarvis = false;
          // Acto seguido arranca la narración de las 4 fases sincronizadas
          if (isVisible && window.JarvisEngine && !window.JarvisEngine.isActive()) {
            window.JarvisEngine.start('studio3d');
          }
        }
        return;
      }

      // Estado seated_idle (respiración sutil + mirada contextual durante el recorrido guiado)
      speakerDialPressDepth = 0;
      const microType = Math.sin(nowMs * 0.005) * 0.025;
      charRig.torsoPivot.rotation.set(0.05 + breathe * 1.4, 0, 0);

      let headYawTarget = Math.sin(nowMs * 0.0009) * 0.08;
      let headPitchTarget = -0.05;
      if (isTourRunning && tourPhase === 1) {
        headYawTarget = Math.sin(nowMs * 0.0014) * 0.16;
        headPitchTarget = -0.04;
      } else if (isTourRunning && tourPhase === 2) {
        headYawTarget = 0;
        headPitchTarget = -0.08; // Mira al monitor principal
      } else if (isTourRunning && tourPhase === 3) {
        headYawTarget = 0.48; // Mira a la unidad PC-3000 a su izquierda
        headPitchTarget = 0.05;
      } else if (isTourRunning && tourPhase === 4) {
        headYawTarget = -0.52; // Mira a la laptop a su derecha
        headPitchTarget = 0.04;
      }

      charRig.neckPivot.rotation.y += (headYawTarget - charRig.neckPivot.rotation.y) * Math.min(1, dt * 4.5);
      charRig.neckPivot.rotation.x += (headPitchTarget - charRig.neckPivot.rotation.x) * Math.min(1, dt * 4.5);

      charRig.leftShoulderPivot.rotation.set(
        seatedLeftShoulderEuler.x + microType * 0.5,
        seatedLeftShoulderEuler.y,
        seatedLeftShoulderEuler.z
      );
      charRig.leftElbowPivot.rotation.set(seatedLeftElbowEuler.x - microType, 0, 0);
      charRig.rightShoulderPivot.rotation.set(
        seatedRightShoulderEuler.x - microType * 0.5,
        seatedRightShoulderEuler.y,
        seatedRightShoulderEuler.z
      );
      charRig.rightElbowPivot.rotation.set(seatedRightElbowEuler.x + microType, 0, 0);
    }

    /* ========================================
       TOOLTIP Y RAYCASTER
       ======================================== */
    function updateSpeakerLabels() {
      const actionLabel = hasCompletedTour ? 'Repetir J.A.R.V.I.S.' : 'Activar J.A.R.V.I.S.';
      if (jarvisCalloutMain) {
        jarvisCalloutMain.textContent = actionLabel;
      }
      if (jarvisCallout) {
        jarvisCallout.setAttribute('aria-label', `${actionLabel} (Recorrido guiado)`);
      }
    }

    function setHoverState(newId) {
      if (hoveredId === newId) return;
      hoveredId = newId;

      if (renderer && renderer.domElement) {
        renderer.domElement.style.cursor = newId ? 'pointer' : 'default';
      }

      dockButtons.forEach((btn) => {
        btn.classList.toggle('is-hovered', btn.dataset.studioObject === newId);
      });

      const calloutActive = Boolean(
        jarvisCallout && !isTourRunning && !isActivatingJarvis && !zoomAnim && isVisible
      );
      if (jarvisCallout) {
        jarvisCallout.classList.toggle('is-hovered', newId === 'speaker');
      }

      if (!tooltip) return;
      if (newId === 'speaker' && calloutActive) {
        tooltip.classList.remove('is-visible');
        tooltip.setAttribute('aria-hidden', 'true');
        return;
      }

      if (newId && INTERACTIVE_META[newId]) {
        const meta = INTERACTIVE_META[newId];
        const isSpeaker = newId === 'speaker';
        const label = isSpeaker
          ? isTourRunning
            ? 'Detener J.A.R.V.I.S.'
            : hasCompletedTour
            ? 'Repetir J.A.R.V.I.S.'
            : meta.label
          : meta.label;
        if (tooltipLabel) tooltipLabel.textContent = label;
        if (tooltipHint) tooltipHint.textContent = isSpeaker && isTourRunning ? 'Clic' : meta.hint;
        tooltip.classList.add('is-visible');
        tooltip.setAttribute('aria-hidden', 'false');
      } else {
        tooltip.classList.remove('is-visible');
        tooltip.setAttribute('aria-hidden', 'true');
      }
    }

    function updateTooltipPosition(x, y) {
      if (!tooltip || !hoveredId) return;
      const clampedX = Math.max(12, Math.min(window.innerWidth - 270, x + 16));
      const clampedY = Math.max(76, Math.min(window.innerHeight - 90, y - 44));
      tooltip.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0)`;
    }

    function performRaycast() {
      if (!raycaster || !camera || zoomAnim) return;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length > 0) {
        setHoverState(hits[0].object.userData.interactiveId || null);
      } else {
        setHoverState(null);
      }
    }

    function triggerInteractiveObject(id) {
      const meta = INTERACTIVE_META[id];
      if (!meta || zoomAnim) return;

      if (meta.action === 'jarvis') {
        if (!window.JarvisEngine) return;
        if (window.JarvisEngine.isActive()) {
          isActivatingJarvis = false;
          activationQueued = false;
          window.JarvisEngine.stop();
        } else if (!isActivatingJarvis) {
          // Desbloquear reproducción de audio dentro del gesto de clic del usuario
          if (typeof window.JarvisEngine.primeAudio === 'function') {
            window.JarvisEngine.primeAudio();
          }
          beginJarvisActivation();
        }
        return;
      }

      isActivatingJarvis = false;
      activationQueued = false;

      if (window.JarvisEngine && window.JarvisEngine.isActive()) {
        window.JarvisEngine.stop();
      }

      setHoverState(null);

      if (camera && !prefersReducedMotion && meta.zoomCam && meta.zoomLook) {
        zoomAnim = {
          startMs: performance.now(),
          durationMs: 680,
          fromPos: camera.position.clone(),
          toPos: new THREE.Vector3(meta.zoomCam[0], meta.zoomCam[1], meta.zoomCam[2]),
          fromLook: currentCamLook.clone(),
          toLook: new THREE.Vector3(meta.zoomLook[0], meta.zoomLook[1], meta.zoomLook[2]),
          targetView: meta.targetView
        };
      } else {
        enterPortfolio(meta.targetView);
      }
    }

    /* ========================================
       ACTUALIZACIÓN DE PANTALLAS DINÁMICAS (CanvasTexture)
       ======================================== */
    function syncDynamicScreens(dt, timing) {
      const mode = isTourRunning ? `phase${tourPhase}` : 'idle';

      // 1. Monitor Principal
      if (monitorScreenMat && monitorCanvasTex) {
        if (mode === 'idle' && monitorUsingVideo && monitorScreenMat.userData.videoTex) {
          if (monitorScreenMat.map !== monitorScreenMat.userData.videoTex) {
            monitorScreenMat.map = monitorScreenMat.userData.videoTex;
            monitorScreenMat.needsUpdate = true;
            monitorRunwayVideo?.play().catch(() => {});
          }
        } else {
          if (monitorScreenMat.map !== monitorCanvasTex) {
            monitorScreenMat.map = monitorCanvasTex;
            monitorScreenMat.needsUpdate = true;
            try {
              monitorRunwayVideo?.pause();
            } catch (_) {}
          }

          if (mode === 'phase1') {
            drawMonitorPhase1Boot(monitorCtx, 640, 360, monitorLiquid, dt, timing.elapsedSec);
            monitorCanvasTex.needsUpdate = true;
          } else if (mode === 'phase2') {
            drawMonitorPhase2Profile(monitorCtx, 640, 360, timing.elapsedSec);
            monitorCanvasTex.needsUpdate = true;
          } else if (monitorLiquid) {
            monitorLiquid.renderFrame(dt);
            monitorCanvasTex.needsUpdate = true;
          }
        }
        monitorLastMode = mode;
      }

      // 2. Panel Holográfico de la Unidad PC-3000 (Fase 3)
      if (pcHoloGroup && pcHoloMat && pcHoloCtx && pcHoloTex) {
        const showHolo = isTourRunning && tourPhase === 3;
        if (showHolo) {
          pcHoloGroup.visible = true;
          drawPc3000HoloPanel(pcHoloCtx, 640, 400, timing.elapsedSec);
          pcHoloTex.needsUpdate = true;
          pcHoloGroup.scale.y += (1.0 - pcHoloGroup.scale.y) * Math.min(1, dt * 8);
          pcHoloMat.opacity += (0.98 - pcHoloMat.opacity) * Math.min(1, dt * 8);
        } else if (pcHoloGroup.visible) {
          pcHoloGroup.scale.y += (0.02 - pcHoloGroup.scale.y) * Math.min(1, dt * 10);
          pcHoloMat.opacity += (0 - pcHoloMat.opacity) * Math.min(1, dt * 10);
          if (pcHoloMat.opacity < 0.03) {
            pcHoloGroup.visible = false;
            pcHoloMat.opacity = 0;
          }
        }
      }

      // 3. Pantalla de la Laptop
      if (laptopCtx && laptopTex) {
        const lapMode = mode === 'phase1' ? 'phase1' : mode === 'phase4' ? 'phase4' : 'idle';
        if (lapMode === 'phase1' || lapMode === 'phase4' || laptopLastMode !== lapMode) {
          drawLaptopScreen(laptopCtx, 640, 400, lapMode, timing.elapsedSec);
          laptopTex.needsUpdate = true;
          laptopLastMode = lapMode;
        }
      }
    }

    /* ========================================
       COREOGRAFÍA DE CÁMARA (4 FASES FLUIDAS CON LERP)
       ======================================== */
    function updateCameraChoreography(dt, nowMs, timing) {
      if (zoomAnim) {
        const t = Math.min((nowMs - zoomAnim.startMs) / zoomAnim.durationMs, 1);
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

        camera.position.lerpVectors(zoomAnim.fromPos, zoomAnim.toPos, eased);
        currentCamLook.lerpVectors(zoomAnim.fromLook, zoomAnim.toLook, eased);
        camera.lookAt(currentCamLook);

        if (t >= 1) {
          const destView = zoomAnim.targetView;
          zoomAnim = null;
          enterPortfolio(destView);
          return true;
        }
        return false;
      }

      let lerpSpeed = 4.2;

      if (isActivatingJarvis) {
        // Encuadre sereno mientras el personaje extiende el brazo y presiona el altavoz J.A.R.V.I.S.
        desiredCamPos.set(-0.18, 2.34, 5.48);
        desiredCamLook.set(-0.16, 1.24, -0.1);
        lerpSpeed = 4.0;
        if (guidedCursorMesh) guidedCursorMesh.visible = false;
      } else if (isTourRunning && tourPhase === 1) {
        // FASE 1: Estrictamente UN ÚNICO giro orbital suave de 360° (monotónico 0 -> 2π)
        phase1MaxOrbitProgress = Math.max(phase1MaxOrbitProgress, Math.min(1, timing.progress));
        const angle = easeInOutSine(phase1MaxOrbitProgress) * Math.PI * 2;
        const radiusX = 5.55;
        const radiusZ = 5.85;
        desiredCamPos.set(
          Math.sin(angle) * radiusX,
          2.38 + (1 - Math.cos(angle)) * 0.42,
          -0.15 + Math.cos(angle) * radiusZ
        );
        desiredCamLook.set(0.0, 1.26, -0.15);
        lerpSpeed = 4.6;
        if (guidedCursorMesh) guidedCursorMesh.visible = false;
      } else if (isTourRunning && tourPhase === 2) {
        // FASE 2: Zoom limpio al Monitor Principal por encima de la cabeza del personaje sentado
        desiredCamPos.set(0.08, 1.74, 1.54);
        desiredCamLook.set(0.0, 1.54, -0.52);
        lerpSpeed = 3.2;
        if (guidedCursorMesh) guidedCursorMesh.visible = false;
      } else if (isTourRunning && tourPhase === 3) {
        // FASE 3: Retorno breve al plano general + desplazamiento guiado hacia PC-3000 & Panel Stack
        if (timing.elapsedSec < 1.35) {
          desiredCamPos.set(-0.64, 2.24, 3.65);
          desiredCamLook.set(-0.78, 1.18, -0.1);
          lerpSpeed = 3.4;
        } else {
          desiredCamPos.set(-0.82, 1.58, 1.72);
          desiredCamLook.set(-1.42, 1.26, -0.14);
          lerpSpeed = 3.0;
        }
        // Cursor guiado desplazándose desde el monitor hacia la unidad PC-3000
        if (guidedCursorMesh) {
          const cT = easeInOutSine(Math.min(1, timing.elapsedSec / 2.0));
          guidedCursorMesh.visible = cT < 0.98;
          guidedCursorMesh.position.set(
            0.0 + (-1.42 - 0.0) * cT,
            0.835,
            -0.24 + (-0.06 - -0.24) * cT
          );
        }
      } else if (isTourRunning && tourPhase === 4) {
        // FASE 4: Giro y zoom suave hacia la Laptop (Certificaciones y Cierre)
        desiredCamPos.set(0.86, 1.44, 1.58);
        desiredCamLook.set(1.38, 1.12, 0.02);
        lerpSpeed = 3.0;
        if (guidedCursorMesh) guidedCursorMesh.visible = false;
      } else {
        // Estado libre: Plano general con parallax sutil del puntero (muestra personaje, escritorio y pizarra)
        desiredCamPos.set(
          baseCamPos.x + parallaxX * 0.52,
          baseCamPos.y + parallaxY * 0.22,
          baseCamPos.z
        );
        desiredCamLook.set(baseCamLook.x, baseCamLook.y, baseCamLook.z);
        lerpSpeed = 3.6;
        if (guidedCursorMesh) guidedCursorMesh.visible = false;
      }

      const alpha = Math.min(1, dt * lerpSpeed);
      camera.position.lerp(desiredCamPos, alpha);
      currentCamLook.lerp(desiredCamLook, alpha);
      camera.lookAt(currentCamLook);
      return false;
    }

    /* ========================================
       BUCLE DE RENDER 60FPS (PAUSA ESTRICTA AL SALIR)
       ======================================== */
    function animate(nowMs) {
      if (!isRendering) return;

      const dt = clockLastMs ? Math.min((nowMs - clockLastMs) / 1000, 0.12) : 0.016;
      clockLastMs = nowMs;
      frameCount += 1;

      const timing = window.JarvisEngine
        ? window.JarvisEngine.getPhaseTiming()
        : { phaseIndex: 0, elapsedSec: 0, durationSec: 10, progress: 0 };

      // 0. Personaje low-poly articulado y silla giratoria
      updateCharacterAndChair(dt, nowMs);

      // 1. Plato giratorio forense PC-3000
      if (hddPlatterMesh) {
        const spinSpeed = hoveredId === 'pc3000' || (isTourRunning && tourPhase === 3) ? 4.8 : 1.15;
        hddPlatterMesh.rotation.y += dt * spinSpeed;
      }

      // 2. Pulso LED, depresión física del dial y pulso de encendido #FF4F17 del altavoz
      if (speakerIgnitionPulse > 0) {
        speakerIgnitionPulse = Math.max(0, speakerIgnitionPulse - dt * 1.15);
      }

      if (speakerDialGroup) {
        const targetDialY = 0.358 - speakerDialPressDepth;
        speakerDialGroup.position.y += (targetDialY - speakerDialGroup.position.y) * Math.min(1, dt * 18);
      }

      if (speakerRingMat) {
        const ignitionBoost = speakerIgnitionPulse * 2.8;
        const pulseBase = isTourRunning
          ? 1.1 + Math.sin(nowMs * 0.012) * 0.55
          : hoveredId === 'speaker'
          ? 1.38
          : 0.72 + Math.sin(nowMs * 0.0042) * 0.35;
        speakerRingMat.emissiveIntensity = pulseBase + ignitionBoost;
      }

      if (speakerIgnitionRing && speakerIgnitionRing2) {
        if (speakerIgnitionPulse > 0.01) {
          const p = 1 - speakerIgnitionPulse;
          const s1 = 1 + p * 3.1;
          speakerIgnitionRing.visible = true;
          speakerIgnitionRing.scale.set(s1, s1, 1);
          speakerIgnitionRing.material.opacity = speakerIgnitionPulse * 0.95;

          const p2 = Math.max(0, p - 0.14) / 0.86;
          const s2 = 1 + p2 * 2.5;
          speakerIgnitionRing2.visible = p > 0.14;
          speakerIgnitionRing2.scale.set(s2, s2, 1);
          speakerIgnitionRing2.material.opacity = Math.max(0, (1 - p2) * 0.72);
        } else {
          speakerIgnitionRing.visible = false;
          speakerIgnitionRing2.visible = false;
        }
      }

      if (speakerIgnitionLight) {
        const targetLight = 0.55 + speakerIgnitionPulse * 3.6 + (isTourRunning ? 0.55 : 0);
        speakerIgnitionLight.intensity += (targetLight - speakerIgnitionLight.intensity) * Math.min(1, dt * 14);
      }

      if (speakerPulseRing) {
        const cycle = (nowMs * (isTourRunning ? 0.0012 : 0.00072)) % 1;
        const spread = 1 + cycle * 0.68;
        speakerPulseRing.scale.set(0.32 * spread, 0.3 * spread, 1);
        speakerPulseRing.material.opacity = (1 - cycle) * (hoveredId === 'speaker' ? 0.92 : 0.72);
      }

      // 2.5 Cutaway arquitectónico suave de la pizarra y pared trasera al orbitar detrás de z = -2.10
      if (whiteboardGroup && whiteboardFadeMats.length) {
        const wbTarget = THREE.MathUtils.clamp((camera.position.z - -2.05) / 0.85, 0, 1);
        whiteboardOpacity += (wbTarget - whiteboardOpacity) * Math.min(1, dt * 8);
        const showWb = whiteboardOpacity > 0.04;
        whiteboardGroup.visible = showWb;
        if (roomBackGroup) roomBackGroup.visible = showWb;
        if (showWb) {
          whiteboardFadeMats.forEach((m) => {
            m.opacity = whiteboardOpacity;
            m.depthWrite = whiteboardOpacity > 0.65;
          });
        }
      }

      // 3. Pantallas dinámicas en CanvasTexture (~30fps para ahorro de CPU)
      screenTexTick += dt;
      if (screenTexTick >= 0.032) {
        syncDynamicScreens(screenTexTick, timing);
        screenTexTick = 0;
      }

      // 4. Elevación suave y resaltado #FF4F17 por hover o fase activa del recorrido guiado
      const phaseFocusMap = { 1: 'speaker', 2: 'monitor', 3: 'pc3000', 4: 'laptop' };
      const guidedFocusId = isTourRunning ? phaseFocusMap[tourPhase] : null;

      Object.keys(interactiveGroups).forEach((key) => {
        const grp = interactiveGroups[key];
        const isHovered = hoveredId === key;
        const isGuided = guidedFocusId === key;
        const isSpeakerIdleSpotlight = key === 'speaker' && !isTourRunning && !isActivatingJarvis && !zoomAnim;

        // Evitar elevar el altavoz mientras el personaje lo está presionando
        const shouldLift = isHovered || (isGuided && key !== 'monitor');
        const desiredY =
          grp.userData.baseY + (shouldLift && !(key === 'speaker' && isActivatingJarvis) ? 0.08 : 0);
        grp.position.y += (desiredY - grp.position.y) * Math.min(1, dt * 10);

        if (grp.userData.ringMesh) {
          const mat = grp.userData.ringMesh.material;
          const desiredOp = isHovered || isGuided || (key === 'speaker' && isActivatingJarvis) ? 0.9 : isSpeakerIdleSpotlight ? 0.52 : 0;
          mat.opacity += (desiredOp - mat.opacity) * Math.min(1, dt * 10);
        }

        grp.userData.emissiveMats.forEach((m) => {
          const desiredEm = isHovered || isGuided || (key === 'speaker' && speakerIgnitionPulse > 0.1) ? 0.085 : 0;
          m.emissiveIntensity += (desiredEm - m.emissiveIntensity) * Math.min(1, dt * 10);
        });
      });

      // 5. Coreografía de cámara (si completó zoom hacia vista, sale del loop)
      const exited = updateCameraChoreography(dt, nowMs, timing);
      if (exited) return;

      renderer.render(scene, camera);

      // 6. Proyectar etiqueta flotante fija apuntando al Altavoz J.A.R.V.I.S.
      if (jarvisCallout && speakerTopAnchor) {
        const shouldShowCallout = isVisible && !isTourRunning && !isActivatingJarvis && !zoomAnim;
        jarvisCallout.classList.toggle('is-hidden', !shouldShowCallout);
        if (shouldShowCallout) {
          const worldPt = new THREE.Vector3();
          speakerTopAnchor.getWorldPosition(worldPt);
          const proj = worldPt.project(camera);
          const rect = renderer.domElement.getBoundingClientRect();
          const sx = rect.left + ((proj.x + 1) / 2) * rect.width;
          const sy = rect.top + ((-proj.y + 1) / 2) * rect.height;

          const cw = jarvisCallout.offsetWidth || 280;
          const ch = jarvisCallout.offsetHeight || 40;
          const clampedX = Math.max(16, Math.min(window.innerWidth - cw - 16, sx - cw / 2));
          const clampedY = Math.max(84, Math.min(window.innerHeight - ch - 96, sy - ch - 26));
          const stemOffset = Math.max(20, Math.min(cw - 20, sx - clampedX));
          jarvisCallout.style.setProperty('--stem-x', `${Math.round(stemOffset)}px`);
          jarvisCallout.style.transform = `translate3d(${Math.round(clampedX)}px, ${Math.round(clampedY)}px, 0)`;
          jarvisCallout.classList.add('is-ready');
        }
      }

      rafId = window.requestAnimationFrame(animate);
    }

    function startRenderLoop() {
      if (isRendering || !initialized) return;
      isRendering = true;
      clockLastMs = performance.now();
      if (monitorUsingVideo && monitorRunwayVideo && !isTourRunning) {
        monitorRunwayVideo.play().catch(() => {});
      }
      rafId = window.requestAnimationFrame(animate);
    }

    function pauseRenderLoop() {
      isRendering = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (monitorUsingVideo && monitorRunwayVideo) {
        try {
          monitorRunwayVideo.pause();
        } catch (_) {}
      }
    }

    /* ========================================
       ABRIR / CERRAR ESCENA 3D
       ======================================== */
    function enterPortfolio(targetView) {
      // Garantizar detención inmediata de cualquier audio 3D y pausa estricta del loop Three.js
      if (window.JarvisEngine && window.JarvisEngine.isActive() && window.JarvisEngine.getSource() === 'studio3d') {
        window.JarvisEngine.stop();
      }

      if (!isVisible && document.documentElement.classList.contains('studio3d-dismissed')) {
        pauseRenderLoop();
        return;
      }

      markSeen();
      isVisible = false;
      isTourRunning = false;
      isActivatingJarvis = false;
      activationQueued = false;
      tourPhase = 0;
      phase1MaxOrbitProgress = 0;
      zoomAnim = null;
      setHoverState(null);
      pauseRenderLoop();

      const destView = targetView || null;
      if (destView && window.PortfolioRouter && typeof window.PortfolioRouter.activateView === 'function') {
        window.PortfolioRouter.activateView(destView, { scrollToTop: true, updateHash: true });
      }

      overlay.classList.add('is-exiting');
      document.body.style.overflow = '';

      const finishHide = () => {
        overlay.hidden = true;
        overlay.classList.remove('is-exiting');
        document.documentElement.classList.add('studio3d-dismissed');
        window.dispatchEvent(new CustomEvent('xvy:studio-visibility', { detail: { visible: false } }));
      };

      if (prefersReducedMotion) {
        finishHide();
      } else {
        window.setTimeout(finishHide, 460);
      }
    }

    async function openStudio3D() {
      if (!isDesktopEligible()) {
        enterPortfolio();
        return;
      }

      if (window.JarvisEngine && window.JarvisEngine.isActive()) {
        window.JarvisEngine.stop();
      }

      document.documentElement.classList.remove('studio3d-dismissed');
      overlay.hidden = false;
      overlay.classList.remove('is-exiting');
      document.body.style.overflow = 'hidden';
      isVisible = true;
      isTourRunning = false;
      tourPhase = 0;
      hasCompletedTour = false;
      phase1MaxOrbitProgress = 0;
      zoomAnim = null;

      window.dispatchEvent(new CustomEvent('xvy:studio-visibility', { detail: { visible: true } }));

      try {
        if (!initialized) {
          THREE = await loadThreeLibrary();
          buildScene();
        } else {
          // Relanzar siempre desde el inicio (personaje caminando a sentarse + pizarra visible)
          resetCharacterAndChair();
          whiteboardOpacity = 1;
          if (whiteboardGroup) {
            whiteboardGroup.visible = true;
            if (roomBackGroup) roomBackGroup.visible = true;
            whiteboardFadeMats.forEach((m) => {
              m.opacity = 1;
              m.depthWrite = true;
            });
          }
          if (pcHoloGroup) {
            pcHoloGroup.visible = false;
            pcHoloGroup.scale.set(1, 0.02, 1);
            if (pcHoloMat) pcHoloMat.opacity = 0;
          }
        }
        handleResize();
        if (camera && currentCamLook) {
          camera.position.set(baseCamPos.x, baseCamPos.y, baseCamPos.z);
          currentCamLook.set(baseCamLook.x, baseCamLook.y, baseCamLook.z);
          camera.lookAt(currentCamLook);
        }
        updateSpeakerLabels();
        startRenderLoop();
      } catch (_) {
        enterPortfolio();
      }
    }

    function handleResize() {
      if (!initialized || !renderer || !camera) return;
      if (window.innerWidth < 768 && isVisible) {
        enterPortfolio();
        return;
      }
      const rect = canvasHost.getBoundingClientRect();
      const w = Math.max(1, rect.width || window.innerWidth);
      const h = Math.max(1, rect.height || window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    /* ========================================
       EVENTOS DE INTERACCIÓN EN LA ESCENA 3D
       ======================================== */
    canvasHost.addEventListener('pointermove', (ev) => {
      if (!isVisible || !initialized || !renderer) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointerClientX = ev.clientX;
      pointerClientY = ev.clientY;
      pointerNdc.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;

      parallaxX = pointerNdc.x;
      parallaxY = pointerNdc.y;

      performRaycast();
      updateTooltipPosition(pointerClientX, pointerClientY);
    });

    canvasHost.addEventListener('pointerleave', () => {
      parallaxX = 0;
      parallaxY = 0;
      setHoverState(null);
    });

    canvasHost.addEventListener('click', () => {
      if (!isVisible || !initialized) return;
      performRaycast();
      if (hoveredId) {
        triggerInteractiveObject(hoveredId);
      }
    });

    dockButtons.forEach((btn) => {
      const id = btn.dataset.studioObject;
      btn.addEventListener('pointerenter', () => {
        if (isVisible) setHoverState(id);
      });
      btn.addEventListener('pointerleave', () => {
        if (isVisible) setHoverState(null);
      });
      btn.addEventListener('click', () => {
        triggerInteractiveObject(id);
      });
    });

    jarvisCallout?.addEventListener('pointerenter', () => {
      if (isVisible) setHoverState('speaker');
    });
    jarvisCallout?.addEventListener('pointerleave', () => {
      if (isVisible) setHoverState(null);
    });
    jarvisCallout?.addEventListener('click', () => {
      triggerInteractiveObject('speaker');
    });

    enterBtn?.addEventListener('click', () => enterPortfolio());

    openSidebarBtn?.addEventListener('click', () => {
      window.requestAnimationFrame(() => {
        openStudio3D();
      });
    });

    // Controles de subtítulos J.A.R.V.I.S. en la escena 3D (incluyendo Saltar [ESC])
    subPauseBtn?.addEventListener('click', () => window.JarvisEngine?.togglePause());
    subMuteBtn?.addEventListener('click', () => window.JarvisEngine?.toggleMute());
    subSkipBtn?.addEventListener('click', () => enterPortfolio());

    // Suscribirse al motor unificado de J.A.R.V.I.S. (4 Fases sincronizadas sin cortes)
    if (window.JarvisEngine) {
      window.JarvisEngine.subscribe((state) => {
        const prevPhase = tourPhase;
        const showInStudio = state.isRunning && state.source === 'studio3d' && isVisible;
        isTourRunning = showInStudio;
        isTourPaused = showInStudio && state.isPaused;
        tourPhase = showInStudio ? state.phaseIndex : 0;

        if (showInStudio && tourPhase === 1 && prevPhase !== 1) {
          phase1MaxOrbitProgress = 0;
        }

        if (subCard) subCard.hidden = !showInStudio;
        if (subPhase) subPhase.textContent = state.phaseLabel;
        if (subText) subText.textContent = state.subtitle;
        if (subEq) subEq.classList.toggle('is-paused', state.isPaused || state.isMuted);
        if (subPauseBtn) subPauseBtn.textContent = state.isPaused ? 'Reanudar' : 'Pausar';
        if (subMuteBtn) subMuteBtn.textContent = state.isMuted ? 'Silenciado' : 'Audio';

        dockButtons.forEach((btn) => {
          if (btn.dataset.studioObject === 'speaker') {
            btn.classList.toggle('is-active-audio', showInStudio);
          }
        });

        // Entrada automática a Vista 1 (Resumen) al finalizar la Fase 4 (+ pausa natural 500ms de JarvisEngine)
        if (state.completed && state.source === 'studio3d' && isVisible) {
          hasCompletedTour = true;
          updateSpeakerLabels();
          enterPortfolio('resumen');
        }
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && isVisible) {
        enterPortfolio();
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (!isVisible) return;
      if (document.hidden) pauseRenderLoop();
      else startRenderLoop();
    });

    window.addEventListener('resize', handleResize);
    window.addEventListener('beforeunload', () => {
      pauseRenderLoop();
      if (renderer) {
        try {
          renderer.dispose();
        } catch (_) {}
      }
    });

    // API pública limpia para diagnóstico y QA
    window.__studio3D = {
      open: openStudio3D,
      enterPortfolio,
      triggerObject: triggerInteractiveObject,
      isVisible: () => isVisible,
      isRunning: () => isRendering,
      getFrameCount: () => frameCount,
      getTourState: () => ({
        isTourRunning,
        isTourPaused,
        tourPhase,
        hasCompletedTour,
        charState,
        isActivatingJarvis,
        phase1MaxOrbitProgress: Number(phase1MaxOrbitProgress.toFixed(3)),
        speakerIgnitionPulse: Number(speakerIgnitionPulse.toFixed(3)),
        whiteboardVisible: Boolean(whiteboardGroup && whiteboardGroup.visible),
        monitorMode: monitorLastMode,
        laptopMode: laptopLastMode,
        pcHoloVisible: Boolean(pcHoloGroup && pcHoloGroup.visible),
        cameraPos: camera
          ? {
              x: Number(camera.position.x.toFixed(2)),
              y: Number(camera.position.y.toFixed(2)),
              z: Number(camera.position.z.toFixed(2))
            }
          : null
      }),
      getInteractiveIds: () => Object.keys(interactiveGroups),
      getObjectScreenPoint: (id) => {
        const grp = interactiveGroups[id];
        if (!grp || !camera || !renderer) return null;
        const box = new THREE.Box3().setFromObject(grp);
        const center = new THREE.Vector3();
        box.getCenter(center);
        const proj = center.clone().project(camera);
        const rect = renderer.domElement.getBoundingClientRect();
        return {
          x: rect.left + ((proj.x + 1) / 2) * rect.width,
          y: rect.top + ((-proj.y + 1) / 2) * rect.height
        };
      }
    };

    if (!hasBeenSeen() && isDesktopEligible() && !prefersReducedMotion) {
      openStudio3D();
    } else {
      overlay.hidden = true;
      document.documentElement.classList.add('studio3d-dismissed');
      pauseRenderLoop();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initStudio3D);
  } else {
    initStudio3D();
  }
})();
