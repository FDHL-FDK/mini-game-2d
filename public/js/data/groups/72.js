window.Tunas = window.Tunas || {};
(function (T) {
  "use strict";
  T.data = T.data || {};
  T.data.groups = T.data.groups || {};
  T.data.groups[72] = {
      months: 72,
      label: "72 bulan",
      ageLabel: "6 tahun",
      items: [
        {
          no: 1,
          domain: "cognitive",
          method: "game",
          game: "colors",
          text: "Dapatkah anak menunjuk segi empat merah, kuning, biru, dan hijau dengan benar?",
          how: "Bacakan perintah satu kali. Jangan menunjuk atau membantu. Biarkan anak memilih sendiri.",
          tools: "Tidak ada",
          tip: "Ajak anak menyebut dan mengelompokkan warna benda di rumah."
        },
        {
          no: 2,
          domain: "gross",
          method: "form",
          text: "Dapatkah anak melompat 2 sampai 3 kali dengan satu kaki tanpa berpegangan?",
          how: "Minta anak melompat dengan satu kaki 2 sampai 3 kali tanpa berpegangan. Lompatan dua kaki tidak dinilai.",
          tools: "Lantai datar",
          tip: "Ajak anak melompat satu kaki sambil menghitung. Lakukan di permukaan yang tidak licin."
        },
        {
          no: 3,
          domain: "social",
          method: "form",
          text: "Dapatkah anak sepenuhnya berpakaian sendiri tanpa bantuan?",
          how: "Amati apakah anak berpakaian sendiri sepenuhnya, termasuk kancing dan alas kaki sederhana, tanpa bantuan.",
          tools: "Pakaian anak",
          tip: "Biarkan anak berpakaian sendiri. Siapkan pakaian yang mudah dan beri waktu cukup."
        },
        {
          no: 4,
          domain: "fine",
          method: "game",
          game: "person",
          text: "Dapatkah anak menggambar orang dengan sedikitnya 3 bagian tubuh?",
          how: "Katakan 'Buatlah gambar orang'. Jangan memberi contoh atau mengingatkan bagian tubuh. Hitung bagian tubuh yang tergambar; bagian berpasangan dihitung satu.",
          tools: "Kertas, pensil atau krayon",
          tip: "Ajak anak menggambar orang dan menyebut bagian tubuhnya. Jangan mengoreksi gambarnya."
        },
        {
          no: 5,
          domain: "fine",
          method: "game",
          game: "person",
          text: "Pada gambar yang sama, dapatkah anak menggambar sedikitnya 6 bagian tubuh?",
          how: "Hitung lagi bagian tubuh pada gambar yang sama. Bagian berpasangan seperti mata, telinga, lengan, dan kaki dihitung satu bagian.",
          tools: "Gambar orang dari kegiatan sebelumnya",
          tip: "Saat menggambar bersama, sebut bagian tubuh satu per satu tanpa memaksa anak menambahkannya."
        },
        {
          no: 6,
          domain: "cognitive",
          method: "game",
          game: "analogy",
          text: "Dapatkah anak melengkapi kalimat perbandingan dengan benar?",
          how: "Bacakan kalimat dan biarkan anak melengkapi. Jawaban benar: tikus kecil, es dingin, ayah seorang pria.",
          tools: "Tidak ada",
          tip: "Ajak anak membandingkan benda: besar-kecil, panas-dingin, pria-wanita."
        },
        {
          no: 7,
          domain: "gross",
          method: "form",
          text: "Dapatkah anak menangkap bola kecil seukuran bola tenis dengan kedua tangannya?",
          how: "Berdiri sekitar 1,5 meter di depan anak. Lempar bola tenis atau bola kasti ke arah tangannya. Jawab YA bila ia menangkap dengan kedua tangan, bukan memeluk bola ke dada.",
          tools: "Bola tenis atau bola kasti",
          tip: "Latih menangkap bola dari jarak dekat. Gunakan bola kecil dan beri pujian setiap percobaan."
        },
        {
          no: 8,
          domain: "gross",
          method: "form",
          text: "Dapatkah anak berdiri satu kaki tanpa berpegangan selama 11 detik atau lebih?",
          how: "Tunjukkan cara berdiri satu kaki. Beri anak 3 kesempatan. Hitung sampai 11 detik tanpa berpegangan.",
          tools: "Lantai datar",
          tip: "Latih keseimbangan dengan berdiri satu kaki sambil menghitung sampai sebelas. Berdiri di dekat anak."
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
          tip: "Ajak anak menggambar tanda plus di buku. Latih garis mendatar dan tegak."
        },
        {
          no: 10,
          domain: "cognitive",
          method: "game",
          game: "materials",
          text: "Dapatkah anak menjawab bahan pembuat sendok, sepatu, dan pintu dengan benar?",
          how: "Bacakan pertanyaan. Jawaban benar: sendok (besi, baja, plastik, kayu), sepatu (kulit, karet, kain, plastik, kayu), pintu (kayu, besi, kaca).",
          tools: "Tidak ada",
          tip: "Ajak anak menyentuh dan membandingkan bahan benda: kayu, logam, kain, plastik, kaca."
        }
      ],
      sessions: [
        {
          id: "s72-colors",
          game: "colors",
          items: ["72-1"],
          title: "Tunjuk Warna",
          kicker: "Daya pikir",
          icon: "bulb",
          prompt: "Kiki akan menyebut satu warna. Tunjukkan segi empat yang benar. Dengarkan dulu, ya.",
          voice: "Kiki akan menyebut satu warna. Tunjukkan segi empat yang benar. Dengarkan dulu, ya."
        },
        {
          id: "s72-person",
          game: "person",
          items: ["72-4", "72-5"],
          title: "Gambar Orang",
          kicker: "Gerak halus",
          icon: "pencil",
          prompt: "Gambar orang di kertas ini. Gambar apa saja yang kamu mau. Kalau sudah, tekan Selesai.",
          voice: "Gambar orang di kertas ini. Gambar apa saja yang kamu mau. Kalau sudah, tekan selesai."
        },
        {
          id: "s72-analogy",
          game: "analogy",
          items: ["72-6"],
          title: "Lengkapi Kalimat",
          kicker: "Daya pikir",
          icon: "bulb",
          prompt: "Kiki akan membaca kalimat yang belum selesai. Lengkapi dengan kata yang tepat.",
          voice: "Kiki akan membaca kalimat yang belum selesai. Lengkapi dengan kata yang tepat."
        },
        {
          id: "s72-draw",
          game: "drawShape",
          items: ["72-9"],
          title: "Gambar Tanda Plus",
          kicker: "Gerak halus",
          icon: "pencil",
          config: { shape: "plus" },
          prompt: "Lihat contoh tanda plus ini. Sekarang gambar tanda yang sama di kertas kosong.",
          voice: "Lihat contoh tanda plus ini. Sekarang gambar tanda yang sama di kertas kosong."
        },
        {
          id: "s72-materials",
          game: "materials",
          items: ["72-10"],
          title: "Dari Bahan Apa?",
          kicker: "Daya pikir",
          icon: "bulb",
          prompt: "Kiki punya tiga benda. Tebak benda itu dibuat dari bahan apa.",
          voice: "Kiki punya tiga benda. Tebak benda itu dibuat dari bahan apa."
        }
      ]
    };
})(window.Tunas);
