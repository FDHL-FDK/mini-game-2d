window.Tunas = window.Tunas || {};
(function (T) {
  "use strict";

  const { esc, today, formatDate, ageInfo, ageText, render, saveStore, state } = T;
  const { bird } = T.gamesCore;
  const K = T.kpsp;

  function domainDots(group) {
    const seen = {};
    const list = [];
    group.items.forEach(function (item) {
      if (!seen[item.domain]) {
        seen[item.domain] = true;
        list.push('<i style="--d:' + item.domainData.color + '"></i>');
      }
    });
    return '<span class="domain-dots" aria-hidden="true">' + list.join("") + '</span>';
  }

  function ageRows() {
    return K.ORDER.map(function (key) {
      const group = K.getGroup(key);
      return '<li class="age-row">' +
        '<span class="age-months">' + key + '<small>bln</small></span>' +
        '<span class="age-copy"><strong>' + esc(group.ageLabel) + '</strong>' +
          '<em>' + group.items.length + ' item, ' + group.sessions.length + ' game</em></span>' +
        '<span class="age-dots">' + domainDots(group) + '</span>' +
      '</li>';
    }).join("");
  }

  function resolveAge(birth, date, rawMonths) {
    if (birth) {
      const info = ageInfo(birth, date || today());
      if (!info) return { error: "Tanggal skrining harus sama atau setelah tanggal lahir." };
      if (info.months < 48) {
        return { error: "Usia anak " + info.months + " bulan. Form KPSP di sini dimulai dari usia 48 bulan (4 tahun)." };
      }
      if (info.months > 77) {
        return { error: "Usia anak " + info.months + " bulan. Form KPSP di sini sampai usia 77 bulan (6 tahun)." };
      }
      return { months: info.months, key: info.key, label: ageText(info) };
    }
    const clean = String(rawMonths || "").trim();
    if (!clean) {
      return { error: "Isi tanggal lahir atau usia anak dalam bulan (48 sampai 77 bulan)." };
    }
    const months = Number(clean);
    if (!Number.isInteger(months) || months < 48 || months > 77) {
      return { error: "Masukkan angka usia antara 48 sampai 77 bulan." };
    }
    const key = K.ageToGroup(months);
    return {
      months: months,
      key: key,
      label: Math.floor(months / 12) + " th " + (months % 12) + " bln"
    };
  }

  function bindHome() {
    const startBtn = document.querySelector('[data-act="start"]');
    const guideBtn = document.querySelector('[data-act="guide"]');
    const openLast = document.querySelector("[data-open]");
    const form = document.getElementById("kidForm");
    const nameEl = document.getElementById("childName");
    const birthEl = document.getElementById("childBirth");
    const dateEl = document.getElementById("screenDate");
    const ageEl = document.getElementById("childAge");
    const chipEl = document.getElementById("ageChip");
    const hintEl = document.getElementById("ageHint");
    const errEl = document.getElementById("kidError");

    if (startBtn) {
      startBtn.addEventListener("click", function () {
        const box = document.getElementById("child");
        if (box) box.scrollIntoView({ behavior: "smooth", block: "start" });
        if (nameEl) nameEl.focus();
      });
    }

    if (guideBtn) {
      guideBtn.addEventListener("click", function () {
        T.go("guide");
      });
    }

    if (openLast) {
      openLast.addEventListener("click", function () {
        T.go("ledger:" + openLast.dataset.open);
      });
    }

    function updatePreview() {
      const birth = birthEl.value;
      const date = dateEl.value || today();
      const rawAge = ageEl.value;
      errEl.textContent = "";

      if (!birth && !String(rawAge || "").trim()) {
        chipEl.classList.remove("is-ready");
        chipEl.querySelector("span").textContent = "Lengkapi data untuk mulai";
        hintEl.textContent = "Tanggal hari ini";
        return;
      }

      const res = resolveAge(birth, date, rawAge);
      if (res.error) {
        chipEl.classList.remove("is-ready");
        chipEl.querySelector("span").textContent = "Periksa usia anak";
        hintEl.textContent = birth ? "Usia belum sesuai rentang" : "Tanggal hari ini";
        return;
      }

      const group = K.getGroup(res.key);
      chipEl.classList.add("is-ready");
      chipEl.querySelector("span").textContent = "Form " + group.label + ", " + group.items.length + " item";
      hintEl.textContent = "Usia " + res.label;
    }

    [birthEl, dateEl, ageEl].forEach(function (input) {
      input.addEventListener("input", updatePreview);
      input.addEventListener("change", updatePreview);
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = String(nameEl.value || "").trim();
      const birth = birthEl.value;
      const date = dateEl.value || today();
      const rawAge = ageEl.value;
      const res = resolveAge(birth, date, rawAge);

      if (res.error) {
        errEl.textContent = res.error;
        if (!birth && !String(rawAge || "").trim()) {
          birthEl.focus();
        } else if (birth) {
          birthEl.focus();
        } else {
          ageEl.focus();
        }
        return;
      }

      state.profile = { name: name, birth: birth };
      saveStore();
      T.voice.unlock();
      T.startSession({
        key: res.key,
        name: name || "Anak",
        birth: birth,
        date: date,
        months: res.months
      });
    });
  }

  T.screens.home = function () {
    const age = ageInfo(state.profile.birth, today());
    const group = age && age.key ? K.getGroup(age.key) : null;
    const last = state.history.length ? state.history[state.history.length - 1] : null;

    render(
      '<section class="home">' +
        '<div class="home-grid">' +
          '<div class="home-copy">' +
            '<p class="eyebrow"><span class="eyebrow-dot"></span>Skrining 4 sampai 6 tahun, berbasis KPSP</p>' +
            '<h1 class="display">Lihat anak<br><b class="mark">bertunas</b>.</h1>' +
            '<p class="lead">Menara balok, warna, dan gambar orang jadi cara kecil untuk mengenali kesiapan perkembangan anak. Game dulu, lalu pengamatan pendamping.</p>' +
            '<div class="home-actions">' +
              '<button class="btn btn-primary btn-lg" type="button" data-act="start">Mulai skrining</button>' +
              '<button class="btn btn-soft btn-lg" type="button" data-act="guide">Cara pakai</button>' +
            '</div>' +
            '<p class="microcopy">Sekitar 5 sampai 20 menit, ditemani pendamping. Hasil dihitung otomatis di akhir. Bukan diagnosis.</p>' +
          '</div>' +
          '<aside class="home-side">' +
            '<div class="sprout-card">' +
              '<span class="kicker">' + (group ? "Form terpilih" : "Mulai dari sini") + '</span>' +
              '<div class="sprout-bird">' + bird("xl") + '</div>' +
              (group
                ? '<strong class="sprout-title">Form ' + esc(group.label) + '</strong>' +
                  '<p>Usia anak ' + esc(ageText(age)) + '. ' + group.items.length + ' item dengan ' + group.sessions.length + ' game.</p>'
                : '<strong class="sprout-title">Isi data anak</strong>' +
                  '<p>Usia menentukan form KPSP. Form 48 bulan dan 72 bulan memakai item yang berbeda.</p>') +
              '<div class="sprout-foot"><span class="dot-live"></span>Data tersimpan di perangkat ini</div>' +
            '</div>' +
            (last
              ? '<button class="last-result" type="button" data-open="' + esc(last.id) + '">' +
                  '<span class="kicker">Hasil terakhir</span>' +
                  '<strong>' + esc(last.childName || "Anak") + ' &middot; ' + esc(last.categoryLabel) + '</strong>' +
                  '<small>' + esc(formatDate(last.date)) + ' &middot; ' + last.yes + ' dari ' + last.total + ' YA</small>' +
                '</button>'
              : '') +
          '</aside>' +
        '</div>' +

        '<section class="band child-band" id="child">' +
          '<div class="band-intro">' +
            '<span class="kicker">01 &middot; Data anak</span>' +
            '<h2 class="h2">Siapa yang kita amati hari ini?</h2>' +
            '<p>Usia menentukan form KPSP. Dari tanggal lahir, usia dihitung sampai tanggal skrining.</p>' +
          '</div>' +
          '<form class="kid-box" id="kidForm" novalidate>' +
            '<div class="kid-box-head">' +
              '<span class="status-chip' + (group ? " is-ready" : "") + '" id="ageChip"><i></i><span>' +
                (group ? "Form " + group.label + ", " + group.items.length + " item" : "Lengkapi data untuk mulai") +
              '</span></span>' +
              '<span class="kid-box-meta">Tersimpan hanya di perangkat ini</span>' +
            '</div>' +
            '<div class="form-grid">' +
              '<label class="field">' +
                '<span class="field-label">Nama anak</span>' +
                '<input class="input" id="childName" type="text" autocomplete="off" placeholder="Contoh: Ayu" maxlength="40" value="' + esc(state.profile.name) + '">' +
                '<span class="field-hint">Sebutan anak di seluruh kegiatan</span>' +
              '</label>' +
              '<label class="field">' +
                '<span class="field-label">Tanggal lahir</span>' +
                '<input class="input" id="childBirth" type="date" max="' + today() + '" value="' + esc(state.profile.birth) + '">' +
                '<span class="field-hint">Dipakai menghitung usia</span>' +
              '</label>' +
              '<label class="field">' +
                '<span class="field-label">Tanggal skrining</span>' +
                '<input class="input" id="screenDate" type="date" value="' + today() + '">' +
                '<span class="field-hint" id="ageHint">' + (age ? "Usia " + esc(ageText(age)) : "Tanggal hari ini") + '</span>' +
              '</label>' +
            '</div>' +
            '<div class="kid-box-foot">' +
              '<label class="field field-age">' +
                '<span class="field-label">Atau usia sekarang</span>' +
                '<span class="age-input"><input class="input" id="childAge" type="text" inputmode="numeric" maxlength="3" placeholder="Contoh 56"><span>bulan</span></span>' +
                '<span class="field-hint">Untuk 48 sampai 77 bulan</span>' +
              '</label>' +
              '<p class="kid-box-error" id="kidError" role="alert"></p>' +
              '<button class="btn btn-primary btn-lg" type="submit">Mulai sesi</button>' +
            '</div>' +
          '</form>' +
        '</section>' +

        '<section class="band map-band" id="peta">' +
          '<div class="band-intro">' +
            '<span class="kicker">02 &middot; Peta usia</span>' +
            '<h2 class="h2">Satu form, satu usia.</h2>' +
            '<p>KPSP memakai lembar berbeda tiap 6 bulan. Jumlah item tidak selalu sepuluh: form 48 bulan berisi 9 item.</p>' +
          '</div>' +
          '<ul class="age-table">' + ageRows() + '</ul>' +
        '</section>' +

        '<section class="band steps-band" id="cara">' +
          '<div class="band-intro">' +
            '<span class="kicker">03 &middot; Cara main</span>' +
            '<h2 class="h2">Game dulu, pengamatan kemudian.</h2>' +
          '</div>' +
          '<ol class="steps">' +
            '<li class="step"><span class="step-no">1</span><div><h3>Anak main mini-game</h3><p>Kiki membacakan instruksi. Anak menyusun balok, menunjuk warna, mengikuti perintah, atau menggambar.</p></div><span class="step-tag">2D</span></li>' +
            '<li class="step"><span class="step-no">2</span><div><h3>Pendamping mengisi lembar</h3><p>Setiap item berisi cara menilai. Tes fisik seperti berdiri satu kaki diamati langsung, lalu dijawab Ya atau Tidak.</p></div><span class="step-tag">Ya / Tidak</span></li>' +
            '<li class="step"><span class="step-no">3</span><div><h3>Hasil muncul otomatis</h3><p>Jumlah YA dibandingkan batas KPSP: 9 sampai 10 sesuai, 7 sampai 8 meragukan, 6 atau kurang penyimpangan.</p></div><span class="step-tag">Otomatis</span></li>' +
          '</ol>' +
        '</section>' +

        '<section class="band source-band">' +
          '<div class="band-intro"><span class="kicker">04 &middot; Sumber</span><h2 class="h2">Dasar penyusunan.</h2></div>' +
          '<div class="source-text">' +
            '<p>Item mengikuti KPSP untuk usia 48, 54, 60, 66, dan 72 bulan (Kemenkes RI), dengan acuan <strong>Buku Panduan Kuesioner Pra Skrining Perkembangan</strong>, Fakultas Kedokteran Universitas Hasanuddin.</p>' +
            '<p>Batas skor dipakai apa adanya: <strong>9 sampai 10 YA sesuai</strong>, <strong>7 sampai 8 YA meragukan</strong>, <strong>kurang dari 7 YA penyimpangan</strong>. Beberapa item diadaptasi menjadi mini-game, sedangkan penilaian akhir tetap memakai observasi pendamping.</p>' +
            '<p class="microcopy">Untuk keputusan klinis, gunakan form cetak resmi dan konsultasikan ke tenaga kesehatan.</p>' +
          '</div>' +
        '</section>' +
      '</section>'
    );

    bindHome();
  };
})(window.Tunas);
