/**
 * LIQUID-CANVAS.JS
 * Renderizador procedural 3D Liquid oscuro (#141413) con ondas ferrofluidas
 * en tinta, reflejos papel hueso (#F4F3EF) y acentos naranja internacional (#FF4F17).
 *
 * Reutilizado por:
 * 1. El marco oscuro contrastante del Hero (Vista 1), con botón Play/Pause y auto-pausa por visibilidad.
 * 2. La textura en vivo de la pantalla del Monitor 3D en js/studio-3d.js.
 *
 * También prepara la reproducción silenciosa en bucle de assets/video/intro-runway.mp4
 * cuando data/media-config.json habilita "runwayVideoEnabled": true (cero errores 404 cuando no existe).
 */

(function () {
  'use strict';

  let cachedMediaConfigPromise = null;

  /**
   * Lee data/media-config.json una sola vez sin provocar errores 404 en consola.
   */
  function loadMediaConfig() {
    if (cachedMediaConfigPromise) return cachedMediaConfigPromise;
    cachedMediaConfigPromise = fetch('data/media-config.json', { cache: 'no-cache' })
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null)
      .then((cfg) => ({
        runwayVideoEnabled: Boolean(cfg && cfg.runwayVideoEnabled),
        runwayVideoSrc: (cfg && cfg.runwayVideoSrc) || 'assets/video/intro-runway.mp4'
      }));
    return cachedMediaConfigPromise;
  }

  /**
   * Crea un motor de dibujo procedural 3D Liquid sobre un <canvas> 2D.
   * No crea su propio RAF a menos que se llame start(), permitiendo que Three.js
   * invoque renderFrame(t) exclusivamente dentro del loop de la escena 3D.
   */
  function createLiquidRenderer(canvas, options) {
    const opts = Object.assign(
      {
        showHudWatermark: false,
        watermarkTitle: 'XVY // STUDIO',
        watermarkSub: 'PROYECTOS · BI · FORENSE',
        density: 26,
        pixelRatioCap: 1.75
      },
      options || {}
    );

    const ctx = canvas.getContext('2d', { alpha: false });
    let width = canvas.width || 512;
    let height = canvas.height || 320;
    let dpr = 1;
    let time = 0.8;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let targetPointerX = 0.5;
    let targetPointerY = 0.5;

    let rafId = null;
    let isLooping = false;
    let lastMs = 0;

    function resize(customW, customH) {
      const rect = canvas.getBoundingClientRect();
      const cssW = customW || Math.max(1, Math.round(rect.width || canvas.width || 480));
      const cssH = customH || Math.max(1, Math.round(rect.height || canvas.height || 280));
      dpr = customW ? 1 : Math.min(window.devicePixelRatio || 1, opts.pixelRatioCap);

      const targetW = Math.round(cssW * dpr);
      const targetH = Math.round(cssH * dpr);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      width = cssW;
      height = cssH;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function setPointer(nx, ny) {
      targetPointerX = Math.max(0, Math.min(1, nx));
      targetPointerY = Math.max(0, Math.min(1, ny));
    }

    function renderFrame(dtSec) {
      const dt = Math.min(Math.max(dtSec || 0, 0), 0.05);
      time += dt;

      pointerX += (targetPointerX - pointerX) * 0.08;
      pointerY += (targetPointerY - pointerY) * 0.08;

      // Fondo tinta pura (#141413)
      ctx.fillStyle = '#141413';
      ctx.fillRect(0, 0, width, height);

      // Resplandor ambiental cálido (papel hueso + naranja internacional muy contenido)
      const glowX = width * (0.34 + pointerX * 0.34);
      const glowY = height * (0.26 + pointerY * 0.32);
      const radGrad = ctx.createRadialGradient(
        glowX,
        glowY,
        10,
        glowX,
        glowY,
        Math.max(width, height) * 0.72
      );
      radGrad.addColorStop(0, 'rgba(255, 79, 23, 0.22)');
      radGrad.addColorStop(0.42, 'rgba(244, 243, 239, 0.06)');
      radGrad.addColorStop(1, 'rgba(20, 20, 19, 0)');
      ctx.fillStyle = radGrad;
      ctx.fillRect(0, 0, width, height);

      // Escultura topográfica / malla 3D Liquid en perspectiva
      const rows = opts.density;
      const cols = 42;
      const horizonY = height * 0.22;
      const depthSpan = height * 0.76;
      const tiltX = (pointerX - 0.5) * 0.55;
      const tiltY = (pointerY - 0.5) * 0.32;

      for (let r = 0; r < rows; r += 1) {
        const v = r / (rows - 1);
        const persp = 0.38 + Math.pow(v, 1.38) * 1.15;
        const baseY = horizonY + Math.pow(v, 1.48) * depthSpan;

        ctx.beginPath();
        let peakVal = 0;

        for (let c = 0; c <= cols; c += 1) {
          const u = c / cols;
          const xNorm = (u - 0.5) * 2;
          const x = width * 0.5 + xNorm * width * 0.64 * persp;

          // Interferencia de ondas fluidas 3D
          const waveA = Math.sin(xNorm * 3.1 + time * 1.15 + v * 4.4 + tiltX * 2.2);
          const waveB = Math.cos(xNorm * 5.2 - time * 0.85 + v * 6.8);
          const ridge = Math.sin((xNorm * xNorm + (v - 0.5) * (v - 0.5)) * 7.2 - time * 1.45);
          const elev = (waveA * 0.46 + waveB * 0.28 + ridge * 0.26) * (16 + v * 22);

          if (elev > peakVal) peakVal = elev;

          const y = baseY - elev + tiltY * 26 * (v - 0.4);
          if (c === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        // Relleno sutil para dar volumen sólido entre capas (efecto ferrofluido en capas)
        ctx.save();
        ctx.lineTo(width + 20, height + 20);
        ctx.lineTo(-20, height + 20);
        ctx.closePath();
        ctx.fillStyle = r % 2 === 0 ? 'rgba(20, 20, 19, 0.72)' : 'rgba(24, 24, 22, 0.62)';
        ctx.fill();
        ctx.restore();

        // Contorno iluminado: papel hueso con acento naranja internacional en crestas seleccionadas
        const isAccentRibbon = r === Math.floor(rows * 0.44) || r === Math.floor(rows * 0.72);
        if (isAccentRibbon) {
          ctx.strokeStyle = 'rgba(255, 79, 23, 0.86)';
          ctx.lineWidth = 1.65;
        } else {
          const alpha = 0.14 + v * 0.36;
          ctx.strokeStyle = `rgba(244, 243, 239, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.75 + v * 0.6;
        }
        ctx.stroke();
      }

      // Micro-retícula editorial en esquinas
      ctx.fillStyle = 'rgba(244, 243, 239, 0.08)';
      for (let gx = 18; gx < width; gx += 36) {
        for (let gy = 18; gy < height; gy += 36) {
          ctx.fillRect(gx, gy, 1, 1);
        }
      }

      // Etiqueta opcional cuando se dibuja dentro del monitor 3D
      if (opts.showHudWatermark && !opts.hideWatermark) {
        ctx.save();
        ctx.fillStyle = 'rgba(20, 20, 19, 0.68)';
        ctx.fillRect(24, 22, 168, 28);
        ctx.strokeStyle = 'rgba(244, 243, 239, 0.2)';
        ctx.lineWidth = 1;
        ctx.strokeRect(24, 22, 168, 28);

        ctx.fillStyle = '#FF4F17';
        ctx.beginPath();
        ctx.arc(38, 36, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#F4F3EF';
        ctx.font = '600 12px "JetBrains Mono", monospace';
        ctx.fillText(opts.watermarkTitle, 50, 40);

        ctx.fillStyle = '#F4F3EF';
        ctx.font = '700 28px "Space Grotesk", sans-serif';
        ctx.fillText('Proyectos Estrella', 26, height - 48);

        ctx.fillStyle = '#B6B3A9';
        ctx.font = '500 13px "JetBrains Mono", monospace';
        ctx.fillText(opts.watermarkSub, 26, height - 24);
        ctx.restore();
      }
    }

    function loop(nowMs) {
      if (!isLooping) return;
      const dt = lastMs ? (nowMs - lastMs) / 1000 : 0.016;
      lastMs = nowMs;
      renderFrame(dt);
      rafId = window.requestAnimationFrame(loop);
    }

    function start() {
      if (isLooping) return;
      isLooping = true;
      lastMs = performance.now();
      rafId = window.requestAnimationFrame(loop);
    }

    function stop() {
      isLooping = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    return {
      resize,
      renderFrame,
      setPointer,
      setWatermarkVisible: (vis) => {
        opts.hideWatermark = !vis;
      },
      start,
      stop,
      isLooping: () => isLooping
    };
  }

  /**
   * Inicializa el marco oscuro contrastante del Hero (#141413) en Vista 1.
   */
  function initHeroMediaFrame() {
    const canvas = document.getElementById('heroLiquidCanvas');
    const video = document.getElementById('heroRunwayVideo');
    const playBtn = document.getElementById('heroMediaPlayBtn');
    const iconPause = document.getElementById('heroPlayIconPause');
    const iconPlay = document.getElementById('heroPlayIconPlay');
    const btnLabel = document.getElementById('heroPlayBtnLabel');
    const badgeText = document.getElementById('heroMediaBadgeText');
    const stateText = document.getElementById('heroMediaState');
    const frameEl = canvas ? canvas.closest('.hero-media-frame') : null;

    if (!canvas || !frameEl) return;

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderer = createLiquidRenderer(canvas, { density: 24 });
    renderer.resize();
    renderer.renderFrame(0.02);

    let usingVideo = false;
    let userPaused = prefersReducedMotion;
    let inViewport = true;

    function syncPlayUI() {
      const playing = !userPaused;
      if (playBtn) {
        playBtn.setAttribute('aria-pressed', String(playing));
        playBtn.setAttribute('aria-label', playing ? 'Pausar escena del Hero' : 'Reproducir escena del Hero');
      }
      if (iconPause) iconPause.hidden = !playing;
      if (iconPlay) iconPlay.hidden = playing;
      if (btnLabel) btnLabel.textContent = playing ? 'Pausar' : 'Reanudar';
      if (stateText) stateText.textContent = playing ? 'EN BUCLE' : 'PAUSADO';
    }

    function applyPlaybackState() {
      const studioVisible = !document.documentElement.classList.contains('studio3d-dismissed');
      const resumenPanel = document.getElementById('view-resumen');
      const viewVisible = resumenPanel ? !resumenPanel.hidden : true;
      const shouldRun = !userPaused && inViewport && !document.hidden && !studioVisible && viewVisible;

      if (usingVideo && video) {
        renderer.stop();
        if (shouldRun) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      } else {
        if (shouldRun) {
          renderer.start();
        } else {
          renderer.stop();
        }
      }
      syncPlayUI();
    }

    // Interacción sutil del puntero sobre el fluido 3D Liquid
    frameEl.addEventListener(
      'pointermove',
      (ev) => {
        const r = frameEl.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          renderer.setPointer((ev.clientX - r.left) / r.width, (ev.clientY - r.top) / r.height);
        }
      },
      { passive: true }
    );

    frameEl.addEventListener('pointerleave', () => {
      renderer.setPointer(0.5, 0.5);
    });

    playBtn?.addEventListener('click', () => {
      userPaused = !userPaused;
      applyPlaybackState();
    });

    window.addEventListener('resize', () => {
      renderer.resize();
      if (!renderer.isLooping()) {
        renderer.renderFrame(0);
      }
    });

    document.addEventListener('visibilitychange', applyPlaybackState);
    window.addEventListener('xvy:studio-visibility', applyPlaybackState);
    window.addEventListener('xvy:view-change', applyPlaybackState);

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            inViewport = entry.isIntersecting;
          });
          applyPlaybackState();
        },
        { threshold: 0.08 }
      );
      obs.observe(frameEl);
    }

    // Comprobar configuración de video Runway sin generar errores 404
    loadMediaConfig().then((cfg) => {
      if (cfg.runwayVideoEnabled && video) {
        video.src = cfg.runwayVideoSrc;
        video.addEventListener(
          'canplay',
          () => {
            usingVideo = true;
            video.hidden = false;
            canvas.style.opacity = '0';
            if (badgeText) badgeText.textContent = 'LAB XVY · SHOWREEL';
            applyPlaybackState();
          },
          { once: true }
        );
        video.addEventListener(
          'error',
          () => {
            usingVideo = false;
            video.hidden = true;
            canvas.style.opacity = '1';
            applyPlaybackState();
          },
          { once: true }
        );
        video.load();
      } else {
        applyPlaybackState();
      }
    });

    applyPlaybackState();
  }

  window.LiquidStudio = {
    createLiquidRenderer,
    loadMediaConfig
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeroMediaFrame);
  } else {
    initHeroMediaFrame();
  }
})();
