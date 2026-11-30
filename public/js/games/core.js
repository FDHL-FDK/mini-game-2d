window.Tunas = window.Tunas || {};
(function (T) {
  "use strict";

  const { esc } = T;
  const { voice, sfx } = T;

  let active = false;
  const cleanups = [];
  T.gameImpl = {};

  function onCleanup(fn) {
    cleanups.push(fn);
  }

  function stop() {
    active = false;
    while (cleanups.length) {
      const fn = cleanups.pop();
      try { fn(); } catch (e) {}
    }
    voice.stop();
  }

  function bird(size) {
    return '<svg class="bird bird-' + (size || "md") + '" viewBox="0 0 80 84" role="img" aria-label="Kiki, burung daun">' +
      '<path d="M39 12c1-7 7-10 12-10-1 6-5 10-12 10Z" fill="#2A9D8F"/>' +
      '<path d="M40 14c-2-5-7-7-11-6 1 5 5 8 11 6Z" fill="#F4C542"/>' +
      '<ellipse cx="40" cy="44" rx="25" ry="24" fill="#F4C542"/>' +
      '<ellipse cx="40" cy="48" rx="17" ry="15" fill="#FBE7A1"/>' +
      '<path d="M15 44c-7 2-9 8-6 13l8-5" fill="#F4C542"/>' +
      '<path d="M65 44c7 2 9 8 6 13l-8-5" fill="#F4C542"/>' +
      '<circle cx="28.5" cy="33.5" r="3.6" fill="#22302B"/>' +
      '<circle cx="51.5" cy="33.5" r="3.6" fill="#22302B"/>' +
      '<circle cx="29.7" cy="32.2" r="1" fill="#FBF3E4"/>' +
      '<circle cx="52.7" cy="32.2" r="1" fill="#FBF3E4"/>' +
      '<path d="M40 37l5 5-5 4-5-4Z" fill="#E85C3F"/>' +
      '<circle cx="19" cy="45" r="4" fill="#F09A82" opacity=".75"/>' +
      '<circle cx="61" cy="45" r="4" fill="#F09A82" opacity=".75"/>' +
      '<path d="M33 42q7 8 14 0" stroke="#22302B" stroke-width="3" stroke-linecap="round" fill="none"/>' +
      '<path d="M33 66v6M47 66v6M28 73h8M44 73h8" stroke="#E85C3F" stroke-width="3.5" stroke-linecap="round"/>' +
      '</svg>';
  }

  function dots(total, done) {
    let html = '<div class="game-dots" aria-hidden="true">';
    for (let i = 0; i < total; i += 1) {
      html += '<span class="' + (i < done ? "is-done" : i === done ? "is-now" : "") + '"></span>';
    }
    return html + '</div>';
  }

  function mapItems(api, value) {
    const out = {};
    api.session.items.forEach(function (id) { out[id] = Boolean(value); });
    return out;
  }

  function skipHtml() {
    return '<button class="link-btn" type="button" data-skip>Lewati kegiatan ini</button>';
  }

  function bindSkip(api, body) {
    const btn = body.querySelector("[data-skip]");
    if (!btn) return;
    btn.addEventListener("click", function () {
      finish(api, {
        pass: false,
        answers: {},
        title: "Kegiatan dilewati",
        detail: "Pendamping melewati kegiatan ini. Nilai kemampuan anak lewat lembar observasi."
      });
    });
  }

  function begin(api, body, onBegin) {
    body.innerHTML =
      '<div class="game-start">' +
        '<div class="game-start-bird">' + bird("xl") + '</div>' +
        '<div class="game-start-copy">' +
          '<p class="game-prompt">' + esc(api.session.prompt) + '</p>' +
          '<button class="btn btn-primary btn-lg" type="button" data-begin>Mulai</button>' +
        '</div>' +
      '</div>';
    const btn = body.querySelector("[data-begin]");
    btn.focus();
    voice.speak(api.session.voice);
    btn.addEventListener("click", function () {
      sfx.tap();
      voice.stop();
      body.innerHTML = "";
      onBegin();
    });
  }

  function finish(api, opts) {
    if (!active || api.finished) return;
    api.finished = true;
    const overlay = document.createElement("div");
    overlay.className = "game-result-overlay";
    overlay.innerHTML =
      '<div class="game-result-card ' + (opts.pass ? "is-good" : "is-soft") + '" role="dialog" aria-modal="true" aria-labelledby="gameResultTitle">' +
        '<div class="result-bird">' + bird("md") + '</div>' +
        '<span class="kicker">Kegiatan selesai</span>' +
        '<h3 id="gameResultTitle">' + esc(opts.title || "Selesai") + '</h3>' +
        '<p>' + esc(opts.detail || "") + '</p>' +
        '<button class="btn btn-primary btn-lg" type="button" data-finish>Lanjut</button>' +
      '</div>';
    api.stage.appendChild(overlay);
    const btn = overlay.querySelector("[data-finish]");
    btn.focus();
    if (opts.pass) {
      sfx.win();
      voice.speak("Hebat. Kegiatan selesai.", { rate: 0.96 });
    } else {
      sfx.pop();
      voice.speak("Kegiatan selesai. Terima kasih sudah mencoba.", { rate: 0.96 });
    }
    function closeOverlay() {
      document.removeEventListener("keydown", onEsc);
      const answers = opts.answers || {};
      overlay.remove();
      active = false;
      api.done(answers, opts.detail || "");
    }
    function onEsc(e) {
      if (e.key === "Escape") closeOverlay();
    }
    document.addEventListener("keydown", onEsc);
    onCleanup(function () {
      document.removeEventListener("keydown", onEsc);
    });
    btn.addEventListener("click", closeOverlay);
  }

  function start(opts) {
    stop();
    active = true;
    const stage = opts.stage;
    const session = opts.session;
    const api = {
      stage: stage,
      session: session,
      items: opts.items || [],
      childName: opts.childName || "anak",
      finished: false,
      done: function (answers, detail) {
        opts.onDone({ answers: answers || {}, detail: detail || "" });
      }
    };
    const run = T.gameImpl[session.game];
    if (!run) {
      opts.onDone({ answers: {}, detail: "Kegiatan ini belum tersedia." });
      return;
    }
    stage.innerHTML =
      '<div class="game-card">' +
        '<div class="game-head">' +
          '<div class="game-head-copy">' +
            '<span class="kicker">' + esc(session.kicker) + '</span>' +
            '<h2 class="game-title">' + esc(session.title) + '</h2>' +
          '</div>' +
          '<button class="btn btn-ghost btn-sm" type="button" data-hear>Dengar lagi</button>' +
        '</div>' +
        '<div class="game-body" data-body></div>' +
      '</div>';
    stage.querySelector("[data-hear]").addEventListener("click", function () {
      voice.speak(session.voice);
    });
    run(api, stage.querySelector("[data-body]"));
  }

  T.gamesCore = {
    begin: begin,
    finish: finish,
    mapItems: mapItems,
    dots: dots,
    skipHtml: skipHtml,
    bindSkip: bindSkip,
    bird: bird,
    onCleanup: onCleanup
  };
  T.games = { start: start, stop: stop };
})(window.Tunas);
