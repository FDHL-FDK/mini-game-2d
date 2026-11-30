window.Tunas = window.Tunas || {};
(function (T) {
  "use strict";

  const STORE = "tunas.kpsp.v1";
  const app = document.getElementById("app");
  const toastEl = document.getElementById("toast");
  const topbar = document.getElementById("topbar");
  const guideBtn = document.getElementById("guideBtn");
  const historyBtn = document.getElementById("historyBtn");

  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

  function load() {
    try {
      const raw = localStorage.getItem(STORE);
      if (raw) {
        const data = JSON.parse(raw);
        return {
          profile: data.profile || { name: "", birth: "" },
          history: Array.isArray(data.history) ? data.history : []
        };
      }
    } catch (e) {}
    return { profile: { name: "", birth: "" }, history: [] };
  }

  function saveStore() {
    try {
      localStorage.setItem(STORE, JSON.stringify({ profile: T.state.profile, history: T.state.history }));
    } catch (e) {
      T.toast("Riwayat tidak bisa disimpan di perangkat ini.");
    }
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 3600);
  }

  function today() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return now.getFullYear() + "-" + month + "-" + day;
  }

  function formatDate(iso) {
    if (!iso) return "-";
    const parts = String(iso).split("-");
    if (parts.length !== 3) return iso;
    const month = MONTHS[Number(parts[1]) - 1];
    return month ? Number(parts[2]) + " " + month + " " + parts[0] : iso;
  }

  function ageInfo(birth, date) {
    if (!birth || !date) return null;
    const months = T.kpsp.ageInMonths(birth, date);
    if (months === null) return null;
    return {
      months: months,
      years: Math.floor(months / 12),
      rest: months % 12,
      key: T.kpsp.ageToGroup(months)
    };
  }

  function ageText(age) {
    if (!age) return "";
    return age.years + " th " + age.rest + " bln";
  }

  function initial(name) {
    const clean = String(name || "").trim();
    return clean ? clean.charAt(0).toUpperCase() : "?";
  }

  function render(html) {
    app.innerHTML = html;
    const inSession = T.screen === "screen" || T.screen === "result";
    if (topbar) topbar.classList.toggle("is-in-screen", inSession);
    document.body.classList.toggle("in-session", inSession);
  }

  function syncNav() {
    if (guideBtn) guideBtn.classList.remove("is-active");
    if (historyBtn) historyBtn.classList.remove("is-active");
    if (T.screen === "guide" && guideBtn) guideBtn.classList.add("is-active");
    if ((T.screen === "history" || T.screen.indexOf("ledger:") === 0) && historyBtn) {
      historyBtn.classList.add("is-active");
    }
  }

  T.state = load();
  T.draft = null;
  T.screen = "home";
  T.screens = {};
  T.esc = esc;
  T.toast = toast;
  T.today = today;
  T.formatDate = formatDate;
  T.ageInfo = ageInfo;
  T.ageText = ageText;
  T.initial = initial;
  T.render = render;
  T.saveStore = saveStore;
  T.syncNav = syncNav;
  T.go = function (next) {
    if (T.screen === "screen" && next !== "screen" && T.games) T.games.stop();
    T.screen = next;
    T.draw();
  };
  T.draw = function () {
    syncNav();
    const name = T.screen.indexOf("ledger:") === 0 ? "ledger" : T.screen;
    if (T.screens[name]) T.screens[name]();
    window.scrollTo(0, 0);
  };
})(window.Tunas);
