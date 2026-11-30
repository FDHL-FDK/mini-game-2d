window.Tunas = window.Tunas || {};
(function (T) {
  "use strict";

  const voiceBtn = document.getElementById("voiceBtn");
  const guideBtn = document.getElementById("guideBtn");
  const historyBtn = document.getElementById("historyBtn");
  const brandLink = document.getElementById("brandLink");

  function syncVoice() {
    if (!voiceBtn) return;
    const on = T.voice.enabled;
    voiceBtn.setAttribute("aria-pressed", on ? "true" : "false");
    voiceBtn.setAttribute("aria-label", on ? "Matikan suara panduan" : "Nyalakan suara panduan");
    document.body.classList.toggle("voice-off", !on);
  }

  if (brandLink) {
    brandLink.addEventListener("click", function (e) {
      e.preventDefault();
      T.go("home");
    });
  }
  if (guideBtn) {
    guideBtn.addEventListener("click", function () {
      T.go("guide");
    });
  }
  if (historyBtn) {
    historyBtn.addEventListener("click", function () {
      T.go("history");
    });
  }
  if (voiceBtn) {
    voiceBtn.addEventListener("click", function () {
      T.voice.unlock();
      T.voice.toggle();
    });
  }

  document.addEventListener("voicechange", syncVoice);
  syncVoice();
  T.draw();
})(window.Tunas);
