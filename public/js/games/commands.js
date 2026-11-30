window.Tunas = window.Tunas || {};
(function (T) {
  "use strict";

  const { begin, finish, mapItems, skipHtml, bindSkip } = T.gamesCore;
  const { voice, sfx } = T;
  const K = T.kpsp;

  T.gameImpl.commands = function (api, body) {
    begin(api, body, function () {
      const commands = shuffle(K.BANKS.commands);
      let roundIndex = 0;
      let mistakes = 0;
      let locked = false;

      body.innerHTML =
        '<div class="cmd-wrap">' +
          '<div class="cmd-head">' +
            '<p class="game-say" data-say>Dengarkan perintah Kiki.</p>' +
            '<button class="btn btn-ghost btn-sm" type="button" data-repeat>Ulangi</button>' +
          '</div>' +
          '<div class="room" data-room>' +
            '<button class="room-zone rz-back" data-zone="back" type="button"><span>Belakang</span></button>' +
            '<div class="room-chair" aria-hidden="true"><span>kursi</span></div>' +
            '<button class="room-zone rz-under" data-zone="under" type="button"><span>Bawah kursi</span></button>' +
            '<button class="room-zone rz-floor" data-zone="floor" type="button"><span>Lantai</span></button>' +
            '<button class="room-zone rz-front" data-zone="front" type="button"><span>Depan kamu</span></button>' +
            '<span class="room-paper" data-paper aria-hidden="true"></span>' +
          '</div>' +
          '<div class="cmd-foot">' +
            '<span class="cmd-round">Perintah <strong data-n>1</strong> dari 4</span>' +
            skipHtml() +
          '</div>' +
        '</div>';

      bindSkip(api, body);
      const room = body.querySelector("[data-room]");
      const sayEl = body.querySelector("[data-say]");
      const nEl = body.querySelector("[data-n]");
      const paper = body.querySelector("[data-paper]");
      const repeat = body.querySelector("[data-repeat]");

      function prompt() {
        const command = commands[roundIndex];
        sayEl.textContent = command.text;
        nEl.textContent = roundIndex + 1;
        room.className = "room";
        paper.className = "room-paper";
        locked = false;
        voice.speak(command.text);
      }

      repeat.addEventListener("click", function () {
        if (roundIndex < commands.length) voice.speak(commands[roundIndex].text);
      });

      room.querySelectorAll("[data-zone]").forEach(function (zone) {
        zone.addEventListener("click", function () {
          if (locked) return;
          const command = commands[roundIndex];
          if (zone.dataset.zone === command.zone) {
            locked = true;
            sfx.correct();
            room.classList.add("at-" + command.zone);
            zone.classList.add("is-hit");
            voice.speak("Tepat.");
            setTimeout(function () {
              room.querySelectorAll(".is-hit").forEach(function (el) {
                el.classList.remove("is-hit");
              });
              roundIndex += 1;
              if (roundIndex >= commands.length) {
                const pass = mistakes === 0;
                finish(api, {
                  pass: pass,
                  answers: mapItems(api, pass),
                  title: pass ? "Semua perintah benar" : "Perintah sudah dicoba",
                  detail: pass
                    ? "Anak meletakkan kertas sesuai empat kata arah dengan benar."
                    : "Ada " + mistakes + " perintah yang perlu diulang. Pendamping bisa menilai ulang lewat lembar observasi."
                });
              } else {
                prompt();
              }
            }, 900);
          } else {
            sfx.wrong();
            mistakes += 1;
            zone.classList.add("is-wrong");
            setTimeout(function () { zone.classList.remove("is-wrong"); }, 600);
            voice.speak("Belum tepat. Dengarkan lagi, lalu pilih tempat yang diminta.");
          }
        });
      });

      prompt();
      const firstZone = room.querySelector("[data-zone]");
      if (firstZone) firstZone.focus();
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
