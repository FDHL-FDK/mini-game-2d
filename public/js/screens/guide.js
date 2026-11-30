window.Tunas = window.Tunas || {};
(function (T) {
  "use strict";

  const { esc, render } = T;
  const { bird } = T.gamesCore;
  const K = T.kpsp;

  T.screens.guide = function () {
    const domainCards = Object.keys(K.DOMAINS).map(function (key) {
      const d = K.DOMAINS[key];
      return '<li class="guide-domain" style="--d:' + d.color + ';--soft:' + d.soft + '">' +
        '<span class="guide-domain-dot" aria-hidden="true"></span>' +
        '<div><strong>' + esc(d.label) + '</strong><p>' + esc(d.desc) + '</p></div>' +
      '</li>';
    }).join("");

    const rules = ["sesuai", "meragukan", "penyimpangan"].map(function (key) {
      const cat = K.CATEGORIES[key];
      return '<li class="rule-card tone-' + cat.tone + '">' +
        '<span class="rule-score">' + esc(cat.rule) + '</span>' +
        '<strong>' + esc(cat.label) + '</strong>' +
        '<p>' + esc(cat.summary) + '</p>' +
      '</li>';
    }).join("");

    render(
      '<section class="guide">' +
        '<div class="page-head">' +
          '<button class="back-btn" type="button" data-home>Kembali ke beranda</button>' +
          '<span class="kicker">Panduan pendamping</span>' +
          '<h1 class="h1">Cara menemani anak saat skrining.</h1>' +
          '<p class="lead">Tunas membantu orang tua, guru TK, atau pendamping mengamati perkembangan anak usia 4 sampai 6 tahun dengan cara yang santai.</p>' +
        '</div>' +

        '<div class="guide-grid">' +
          '<article class="guide-block">' +
            '<div class="guide-bird">' + bird("md") + '</div>' +
            '<h2 class="h2">Aturan dasar Ya dan Tidak</h2>' +
            '<p>' + esc(K.NOTE_YES_NO) + '</p>' +
            '<p>Bila anak lelah atau menolak bermain, lewati kegiatan tersebut lalu nilai dari kebiasaan anak di rumah atau ulangi di waktu lain saat anak tenang.</p>' +
          '</article>' +
          '<article class="guide-block">' +
            '<h2 class="h2">Alur dalam satu sesi</h2>' +
            '<ol class="guide-steps">' +
              '<li>Isi nama dan usia anak agar sistem memilih lembar KPSP yang sesuai (48, 54, 60, 66, atau 72 bulan).</li>' +
              '<li>Biarkan anak mengerjakan mini-game 2D sendiri tanpa dibantu jawabannya.</li>' +
              '<li>Setelah game selesai, lembar observasi muncul untuk tes fisik seperti berdiri satu kaki, melompat, dan kebiasaan harian.</li>' +
              '<li>Saat semua item terjawab, hasil skrining langsung keluar dan tersimpan di perangkat ini.</li>' +
            '</ol>' +
          '</article>' +
        '</div>' +

        '<section class="guide-section">' +
          '<h2 class="h2">Lima ranah yang diamati</h2>' +
          '<ul class="guide-domains">' + domainCards + '</ul>' +
        '</section>' +

        '<section class="guide-section">' +
          '<h2 class="h2">Cara membaca skor KPSP</h2>' +
          '<ul class="rule-grid">' + rules + '</ul>' +
        '</section>' +

        '<div class="guide-cta">' +
          '<p>Hasil dari aplikasi ini bersifat skrining awal dan bukan diagnosis medis. Jika ada keraguan, bawa catatan ke puskesmas atau dokter anak.</p>' +
          '<button class="btn btn-primary btn-lg" type="button" data-home>Mulai skrining</button>' +
        '</div>' +
      '</section>'
    );

    document.querySelectorAll("[data-home]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        T.go("home");
      });
    });
  };
})(window.Tunas);
