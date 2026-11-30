window.Tunas = window.Tunas || {};
(function (T) {
  "use strict";

  const { esc, formatDate, render } = T;
  const { bird } = T.gamesCore;
  const K = T.kpsp;

  T.screens.result = function () {
    const d = T.draft;
    if (!d) {
      T.go("home");
      return;
    }
    if (T.persistDraftResult) T.persistDraftResult();

    const group = K.getGroup(d.key);
    const ev = K.evaluate(d.answers, d.key);
    const nextDate = K.nextCheckDate(d.months, d.date);

    const domainBars = Object.keys(ev.domains).map(function (key) {
      const row = ev.domains[key];
      const pct = row.total ? Math.round((row.yes / row.total) * 100) : 0;
      return '<li class="domain-stat">' +
        '<div class="domain-stat-head">' +
          '<span>' + esc(row.domain.label) + '</span>' +
          '<strong>' + row.yes + '/' + row.total + ' YA</strong>' +
        '</div>' +
        '<div class="domain-bar"><span style="width:' + pct + '%;background:' + row.domain.color + '"></span></div>' +
      '</li>';
    }).join("");

    const actions = ev.category.actions.map(function (line) {
      return '<li>' + esc(line) + '</li>';
    }).join("");

    const noItems = group.items.filter(function (item) {
      return d.answers[item.id] === false;
    });

    const tipsHtml = noItems.length
      ? '<section class="result-section">' +
          '<h2 class="h2">Saran stimulasi di rumah</h2>' +
          '<p class="section-sub">Fokus pada item yang masih dijawab Tidak hari ini.</p>' +
          '<ul class="tip-list">' +
            noItems.map(function (item) {
              return '<li class="tip-card">' +
                '<span class="domain-tag" style="--d:' + item.domainData.color + ';--soft:' + item.domainData.soft + '">' + esc(item.domainData.label) + '</span>' +
                '<strong>Item ' + item.no + ': ' + esc(item.text) + '</strong>' +
                '<p>' + esc(item.tip) + '</p>' +
              '</li>';
            }).join("") +
          '</ul>' +
        '</section>'
      : "";

    const ledgerRows = group.items.map(function (item) {
      const val = d.answers[item.id];
      const text = val === true ? "Ya" : val === false ? "Tidak" : "Belum";
      const cls = val === true ? "is-yes" : val === false ? "is-no" : "";
      return '<li class="ledger-item">' +
        '<span class="ledger-no">' + item.no + '</span>' +
        '<div class="ledger-copy">' +
          '<span class="domain-tag" style="--d:' + item.domainData.color + ';--soft:' + item.domainData.soft + '">' + esc(item.domainData.label) + '</span>' +
          '<p>' + esc(item.text) + '</p>' +
        '</div>' +
        '<span class="ledger-ans ' + cls + '">' + text + '</span>' +
      '</li>';
    }).join("");

    render(
      '<section class="result">' +
        '<div class="result-top">' +
          '<span class="status-chip is-ready"><i></i><span>Hasil skrining tersimpan di riwayat</span></span>' +
          '<div class="result-top-actions">' +
            '<button class="btn btn-ghost btn-sm" type="button" data-edit>Ubah jawaban</button>' +
            '<button class="btn btn-soft btn-sm" type="button" data-print>Cetak</button>' +
          '</div>' +
        '</div>' +

        '<div class="result-banner tone-' + esc(ev.category.tone) + '">' +
          '<div class="result-banner-bird">' + bird("lg") + '</div>' +
          '<div class="result-banner-main">' +
            '<span class="tone-pill tone-' + esc(ev.category.tone) + '">' + esc(ev.category.label) + '</span>' +
            '<h1 class="h1">' + esc(ev.category.headline) + '</h1>' +
            '<p>' + esc(ev.category.summary) + '</p>' +
            '<p class="result-meta">' + esc(d.name) + ' &middot; Form ' + esc(group.label) + ' &middot; ' + esc(formatDate(d.date)) +
              (nextDate ? ' &middot; Cek ulang disarankan: ' + esc(formatDate(nextDate)) : '') +
            '</p>' +
          '</div>' +
          '<div class="result-score-box">' +
            '<strong>' + ev.yes + '<span>/' + ev.total + '</span></strong>' +
            '<small>' + esc(ev.category.range) + '</small>' +
          '</div>' +
        '</div>' +

        '<div class="result-grid">' +
          '<article class="result-card">' +
            '<h2 class="h2">Ringkasan per ranah</h2>' +
            '<ul class="domain-stats">' + domainBars + '</ul>' +
          '</article>' +
          '<article class="result-card">' +
            '<h2 class="h2">Langkah berikutnya</h2>' +
            '<ul class="action-list">' + actions + '</ul>' +
          '</article>' +
        '</div>' +

        tipsHtml +

        '<section class="result-section">' +
          '<h2 class="h2">Rincian ' + group.items.length + ' item KPSP</h2>' +
          '<ol class="ledger-list">' + ledgerRows + '</ol>' +
        '</section>' +

        '<div class="result-foot">' +
          '<button class="btn btn-soft btn-lg" type="button" data-history>Lihat riwayat</button>' +
          '<button class="btn btn-primary btn-lg" type="button" data-new>Skrining anak lain</button>' +
        '</div>' +
      '</section>'
    );

    T.voice.speak("Skrining selesai. Hasil untuk " + d.name + " adalah " + ev.category.label + ".");

    document.querySelector("[data-edit]").addEventListener("click", function () {
      d.step = "form";
      T.go("screen");
    });
    document.querySelector("[data-print]").addEventListener("click", function () {
      window.print();
    });
    document.querySelector("[data-history]").addEventListener("click", function () {
      T.go("history");
    });
    document.querySelector("[data-new]").addEventListener("click", function () {
      T.draft = null;
      T.go("home");
    });
  };
})(window.Tunas);
