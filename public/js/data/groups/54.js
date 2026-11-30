window.Tunas = window.Tunas || {};
(function (T) {
  "use strict";
  T.data = T.data || {};
  T.data.groups = T.data.groups || {};
  T.data.groups[54] = {
      months: 54,
      label: "54 bulan",
      ageLabel: "4,5 tahun",
      items: [
        {
          no: 1,
          domain: "fine",
          method: "game",
          game: "stack",
          config: { count: 8 },
          text: "Dapatkah anak meletakkan 8 kubus satu per satu di atas yang lain tanpa menjatuhkannya?",
          how: "Sediakan 8 kubus ukuran 2,5 sampai 5 cm. Biarkan anak menyusun sendiri. Game ini adaptasi digital; bila memungkinkan, ulangi dengan kubus sungguhan.",
          tools: "8 kubus ukuran 2,5-5 cm",
          tip: "Ajak anak menyusun menara balok. Mulai dari 4 balok, lalu tambah sampai 8."
        },
        {
          no: 2,
          domain: "social",
          method: "form",
          text: "Apakah anak dapat bermain petak umpet, ular naga, atau permainan lain dengan ikut bermain dan mengikuti aturan?",
          how: "Amati saat anak bermain dengan teman atau anggota keluarga. Ia ikut bermain dan mengikuti aturan, bukan hanya menonton.",
          tools: "Permainan kelompok sederhana",
          tip: "Ajak anak bermain permainan beraturan. Beri contoh cara menunggu giliran dan memberi kesempatan teman."
        },
        {
          no: 3,
          domain: "social",
          method: "form",
          text: "Dapatkah anak mengenakan celana panjang, kemeja, baju, atau kaos kaki tanpa dibantu?",
          how: "Minta anak mengenakan pakaian sendiri. Kancing, gesper, dan ikat pinggang tidak dinilai.",
          tools: "Pakaian anak",
          tip: "Biarkan anak memilih dan memakai pakaiannya sendiri. Siapkan pakaian yang tidak rumit."
        },
        {
          no: 4,
          domain: "language",
          method: "form",
          text: "Dapatkah anak menyebutkan nama lengkapnya tanpa dibantu?",
          how: "Tanyakan nama lengkapnya tanpa membantu. Jawab TIDAK jika ia hanya menyebut sebagian nama atau ucapannya sulit dimengerti.",
          tools: "Tidak ada",
          tip: "Latih nama lengkap lewat lagu perkenalan. Tanyakan nama lengkap saat bermain peran."
        },
        {
          no: 5,
          domain: "language",
          method: "game",
          game: "whatdo",
          text: "Dapatkah anak menjawab dengan benar apa yang dilakukan jika kedinginan, lapar, dan lelah?",
          how: "Bacakan pertanyaan satu per satu. Jawaban benar: kedinginan (menggigil, pakai mantel, masuk rumah), lapar (makan), lelah (mengantuk, tidur, berbaring, istirahat).",
          tools: "Tidak ada",
          tip: "Ajak anak membicarakan situasi sehari-hari: 'Kalau hujan dan dingin, kita butuh apa?'"
        },
        {
          no: 6,
          domain: "fine",
          method: "form",
          text: "Apakah anak dapat mengancingkan bajunya atau pakaian boneka?",
          how: "Minta anak mengancingkan bajunya sendiri atau baju boneka. Amati apakah kancing masuk ke lubang dengan benar.",
          tools: "Baju berkancing atau baju boneka",
          tip: "Sediakan baju berkancing besar. Latih mengancingkan sambil menghitung kancing."
        },
        {
          no: 7,
          domain: "gross",
          method: "form",
          text: "Dapatkah anak berdiri satu kaki tanpa berpegangan selama 6 detik atau lebih?",
          how: "Tunjukkan cara berdiri satu kaki. Beri anak 3 kesempatan. Hitung sampai 6 detik tanpa berpegangan.",
          tools: "Lantai datar",
          tip: "Mainkan permainan bangau dengan hitungan sampai enam. Lakukan di samping anak untuk menjaga keamanan."
        },
        {
          no: 8,
          domain: "cognitive",
          method: "game",
          game: "longer",
          text: "Dapatkah anak menunjuk garis yang lebih panjang dengan benar sebanyak 3 kali?",
          how: "Perlihatkan dua garis. Tanyakan sekali tanpa menekankan kata 'lebih panjang'. Putar posisi gambar dan ulangi sampai 3 kali.",
          tools: "Tidak ada",
          tip: "Bandingkan benda di rumah: mana sedotan yang lebih panjang, mana potongan kain yang lebih pendek."
        },
        {
          no: 9,
          domain: "fine",
          method: "game",
          game: "drawShape",
          config: { shape: "plus" },
          text: "Dapatkah anak menggambar tanda plus seperti contoh?",
          how: "Tunjukkan contoh tanda plus tanpa menyebut namanya. Beri 3 kesempatan dan kertas kosong. Pendamping menilai hasilnya.",
          tools: "Kertas, pensil atau krayon",
          tip: "Ajak anak menggambar tanda plus di udara, di pasir, lalu di kertas. Beri contoh tanpa memegang tangannya."
        },
        {
          no: 10,
          domain: "language",
          method: "game",
          game: "commands",
          text: "Dapatkah anak meletakkan kertas di atas lantai, di bawah kursi, di depan, dan di belakangnya?",
          how: "Bacakan perintah satu kali tanpa isyarat mata atau tangan. Jawab YA hanya jika anak memahami keempat kata arah.",
          tools: "Kertas, kursi",
          tip: "Bermain 'taruh di mana?': letakkan boneka di atas meja, di bawah kursi, di depan pintu."
        }
      ],
      sessions: [
        {
          id: "s54-stack",
          game: "stack",
          items: ["54-1"],
          title: "Menara Balok",
          kicker: "Gerak halus",
          icon: "cube",
          prompt: "Ayo susun 8 balok jadi menara yang tinggi. Ambil satu balok, lalu taruh di atas balok lain. Pelan-pelan, ya.",
          voice: "Ayo susun delapan balok menjadi menara yang tinggi. Ambil satu balok, lalu taruh di atas balok lain. Pelan-pelan, ya."
        },
        {
          id: "s54-whatdo",
          game: "whatdo",
          items: ["54-5"],
          title: "Kalau Aku...",
          kicker: "Bicara & bahasa",
          icon: "chat",
          prompt: "Kiki mau tanya tiga hal. Jawab dengan kata-katamu sendiri, lalu pendamping menandai jawabanmu.",
          voice: "Kiki mau tanya tiga hal. Jawab dengan kata-katamu sendiri, lalu pendamping menandai jawabanmu."
        },
        {
          id: "s54-longer",
          game: "longer",
          items: ["54-8"],
          title: "Garis Panjang",
          kicker: "Daya pikir",
          icon: "pencil",
          prompt: "Kiki punya dua garis. Tunjuk garis yang lebih panjang. Dengarkan, lalu pilih.",
          voice: "Kiki punya dua garis. Tunjuk garis yang lebih panjang. Dengarkan, lalu pilih."
        },
        {
          id: "s54-draw",
          game: "drawShape",
          items: ["54-9"],
          title: "Gambar Tanda Plus",
          kicker: "Gerak halus",
          icon: "pencil",
          config: { shape: "plus" },
          prompt: "Lihat contoh tanda plus ini. Sekarang gambar tanda yang sama di kertas kosong.",
          voice: "Lihat contoh tanda plus ini. Sekarang gambar tanda yang sama di kertas kosong."
        },
        {
          id: "s54-commands",
          game: "commands",
          items: ["54-10"],
          title: "Ikuti Perintah",
          kicker: "Bicara & bahasa",
          icon: "chat",
          prompt: "Dengarkan perintah Kiki. Letakkan kertasnya di tempat yang diminta. Kamu bisa menarik kertasnya.",
          voice: "Dengarkan perintah Kiki. Letakkan kertasnya di tempat yang diminta. Kamu bisa menarik kertasnya."
        }
      ]
    };
})(window.Tunas);
