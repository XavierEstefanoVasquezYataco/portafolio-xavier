/**
 * INTRO-PLAYER.JS
 * Intro J.A.R.V.I.S. sincronizada por eventos reales de audio (cero cortes entre fases)
 * + Voz neuronal masculina en MP3 (assets/audio/fase1..4.mp3) con respaldo masculino estricto
 * + Lluvia diagonal lenta de meteoritos con íconos grandes en ráfagas de 3 (0s, 0.6s, 1.2s).
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'xvy_intro_seen_v1';
  const PHASE_GAP_MS = 450; // Pausa natural exacta entre fases tras terminar cada audio
  const METEOR_STAGGER_MS = 600; // 0.6s entre cada elemento de la ráfaga de 3
  const METEOR_FLIGHT_SEC = 5.6; // Cruce diagonal suave de 5s a 6s

  // Exclusión explícita de voces femeninas para el respaldo speechSynthesis
  const FEMALE_VOICE_REGEX =
    /helena|sabina|laura|elvira|dalia|paulina|monica|mónica|camila|sofia|sofía|paloma|lucia|lucía|elena|maria|maría|carmen|isabel|carmen|conchita|penelope|ximena|valeria|female|woman|google español(?!.*(male|hombre|jorge|alvaro|diego))/i;

  const MALE_VOICE_REGEX =
    /alvaro|álvaro|jorge|pablo|raul|raúl|alex|diego|tomas|tomás|carlos|alonso|emilio|enrique|mateo|male|hombre|masculin/i;

  /* ========================================
     ÍCONOS SVG COMPLEMENTARIOS (A COLOR REAL)
     ======================================== */
  const EXTRA_ICONS = {
    'C++': {
      brandColor: '#00599C',
      brandGlow: 'rgba(0, 89, 156, 0.6)',
      svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M16 3l11.2 6.5v13L16 29 4.8 22.5v-13L16 3z" fill="#00599C"/>
        <path d="M16 3l11.2 6.5v13L16 29V3z" fill="#004482" fill-opacity="0.55"/>
        <path d="M16 9.2a6.8 6.8 0 1 0 5.9 10.2l-2.8-1.6a3.6 3.6 0 1 1 0-3.6l2.8-1.6A6.8 6.8 0 0 0 16 9.2z" fill="#FFFFFF"/>
        <path d="M21 15h3m-1.5-1.5v3M25 15h3m-1.5-1.5v3" stroke="#67E8F9" stroke-width="1.5" stroke-linecap="round"/>
      </svg>`
    },
    TypeScript: {
      brandColor: '#3178C6',
      brandGlow: 'rgba(49, 120, 198, 0.6)',
      svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="24" height="24" rx="4" fill="#3178C6"/>
        <path d="M8.5 14h8v2.2h-2.8V24h-2.4v-7.8H8.5V14zm14.9 2.1c-.5-.6-1.2-.9-2.1-.9-.8 0-1.4.3-1.4 1 0 .6.5.9 1.6 1.3l.8.3c1.8.6 2.8 1.5 2.8 3.2 0 2-1.5 3.2-3.8 3.2-1.9 0-3.2-.8-3.9-2.1l1.7-1c.4.8 1.1 1.3 2.1 1.3.9 0 1.6-.4 1.6-1.1 0-.7-.5-1-1.7-1.4l-.8-.3c-1.7-.6-2.6-1.5-2.6-3.1 0-1.8 1.4-3 3.5-3 1.5 0 2.6.5 3.4 1.6l-1.6 1z" fill="#FFFFFF"/>
      </svg>`
    },
    'UFS Explorer': {
      brandColor: '#10B981',
      brandGlow: 'rgba(16, 185, 129, 0.58)',
      svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="4" y="5" width="24" height="22" rx="4" fill="#0F172A" stroke="#10B981" stroke-width="1.6"/>
        <path d="M9 11h6l2 2.5h6v8.5H9V11z" fill="rgba(16,185,129,0.22)" stroke="#34D399" stroke-width="1.5" stroke-linejoin="round"/>
        <circle cx="19" cy="18" r="2.2" fill="#22D3EE"/>
      </svg>`
    },
    'R-Studio': {
      brandColor: '#F59E0B',
      brandGlow: 'rgba(245, 158, 11, 0.58)',
      svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M16 4l10 4v7.5c0 6.2-4.2 10.6-10 12.5-5.8-1.9-10-6.3-10-12.5V8l10-4z" fill="#0F172A" stroke="#F59E0B" stroke-width="1.6"/>
        <circle cx="16" cy="15" r="4.5" stroke="#22D3EE" stroke-width="1.6"/>
        <circle cx="16" cy="15" r="1.6" fill="#FBBF24"/>
      </svg>`
    }
  };

  function buildIconLookup() {
    const map = Object.assign({}, EXTRA_ICONS);
    if (Array.isArray(window.PORTFOLIO_STACK)) {
      window.PORTFOLIO_STACK.forEach((group) => {
        group.items.forEach((item) => {
          map[item.name] = item;
        });
      });
    }
    map.SQL = map['SQL / MySQL'];
    map.MySQL = map['SQL / MySQL'];
    map['PC-3000'] = map['PC-3000 Forense'];
    return map;
  }

  /* ========================================
     DEFINICIÓN SECUENCIAL DE LAS 4 FASES
     ======================================== */
  const PHASES = [
    {
      index: 1,
      audioSrc: 'assets/audio/fase1.mp3',
      estimatedSec: 11.1,
      badge: 'FASE 01 / 04 · BIENVENIDA',
      kicker: 'SISTEMAS EN LÍNEA // 01',
      title: 'Xavier Estefano Vásquez Yataco',
      subtitle:
        'Sistemas en línea. Bienvenido al centro de comando de Xavier Estéfano Vásquez Yataco. Permíteme guiarte brevemente por su laboratorio digital.',
      speech:
        'Sistemas en línea. Bienvenido al centro de comando de Xavier Estéfano Vásquez Yataco. Permíteme guiarte brevemente por su laboratorio digital.',
      bursts: [
        {
          offsetMs: 300,
          items: [
            { type: 'badge', icon: 'UTP', kicker: 'Universidad', title: 'UTP · 7º Ciclo', tone: 'cyan' },
            { type: 'badge', icon: '</>', kicker: 'Especialidad', title: 'Ingeniería de Software', tone: 'emerald' },
            { type: 'badge', icon: '★', kicker: 'Reconocimiento', title: 'Décimo Superior', tone: 'amber' }
          ]
        }
      ]
    },
    {
      index: 2,
      audioSrc: 'assets/audio/fase2.mp3',
      estimatedSec: 10.9,
      badge: 'FASE 02 / 04 · LENGUAJES Y FRAMEWORKS',
      kicker: 'INGENIERÍA DE SOFTWARE // 02',
      title: 'Lenguajes & Arquitectura',
      subtitle:
        'Estudiante de Ingeniería de Software en el Décimo Superior, desarrolla soluciones sólidas con Java, C++, TypeScript, JavaScript, Python y SQL.',
      speech:
        'Estudiante de Ingeniería de Software en el Décimo Superior, desarrolla soluciones sólidas con Java, C más más, TypeScript, JavaScript, Python y SQL.',
      bursts: [
        {
          offsetMs: 150,
          items: [
            { type: 'tech', key: 'Java', label: 'Java' },
            { type: 'tech', key: 'C++', label: 'C++' },
            { type: 'tech', key: 'TypeScript', label: 'TypeScript' }
          ]
        },
        {
          offsetMs: 3100,
          items: [
            { type: 'tech', key: 'JavaScript', label: 'JavaScript' },
            { type: 'tech', key: 'Python', label: 'Python' },
            { type: 'tech', key: 'SQL', label: 'SQL' }
          ]
        },
        {
          offsetMs: 6100,
          items: [
            { type: 'tech', key: 'HTML5', label: 'HTML5' },
            { type: 'tech', key: 'CSS3', label: 'CSS3' },
            { type: 'tech', key: 'GitHub', label: 'GitHub' }
          ]
        }
      ]
    },
    {
      index: 3,
      audioSrc: 'assets/audio/fase3.mp3',
      estimatedSec: 11.2,
      badge: 'FASE 03 / 04 · DATOS, APPS Y FORENSE',
      kicker: 'ANALÍTICA & LABORATORIO FORENSE // 03',
      title: 'Datos, BI & Soporte Forense',
      subtitle:
        'Su experiencia abarca desde la recuperación forense con PC-3000, UFS Explorer y R-Studio, hasta dashboards estratégicos en Power BI y análisis con Pandas.',
      speech:
        'Su experiencia abarca desde la recuperación forense con PC-3000, UFS Explorer y R-Studio, hasta dashboards estratégicos en Power BI y análisis con Pandas.',
      bursts: [
        {
          offsetMs: 150,
          items: [
            { type: 'tech', key: 'Power BI', label: 'Power BI' },
            { type: 'tech', key: 'Pandas', label: 'Pandas' },
            { type: 'tech', key: 'Excel', label: 'Excel' }
          ]
        },
        {
          offsetMs: 3200,
          items: [
            { type: 'tech', key: 'PC-3000', label: 'PC-3000' },
            { type: 'tech', key: 'UFS Explorer', label: 'UFS Explorer' },
            { type: 'tech', key: 'R-Studio', label: 'R-Studio' }
          ]
        },
        {
          offsetMs: 6300,
          items: [
            { type: 'tech', key: 'MySQL', label: 'MySQL' },
            { type: 'tech', key: 'Git', label: 'Git' },
            { type: 'tech', key: 'Netlify', label: 'Netlify' }
          ]
        }
      ]
    },
    {
      index: 4,
      audioSrc: 'assets/audio/fase4.mp3',
      estimatedSec: 10.8,
      badge: 'FASE 04 / 04 · CERTIFICACIONES Y CIERRE',
      kicker: 'CREDENCIALES VERIFICADAS // 04',
      title: 'Certificaciones & Cierre',
      subtitle:
        'Respaldado por certificaciones de Microsoft, AWS y Cisco. Porque si lo puedes imaginar, se puede construir. Adelante.',
      speech:
        'Respaldado por certificaciones de Microsoft, A W S y Cisco. Porque si lo puedes imaginar, se puede construir. Adelante.',
      finaleTitleAtSec: 5.1,
      finaleTitle: 'SI LO PUEDES IMAGINAR, SE PUEDE CONSTRUIR.',
      bursts: [
        {
          offsetMs: 150,
          items: [
            { type: 'cert', issuer: 'Microsoft & LinkedIn', title: 'Análisis de Datos', tone: 'amber' },
            { type: 'cert', issuer: 'Microsoft', title: 'Microsoft Azure AI', tone: 'cyan' },
            { type: 'cert', issuer: 'Amazon Web Services', title: 'AWS Servicios Principales', tone: 'cyan' }
          ]
        },
        {
          offsetMs: 3500,
          items: [
            { type: 'cert', issuer: 'Cisco Networking', title: 'Cisco CCNA · Redes', tone: 'emerald' },
            { type: 'cert', issuer: 'Data Science Analysis', title: 'Python & Power BI (120h)', tone: 'amber' },
            { type: 'cert', issuer: 'UDEAPOLIS', title: 'Ciberdelitos y Prueba Digital', tone: 'emerald' }
          ]
        }
      ]
    }
  ];

  /* ========================================
     UTILIDAD: TEMPORIZADOR PAUSABLE REAL
     ======================================== */
  function createPausableScheduler() {
    const timers = new Set();

    function schedule(fn, delayMs) {
      const entry = {
        fn,
        remaining: Math.max(0, delayMs),
        startedAt: performance.now(),
        id: null,
        paused: false
      };

      entry.id = window.setTimeout(() => {
        timers.delete(entry);
        fn();
      }, entry.remaining);

      timers.add(entry);
      return entry;
    }

    function pauseAll() {
      const now = performance.now();
      timers.forEach((entry) => {
        if (entry.paused) return;
        clearTimeout(entry.id);
        entry.remaining = Math.max(0, entry.remaining - (now - entry.startedAt));
        entry.paused = true;
      });
    }

    function resumeAll() {
      const now = performance.now();
      timers.forEach((entry) => {
        if (!entry.paused) return;
        entry.paused = false;
        entry.startedAt = now;
        entry.id = window.setTimeout(() => {
          timers.delete(entry);
          entry.fn();
        }, entry.remaining);
      });
    }

    function clearAll() {
      timers.forEach((entry) => clearTimeout(entry.id));
      timers.clear();
    }

    return { schedule, pauseAll, resumeAll, clearAll };
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mins = Math.floor(s / 60);
    const rem = String(s % 60).padStart(2, '0');
    return `${mins}:${rem}`;
  }

  function initJarvisIntro() {
    const overlay = document.getElementById('introOverlay');
    const gate = document.getElementById('introGate');
    const stage = document.getElementById('introStage');
    const ambientVideo = document.getElementById('introFullVideo');
    const meteorLayer = document.getElementById('introFloatingLayer');

    const phaseBadge = document.getElementById('jarvisPhaseBadge');
    const timecodeEl = document.getElementById('jarvisTimecode');
    const centerPanel = document.getElementById('jarvisCenterPanel');
    const centerKicker = document.getElementById('jarvisPhaseKicker');
    const centerTitle = document.getElementById('jarvisPhaseTitle');
    const centerSubtitle = document.getElementById('jarvisPhaseSubtitle');
    const progressFill = document.getElementById('introStageProgressFill');
    const phaseSteps = Array.from(document.querySelectorAll('.jarvis-phase-step[data-step]'));

    const startBtn = document.getElementById('startIntroBtn');
    const directBtn = document.getElementById('skipToPortfolioBtn');
    const pauseBtn = document.getElementById('introPauseBtn');
    const pauseIcon = document.getElementById('introPauseIcon');
    const pauseText = document.getElementById('introPauseText');
    const muteBtn = document.getElementById('introMuteBtn');
    const muteIcon = document.getElementById('introMuteIcon');
    const skipBtn = document.getElementById('skipIntroBtn');
    const replayBtn = document.getElementById('replayIntroBtn');

    if (!overlay || !gate || !stage || !meteorLayer) return;

    const iconLookup = buildIconLookup();
    const scheduler = createPausableScheduler();
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Estado de reproducción secuencial
    let isRunning = false;
    let isPaused = false;
    let isMuted = false;
    let isClosing = false;
    let isVideoLoaded = false;
    let runToken = 0;

    let currentPhaseIdx = 0;
    let activeAudio = null;
    let activeMode = 'none'; // 'mp3' | 'speech' | 'muted-timer'
    let phaseStartedElapsed = 0;
    let phaseElapsedSec = 0;
    let lastRafMs = 0;
    let rafId = null;
    let finaleShown = false;

    const phaseDurations = PHASES.map((p) => p.estimatedSec);

    // Web Audio ambiental muy sutil
    let audioCtx = null;
    let masterGain = null;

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

    /* ========================================
       AUDIO AMBIENTAL SUTIL (WEB AUDIO API)
       ======================================== */
    function startSubtleAmbience() {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;
      try {
        if (!audioCtx || audioCtx.state === 'closed') {
          audioCtx = new AudioContextCtor();
          masterGain = audioCtx.createGain();
          masterGain.connect(audioCtx.destination);
        }
        if (audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
        const now = audioCtx.currentTime;
        const targetVol = isMuted ? 0.0001 : 0.022;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setValueAtTime(0.0001, now);
        masterGain.gain.linearRampToValueAtTime(targetVol, now + 0.6);

        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(420, now);
        filter.connect(masterGain);

        [82.41, 123.47].forEach((freq, idx) => {
          const osc = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);
          g.gain.setValueAtTime(idx === 0 ? 0.55 : 0.25, now);
          osc.connect(g);
          g.connect(filter);
          osc.start(now);
          osc.stop(now + 55);
        });
      } catch (_) {}
    }

    function stopAllAudioImmediate() {
      if (activeAudio) {
        try {
          activeAudio.onended = null;
          activeAudio.onerror = null;
          activeAudio.pause();
          activeAudio.currentTime = 0;
        } catch (_) {}
        activeAudio = null;
      }

      if ('speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch (_) {}
      }

      if (audioCtx && masterGain && audioCtx.state === 'running') {
        try {
          const now = audioCtx.currentTime;
          masterGain.gain.cancelScheduledValues(now);
          masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
          masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
        } catch (_) {}
      }
    }

    /* ========================================
       SELECCIÓN ESTRICTA DE VOZ MASCULINA (RESPALDO)
       ======================================== */
    function pickMaleSpanishVoice() {
      if (!('speechSynthesis' in window)) return null;
      const voices = window.speechSynthesis.getVoices() || [];
      const spanishNonFemale = voices.filter(
        (v) => /^es/i.test(v.lang) && !FEMALE_VOICE_REGEX.test(v.name)
      );
      const explicitMale = spanishNonFemale.find((v) => MALE_VOICE_REGEX.test(v.name));
      return explicitMale || spanishNonFemale[0] || null;
    }

    /* ========================================
       LLUVIA DIAGONAL DE METEORITOS (RÁFAGAS DE 3)
       ======================================== */
    function clearMeteorsImmediate() {
      meteorLayer.innerHTML = '';
    }

    // 3 carriles diagonales seguros: superior alto, inferior bajo y superior medio (nunca tapan el centro)
    function getLaneGeometry(slotInBurst) {
      const isMobile = window.innerWidth < 768;
      if (isMobile) {
        const lanes = [
          { sx: '-240px', sy: '8vh', ex: '112vw', ey: '15vh', angle: '5deg' },
          { sx: '-240px', sy: '70vh', ex: '112vw', ey: '78vh', angle: '5deg' },
          { sx: '-240px', sy: '13vh', ex: '112vw', ey: '20vh', angle: '5deg' }
        ];
        return lanes[slotInBurst % lanes.length];
      }
      const lanes = [
        { sx: '-280px', sy: '6vh', ex: '110vw', ey: '18vh', angle: '6.5deg' },
        { sx: '-280px', sy: '71vh', ex: '110vw', ey: '82vh', angle: '6deg' },
        { sx: '-280px', sy: '12vh', ex: '110vw', ey: '24vh', angle: '6.5deg' }
      ];
      return lanes[slotInBurst % lanes.length];
    }

    function spawnMeteor(item, slotInBurst) {
      if (!isRunning || isClosing) return;

      const lane = getLaneGeometry(slotInBurst);
      const el = document.createElement('div');
      el.className = 'meteor-item';
      el.style.setProperty('--sx', lane.sx);
      el.style.setProperty('--sy', lane.sy);
      el.style.setProperty('--ex', lane.ex);
      el.style.setProperty('--ey', lane.ey);
      el.style.setProperty('--trail-angle', lane.angle);
      el.style.setProperty('--dur', `${METEOR_FLIGHT_SEC}s`);

      let trailColor = 'rgba(6, 182, 212, 0.75)';
      let trailGlow = 'rgba(6, 182, 212, 0.24)';

      if (item.type === 'tech') {
        const iconData = iconLookup[item.key] || {
          brandColor: '#06B6D4',
          brandGlow: 'rgba(6, 182, 212, 0.5)',
          svg: ''
        };
        trailColor = iconData.brandColor;
        trailGlow = iconData.brandGlow;
        el.innerHTML = `
          <div class="meteor-body">
            <span class="meteor-trail" style="--trail-color:${trailColor}; --trail-glow:${trailGlow};"></span>
            <div class="meteor-capsule" style="--brand-color:${iconData.brandColor}; --brand-glow:${iconData.brandGlow};">
              ${iconData.svg}
            </div>
          </div>
          <span class="meteor-label">${item.label}</span>`;
      } else if (item.type === 'badge') {
        const toneCls =
          item.tone === 'emerald'
            ? 'meteor-badge--emerald'
            : item.tone === 'amber'
            ? 'meteor-badge--amber'
            : '';
        if (item.tone === 'emerald') {
          trailColor = '#10B981';
          trailGlow = 'rgba(16, 185, 129, 0.26)';
        } else if (item.tone === 'amber') {
          trailColor = '#F59E0B';
          trailGlow = 'rgba(245, 158, 11, 0.26)';
        }
        el.innerHTML = `
          <div class="meteor-body">
            <span class="meteor-trail" style="--trail-color:${trailColor}; --trail-glow:${trailGlow};"></span>
            <div class="meteor-badge ${toneCls}">
              <span class="meteor-badge-icon">${item.icon}</span>
              <span class="meteor-badge-text">
                <span class="meteor-badge-kicker">${item.kicker}</span>
                <span class="meteor-badge-title">${item.title}</span>
              </span>
            </div>
          </div>`;
      } else if (item.type === 'cert') {
        const toneCls =
          item.tone === 'emerald'
            ? 'meteor-cert--emerald'
            : item.tone === 'amber'
            ? 'meteor-cert--amber'
            : '';
        if (item.tone === 'emerald') {
          trailColor = '#10B981';
          trailGlow = 'rgba(16, 185, 129, 0.26)';
        } else if (item.tone === 'amber') {
          trailColor = '#F59E0B';
          trailGlow = 'rgba(245, 158, 11, 0.26)';
        }
        el.innerHTML = `
          <div class="meteor-body">
            <span class="meteor-trail" style="--trail-color:${trailColor}; --trail-glow:${trailGlow};"></span>
            <div class="meteor-cert ${toneCls}">
              <p class="meteor-cert-issuer">${item.issuer}</p>
              <p class="meteor-cert-title">${item.title}</p>
            </div>
          </div>`;
      }

      el.addEventListener('animationend', () => {
        el.remove();
      });

      meteorLayer.appendChild(el);
    }

    function schedulePhaseBursts(phase, token) {
      phase.bursts.forEach((burst) => {
        burst.items.forEach((item, idx) => {
          const delay = burst.offsetMs + idx * METEOR_STAGGER_MS;
          scheduler.schedule(() => {
            if (token !== runToken || !isRunning || isClosing) return;
            spawnMeteor(item, idx);
          }, delay);
        });
      });
    }

    /* ========================================
       SINCRONIZACIÓN REAL CON AUDIO (CERO CORTES)
       ======================================== */
    function getTotalEstimatedDuration() {
      return (
        phaseDurations.reduce((sum, d) => sum + d, 0) +
        (PHASES.length - 1) * (PHASE_GAP_MS / 1000)
      );
    }

    function getCompletedPriorDuration(phaseIdx) {
      let sum = 0;
      for (let i = 0; i < phaseIdx; i += 1) {
        sum += phaseDurations[i] + PHASE_GAP_MS / 1000;
      }
      return sum;
    }

    function updateCenterText(kicker, title, subtitle, isFinale = false) {
      if (!centerPanel) return;
      centerPanel.classList.add('is-swapping');
      scheduler.schedule(() => {
        centerPanel.classList.toggle('is-finale', isFinale);
        if (centerKicker) centerKicker.textContent = kicker;
        if (centerTitle) centerTitle.textContent = title;
        if (centerSubtitle) centerSubtitle.textContent = subtitle;
        centerPanel.classList.remove('is-swapping');
      }, 160);
    }

    function handlePhaseFinished(phaseIdx, token) {
      if (token !== runToken || !isRunning || isClosing) return;

      const isLast = phaseIdx >= PHASES.length - 1;
      if (isLast) {
        // Cierre elegante tras "Adelante."
        scheduler.schedule(() => {
          if (token === runToken && isRunning && !isClosing) {
            closeToPortfolio(false);
          }
        }, 650);
        return;
      }

      // Pausa natural exacta de 450ms antes de iniciar la siguiente fase
      scheduler.schedule(() => {
        if (token === runToken && isRunning && !isClosing) {
          startPhase(phaseIdx + 1, token);
        }
      }, PHASE_GAP_MS);
    }

    function playPhaseSpeechFallback(phase, phaseIdx, token) {
      if (isMuted || !('speechSynthesis' in window)) {
        // Modo silenciado sin MP3: temporizador calculado según duración real del guion
        activeMode = 'muted-timer';
        scheduler.schedule(() => {
          handlePhaseFinished(phaseIdx, token);
        }, Math.round(phase.estimatedSec * 1000));
        return;
      }

      try {
        activeMode = 'speech';
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(phase.speech);
        utter.lang = 'es-ES';
        utter.pitch = 0.78;
        utter.rate = 0.94;
        utter.volume = 1;

        const maleVoice = pickMaleSpanishVoice();
        if (maleVoice) {
          utter.voice = maleVoice;
          utter.lang = maleVoice.lang;
        }

        let done = false;
        const finishOnce = () => {
          if (done || token !== runToken) return;
          done = true;
          handlePhaseFinished(phaseIdx, token);
        };

        utter.onend = finishOnce;
        utter.onerror = () => {
          if (done || token !== runToken) return;
          activeMode = 'muted-timer';
          scheduler.schedule(finishOnce, Math.round(phase.estimatedSec * 1000));
        };

        window.speechSynthesis.speak(utter);
      } catch (_) {
        activeMode = 'muted-timer';
        scheduler.schedule(() => {
          handlePhaseFinished(phaseIdx, token);
        }, Math.round(phase.estimatedSec * 1000));
      }
    }

    function playPhaseAudio(phase, phaseIdx, token) {
      if (activeAudio) {
        try {
          activeAudio.onended = null;
          activeAudio.onerror = null;
          activeAudio.pause();
        } catch (_) {}
        activeAudio = null;
      }

      const audio = new Audio(phase.audioSrc);
      audio.preload = 'auto';
      audio.muted = isMuted;
      activeAudio = audio;
      activeMode = 'mp3';

      audio.addEventListener('loadedmetadata', () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          phaseDurations[phaseIdx] = audio.duration;
        }
      });

      let finished = false;
      audio.onended = () => {
        if (finished || token !== runToken) return;
        finished = true;
        handlePhaseFinished(phaseIdx, token);
      };

      audio.onerror = () => {
        if (finished || token !== runToken) return;
        activeAudio = null;
        playPhaseSpeechFallback(phase, phaseIdx, token);
      };

      audio.play().catch(() => {
        if (finished || token !== runToken) return;
        activeAudio = null;
        playPhaseSpeechFallback(phase, phaseIdx, token);
      });
    }

    function startPhase(phaseIdx, token) {
      if (token !== runToken || !isRunning || isClosing) return;

      const phase = PHASES[phaseIdx];
      currentPhaseIdx = phaseIdx;
      phaseStartedElapsed = getCompletedPriorDuration(phaseIdx);
      phaseElapsedSec = 0;
      finaleShown = false;

      if (phaseBadge) phaseBadge.textContent = phase.badge;

      phaseSteps.forEach((step) => {
        const num = Number(step.dataset.step);
        step.classList.toggle('is-active', num === phase.index);
        step.classList.toggle('is-done', num < phase.index);
      });

      if (ambientVideo) {
        ambientVideo.classList.toggle('is-ambient-on', phase.index === 1);
      }

      updateCenterText(phase.kicker, phase.title, phase.subtitle, false);
      schedulePhaseBursts(phase, token);
      playPhaseAudio(phase, phaseIdx, token);
    }

    /* ========================================
       BUCLE DE PROGRESO A 60FPS SIN CORTAR AUDIO
       ======================================== */
    function tickProgress(nowMs) {
      if (!isRunning || isClosing) return;

      if (!isPaused) {
        const delta = lastRafMs ? Math.min((nowMs - lastRafMs) / 1000, 0.1) : 0;

        if (activeMode === 'mp3' && activeAudio && Number.isFinite(activeAudio.currentTime)) {
          phaseElapsedSec = activeAudio.currentTime;
        } else {
          phaseElapsedSec += delta;
        }

        // En Fase 4, destacar el titular final sincronizado con la locución
        const curPhase = PHASES[currentPhaseIdx];
        if (
          curPhase &&
          curPhase.finaleTitle &&
          !finaleShown &&
          phaseElapsedSec >= curPhase.finaleTitleAtSec
        ) {
          finaleShown = true;
          updateCenterText(
            'PROTOCOLO COMPLETADO // XVY_CORE',
            curPhase.finaleTitle,
            curPhase.subtitle,
            true
          );
        }

        const total = getTotalEstimatedDuration();
        const globalElapsed = Math.min(phaseStartedElapsed + phaseElapsedSec, total);
        const ratio = total > 0 ? globalElapsed / total : 0;

        if (progressFill) {
          progressFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
        }
        if (timecodeEl) {
          timecodeEl.textContent = `${formatSec(globalElapsed)} / ${formatSec(total)}`;
        }
      }

      lastRafMs = nowMs;
      rafId = requestAnimationFrame(tickProgress);
    }

    /* ========================================
       CONTROLES: PAUSAR, SILENCIAR, SALTAR, REPETIR
       ======================================== */
    function updatePauseUI() {
      stage.classList.toggle('is-paused', isPaused);
      if (pauseBtn) {
        pauseBtn.setAttribute('aria-pressed', String(isPaused));
        pauseBtn.setAttribute('aria-label', isPaused ? 'Reanudar animación e intro' : 'Pausar animación e intro');
      }
      if (pauseIcon) pauseIcon.textContent = isPaused ? '▶' : '⏸';
      if (pauseText) pauseText.textContent = isPaused ? 'Reanudar' : 'Pausar';
    }

    function togglePause() {
      if (!isRunning || isClosing) return;
      isPaused = !isPaused;
      updatePauseUI();

      if (isPaused) {
        scheduler.pauseAll();
        try {
          activeAudio?.pause();
          ambientVideo?.pause();
          if ('speechSynthesis' in window && window.speechSynthesis.speaking) {
            window.speechSynthesis.pause();
          }
          if (audioCtx && audioCtx.state === 'running') {
            audioCtx.suspend().catch(() => {});
          }
        } catch (_) {}
      } else {
        lastRafMs = performance.now();
        scheduler.resumeAll();
        try {
          activeAudio?.play().catch(() => {});
          if (currentPhaseIdx === 0 && ambientVideo?.getAttribute('src')) {
            ambientVideo.play().catch(() => {});
          }
          if ('speechSynthesis' in window && window.speechSynthesis.paused && !isMuted) {
            window.speechSynthesis.resume();
          }
          if (audioCtx && audioCtx.state === 'suspended' && !isMuted) {
            audioCtx.resume().catch(() => {});
          }
        } catch (_) {}
      }
    }

    function updateMuteUI() {
      if (!muteBtn || !muteIcon) return;
      muteIcon.textContent = isMuted ? '🔇' : '🔊';
      muteBtn.setAttribute('aria-pressed', String(isMuted));
      muteBtn.setAttribute('aria-label', isMuted ? 'Activar audio' : 'Silenciar audio');
    }

    function toggleMute() {
      isMuted = !isMuted;
      updateMuteUI();

      // Si reproducimos MP3, mantenerlo corriendo silenciado preserva el evento exacto ended
      if (activeAudio) {
        activeAudio.muted = isMuted;
      }

      if (isMuted) {
        if ('speechSynthesis' in window && activeMode === 'speech') {
          try {
            window.speechSynthesis.cancel();
          } catch (_) {}
          const remSec = Math.max(1.5, PHASES[currentPhaseIdx].estimatedSec - phaseElapsedSec);
          const token = runToken;
          activeMode = 'muted-timer';
          scheduler.schedule(() => handlePhaseFinished(currentPhaseIdx, token), Math.round(remSec * 1000));
        }
        if (audioCtx && masterGain && audioCtx.state === 'running') {
          try {
            const now = audioCtx.currentTime;
            masterGain.gain.cancelScheduledValues(now);
            masterGain.gain.setValueAtTime(0.0001, now);
          } catch (_) {}
        }
      } else if (audioCtx && masterGain && audioCtx.state === 'running' && !isPaused) {
        try {
          const now = audioCtx.currentTime;
          masterGain.gain.cancelScheduledValues(now);
          masterGain.gain.linearRampToValueAtTime(0.022, now + 0.15);
        } catch (_) {}
      }
    }

    function ensureAmbientVideo() {
      if (!ambientVideo || isVideoLoaded) return;
      const src = ambientVideo.dataset.src;
      if (src) {
        ambientVideo.setAttribute('src', src);
        ambientVideo.load();
        isVideoLoaded = true;
      }
    }

    function closeToPortfolio(instant = false) {
      if (isClosing || overlay.hidden) return;
      isClosing = true;
      isRunning = false;
      isPaused = false;
      runToken += 1;

      markSeen();
      cancelAnimationFrame(rafId);
      scheduler.clearAll();
      stopAllAudioImmediate();
      clearMeteorsImmediate();
      updatePauseUI();

      try {
        ambientVideo?.pause();
        ambientVideo?.classList.remove('is-ambient-on');
      } catch (_) {}

      overlay.classList.add('is-exiting');

      const resumenBtn = document.querySelector('.sidebar-nav-btn[data-nav="resumen"]');
      if (resumenBtn && !resumenBtn.classList.contains('is-active')) {
        resumenBtn.click();
      }

      const finish = () => {
        overlay.hidden = true;
        overlay.classList.remove('is-exiting');
        document.documentElement.classList.add('intro-dismissed');
        document.body.style.overflow = '';
        isClosing = false;
      };

      if (instant || prefersReducedMotion) {
        finish();
      } else {
        window.setTimeout(finish, 460);
      }
    }

    function startJarvisSequence() {
      runToken += 1;
      const token = runToken;

      isClosing = false;
      isRunning = true;
      isPaused = false;
      currentPhaseIdx = 0;
      phaseElapsedSec = 0;
      phaseStartedElapsed = 0;
      finaleShown = false;

      scheduler.clearAll();
      stopAllAudioImmediate();
      clearMeteorsImmediate();
      updatePauseUI();

      gate.hidden = true;
      stage.hidden = false;

      startSubtleAmbience();
      ensureAmbientVideo();
      if (ambientVideo) {
        try {
          ambientVideo.currentTime = 0;
          ambientVideo.play().catch(() => {});
        } catch (_) {}
      }

      startPhase(0, token);
      lastRafMs = performance.now();
      rafId = requestAnimationFrame(tickProgress);
      skipBtn?.focus();
    }

    function openOverlay(autoStart = false) {
      isClosing = false;
      document.documentElement.classList.remove('intro-dismissed');
      overlay.hidden = false;
      overlay.classList.remove('is-exiting');
      document.body.style.overflow = 'hidden';

      if (autoStart) {
        startJarvisSequence();
      } else {
        gate.hidden = false;
        stage.hidden = true;
        startBtn?.focus();
      }
    }

    // Hook liviano de inspección de fase para QA visual sin alterar el flujo real
    window.__jarvisIntroInspectPhase = function (phaseIdx) {
      if (!isRunning) return;
      runToken += 1;
      const token = runToken;
      scheduler.clearAll();
      clearMeteorsImmediate();
      startPhase(Math.max(0, Math.min(phaseIdx, PHASES.length - 1)), token);
    };

    window.__jarvisIntroGetState = function () {
      return {
        isRunning,
        isPaused,
        isMuted,
        currentPhaseIdx: currentPhaseIdx + 1,
        activeMode,
        audioSrc: activeAudio ? activeAudio.getAttribute('src') || activeAudio.src : null,
        audioPaused: activeAudio ? activeAudio.paused : null,
        audioMuted: activeAudio ? activeAudio.muted : null,
        audioDuration: activeAudio && Number.isFinite(activeAudio.duration) ? Number(activeAudio.duration.toFixed(2)) : null
      };
    };

    // Eventos
    startBtn?.addEventListener('click', startJarvisSequence);
    directBtn?.addEventListener('click', () => closeToPortfolio(false));
    skipBtn?.addEventListener('click', () => closeToPortfolio(false));
    pauseBtn?.addEventListener('click', togglePause);
    muteBtn?.addEventListener('click', toggleMute);

    replayBtn?.addEventListener('click', () => {
      openOverlay(true);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !overlay.hidden && !document.documentElement.classList.contains('intro-dismissed')) {
        closeToPortfolio(false);
      }
    });

    if ('speechSynthesis' in window && typeof window.speechSynthesis.getVoices === 'function') {
      window.speechSynthesis.getVoices();
    }

    updateMuteUI();
    updatePauseUI();

    if (hasBeenSeen() || prefersReducedMotion) {
      overlay.hidden = true;
      document.documentElement.classList.add('intro-dismissed');
    } else {
      openOverlay(false);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initJarvisIntro);
  } else {
    initJarvisIntro();
  }
})();
