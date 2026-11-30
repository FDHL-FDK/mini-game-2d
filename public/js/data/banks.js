window.Tunas = window.Tunas || {};
(function (T) {
  "use strict";
  T.data = T.data || {};
  T.data.banks = {
    colors: [
      { id: "merah", label: "merah", hex: "#CF3F35", ink: "#FFFFFF" },
      { id: "kuning", label: "kuning", hex: "#F2C230", ink: "#22302B" },
      { id: "biru", label: "biru", hex: "#2F6FB0", ink: "#FFFFFF" },
      { id: "hijau", label: "hijau", hex: "#237847", ink: "#FFFFFF" }
    ],
    commands: [
      { id: "floor", zone: "floor", text: "Letakkan kertas ini di atas lantai." },
      { id: "under", zone: "under", text: "Letakkan kertas ini di bawah kursi." },
      { id: "front", zone: "front", text: "Letakkan kertas ini di depan kamu." },
      { id: "back", zone: "back", text: "Letakkan kertas ini di belakang kamu." }
    ],
    whatdo: [
      {
        id: "dingin",
        question: "Apa yang kamu lakukan jika kamu kedinginan?",
        options: [
          { label: "Pakai jaket atau menggigil", icon: "jacket", correct: true },
          { label: "Makan", icon: "plate", correct: false },
          { label: "Bermain bola", icon: "ball", correct: false }
        ]
      },
      {
        id: "lapar",
        question: "Apa yang kamu lakukan jika kamu lapar?",
        options: [
          { label: "Makan", icon: "plate", correct: true },
          { label: "Tidur", icon: "sleep", correct: false },
          { label: "Pakai jaket", icon: "jacket", correct: false }
        ]
      },
      {
        id: "lelah",
        question: "Apa yang kamu lakukan jika kamu lelah?",
        options: [
          { label: "Tidur atau istirahat", icon: "sleep", correct: true },
          { label: "Makan", icon: "plate", correct: false },
          { label: "Bermain bola", icon: "ball", correct: false }
        ]
      }
    ],
    analogy: [
      { id: "kuda", question: "Jika kuda besar, maka tikus ...", options: ["Kecil", "Cepat", "Keras"], correct: "Kecil" },
      { id: "api", question: "Jika api panas, maka es ...", options: ["Dingin", "Manis", "Tinggi"], correct: "Dingin" },
      { id: "ayah", question: "Jika ibu seorang wanita, maka ayah seorang ...", options: ["Pria", "Anak", "Guru"], correct: "Pria" }
    ],
    materials: [
      {
        id: "sendok",
        question: "Sendok dibuat dari apa?",
        object: "spoon",
        options: [
          { label: "Logam atau plastik", correct: true },
          { label: "Kaca", correct: false },
          { label: "Kain", correct: false }
        ]
      },
      {
        id: "sepatu",
        question: "Sepatu dibuat dari apa?",
        object: "shoe",
        options: [
          { label: "Kulit atau kain", correct: true },
          { label: "Kaca", correct: false },
          { label: "Besi", correct: false }
        ]
      },
      {
        id: "pintu",
        question: "Pintu dibuat dari apa?",
        object: "door",
        options: [
          { label: "Kayu atau besi", correct: true },
          { label: "Kain", correct: false },
          { label: "Karet", correct: false }
        ]
      }
    ],
    personParts: [
      { id: "kepala", label: "Kepala" },
      { id: "badan", label: "Badan" },
      { id: "tangan", label: "Tangan" },
      { id: "kaki", label: "Kaki" },
      { id: "mata", label: "Mata" },
      { id: "mulut", label: "Mulut" },
      { id: "hidung", label: "Hidung" },
      { id: "telinga", label: "Telinga" },
      { id: "rambut", label: "Rambut" },
      { id: "jari", label: "Jari" }
    ]
  };
})(window.Tunas);
