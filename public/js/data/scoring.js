window.Tunas = window.Tunas || {};
(function (T) {
  "use strict";

  const DOMAINS = T.data.domains;
  const BANKS = T.data.banks;
  const GROUPS = T.data.groups;

  const NOTE_YES_NO = "Jawab YA bila anak pernah, kadang, atau sering melakukannya. Jawab TIDAK bila anak belum pernah atau belum bisa.";

  const CATEGORIES = {
    sesuai: {
      key: "sesuai",
      label: "Sesuai",
      tone: "good",
      rule: "9-10 jawaban YA",
      headline: "Perkembangan anak sesuai usianya.",
      summary: "Kemampuan yang dicek sudah muncul sesuai tahap usia. Lanjutkan stimulasi sehari-hari dan ulangi skrining 6 bulan lagi.",
      actions: [
        "Beri pujian atas usaha anak, bukan hanya hasilnya.",
        "Lanjutkan pola asuh dan stimulasi yang sudah berjalan.",
        "Ulangi skrining KPSP 6 bulan lagi atau saat ada kekhawatiran baru."
      ]
    },
    meragukan: {
      key: "meragukan",
      label: "Meragukan",
      tone: "warn",
      rule: "7-8 jawaban YA",
      headline: "Ada beberapa kemampuan yang perlu distimulasi.",
      summary: "Hasil ini bukan vonis. Beberapa kemampuan belum muncul atau belum konsisten. Tingkatkan stimulasi, lalu evaluasi kembali dalam 2 minggu.",
      actions: [
        "Stimulasi kemampuan yang belum muncul setiap hari, singkat dan menyenangkan.",
        "Catat kemajuan anak selama 2 minggu.",
        "Bila hasil tetap 7-8, konsultasikan ke dokter anak atau tenaga kesehatan.",
        "Ulangi skrining sesuai anjuran tenaga kesehatan."
      ]
    },
    penyimpangan: {
      key: "penyimpangan",
      label: "Penyimpangan",
      tone: "alert",
      rule: "6 atau kurang jawaban YA",
      headline: "Perlu pemeriksaan lebih lanjut.",
      summary: "Beberapa kemampuan belum muncul pada usia ini. Ini bukan diagnosis. Bawa hasil skrining ke dokter anak atau layanan tumbuh kembang untuk pemeriksaan menyeluruh.",
      actions: [
        "Konsultasikan ke dokter anak, puskesmas, atau klinik tumbuh kembang.",
        "Bawa catatan hasil ini dan ceritakan kekhawatiran Anda.",
        "Jangan menunda. Deteksi dan intervensi dini membantu anak.",
        "Tetap beri stimulasi hangat dan rutin di rumah."
      ]
    }
  };

  function ageInMonths(birthDate, atDate) {
    if (!birthDate) return null;
    const birth = new Date(birthDate + "T00:00:00");
    const at = new Date((atDate || new Date().toISOString().slice(0, 10)) + "T00:00:00");
    if (isNaN(birth.getTime()) || isNaN(at.getTime()) || at < birth) return null;
    let months = (at.getFullYear() - birth.getFullYear()) * 12 + (at.getMonth() - birth.getMonth());
    if (at.getDate() < birth.getDate()) months -= 1;
    return Math.max(0, months);
  }

  function ageToGroup(months) {
    if (months === null || months === undefined) return null;
    if (months < 48 || months > 77) return null;
    const group = 48 + Math.floor((months - 48) / 6) * 6;
    return Math.min(group, 72);
  }

  function formatAge(months) {
    if (months === null || months === undefined) return "";
    const years = Math.floor(months / 12);
    const rest = months % 12;
    if (years && rest) return years + " tahun " + rest + " bulan";
    if (years) return years + " tahun";
    return rest + " bulan";
  }

  function getGroup(key) {
    const group = GROUPS[key];
    if (!group) return null;
    if (!group.items[0].id) {
      group.items.forEach(function (item) {
        item.id = key + "-" + item.no;
        item.group = Number(key);
        item.domainData = DOMAINS[item.domain];
      });
    }
    return group;
  }

  function buildSessions(key) {
    const group = getGroup(key);
    if (!group) return [];
    return group.sessions.map(function (session) {
      return Object.assign({}, session);
    });
  }

  function evaluate(answers, key) {
    const group = getGroup(key);
    if (!group) return null;
    const items = group.items;
    const total = items.length;
    let yes = 0;
    const domains = {};
    items.forEach(function (item) {
      const answered = answers[item.id] === true || answers[item.id] === false;
      if (answers[item.id] === true) yes += 1;
      if (!domains[item.domain]) {
        domains[item.domain] = { domain: DOMAINS[item.domain], yes: 0, total: 0 };
      }
      domains[item.domain].total += 1;
      if (answers[item.id] === true) domains[item.domain].yes += 1;
      if (!answered) domains[item.domain].unanswered = (domains[item.domain].unanswered || 0) + 1;
    });
    const category = yes >= 9 ? CATEGORIES.sesuai : yes >= 7 ? CATEGORIES.meragukan : CATEGORIES.penyimpangan;
    const range = total === 9 ? "9 dari 9 jawaban YA" : "9-10 dari 10 jawaban YA";
    return {
      yes: yes,
      no: total - yes,
      total: total,
      category: Object.assign({}, category, { range: category.key === "sesuai" ? range : category.rule }),
      domains: domains,
      unanswered: items.filter(function (item) {
        return answers[item.id] !== true && answers[item.id] !== false;
      }).length
    };
  }

  function nextCheckDate(months, atDate) {
    const base = new Date((atDate || new Date().toISOString().slice(0, 10)) + "T00:00:00");
    if (months >= 72) return null;
    const next = new Date(base);
    next.setMonth(next.getMonth() + 6);
    return next.toISOString().slice(0, 10);
  }

  T.kpsp = {
    DOMAINS: DOMAINS,
    GROUPS: GROUPS,
    BANKS: BANKS,
    CATEGORIES: CATEGORIES,
    NOTE_YES_NO: NOTE_YES_NO,
    ORDER: [48, 54, 60, 66, 72],
    getGroup: getGroup,
    buildSessions: buildSessions,
    evaluate: evaluate,
    ageInMonths: ageInMonths,
    ageToGroup: ageToGroup,
    formatAge: formatAge,
    nextCheckDate: nextCheckDate
  };
})(window.Tunas);
