window.Tunas = window.Tunas || {};
(function (T) {
  "use strict";
  T.data = T.data || {};
  T.data.groups = T.data.groups || {};
  T.data.groups[60] = {
      months: 60,
      label: "60 bulan",
      ageLabel: "5 tahun",
      items: [
        {
          no: 1,
          domain: "language",
          method: "game",
          game: "whatdo",
          text: "Dapatkah anak menjawab dengan benar apa yang dilakukan jika kedinginan, lapar, dan lelah?",
          how: "Bacakan pertanyaan satu per satu. Jawaban benar: kedinginan (menggigil, pakai mantel, masuk rumah), lapar (makan), lelah (mengantuk, tidur, berbaring, istirahat).",
          tools: "Tidak ada",
          tip: "Bicarakan situasi dan solusinya setiap hari. Tanyakan 'Kalau lapar, kita perlu apa?'"
        },
        {
          no: 2,
          domain: "fine",
          method: "form",
          text: "Apakah anak dapat mengancingkan bajunya atau pakaian boneka?",
          how: "Minta anak mengancingkan bajunya sendiri atau baju boneka. Amati apakah kancing masuk ke lubang dengan benar.",
          tools: "Baju berkancing atau baju boneka",
          tip: "Latih mengancingkan dengan kancing besar. Beri waktu dan jangan langsung membantu."
        },
        {
          no: 3,
          domain: "gross",
          method: "form",
          text: "Dapatkah anak berdiri satu kaki tanpa berpegangan selama 6 detik atau lebih?",
          how: "Tunjukkan cara berdiri satu kaki. Beri anak 3 kesempatan. Hitung sampai 6 detik tanpa berpegangan.",
          tools: "Lantai datar",
          tip: "Ajak anak bermain keseimbangan: berdiri satu kaki sambil menghitung, lalu berganti kaki."
        },
        {
          no: 4,
          domain: "cognitive",
          method: "game",
          game: "longer",
          text: "Dapatkah anak menunjuk garis yang lebih panjang dengan benar sebanyak 3 kali?",
          how: "Perlihatkan dua garis. Tanyakan sekali tanpa menekankan kata 'lebih panjang'. Putar posisi gambar dan ulangi sampai 3 kali.",
          tools: "Tidak ada",
          tip: "Bandingkan panjang benda di rumah: tali, sendok, atau potongan kertas."
        },
        {
          no: 5,
          domain: "fine",
          method: "game",
          game: "drawShape",
          config: { shape: "plus" },
          text: "Dapatkah anak menggambar tanda plus seperti contoh?",
          how: "Tunjukkan contoh tanda plus tanpa menyebut namanya. Beri 3 kesempatan dan kertas kosong. Pendamping menilai hasilnya.",
          tools: "Kertas, pensil atau krayon",
          tip: "Ajak anak menggambar tanda plus di buku. Mulai dari garis mendatar lalu garis tegak."
        },
        {
          no: 6,
          domain: "language",
          method: "game",
          game: "commands",
          text: "Dapatkah anak meletakkan kertas di atas lantai, di bawah kursi, di depan, dan di belakangnya?",
          how: "Bacakan perintah satu kali tanpa isyarat mata atau tangan. Jawab YA hanya jika anak memahami keempat kata arah.",
          tools: "Kertas, kursi",
          tip: "Bermain tebak posisi: minta anak menaruh mainan di atas, di bawah, di depan, dan di belakang kursi."
        },
        {
          no: 7,
          domain: "social",
          method: "form",
          text: "Apakah anak bereaksi tenang dan tidak rewel saat Anda meninggalkannya?",
          how: "Tinggalkan anak sebentar di ruang aman bersama pengasuh yang dikenalnya. Jawab YA bila anak tenang, tidak menangis atau bergelayut.",
          tools: "Ruang aman, pengasuh yang dikenal anak",
          tip: "Biasakan perpisahan singkat dengan pamit jelas. Beri tahu kapan Anda kembali dan tepati janji."
        },
        {
          no: 8,
          domain: "cognitive",
          method: "game",
          game: "colors",
          text: "Dapatkah anak menunjuk segi empat merah, kuning, biru, dan hijau dengan benar?",
          how: "Bacakan perintah satu kali. Jangan menunjuk atau membantu. Biarkan anak memilih sendiri.",
          tools: "Tidak ada",
          tip: "Sebut warna benda di sekitar rumah. Ajak anak mengelompokkan mainan berdasarkan warna."
        },
        {
          no: 9,
          domain: "gross",
          method: "form",
          text: "Dapatkah anak melompat 2 sampai 3 kali dengan satu kaki tanpa berpegangan?",
          how: "Minta anak melompat dengan satu kaki 2 sampai 3 kali tanpa berpegangan. Lompatan dua kaki tidak dinilai.",
          tools: "Lantai datar",
          tip: "Ajak anak melompat satu kaki di lantai atau halaman. Hitung lompatan bersama."
        },
        {
          no: 10,
          domain: "social",
          method: "form",
          text: "Dapatkah anak sepenuhnya berpakaian sendiri tanpa bantuan?",
          how: "Amati apakah anak berpakaian sendiri sepenuhnya, termasuk kancing dan alas kaki sederhana, tanpa bantuan.",
          tools: "Pakaian anak",
          tip: "Beri anak waktu berpakaian sendiri. Siapkan pakaian yang mudah dan beri pujian atas usahanya."
        }
      ],
      sessions: [
        {
          id: "s60-whatdo",
          game: "whatdo",
          items: ["60-1"],
          title: "Kalau Aku...",
          kicker: "Bicara & bahasa",
          icon: "chat",
          prompt: "Kiki mau tanya tiga hal. Jawab dengan kata-katamu sendiri, lalu pendamping menandai jawabanmu.",
          voice: "Kiki mau tanya tiga hal. Jawab dengan kata-katamu sendiri, lalu pendamping menandai jawabanmu."
        },
        {
          id: "s60-longer",
          game: "longer",
          items: ["60-4"],
          title: "Garis Panjang",
          kicker: "Daya pikir",
          icon: "pencil",
          prompt: "Kiki punya dua garis. Tunjuk garis yang lebih panjang. Dengarkan, lalu pilih.",
          voice: "Kiki punya dua garis. Tunjuk garis yang lebih panjang. Dengarkan, lalu pilih."
        },
        {
          id: "s60-draw",
          game: "drawShape",
          items: ["60-5"],
          title: "Gambar Tanda Plus",
          kicker: "Gerak halus",
          icon: "pencil",
          config: { shape: "plus" },
          prompt: "Lihat contoh tanda plus ini. Sekarang gambar tanda yang sama di kertas kosong.",
          voice: "Lihat contoh tanda plus ini. Sekarang gambar tanda yang sama di kertas kosong."
        },
        {
          id: "s60-commands",
          game: "commands",
          items: ["60-6"],
          title: "Ikuti Perintah",
          kicker: "Bicara & bahasa",
          icon: "chat",
          prompt: "Dengarkan perintah Kiki. Letakkan kertasnya di tempat yang diminta. Kamu bisa menarik kertasnya.",
          voice: "Dengarkan perintah Kiki. Letakkan kertasnya di tempat yang diminta. Kamu bisa menarik kertasnya."
        },
        {
          id: "s60-colors",
          game: "colors",
          items: ["60-8"],
          title: "Tunjuk Warna",
          kicker: "Daya pikir",
          icon: "bulb",
          prompt: "Kiki akan menyebut satu warna. Tunjukkan segi empat yang benar. Dengarkan dulu, ya.",
          voice: "Kiki akan menyebut satu warna. Tunjukkan segi empat yang benar. Dengarkan dulu, ya."
        }
      ]
    };
})(window.Tunas);
