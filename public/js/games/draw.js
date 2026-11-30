window.Tunas = window.Tunas || {};
(function (T) {
  "use strict";

  const { begin, finish, mapItems, skipHtml, bindSkip, onCleanup } = T.gamesCore;
  const { esc } = T;
  const { sfx } = T;
  const K = T.kpsp;

  function drawingBoard(body, api, opts) {
    const inks = ["#22302B", "#E85C3F", "#2A9D8F", "#2F6FB0", "#D99A1B"];
    body.innerHTML =
      '<div class="draw-wrap">' +
        '<div class="draw-main">' +
          '<div class="draw-toolbar" role="group" aria-label="Alat gambar">' +
            '<span class="draw-tool-label">Krayon</span>' +
            inks.map(function (color, i) {
              return '<button class="ink-btn' + (i === 0 ? " is-active" : "") + '" type="button" ' +
                'data-ink="' + color + '" style="--c:' + color + '" aria-label="Krayon warna ' + (i + 1) + '" ' +
                'aria-pressed="' + (i === 0 ? "true" : "false") + '"></button>';
            }).join("") +
            '<button class="draw-tool" type="button" data-undo>Urungkan</button>' +
            '<button class="draw-tool" type="button" data-clear>Bersihkan</button>' +
          '</div>' +
          '<div class="draw-board">' +
            '<canvas class="draw-canvas" aria-label="Kertas gambar anak"></canvas>' +
          '</div>' +
        '</div>' +
        '<aside class="draw-side">' +
          '<p class="game-say">' + esc(opts.instruction) + '</p>' +
          (opts.example
            ? '<div class="draw-example"><span>Contoh</span><div class="example-shape shape-' + opts.example + '"></div></div>'
            : "") +
          '<button class="btn btn-primary btn-lg" type="button" data-done>Selesai menggambar</button>' +
          '<p class="game-note">Hasil gambar dinilai pendamping.</p>' +
          skipHtml() +
        '</aside>' +
      '</div>';

    const canvas = body.querySelector(".draw-canvas");
    const ctx = canvas && canvas.getContext ? canvas.getContext("2d") : null;
    const strokes = [];
    let current = null;
    let ink = inks[0];

    function redraw() {
      if (!ctx) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.round(rect.width * dpr);
      const h = Math.round(rect.height * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      strokes.forEach(function (stroke) {
        const points = stroke.points;
        if (!points.length) return;
        ctx.strokeStyle = stroke.color;
        ctx.fillStyle = stroke.color;
        ctx.lineWidth = stroke.width;
        if (points.length === 1) {
          ctx.beginPath();
          ctx.arc(points[0].x, points[0].y, stroke.width / 2, 0, Math.PI * 2);
          ctx.fill();
          return;
        }
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length - 1; i += 1) {
          const midX = (points[i].x + points[i + 1].x) / 2;
          const midY = (points[i].y + points[i + 1].y) / 2;
          ctx.quadraticCurveTo(points[i].x, points[i].y, midX, midY);
        }
        ctx.lineTo(points[points.length - 1].x, points[points.length - 1].y);
        ctx.stroke();
      });
    }

    function pointFrom(e) {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }

    if (canvas) {
      canvas.addEventListener("pointerdown", function (e) {
        if (e.button !== undefined && e.button !== 0) return;
        e.preventDefault();
        try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
        current = { color: ink, width: 5, points: [pointFrom(e)] };
        strokes.push(current);
        redraw();
      });
      canvas.addEventListener("pointermove", function (e) {
        if (!current) return;
        e.preventDefault();
        current.points.push(pointFrom(e));
        redraw();
      });
      ["pointerup", "pointercancel"].forEach(function (name) {
        canvas.addEventListener(name, function () { current = null; });
      });
    }

    const inkButtons = body.querySelectorAll("[data-ink]");
    inkButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        ink = btn.dataset.ink;
        inkButtons.forEach(function (other) {
          const on = other === btn;
          other.classList.toggle("is-active", on);
          other.setAttribute("aria-pressed", on ? "true" : "false");
        });
      });
    });

    body.querySelector("[data-undo]").addEventListener("click", function () {
      strokes.pop();
      redraw();
    });
    body.querySelector("[data-clear]").addEventListener("click", function () {
      strokes.length = 0;
      redraw();
    });

    const frame = requestAnimationFrame(redraw);
    onCleanup(function () { cancelAnimationFrame(frame); });
    function onResize() { redraw(); }
    window.addEventListener("resize", onResize);
    onCleanup(function () { window.removeEventListener("resize", onResize); });
    if (window.ResizeObserver) {
      const observer = new ResizeObserver(redraw);
      observer.observe(canvas);
      onCleanup(function () { observer.disconnect(); });
    }

    body.querySelector("[data-done]").addEventListener("click", function () {
      sfx.tap();
      opts.onDone();
    });
    bindSkip(api, body);
  }

  T.gameImpl.drawShape = function (api, body) {
    begin(api, body, function () {
      const shape = (api.session.config && api.session.config.shape) || "circle";
      const name = shape === "circle" ? "lingkaran" : "tanda plus";
      drawingBoard(body, api, {
        instruction: "Gambar " + name + " di kertas. Pegang krayonnya sendiri, ya.",
        example: shape,
        onDone: function () {
          const side = body.querySelector(".draw-side");
          side.innerHTML =
            '<p class="kicker">Penilaian pendamping</p>' +
            '<p class="game-say">Apakah gambar anak menyerupai ' + name + '?</p>' +
            '<p class="game-note">' +
              (shape === "circle"
                ? "Bentuk tertutup dan menyerupai bulatan. Tidak harus bulat sempurna."
                : "Dua garis bersilangan, satu mendatar dan satu tegak.") +
            '</p>' +
            '<div class="judge-actions">' +
              '<button class="btn btn-primary" type="button" data-yes>Ya, menyerupai</button>' +
              '<button class="btn btn-soft" type="button" data-no>Belum menyerupai</button>' +
            '</div>';
          const yes = side.querySelector("[data-yes]");
          yes.focus();
          yes.addEventListener("click", function () {
            finish(api, {
              pass: true,
              answers: mapItems(api, true),
              title: "Gambar tersimpan",
              detail: "Pendamping menilai gambar anak menyerupai " + name + "."
            });
          });
          side.querySelector("[data-no]").addEventListener("click", function () {
            finish(api, {
              pass: false,
              answers: mapItems(api, false),
              title: "Gambar tersimpan",
              detail: "Pendamping menilai gambar anak belum menyerupai " + name + ". Beri kesempatan mencoba lagi."
            });
          });
        }
      });
    });
  };

  T.gameImpl.person = function (api, body) {
    begin(api, body, function () {
      drawingBoard(body, api, {
        instruction: "Gambar orang di kertas. Gambar apa saja yang kamu mau.",
        example: "",
        onDone: function () {
          const side = body.querySelector(".draw-side");
          side.innerHTML =
            '<p class="kicker">Penilaian pendamping</p>' +
            '<p class="game-say">Ketuk bagian tubuh yang tampak pada gambar anak.</p>' +
            '<div class="part-chips">' +
              K.BANKS.personParts.map(function (part) {
                return '<button class="part-chip" type="button" data-part="' + part.id + '" aria-pressed="false">' +
                  esc(part.label) + '</button>';
              }).join("") +
            '</div>' +
            '<p class="part-count">Terhitung <strong data-parts>0</strong> bagian tubuh.</p>' +
            '<button class="btn btn-primary btn-lg" type="button" data-save>Simpan penilaian</button>' +
            '<p class="game-note">Bagian berpasangan seperti mata dan kaki dihitung satu.</p>';
          const countEl = side.querySelector("[data-parts]");
          side.querySelectorAll("[data-part]").forEach(function (chip) {
            chip.addEventListener("click", function () {
              const on = chip.getAttribute("aria-pressed") !== "true";
              chip.setAttribute("aria-pressed", on ? "true" : "false");
              countEl.textContent = side.querySelectorAll('[data-part][aria-pressed="true"]').length;
            });
          });
          const save = side.querySelector("[data-save]");
          save.focus();
          save.addEventListener("click", function () {
            const count = side.querySelectorAll('[data-part][aria-pressed="true"]').length;
            const answers = {};
            api.session.items.forEach(function (id) {
              const item = api.items.find(function (it) { return it.id === id; });
              const need = item && /6\s*bagian/.test(item.text) ? 6 : 3;
              answers[id] = count >= need;
            });
            finish(api, {
              pass: count >= 3,
              answers: answers,
              title: count >= 6 ? "Gambar orang lengkap" : "Gambar orang tersimpan",
              detail: "Pendamping menandai " + count + " bagian tubuh pada gambar anak."
            });
          });
        }
      });
    });
  };
})(window.Tunas);
