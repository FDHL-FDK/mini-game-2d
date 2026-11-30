window.Tunas = window.Tunas || {};
(function (T) {
  "use strict";

  const { begin, finish, mapItems, dots, skipHtml, bindSkip } = T.gamesCore;
  const { esc } = T;
  const { voice, sfx } = T;
  const K = T.kpsp;

  const ART = {
    jacket: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3.5 4.5 6.4 6 11.6l2-1.2V20h8v-9.6l2 1.2 1.5-5.2L15 3.5l-3 2.2-3-2.2Z"/><path d="M9 3.5v4.2h6V3.5"/></svg>',
    plate: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/></svg>',
    ball: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M4.4 9.6c5 1 10.2 1 15.2 0M4.4 14.4c5-1 10.2-1 15.2 0M12 3.5c2.6 2.4 4 5.3 4 8.5s-1.4 6.1-4 8.5c-2.6-2.4-4-5.3-4-8.5s1.4-6.1 4-8.5Z"/></svg>',
    sleep: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/><path d="M15 4h3l-3 3h3M18 9h2.5l-2.5 2.5H21"/></svg>',
    spoon: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="6.4" rx="4.2" ry="3.4"/><path d="M12 9.8V21"/></svg>',
    shoe: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 15.5c2.4 0 3.6-.9 5.2-2.6l2.4-2.6 2.6 2.1c1.7 1.3 3.4 1.6 5.4 1.8 1.7.2 2.4 1 2.4 2.4V18H3v-2.5Z"/><path d="M8.2 12.9l1.8 1.6M11 10l1.8 1.7"/></svg>',
    door: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4h14v17M3 21h18"/><circle cx="15" cy="12.5" r="1"/><path d="M8 7h8"/></svg>'
  };

  function art(name) {
    return '<span class="art">' + (ART[name] || ART.ball) + '</span>';
  }

  function runQuiz(api, body, kind) {
    begin(api, body, function () {
      const source = kind === "whatdo" ? K.BANKS.whatdo : kind === "analogy" ? K.BANKS.analogy : K.BANKS.materials;
      const total = source.length;
      let index = 0;
      let correct = 0;

      function round() {
        if (index >= total) {
          const pass = correct >= 2;
          finish(api, {
            pass: pass,
            answers: mapItems(api, pass),
            title: pass ? "Jawaban sudah cukup" : "Terima kasih sudah menjawab",
            detail: correct + " dari " + total + " jawaban benar. Pendamping bisa menilai ulang lewat lembar observasi."
          });
          return;
        }

        const q = source[index];
        const options = shuffle(q.options.map(function (option) {
          if (typeof option === "string") {
            return { label: option, correct: option === q.correct, icon: "" };
          }
          return { label: option.label, correct: Boolean(option.correct), icon: option.icon || "" };
        }));

        const media = kind === "materials" ? art(q.object) : kind === "analogy" ? art("sleep") : "";
        body.innerHTML =
          '<div class="quiz-wrap">' +
            '<div class="quiz-card">' +
              (media ? '<div class="quiz-art">' + media + '</div>' : '') +
              '<p class="quiz-q">' + esc(q.question) + '</p>' +
              '<div class="quiz-options">' +
                options.map(function (option, i) {
                  return '<button class="quiz-option" type="button" data-i="' + i + '" data-correct="' + (option.correct ? "1" : "0") + '">' +
                    (option.icon ? art(option.icon) : '') +
                    '<span>' + esc(option.label) + '</span>' +
                  '</button>';
                }).join("") +
              '</div>' +
              '<div class="quiz-feedback" data-feedback role="status"></div>' +
              '<div class="quiz-next" data-next-slot></div>' +
            '</div>' +
            dots(total, index) +
            skipHtml() +
          '</div>';

        bindSkip(api, body);
        voice.speak(q.question);

        const buttons = body.querySelectorAll("[data-i]");
        buttons.forEach(function (btn) {
          btn.addEventListener("click", function () {
            const isCorrect = btn.dataset.correct === "1";
            buttons.forEach(function (other) {
              other.disabled = true;
              if (other.dataset.correct === "1") other.classList.add("is-right");
            });
            if (isCorrect) {
              correct += 1;
              sfx.correct();
              btn.classList.add("is-right");
            } else {
              sfx.wrong();
              btn.classList.add("is-wrong");
            }
            const feedback = body.querySelector("[data-feedback]");
            feedback.textContent = isCorrect ? "Benar." : "Belum tepat. Jawaban yang benar sudah ditandai.";
            voice.speak(isCorrect ? "Benar." : "Belum tepat.");
            const slot = body.querySelector("[data-next-slot]");
            const next = document.createElement("button");
            next.className = "btn btn-primary btn-lg";
            next.type = "button";
            next.textContent = index === total - 1 ? "Lihat hasil" : "Lanjut";
            slot.appendChild(next);
            next.focus();
            next.addEventListener("click", function () {
              index += 1;
              round();
            });
          });
        });

        const first = body.querySelector("[data-i]");
        if (first) first.focus();
      }

      round();
    });
  }

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  T.gameImpl.whatdo = function (api, body) { runQuiz(api, body, "whatdo"); };
  T.gameImpl.analogy = function (api, body) { runQuiz(api, body, "analogy"); };
  T.gameImpl.materials = function (api, body) { runQuiz(api, body, "materials"); };
})(window.Tunas);
