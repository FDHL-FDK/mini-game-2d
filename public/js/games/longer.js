window.Tunas = window.Tunas || {};
(function (T) {
  "use strict";

  const { begin, finish, mapItems, dots, skipHtml, bindSkip } = T.gamesCore;
  const { voice, sfx } = T;

  T.gameImpl.longer = function (api, body) {
    begin(api, body, function () {
      const total = 3;
      let roundIndex = 0;
      let correct = 0;

      function round() {
        if (roundIndex >= total) {
          const pass = correct === total;
          finish(api, {
            pass: pass,
            answers: mapItems(api, pass),
            title: pass ? "Tiga garis benar" : "Garis sudah dicoba",
            detail: pass
              ? "Anak menunjuk garis yang lebih panjang tiga kali berturut-turut."
              : correct + " dari 3 pilihan benar. Pendamping bisa menilai ulang lewat lembar observasi."
          });
          return;
        }

        const longLeft = Math.random() < 0.5;
        const longWidth = Math.round(76 + Math.random() * 16);
        const shortWidth = Math.round(32 + Math.random() * 10);

        body.innerHTML =
          '<div class="longer-wrap">' +
            '<p class="game-say">Tunjuk garis yang lebih panjang.</p>' +
            '<div class="line-choices">' +
              '<button class="line-btn" type="button" data-long="' + (longLeft ? "1" : "0") + '" aria-label="Garis kiri">' +
                '<span class="line" style="width:' + (longLeft ? longWidth : shortWidth) + '%"></span>' +
              '</button>' +
              '<button class="line-btn" type="button" data-long="' + (longLeft ? "0" : "1") + '" aria-label="Garis kanan">' +
                '<span class="line" style="width:' + (longLeft ? shortWidth : longWidth) + '%"></span>' +
              '</button>' +
            '</div>' +
            dots(total, roundIndex) +
            skipHtml() +
          '</div>';

        bindSkip(api, body);
        voice.speak("Tunjuk garis yang lebih panjang.");

        const buttons = body.querySelectorAll("[data-long]");
        buttons.forEach(function (btn) {
          btn.addEventListener("click", function () {
            const isLong = btn.dataset.long === "1";
            buttons.forEach(function (other) { other.disabled = true; });
            if (isLong) {
              correct += 1;
              sfx.correct();
              btn.classList.add("is-right");
            } else {
              sfx.wrong();
              btn.classList.add("is-wrong");
            }
            setTimeout(function () {
              roundIndex += 1;
              round();
            }, 700);
          });
        });

        const first = body.querySelector("[data-long]");
        if (first) first.focus();
      }

      round();
    });
  };
})(window.Tunas);
