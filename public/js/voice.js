window.Tunas = window.Tunas || {};
(function (T) {
  "use strict";

  const STORAGE_KEY = "tunas.voice.v1";
  let enabled = true;
  try {
    if (localStorage.getItem(STORAGE_KEY) === "off") enabled = false;
  } catch (e) {}

  let voices = [];
  let indoVoice = null;
  let speakToken = 0;

  function pickVoice() {
    voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
    indoVoice = voices.find(function (voice) {
      return String(voice.lang).toLowerCase() === "id-id";
    }) || voices.find(function (voice) {
      return String(voice.lang).toLowerCase().indexOf("id") === 0;
    }) || null;
  }

  function init() {
    if (!window.speechSynthesis) return;
    pickVoice();
    window.speechSynthesis.onvoiceschanged = pickVoice;
  }

  function speak(text, options) {
    if (!enabled || !text || !window.speechSynthesis) return;
    const opts = options || {};
    try {
      speakToken += 1;
      const token = speakToken;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(String(text));
      utter.lang = "id-ID";
      utter.rate = opts.rate || 0.94;
      utter.pitch = opts.pitch || 1.06;
      utter.volume = 1;
      if (indoVoice) utter.voice = indoVoice;
      utter.onend = function () {
        if (token === speakToken && typeof opts.onend === "function") opts.onend();
      };
      utter.onerror = function () {
        if (token === speakToken && typeof opts.onerror === "function") opts.onerror();
      };
      window.speechSynthesis.speak(utter);
    } catch (e) {}
  }

  function stop() {
    speakToken += 1;
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
  }

  function setEnabled(value) {
    enabled = Boolean(value);
    try { localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off"); } catch (e) {}
    if (!enabled) stop();
    Sfx.setEnabled(enabled);
    document.dispatchEvent(new CustomEvent("voicechange", { detail: { enabled: enabled } }));
  }

  function toggle() {
    setEnabled(!enabled);
    if (enabled) speak("Suara panduan aktif.");
    return enabled;
  }

  function unlock() {
    if (!window.speechSynthesis) return;
    try {
      const utter = new SpeechSynthesisUtterance(" ");
      utter.volume = 0;
      window.speechSynthesis.speak(utter);
      window.speechSynthesis.cancel();
    } catch (e) {}
  }

  const Voice = {
    init: init,
    speak: speak,
    stop: stop,
    setEnabled: setEnabled,
    toggle: toggle,
    unlock: unlock,
    get enabled() { return enabled; },
    get hasIndonesianVoice() { return Boolean(indoVoice); },
    get hasSpeech() { return Boolean(window.speechSynthesis); }
  };

  let audioCtx = null;
  let sfxEnabled = enabled;

  function context() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function note(freq, start, duration, type, volume) {
    const ctx = context();
    if (!ctx || !sfxEnabled) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
    const level = volume === undefined ? 0.045 : volume;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime + start);
    gain.gain.exponentialRampToValueAtTime(level, ctx.currentTime + start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(ctx.currentTime + start);
    osc.stop(ctx.currentTime + start + duration + 0.02);
  }

  const Sfx = {
    setEnabled: function (value) { sfxEnabled = Boolean(value); },
    tap: function () { note(520, 0, 0.07, "triangle", 0.03); },
    pop: function () { note(660, 0, 0.09, "sine", 0.04); },
    correct: function () {
      note(523.25, 0, 0.12, "sine", 0.05);
      note(659.25, 0.09, 0.14, "sine", 0.045);
      note(783.99, 0.18, 0.2, "sine", 0.04);
    },
    wrong: function () {
      note(220, 0, 0.12, "triangle", 0.035);
      note(185, 0.11, 0.16, "triangle", 0.03);
    },
    win: function () {
      note(523.25, 0, 0.12, "triangle", 0.045);
      note(659.25, 0.11, 0.12, "triangle", 0.045);
      note(783.99, 0.22, 0.12, "triangle", 0.045);
      note(1046.5, 0.33, 0.26, "triangle", 0.04);
    }
  };

  Voice.init();
  T.voice = Voice;
  T.sfx = Sfx;
})(window.Tunas);
