window.Tunas = window.Tunas || {};
(function (T) {
  "use strict";

  const { begin, finish, mapItems, skipHtml, bindSkip } = T.gamesCore;
  const { voice, sfx } = T;

  T.gameImpl.stack = function (api, body) {
    begin(api, body, function () {
      const total = 8;
      const palette = ["#E85C3F", "#F4C542", "#2A9D8F", "#4C7FB8", "#D98A2B"];
      let placed = 0;

      body.innerHTML =
        '<div class="stack-wrap">' +
          '<div class="stack-side">' +
            '<p class="game-say">Ketuk tumpukan balok untuk mengambil satu balok, lalu taruh di menara.</p>' +
            '<button class="stack-pile" type="button" data-take aria-label="Ambil satu balok">' +
              '<span></span><span></span><span></span>' +
              '<em>Ambil balok</em>' +
            '</button>' +
            skipHtml() +
          '</div>' +
          '<div class="stack-stage">' +
            '<div class="stack-tower" data-tower></div>' +
            '<div class="stack-floor"></div>' +
            '<p class="stack-count"><strong data-count>0</strong> dari ' + total + ' balok</p>' +
          '</div>' +
        '</div>';

      const tower = body.querySelector("[data-tower]");
      const countEl = body.querySelector("[data-count]");
      const take = body.querySelector("[data-take]");
      bindSkip(api, body);
      take.focus();

      take.addEventListener("click", function () {
        if (placed >= total) return;
        placed += 1;
        const block = document.createElement("span");
        block.className = "stack-block";
        block.style.setProperty("--tilt", (Math.random() * 4 - 2).toFixed(1) + "deg");
        block.style.background = palette[placed % palette.length];
        tower.appendChild(block);
        countEl.textContent = placed;
        sfx.pop();
        if (placed === total) {
          take.disabled = true;
          tower.classList.add("is-done");
          setTimeout(function () {
            finish(api, {
              pass: true,
              answers: mapItems(api, true),
              title: "Menaranya berdiri",
              detail: "Delapan balok tersusun tanpa jatuh. Bila ada balok sungguhan, ulangi sekali agar hasilnya lebih meyakinkan."
            });
          }, 700);
        }
      });
    });
  };
})(window.Tunas);
