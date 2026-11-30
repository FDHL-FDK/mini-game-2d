window.Tunas = window.Tunas || {};
(function (T) {
  "use strict";

  const { esc, initial, render, saveStore, state, toast } = T;
  const K = T.kpsp;

  function persistResult() {
    const d = T.draft;
    if (!d) return;
    const group = K.getGroup(d.key);
    const ev = K.evaluate(d.answers, d.key);
    if (ev.unanswered > 0) return;

    const record = {
      id: d.savedId || ("rec-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6)),
      key: d.key,
      groupLabel: group.label,
      childName: d.name,
      birth: d.birth,
      date: d.date,
      months: d.months,
      yes: ev.yes,
      no: ev.no,
      total: ev.total,
      categoryKey: ev.category.key,
      categoryLabel: ev.category.label,
      tone: ev.category.tone,
      answers: Object.assign({}, d.answers)
    };

    const existingIdx = state.history.findIndex(function (item) { return item.id === record.id; });
    if (existingIdx >= 0) {
      state.history[existingIdx] = record;
    } else {
      state.history.push(record);
    }
    d.savedId = record.id;
    saveStore();
  }

  T.startSession = function (opts) {
    const group = K.getGroup(opts.key);
    const sessions = K.buildSessions(opts.key);
    const answers = {};
    group.items.forEach(function (item) {
      answers[item.id] = null;
    });
    T.draft = {
      key: opts.key,
      name: opts.name,
      birth: opts.birth,
      date: opts.date,
      months: opts.months,
      sessions: sessions,
      answers: answers,
      results: {},
      step: sessions.length ? "games" : "form",
      gameIndex: 0,
      savedId: null
    };
    T.go("screen");
  };

  function railHtml(d) {
    const steps = d.sessions.map(function (s, idx) {
      const done = Boolean(d.results[s.id]);
      const now = d.step === "games" && d.gameIndex === idx;
      return '<button class="rail-step ' + (done ? "is-done" : "") + (now ? " is-now" : "") + '" type="button" data-jump-game="' + idx + '">' +
        '<span class="rail-dot">' + (idx + 1) + '</span>' +
        '<span class="rail-label">' + esc(s.title) + '</span>' +
      '</button>';
    });
    const formNow = d.step === "form";
    steps.push(
      '<button class="rail-step ' + (formNow ? "is-now" : "") + '" type="button" data-jump-form>' +
        '<span class="rail-dot">' + (d.sessions.length + 1) + '</span>' +
        '<span class="rail-label">Lembar Observasi</span>' +
      '</button>'
    );
    return '<nav class="rail" aria-label="Tahap skrining">' + steps.join("") + '</nav>';
  }

  function screenHead(d, group) {
    return '<div class="screen-head">' +
      '<div class="screen-kid">' +
        '<span class="kid-badge" aria-hidden="true">' + esc(initial(d.name)) + '</span>' +
        '<div><strong>' + esc(d.name) + '</strong><small>Form ' + esc(group.label) + ' &middot; ' + esc(K.formatAge(d.months)) + '</small></div>' +
      '</div>' +
      '<div class="screen-actions">' +
        '<button class="btn btn-ghost btn-sm" type="button" data-exit>Keluar</button>' +
      '</div>' +
    '</div>' + railHtml(d);
  }

  function bindHeadActions(d) {
    const exit = document.querySelector("[data-exit]");
    if (exit) {
      exit.addEventListener("click", function () {
        if (exit.dataset.armed !== "1") {
          exit.dataset.armed = "1";
          exit.textContent = "Yakin keluar?";
          return;
        }
        T.go("home");
      });
    }
    document.querySelectorAll("[data-jump-game]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        d.step = "games";
        d.gameIndex = Number(btn.dataset.jumpGame);
        T.draw();
      });
    });
    const jumpForm = document.querySelector("[data-jump-form]");
    if (jumpForm) {
      jumpForm.addEventListener("click", function () {
        T.games.stop();
        d.step = "form";
        T.draw();
      });
    }
  }

  function renderGameScreen(d, group) {
    const session = d.sessions[d.gameIndex];
    if (!session) {
      d.step = "form";
      renderFormScreen(d, group);
      return;
    }

    render(
      '<section class="screen-wrap">' +
        screenHead(d, group) +
        '<div class="stage" id="gameStage"></div>' +
        '<div class="screen-foot">' +
          '<p>Game ' + (d.gameIndex + 1) + ' dari ' + d.sessions.length + '. Setelah semua game selesai, lembar observasi Ya/Tidak muncul otomatis.</p>' +
          '<button class="link-btn" type="button" data-to-form>Langsung ke lembar observasi</button>' +
        '</div>' +
      '</section>'
    );

    bindHeadActions(d);
    document.querySelector("[data-to-form]").addEventListener("click", function () {
      T.games.stop();
      d.step = "form";
      T.draw();
    });

    T.games.start({
      stage: document.getElementById("gameStage"),
      session: session,
      items: group.items,
      childName: d.name,
      onDone: function (res) {
        Object.keys(res.answers || {}).forEach(function (id) {
          d.answers[id] = res.answers[id];
        });
        d.results[session.id] = { detail: res.detail || "", doneAt: Date.now() };
        if (d.gameIndex + 1 < d.sessions.length) {
          d.gameIndex += 1;
        } else {
          d.step = "form";
          toast("Mini-game selesai. Lanjutkan mengisi lembar observasi.");
        }
        T.draw();
      }
    });
  }

  function renderFormScreen(d, group) {
    const ev = K.evaluate(d.answers, d.key);
    const answered = ev.total - ev.unanswered;

    const itemCards = group.items.map(function (item) {
      const val = d.answers[item.id];
      const fromGame = item.method === "game";
      const badge = fromGame
        ? (val === true ? "Dari game: Ya" : val === false ? "Dari game: Belum" : "Dari game: Belum dinilai")
        : "Observasi langsung";

      return '<li class="obs-item ' + (val === null ? "is-pending" : "is-answered") + '" data-item="' + esc(item.id) + '">' +
        '<div class="obs-head">' +
          '<div class="obs-tags">' +
            '<span class="obs-no">Item ' + item.no + '</span>' +
            '<span class="domain-tag" style="--d:' + item.domainData.color + ';--soft:' + item.domainData.soft + '">' + esc(item.domainData.label) + '</span>' +
            '<span class="method-tag">' + esc(badge) + '</span>' +
          '</div>' +
          '<div class="obs-toggle" role="group" aria-label="Jawaban item ' + item.no + '">' +
            '<button class="yn-btn yn-yes" type="button" data-ans="yes" data-id="' + esc(item.id) + '" aria-pressed="' + (val === true ? "true" : "false") + '">Ya</button>' +
            '<button class="yn-btn yn-no" type="button" data-ans="no" data-id="' + esc(item.id) + '" aria-pressed="' + (val === false ? "true" : "false") + '">Tidak</button>' +
          '</div>' +
        '</div>' +
        '<p class="obs-q">' + esc(item.text) + '</p>' +
        '<div class="obs-how">' +
          '<p><strong>Cara cek:</strong> ' + esc(item.how) + '</p>' +
          (item.tools && item.tools !== "Tidak ada" ? '<p><strong>Alat:</strong> ' + esc(item.tools) + '</p>' : '') +
        '</div>' +
      '</li>';
    }).join("");

    render(
      '<section class="screen-wrap">' +
        screenHead(d, group) +
        '<div class="form-banner">' +
          '<div>' +
            '<span class="kicker">Lembar observasi pendamping</span>' +
            '<h1 class="h2">Cek item fisik dan pastikan semua jawaban Ya/Tidak.</h1>' +
            '<p>' + esc(K.NOTE_YES_NO) + '</p>' +
          '</div>' +
          '<div class="form-progress">' +
            '<strong data-answered>' + answered + '</strong><span>/' + ev.total + ' terjawab</span>' +
          '</div>' +
        '</div>' +
        '<ol class="obs-list">' + itemCards + '</ol>' +
        '<div class="form-foot">' +
          '<p class="form-foot-note" data-form-status>' +
            (ev.unanswered === 0
              ? "Semua item sudah terisi. Kamu bisa langsung melihat hasil."
              : "Masih ada " + ev.unanswered + " item yang perlu dijawab Ya atau Tidak. Setelah semua terisi, hasil muncul otomatis.") +
          '</p>' +
          '<div class="form-foot-actions">' +
            (d.sessions.length ? '<button class="btn btn-soft" type="button" data-back-games>Ulangi mini-game</button>' : '') +
            '<button class="btn btn-primary btn-lg" type="button" data-show-result ' + (ev.unanswered > 0 ? "disabled" : "") + '>Lihat hasil skrining</button>' +
          '</div>' +
        '</div>' +
      '</section>'
    );

    bindHeadActions(d);

    const backGames = document.querySelector("[data-back-games]");
    if (backGames) {
      backGames.addEventListener("click", function () {
        d.step = "games";
        d.gameIndex = 0;
        T.draw();
      });
    }

    const showBtn = document.querySelector("[data-show-result]");
    if (showBtn) {
      showBtn.addEventListener("click", function () {
        persistResult();
        T.go("result");
      });
    }

    let autoTimer = null;
    document.querySelectorAll("[data-ans]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.dataset.id;
        const val = btn.dataset.ans === "yes";
        d.answers[id] = val;
        T.sfx.tap();

        const card = document.querySelector('[data-item="' + id + '"]');
        if (card) {
          card.classList.remove("is-pending");
          card.classList.add("is-answered");
          card.querySelectorAll("[data-ans]").forEach(function (other) {
            const on = (other.dataset.ans === "yes") === val;
            other.setAttribute("aria-pressed", on ? "true" : "false");
          });
        }

        const nowEv = K.evaluate(d.answers, d.key);
        const ansCountEl = document.querySelector("[data-answered]");
        const statusEl = document.querySelector("[data-form-status]");
        if (ansCountEl) ansCountEl.textContent = nowEv.total - nowEv.unanswered;
        if (showBtn) showBtn.disabled = nowEv.unanswered > 0;

        if (nowEv.unanswered === 0) {
          if (statusEl) statusEl.textContent = "Semua item selesai. Membuka hasil skrining...";
          clearTimeout(autoTimer);
          autoTimer = setTimeout(function () {
            if (T.screen === "screen" && T.draft === d) {
              persistResult();
              T.go("result");
            }
          }, 480);
        } else if (statusEl) {
          statusEl.textContent = "Masih ada " + nowEv.unanswered + " item yang perlu dijawab Ya atau Tidak.";
        }
      });
    });
  }

  T.persistDraftResult = persistResult;

  T.screens.screen = function () {
    const d = T.draft;
    if (!d) {
      T.go("home");
      return;
    }
    const group = K.getGroup(d.key);
    if (d.step === "games") {
      renderGameScreen(d, group);
    } else {
      renderFormScreen(d, group);
    }
  };
})(window.Tunas);
