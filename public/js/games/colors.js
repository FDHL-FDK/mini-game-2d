window.Tunas = window.Tunas || {};
(function (T) {
  "use strict";

  const { begin, finish, mapItems, dots, skipHtml, bindSkip } = T.gamesCore;
  const { voice, sfx } = T;
  const K = T.kpsp;

  T.gameImpl.colors = function (api, body) {
    begin(api, body, function () {
      const order = shuffle(K.BANKS.colors);
      let index = 0;
      let mistakes = 0;

      function round() {
        if (index >= order.length) {
          const pass = mistakes === 0;
          finish(api, {
            pass: pass,
            answers: mapItems(api, pass),
            title: pass ? "Empat warna benar" : "Warna sudah dicoba",
            detail: pass
              ? "Anak menunjuk merah, kuning, biru, dan hijau dengan benar."
              : "Ada " + mistakes + " pilihan yang perlu diulang. Pendamping bisa menilai ulang lewat lembar observasi."
          });
          return;
        }

        const target = order[index];
        const options = shuffle(K.BANKS.colors);
        body.innerHTML =
          '<div class="colors-wrap">' +
            '<p class="game-say">Tunjuk warna <strong>' + T.esc(target.label) + '</strong>.</p>' +
            '<div class="color-grid">' +
              options.map(function (color) {
                return '<button class="color-swatch" type="button" data-color="' + color.id + '" ' +
                  'style="--swatch:' + color.hex + ';--ink:' + color.ink + '" ' +
                  'aria-label="Warna ' + color.label + '"><span>' + color.label + '</span></button>';
              }).join("") +
            '</div>' +
            dots(order.length, index) +
            skipHtml() +
          '</div>';
        bindSkip(api, body);
        voice.speak("Tunjuk warna " + target.label + ".");

        const buttons = body.querySelectorAll("[data-color]");
        buttons.forEach(function (btn) {
          btn.addEventListener("click", function () {
            if (btn.dataset.color === target.id) {
              sfx.correct();
              btn.classList.add("is-right");
              buttons.forEach(function (other) { other.disabled = true; });
              setTimeout(function () {
                index += 1;
                round();
              }, 520);
            } else {
              sfx.wrong();
              mistakes += 1;
              btn.classList.add("is-wrong");
              voice.speak("Belum tepat. Coba lihat lagi warna " + target.label + ".");
              setTimeout(function () { btn.classList.remove("is-wrong"); }, 600);
            }
          });
        });

        const first = body.querySelector("[data-color]");
        if (first) first.focus();
      }

      round();
    });
  };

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
})(window.Tunas);
