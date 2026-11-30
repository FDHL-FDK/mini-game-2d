window.Tunas = window.Tunas || {};
(function (T) {
  "use strict";

  const { esc, formatDate, initial, render, saveStore, state, toast } = T;
  const { bird } = T.gamesCore;
  const K = T.kpsp;

  T.screens.history = function () {
    const items = state.history.slice().reverse();

    if (!items.length) {
      render(
        '<section class="history">' +
          '<div class="page-head">' +
            '<button class="back-btn" type="button" data-home>Kembali ke beranda</button>' +
            '<span class="kicker">Riwayat skrining</span>' +
            '<h1 class="h1">Belum ada catatan tersimpan.</h1>' +
          '</div>' +
          '<div class="empty-box">' +
            bird("lg") +
            '<h2>Mulai skrining pertama</h2>' +
            '<p>Setiap sesi yang selesai akan otomatis tersimpan di browser perangkat ini, lengkap dengan jawaban per item.</p>' +
            '<button class="btn btn-primary btn-lg" type="button" data-home>Isi data anak</button>' +
          '</div>' +
        '</section>'
      );
      document.querySelectorAll("[data-home]").forEach(function (btn) {
        btn.addEventListener("click", function () { T.go("home"); });
      });
      return;
    }

    const rows = items.map(function (rec) {
      return '<li class="history-card">' +
        '<div class="history-avatar" aria-hidden="true">' + esc(initial(rec.childName)) + '</div>' +
        '<div class="history-info">' +
          '<div class="history-top">' +
            '<strong>' + esc(rec.childName || "Anak") + '</strong>' +
            '<span class="tone-pill tone-' + esc(rec.tone) + '">' + esc(rec.categoryLabel) + '</span>' +
          '</div>' +
          '<p class="history-meta">Form ' + esc(rec.groupLabel) + ' &middot; ' + esc(formatDate(rec.date)) + ' &middot; ' + rec.yes + ' dari ' + rec.total + ' YA</p>' +
        '</div>' +
        '<div class="history-actions">' +
          '<button class="btn btn-soft btn-sm" type="button" data-open="' + esc(rec.id) + '">Buka</button>' +
          '<button class="btn btn-ghost btn-sm" type="button" data-del="' + esc(rec.id) + '">Hapus</button>' +
        '</div>' +
      '</li>';
    }).join("");

    render(
      '<section class="history">' +
        '<div class="page-head page-head-row">' +
          '<div>' +
            '<button class="back-btn" type="button" data-home>Kembali ke beranda</button>' +
            '<span class="kicker">Riwayat skrining</span>' +
            '<h1 class="h1">' + items.length + ' catatan di perangkat ini.</h1>' +
          '</div>' +
          '<button class="btn btn-ghost btn-sm" type="button" data-clear-all>Hapus semua</button>' +
        '</div>' +
        '<ul class="history-list">' + rows + '</ul>' +
      '</section>'
    );

    document.querySelectorAll("[data-home]").forEach(function (btn) {
      btn.addEventListener("click", function () { T.go("home"); });
    });

    document.querySelectorAll("[data-open]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        T.go("ledger:" + btn.dataset.open);
      });
    });

    document.querySelectorAll("[data-del]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.dataset.del;
        if (btn.dataset.armed !== "1") {
          btn.dataset.armed = "1";
          btn.textContent = "Yakin hapus?";
          return;
        }
        state.history = state.history.filter(function (rec) { return rec.id !== id; });
        saveStore();
        toast("Catatan dihapus.");
        T.draw();
      });
    });

    const clearAll = document.querySelector("[data-clear-all]");
    if (clearAll) {
      clearAll.addEventListener("click", function () {
        if (clearAll.dataset.armed !== "1") {
          clearAll.dataset.armed = "1";
          clearAll.textContent = "Ketuk lagi untuk hapus semua";
          return;
        }
        state.history = [];
        saveStore();
        toast("Semua riwayat dihapus.");
        T.draw();
      });
    }
  };

  T.screens.ledger = function () {
    const id = T.screen.slice(7);
    const rec = state.history.find(function (item) { return item.id === id; });

    if (!rec) {
      render(
        '<section class="ledger">' +
          '<div class="page-head">' +
            '<button class="back-btn" type="button" data-hist>Kembali ke riwayat</button>' +
            '<h1 class="h1">Catatan tidak ditemukan.</h1>' +
          '</div>' +
          '<div class="empty-box">' +
            '<p>Data mungkin sudah dihapus dari browser ini.</p>' +
            '<button class="btn btn-primary" type="button" data-hist>Lihat riwayat</button>' +
          '</div>' +
        '</section>'
      );
      document.querySelectorAll("[data-hist]").forEach(function (btn) {
        btn.addEventListener("click", function () { T.go("history"); });
      });
      return;
    }

    const group = K.getGroup(rec.key);
    const ev = K.evaluate(rec.answers || {}, rec.key);
    const rows = group.items.map(function (item) {
      const val = rec.answers ? rec.answers[item.id] : null;
      const ansText = val === true ? "Ya" : val === false ? "Tidak" : "Belum diisi";
      const cls = val === true ? "is-yes" : val === false ? "is-no" : "";
      return '<li class="ledger-item">' +
        '<span class="ledger-no">' + item.no + '</span>' +
        '<div class="ledger-copy">' +
          '<span class="domain-tag" style="--d:' + item.domainData.color + ';--soft:' + item.domainData.soft + '">' + esc(item.domainData.label) + '</span>' +
          '<p>' + esc(item.text) + '</p>' +
        '</div>' +
        '<span class="ledger-ans ' + cls + '">' + ansText + '</span>' +
      '</li>';
    }).join("");

    render(
      '<section class="ledger">' +
        '<div class="page-head page-head-row">' +
          '<div>' +
            '<button class="back-btn" type="button" data-hist>Kembali ke riwayat</button>' +
            '<span class="kicker">Arsip hasil skrining</span>' +
            '<h1 class="h1">' + esc(rec.childName || "Anak") + ' &middot; ' + esc(rec.groupLabel) + '</h1>' +
            '<p class="ledger-sub">Tanggal ' + esc(formatDate(rec.date)) + ' &middot; Usia ' + esc(K.formatAge(rec.months)) + '</p>' +
          '</div>' +
          '<button class="btn btn-soft" type="button" data-print>Cetak arsip</button>' +
        '</div>' +

        '<div class="result-banner tone-' + esc(ev.category.tone) + '">' +
          '<div class="result-banner-main">' +
            '<span class="tone-pill tone-' + esc(ev.category.tone) + '">' + esc(ev.category.label) + '</span>' +
            '<h2>' + esc(ev.category.headline) + '</h2>' +
            '<p>' + esc(ev.category.summary) + '</p>' +
          '</div>' +
          '<div class="result-score-box">' +
            '<strong>' + ev.yes + '<span>/' + ev.total + '</span></strong>' +
            '<small>Jawaban YA</small>' +
          '</div>' +
        '</div>' +

        '<section class="ledger-section">' +
          '<h2 class="h2">Daftar jawaban item KPSP</h2>' +
          '<ol class="ledger-list">' + rows + '</ol>' +
        '</section>' +
      '</section>'
    );

    document.querySelectorAll("[data-hist]").forEach(function (btn) {
      btn.addEventListener("click", function () { T.go("history"); });
    });
    const printBtn = document.querySelector("[data-print]");
    if (printBtn) {
      printBtn.addEventListener("click", function () { window.print(); });
    }
  };
})(window.Tunas);
