/**
 * JARVIS-AUDIO.JS
 * Motor unificado de narración masculina J.A.R.V.I.S. (4 Fases sincronizadas sin cortes)
 * - Reproduce secuencialmente assets/audio/fase1.mp3 a fase4.mp3.
 * - Respaldo estricto de voz masculina en español en speechSynthesis prohibiendo voces femeninas.
 * - PROHIBIDO usar setTimeout fijos que corten la voz: cada transición de fase se dispara
 *   únicamente por el evento real `ended` / `onend` + 400ms de pausa natural (500ms tras Fase 4).
 * - Sincroniza estado y tiempo real de fase con la Coreografía 3D (js/studio-3d.js).
 */

(function () {
  'use strict';

  const PHASE_GAP_MS = 400; // Pausa natural exacta tras cada bloque (ended/onend)
  const FINAL_END_PAUSE_MS = 500; // Pausa natural al finalizar la Fase 4 antes de entrar al portafolio

  // Exclusión estricta de voces femeninas en el respaldo speechSynthesis
  const FEMALE_VOICE_REGEX =
    /helena|sabina|laura|elvira|dalia|paulina|monica|mónica|camila|sofia|sofía|paloma|lucia|lucía|elena|maria|maría|carmen|isabel|conchita|penelope|ximena|valeria|female|woman|google español(?!.*(male|hombre|jorge|alvaro|diego))/i;

  const MALE_VOICE_REGEX =
    /alvaro|álvaro|jorge|pablo|raul|raúl|alex|diego|tomas|tomás|carlos|alonso|emilio|enrique|mateo|male|hombre|masculin/i;

  const PHASES = [
    {
      index: 1,
      audioSrc: 'assets/audio/fase1.mp3',
      estimatedSec: 13.34,
      label: 'FASE 01 / 04 · BIENVENIDA',
      subtitle:
        'Hola, muchas gracias por entrar a mi portafolio. Espero que te guste el diseño. En este breve recorrido te contaré un poco sobre mí: quién soy, qué estoy estudiando y a qué me dedico.',
      speech:
        'Hola, muchas gracias por entrar a mi portafolio. Espero que te guste el diseño. En este breve recorrido te contaré un poco sobre mí: quién soy, qué estoy estudiando y a qué me dedico.'
    },
    {
      index: 2,
      audioSrc: 'assets/audio/fase2.mp3',
      estimatedSec: 10.9,
      label: 'FASE 02 / 04 · PERFIL Y LENGUAJES',
      subtitle:
        'Estudiante de Ingeniería de Software en el Décimo Superior, desarrolla soluciones sólidas con Java, C++, TypeScript, JavaScript, Python y SQL.',
      speech:
        'Estudiante de Ingeniería de Software en el Décimo Superior, desarrolla soluciones sólidas con Java, C más más, TypeScript, JavaScript, Python y SQL.'
    },
    {
      index: 3,
      audioSrc: 'assets/audio/fase3.mp3',
      estimatedSec: 11.2,
      label: 'FASE 03 / 04 · EXPERIENCIA, FORENSE Y DATOS',
      subtitle:
        'Su experiencia abarca desde la recuperación forense con PC-3000, UFS Explorer y R-Studio, hasta dashboards estratégicos en Power BI y análisis con Pandas.',
      speech:
        'Su experiencia abarca desde la recuperación forense con PC-3000, UFS Explorer y R-Studio, hasta dashboards estratégicos en Power BI y análisis con Pandas.'
    },
    {
      index: 4,
      audioSrc: 'assets/audio/fase4.mp3',
      estimatedSec: 10.8,
      label: 'FASE 04 / 04 · CERTIFICACIONES Y CIERRE',
      subtitle:
        'Respaldado por certificaciones de Microsoft, AWS y Cisco. Porque si lo puedes imaginar, se puede construir. Adelante.',
      speech:
        'Respaldado por certificaciones de Microsoft, A W S y Cisco. Porque si lo puedes imaginar, se puede construir. Adelante.'
    }
  ];

  let isRunning = false;
  let isPaused = false;
  let isMuted = false;
  let source = null; // 'studio3d' | 'footer'
  let currentPhaseIdx = 0;
  let activeAudio = null;
  let primedAudio = null;
  let activeMode = 'none'; // 'mp3' | 'speech' | 'silent-fallback'
  let gapTimer = null;
  let runToken = 0;
  let lastCompleted = false;

  // Seguimiento de tiempo de la fase actual para sincronizar animaciones CanvasTexture y órbita 360°
  let phaseStartPerfMs = 0;
  let phasePausedAccumMs = 0;
  let pauseStartedPerfMs = 0;
  let activeDurationSec = PHASES[0].estimatedSec;

  const listeners = new Set();

  function getPhaseTiming() {
    const phase = PHASES[currentPhaseIdx] || PHASES[0];
    if (!isRunning) {
      return {
        phaseIndex: 0,
        elapsedSec: 0,
        durationSec: phase.estimatedSec,
        progress: 0
      };
    }

    let elapsedSec = 0;
    let durationSec = activeDurationSec || phase.estimatedSec;

    if (activeMode === 'mp3' && activeAudio && Number.isFinite(activeAudio.currentTime)) {
      elapsedSec = activeAudio.currentTime;
      if (Number.isFinite(activeAudio.duration) && activeAudio.duration > 0) {
        durationSec = activeAudio.duration;
      }
    } else {
      const now = isPaused ? pauseStartedPerfMs : performance.now();
      elapsedSec = Math.max(0, (now - phaseStartPerfMs - phasePausedAccumMs) / 1000);
    }

    return {
      phaseIndex: phase.index,
      elapsedSec,
      durationSec,
      progress: durationSec > 0 ? Math.min(1, elapsedSec / durationSec) : 0
    };
  }

  function getSnapshot() {
    const phase = PHASES[currentPhaseIdx] || PHASES[0];
    return {
      isRunning,
      isPaused,
      isMuted,
      source,
      completed: lastCompleted,
      phaseIndex: phase.index,
      phaseLabel: `J.A.R.V.I.S. · ${phase.label}`,
      subtitle: phase.subtitle,
      activeMode
    };
  }

  function notify() {
    const snap = getSnapshot();
    listeners.forEach((fn) => {
      try {
        fn(snap);
      } catch (_) {}
    });
  }

  function pickMaleSpanishVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const spanishNonFemale = voices.filter(
      (v) => /^es/i.test(v.lang) && !FEMALE_VOICE_REGEX.test(v.name)
    );
    const explicitMale = spanishNonFemale.find((v) => MALE_VOICE_REGEX.test(v.name));
    return explicitMale || spanishNonFemale[0] || null;
  }

  function cleanupAudio() {
    if (gapTimer) {
      clearTimeout(gapTimer);
      gapTimer = null;
    }
    if (activeAudio) {
      try {
        activeAudio.onended = null;
        activeAudio.onerror = null;
        activeAudio.onloadedmetadata = null;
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
    activeMode = 'none';
  }

  function handlePhaseEnded(phaseIdx, token) {
    if (token !== runToken || !isRunning) return;

    if (phaseIdx >= PHASES.length - 1) {
      // Cierre natural del recorrido tras terminar la última frase (+ 500ms)
      gapTimer = window.setTimeout(() => {
        if (token !== runToken) return;
        stop(true);
      }, FINAL_END_PAUSE_MS);
      return;
    }

    // Pausa natural exacta de 400ms tras ended / onend antes de iniciar la siguiente fase
    gapTimer = window.setTimeout(() => {
      if (token === runToken && isRunning && !isPaused) {
        playPhase(phaseIdx + 1, token);
      }
    }, PHASE_GAP_MS);
  }

  function playSpeechFallback(phase, phaseIdx, token) {
    if (token !== runToken || !isRunning) return;

    if (isMuted || !('speechSynthesis' in window)) {
      activeMode = 'silent-fallback';
      gapTimer = window.setTimeout(
        () => handlePhaseEnded(phaseIdx, token),
        Math.round(phase.estimatedSec * 1000)
      );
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
      const onFinish = () => {
        if (done || token !== runToken) return;
        done = true;
        handlePhaseEnded(phaseIdx, token);
      };

      utter.onend = onFinish;
      utter.onerror = () => {
        if (done || token !== runToken) return;
        activeMode = 'silent-fallback';
        gapTimer = window.setTimeout(onFinish, Math.round(phase.estimatedSec * 1000));
      };

      window.speechSynthesis.speak(utter);
    } catch (_) {
      activeMode = 'silent-fallback';
      gapTimer = window.setTimeout(
        () => handlePhaseEnded(phaseIdx, token),
        Math.round(phase.estimatedSec * 1000)
      );
    }
  }

  function playPhase(phaseIdx, token) {
    if (token !== runToken || !isRunning) return;
    cleanupAudio();

    currentPhaseIdx = phaseIdx;
    const phase = PHASES[phaseIdx];
    activeDurationSec = phase.estimatedSec;
    phaseStartPerfMs = performance.now();
    phasePausedAccumMs = 0;
    pauseStartedPerfMs = 0;

    let audio = null;
    if (phaseIdx === 0 && primedAudio) {
      audio = primedAudio;
      primedAudio = null;
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch (_) {}
    } else {
      audio = new Audio(phase.audioSrc);
      audio.preload = 'auto';
    }
    audio.muted = isMuted;
    activeAudio = audio;
    activeMode = 'mp3';

    notify();

    audio.onloadedmetadata = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        activeDurationSec = audio.duration;
      }
    };

    let finished = false;
    audio.onended = () => {
      if (finished || token !== runToken) return;
      finished = true;
      handlePhaseEnded(phaseIdx, token);
    };

    audio.onerror = () => {
      if (finished || token !== runToken) return;
      activeAudio = null;
      playSpeechFallback(phase, phaseIdx, token);
    };

    audio.play().catch(() => {
      if (finished || token !== runToken) return;
      activeAudio = null;
      playSpeechFallback(phase, phaseIdx, token);
    });
  }

  function primeAudio() {
    try {
      const candidate = new Audio(PHASES[0].audioSrc);
      candidate.preload = 'auto';
      candidate.muted = true;
      const playPromise = candidate.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (candidate === activeAudio) return;
            candidate.pause();
            candidate.currentTime = 0;
            candidate.muted = isMuted;
            primedAudio = candidate;
          })
          .catch(() => {
            primedAudio = null;
          });
      }
    } catch (_) {
      primedAudio = null;
    }
  }

  function start(triggerSource) {
    runToken += 1;
    const token = runToken;
    cleanupAudio();

    isRunning = true;
    isPaused = false;
    lastCompleted = false;
    source = triggerSource || 'studio3d';
    currentPhaseIdx = 0;

    notify();
    playPhase(0, token);
  }

  function stop(completedNaturally) {
    const prevSource = source;
    runToken += 1;
    primedAudio = null;
    cleanupAudio();
    isRunning = false;
    isPaused = false;
    lastCompleted = Boolean(completedNaturally);
    source = completedNaturally ? prevSource : null;
    notify();
    source = null;
    lastCompleted = false;
  }

  function toggle(triggerSource) {
    const src = triggerSource || 'footer';
    if (isRunning && source === src) {
      stop(false);
    } else {
      start(src);
    }
  }

  function togglePause() {
    if (!isRunning) return;
    isPaused = !isPaused;
    if (isPaused) {
      pauseStartedPerfMs = performance.now();
      try {
        activeAudio?.pause();
        if ('speechSynthesis' in window && window.speechSynthesis.speaking) {
          window.speechSynthesis.pause();
        }
      } catch (_) {}
    } else {
      if (pauseStartedPerfMs > 0) {
        phasePausedAccumMs += performance.now() - pauseStartedPerfMs;
        pauseStartedPerfMs = 0;
      }
      try {
        activeAudio?.play().catch(() => {});
        if ('speechSynthesis' in window && window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
      } catch (_) {}
    }
    notify();
  }

  function toggleMute() {
    isMuted = !isMuted;
    if (activeAudio) {
      activeAudio.muted = isMuted;
    }
    if (isMuted && activeMode === 'speech' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
    notify();
  }

  // Utilidad liviana de inspección de fase para QA visual sin modificar la sincronización real
  function jumpToPhase(phaseIdx) {
    if (!isRunning) return;
    const clamped = Math.max(0, Math.min(PHASES.length - 1, Number(phaseIdx) || 0));
    runToken += 1;
    playPhase(clamped, runToken);
  }

  function subscribe(fn) {
    if (typeof fn !== 'function') return () => {};
    listeners.add(fn);
    fn(getSnapshot());
    return () => listeners.delete(fn);
  }

  if ('speechSynthesis' in window && typeof window.speechSynthesis.getVoices === 'function') {
    window.speechSynthesis.getVoices();
  }

  window.JarvisEngine = {
    primeAudio,
    start,
    stop: () => stop(false),
    toggle,
    togglePause,
    toggleMute,
    jumpToPhase,
    subscribe,
    isActive: () => isRunning,
    getSource: () => source,
    getPhaseTiming,
    getSnapshot,
    PHASES_COUNT: PHASES.length,
    PHASE_GAP_MS,
    FINAL_END_PAUSE_MS
  };
})();
