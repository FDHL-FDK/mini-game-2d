window.Tunas = window.Tunas || {};
(function (T) {
  "use strict";
  T.data = T.data || {};
  T.data.groups = T.data.groups || {};
  T.data.groups[48] = {
      months: 48,
      label: "48 bulan",
      ageLabel: "4 tahun",
      items: [
        {
          no: 1,
          domain: "gross",
          method: "form",
          text: "Dapatkah anak mengayuh sepeda roda tiga sejauh sedikitnya 3 meter?",
          how: "Siapkan sepeda roda tiga dan lintasan datar sekitar 3 meter. Minta anak mengayuh sendiri menuju Anda. Jangan mendorong atau menarik sepeda.",
          tools: "Sepeda roda tiga, lintasan datar 3 meter",
          tip: "Ajak anak bersepeda roda tiga di halaman. Beri ruang 3 meter dan biarkan ia mengayuh sendiri."
        },
        {
          no: 2,
          domain: "social",
          method: "form",
          text: "Setelah makan, apakah anak mencuci dan mengeringkan tangannya dengan baik sehingga Anda tidak perlu mengulanginya?",
          how: "Amati setelah anak makan. Anak mencuci tangan dengan sabun, membilas, lalu mengeringkan sampai tidak perlu diulang.",
          tools: "Sabun, air, handuk",
          tip: "Jadikan cuci tangan rutin setelah makan. Nyanyikan lagu pendek agar anak menuntaskan bilas dan mengeringkan tangan."
        },
        {
          no: 3,
          domain: "gross",
          method: "form",
          text: "Dapatkah anak berdiri satu kaki tanpa berpegangan selama 2 detik atau lebih?",
          how: "Tunjukkan cara berdiri satu kaki. Beri anak 3 kesempatan. Hitung sampai 2 detik tanpa berpegangan.",
          tools: "Lantai datar, tanpa alas kaki",
          tip: "Mainkan permainan bangau: berdiri satu kaki sambil menghitung sampai tiga. Lakukan bergantian dengan anak."
        },
        {
          no: 4,
          domain: "gross",
          method: "form",
          text: "Dapatkah anak melompati kertas seukuran buku dengan kedua kaki bersama, tanpa didahului lari?",
          how: "Letakkan kertas seukuran buku di lantai. Minta anak melompati lebar kertas dengan kedua kaki bersama, tanpa awalan lari.",
          tools: "Kertas seukuran buku",
          tip: "Buat permainan lompat kertas di lantai. Tunjukkan lompatan dua kaki, lalu bergantian melompat."
        },
        {
          no: 5,
          domain: "fine",
          method: "game",
          game: "drawShape",
          config: { shape: "circle" },
          text: "Dapatkah anak menggambar lingkaran setelah melihat contoh?",
          how: "Tunjukkan contoh lingkaran tanpa menyebut namanya. Beri kertas kosong dan biarkan anak menggambar sendiri. Pendamping menilai hasilnya.",
          tools: "Kertas, pensil atau krayon",
          tip: "Ajak anak menggambar bentuk di udara, di pasir, lalu di kertas. Jangan memegang tangan anak saat menggambar."
        },
        {
          no: 6,
          domain: "fine",
          method: "game",
          game: "stack",
          config: { count: 8 },
          text: "Dapatkah anak meletakkan 8 kubus satu per satu di atas yang lain tanpa menjatuhkannya?",
          how: "Sediakan 8 kubus ukuran 2,5 sampai 5 cm. Biarkan anak menyusun sendiri. Game ini adaptasi digital; bila memungkinkan, ulangi dengan kubus sungguhan.",
          tools: "8 kubus ukuran 2,5-5 cm",
          tip: "Sedotong balok atau kotak kecil, lalu ajak anak menyusun menara. Hitung bersama setiap balok yang berhasil diletakkan."
        },
        {
          no: 7,
          domain: "social",
          method: "form",
          text: "Apakah anak dapat bermain petak umpet, ular naga, atau permainan lain dengan ikut bermain dan mengikuti aturan?",
          how: "Amati saat anak bermain dengan teman atau anggota keluarga. Ia ikut bermain dan mengikuti aturan, bukan hanya menonton.",
          tools: "Permainan kelompok sederhana",
          tip: "Ajak anak bermain petak umpet atau ular naga. Jelaskan aturan dengan singkat, lalu beri kesempatan menunggu giliran."
        },
        {
          no: 8,
          domain: "social",
          method: "form",
          text: "Dapatkah anak mengenakan celana panjang, kemeja, baju, atau kaos kaki tanpa dibantu?",
          how: "Minta anak mengenakan pakaian sendiri. Kancing, gesper, dan ikat pinggang tidak dinilai.",
          tools: "Pakaian anak",
          tip: "Siapkan pakaian yang mudah dipakai. Biarkan anak mencoba sendiri dan beri pujian saat berhasil."
        },
        {
          no: 9,
          domain: "language",
          method: "form",
          text: "Dapatkah anak menyebutkan nama lengkapnya tanpa dibantu?",
          how: "Tanyakan nama lengkapnya tanpa membantu. Jawab TIDAK jika ia hanya menyebut sebagian nama atau ucapannya sulit dimengerti.",
          tools: "Tidak ada",
          tip: "Sebut nama lengkap anak dalam percakapan sehari-hari. Ajak ia menyebut nama lengkap saat memperkenalkan diri."
        }
      ],
      sessions: [
        {
          id: "s48-stack",
          game: "stack",
          items: ["48-6"],
          title: "Menara Balok",
          kicker: "Gerak halus",
          icon: "cube",
          prompt: "Ayo susun 8 balok jadi menara yang tinggi. Ambil satu balok, lalu taruh di atas balok lain. Pelan-pelan, ya.",
          voice: "Ayo susun delapan balok menjadi menara yang tinggi. Ambil satu balok, lalu taruh di atas balok lain. Pelan-pelan, ya."
        },
        {
          id: "s48-draw",
          game: "drawShape",
          items: ["48-5"],
          title: "Gambar Lingkaran",
          kicker: "Gerak halus",
          icon: "pencil",
          config: { shape: "circle" },
          prompt: "Lihat contoh lingkaran ini. Sekarang gambar lingkaran di kertas kosong. Pegang krayonnya sendiri.",
          voice: "Lihat contoh lingkaran ini. Sekarang gambar lingkaran di kertas kosong. Pegang krayonnya sendiri."
        }
      ]
    };
})(window.Tunas);
