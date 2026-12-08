/**
 * AMBIENT-AUDIO.JS
 * Instancia global persistente de música ambiental sutil a bajo volumen (~0.15)
 * con control 100% MANUAL en todo el portafolio y en la Introducción 3D.
 *
 * Reglas estrictas:
 * - Instancia única global (window.__xvyAmbientSingleton) que nunca se destruye ni reinicia
 *   al cambiar entre Resumen, Proyectos Estrella, Certificaciones, Contacto, hacer scroll
 *   o abrir/cerrar la Introducción 3D.
 * - Reproduce ./assets/audio/intro-ambient.mp3 (o .ogg) en bucle suave con fade-in de 1.2s
 *   (respaldo automático a pad sereno Web Audio API si el archivo falla).
 * - CERO apagados o reinicios automáticos: una vez encendido por el visitante, solo se
 *   detiene cuando el propio usuario pulsa manualmente un botón [data-ambient-toggle].
 */

(function () {
  'use strict';

  const TARGET_VOLUME = 0.15;
  const FADE_IN_SEC = 1.2;
  const MANUAL_FADE_OUT_SEC = 0.45;

  // Instancia global persistente única
  const store =
    window.__xvyAmbientSingleton ||
    (window.__xvyAmbientSingleton = {
      instanceId: 'xvy-ambient-global-v2',
      initialized: false,
      configLoaded: false,
      audioFileEnabled: true,
      audioFileSrc: './assets/audio/intro-ambient.mp3',
      playing: false,
      audioCtx: null,
      masterGain: null,
      activeNodes: [],
      stopTimer: null,
      htmlAudio: null,
      htmlFadeRaf: null,
      triedOggFallback: false
    });

  async function loadConfig() {
    if (store.configLoaded) return;
    store.configLoaded = true;
    try {
      const res = await fetch('data/media-config.json', { cache: 'no-cache' });
      if (!res.ok) return;
      const data = await res.json();
      if (data && typeof data.ambientAudioEnabled === 'boolean') {
        store.audioFileEnabled = data.ambientAudioEnabled;
      }
      if (data && typeof data.ambientAudioSrc === 'string' && data.ambientAudioSrc.trim()) {
        store.audioFileSrc = data.ambientAudioSrc.trim();
      }
    } catch (_) {
      // Mantener respaldo por defecto hacia ./assets/audio/intro-ambient.mp3
    }
  }

  function syncButtonsUI() {
    const buttons = document.querySelectorAll('[data-ambient-toggle]');
    buttons.forEach((btn) => {
      btn.classList.toggle('is-active', store.playing);
      btn.setAttribute('aria-pressed', String(store.playing));

      const stateText = btn.querySelector('.js-ambient-state');
      if (stateText) {
        stateText.textContent = store.playing ? 'ON' : 'OFF';
      }

      const fullLabel = store.playing
        ? 'Silenciar música ambiental'
        : 'Activar música ambiental suave';
      btn.setAttribute('aria-label', fullLabel);
      btn.setAttribute(
        'title',
        store.playing ? 'Música ambiental: ON' : 'Música ambiental: OFF'
      );
    });
  }

  function clearStopTimer() {
    if (store.stopTimer) {
      window.clearTimeout(store.stopTimer);
      store.stopTimer = null;
    }
  }

  function cancelHtmlFade() {
    if (store.htmlFadeRaf) {
      cancelAnimationFrame(store.htmlFadeRaf);
      store.htmlFadeRaf = null;
    }
  }

  function teardownSynthNodes() {
    store.activeNodes.forEach((node) => {
      try {
        if (typeof node.stop === 'function') node.stop();
      } catch (_) {}
      try {
        if (typeof node.disconnect === 'function') node.disconnect();
      } catch (_) {}
    });
    store.activeNodes = [];
    if (store.masterGain) {
      try {
        store.masterGain.disconnect();
      } catch (_) {}
      store.masterGain = null;
    }
  }

  function startWebAudioPad() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    if (!store.audioCtx) {
      store.audioCtx = new AudioCtx();
    }
    if (store.audioCtx.state === 'suspended') {
      store.audioCtx.resume().catch(() => {});
    }

    clearStopTimer();
    teardownSynthNodes();

    const now = store.audioCtx.currentTime;

    const lowpass = store.audioCtx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(380, now);
    lowpass.Q.setValueAtTime(0.7, now);

    const lfo = store.audioCtx.createOscillator();
    const lfoGain = store.audioCtx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.065, now);
    lfoGain.gain.setValueAtTime(70, now);
    lfo.connect(lfoGain);
    lfoGain.connect(lowpass.frequency);
    lfo.start(now);

    store.masterGain = store.audioCtx.createGain();
    store.masterGain.gain.setValueAtTime(0.0001, now);
    store.masterGain.gain.linearRampToValueAtTime(TARGET_VOLUME, now + FADE_IN_SEC);

    lowpass.connect(store.masterGain);
    store.masterGain.connect(store.audioCtx.destination);

    const voices = [
      { freq: 110.0, type: 'sine', detune: -2, gain: 0.34 },
      { freq: 164.81, type: 'triangle', detune: 2.5, gain: 0.16 },
      { freq: 220.0, type: 'sine', detune: -3, gain: 0.2 },
      { freq: 246.94, type: 'sine', detune: 2, gain: 0.14 },
      { freq: 329.63, type: 'sine', detune: -1.5, gain: 0.11 }
    ];

    store.activeNodes.push(lowpass, lfo, lfoGain);

    voices.forEach((v) => {
      const osc = store.audioCtx.createOscillator();
      const vGain = store.audioCtx.createGain();
      osc.type = v.type;
      osc.frequency.setValueAtTime(v.freq, now);
      osc.detune.setValueAtTime(v.detune, now);
      vGain.gain.setValueAtTime(v.gain, now);

      osc.connect(vGain);
      vGain.connect(lowpass);
      osc.start(now);
      store.activeNodes.push(osc, vGain);
    });

    return true;
  }

  function rampHtmlAudio(targetVol, durationMs, onComplete) {
    if (!store.htmlAudio) return;
    cancelHtmlFade();

    const startVol = store.htmlAudio.volume;
    const startTime = performance.now();

    function step(now) {
      if (!store.htmlAudio) {
        store.htmlFadeRaf = null;
        return;
      }
      const progress = Math.min((now - startTime) / Math.max(durationMs, 16), 1);
      const nextVol = startVol + (targetVol - startVol) * progress;
      store.htmlAudio.volume = Math.max(0, Math.min(1, nextVol));

      if (progress < 1) {
        store.htmlFadeRaf = requestAnimationFrame(step);
      } else {
        store.htmlFadeRaf = null;
        if (typeof onComplete === 'function') onComplete();
      }
    }

    store.htmlFadeRaf = requestAnimationFrame(step);
  }

  function ensureHtmlAudio() {
    if (store.htmlAudio) return store.htmlAudio;

    const audio = new Audio(store.audioFileSrc);
    audio.loop = true;
    audio.preload = 'none';
    audio.volume = 0;

    audio.addEventListener('error', () => {
      if (!store.triedOggFallback && /\.mp3$/i.test(store.audioFileSrc)) {
        store.triedOggFallback = true;
        audio.src = store.audioFileSrc.replace(/\.mp3$/i, '.ogg');
        audio.load();
        if (store.playing) {
          audio.play().catch(() => {
            store.audioFileEnabled = false;
            store.htmlAudio = null;
            if (store.playing) startWebAudioPad();
          });
        }
        return;
      }
      store.audioFileEnabled = false;
      store.htmlAudio = null;
      if (store.playing) {
        startWebAudioPad();
      }
    });

    store.htmlAudio = audio;
    return audio;
  }

  function startFileAudio() {
    const audio = ensureHtmlAudio();
    cancelHtmlFade();
    clearStopTimer();

    if (audio.paused) {
      audio.volume = 0;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (store.playing) {
              rampHtmlAudio(TARGET_VOLUME, FADE_IN_SEC * 1000);
            }
          })
          .catch(() => {
            if (store.playing) startWebAudioPad();
          });
      } else {
        rampHtmlAudio(TARGET_VOLUME, FADE_IN_SEC * 1000);
      }
    } else {
      // Ya está reproduciéndose (por ejemplo, si el usuario reactivó durante un fade-out)
      rampHtmlAudio(TARGET_VOLUME, FADE_IN_SEC * 1000);
    }

    return true;
  }

  function start(options = {}) {
    const { fromUserGesture = true } = options;
    if (!fromUserGesture) return false;
    if (store.playing) return true;

    store.playing = true;
    syncButtonsUI();

    if (store.audioFileEnabled) {
      startFileAudio();
    } else {
      startWebAudioPad();
    }
    return true;
  }

  function stop(options = {}) {
    const { fadeSec = MANUAL_FADE_OUT_SEC } = options;
    if (!store.playing && !store.activeNodes.length && (!store.htmlAudio || store.htmlAudio.paused)) {
      syncButtonsUI();
      return;
    }

    store.playing = false;
    syncButtonsUI();
    clearStopTimer();

    if (store.htmlAudio && !store.htmlAudio.paused) {
      const targetAudio = store.htmlAudio;
      rampHtmlAudio(0, fadeSec * 1000, () => {
        if (!store.playing && targetAudio) {
          try {
            targetAudio.pause();
          } catch (_) {}
        }
      });
    }

    if (store.audioCtx && store.masterGain) {
      try {
        const now = store.audioCtx.currentTime;
        store.masterGain.gain.cancelScheduledValues(now);
        store.masterGain.gain.setValueAtTime(Math.max(store.masterGain.gain.value, 0.0001), now);
        store.masterGain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
      } catch (_) {}

      store.stopTimer = window.setTimeout(() => {
        if (!store.playing) teardownSynthNodes();
      }, Math.round(fadeSec * 1000) + 40);
    } else {
      teardownSynthNodes();
    }
  }

  function toggle() {
    if (store.playing) {
      stop({ fadeSec: MANUAL_FADE_OUT_SEC });
    } else {
      start({ fromUserGesture: true });
    }
  }

  function initAmbientAudio() {
    loadConfig();
    syncButtonsUI();

    if (!store.initialized) {
      store.initialized = true;

      // Control estrictamente manual: SOLO los botones [data-ambient-toggle] activan o silencian
      document.addEventListener('click', (event) => {
        const toggleBtn = event.target.closest('[data-ambient-toggle]');
        if (!toggleBtn) return;
        event.stopPropagation();
        toggle();
      });
    }

    window.AmbientAudio = {
      start,
      stop: () => stop({ fadeSec: MANUAL_FADE_OUT_SEC }),
      toggle,
      isPlaying: () => store.playing,
      getState: () => ({
        instanceId: store.instanceId,
        playing: store.playing,
        mode: store.audioFileEnabled ? 'file' : 'webaudio',
        src: store.audioFileSrc,
        targetVolume: TARGET_VOLUME,
        currentVolume: store.htmlAudio ? Number(store.htmlAudio.volume.toFixed(3)) : 0,
        currentTime: store.htmlAudio ? Number(store.htmlAudio.currentTime.toFixed(2)) : 0,
        paused: store.htmlAudio ? store.htmlAudio.paused : true,
        readyState: store.htmlAudio ? store.htmlAudio.readyState : 0
      })
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAmbientAudio);
  } else {
    initAmbientAudio();
  }
})();
